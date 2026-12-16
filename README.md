# CI Triage Bot

Khi CI của một pull request bị đỏ, bot đọc log rồi bình luận vào PR: **lỗi thuộc loại nào, dòng log nào là căn cứ, ai nên xử lý**. Nếu bạn thêm token Claude, bot còn tìm nguyên nhân trong code và đề xuất cách sửa.

Dành cho repo **Java / Kotlin dùng Maven hoặc Gradle** (kể cả Android), chạy CI bằng GitHub Actions.

## Bot trả lời như thế nào

Trích từ [một bình luận thật](https://github.com/DucanhDaniel/jsoup/pull/6#issuecomment-7110757974) (có bật Claude):

> | | |
> |---|---|
> | **Loại lỗi** | Unit test lỗi (`testfailure`) |
> | **Độ tin cậy** | xác suất 0.96 · đủ tin cậy |
> | **Người xử lý** | tác giả pull request, đã sửa `StringUtil.java` trong PR này |
> | **Job / bước lỗi** | Test JDK 17, ubuntu-latest · Maven Verify |
>
> **Nguyên nhân:** PR sửa `StringUtil.isNumeric` (dòng 186), cho phép ký tự `.` được coi là số. Do đó `isNumeric("123.334")` trả về true, trái với test `StringUtilTest.isNumeric` dòng 88.
>
> **Chạy thử bản sửa:** ✅ chạy qua bước `Maven Verify` · 73 giây

## Cài đặt

1. Tạo file `.github/workflows/ci-bot.yml` trên **nhánh mặc định** của repo:

   ```yaml
   name: CI bot
   on:
     workflow_run:
       workflows: [Build]   # ← sửa thành tên workflow build của bạn
       types: [completed]
   permissions:
     actions: read
     contents: read
     pull-requests: write
     issues: write
   jobs:
     bot:
       uses: DucanhDaniel/ci-triage-bot/.github/workflows/triage.yml@v1
   ```

2. Sửa `Build` thành đúng tên ở dòng `name:` trong file workflow build của bạn. Có nhiều workflow thì ghi `[Build, Lint]`.

Xong. Không cần secret hay chỉnh Settings. Từ lần tiếp theo CI của một PR bị đỏ, bot sẽ bình luận sau vài phút.

Nếu tổ chức của bạn giới hạn workflow bên ngoài, quản trị viên cần cho phép `DucanhDaniel/ci-triage-bot`.

Gỡ bot: xóa file trên.

## Tính năng thêm

### Nguyên nhân và cách sửa (cần Claude)

1. Ở máy bạn, chạy `claude setup-token` và đăng nhập gói Claude của bạn.
2. Vào **Settings → Secrets and variables → Actions**, thêm secret `CLAUDE_CODE_OAUTH_TOKEN` với token vừa nhận.
3. Thêm vào cuối `ci-bot.yml`, cùng cấp với `uses:`:

   ```yaml
       secrets:
         claude_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}
   ```

Lượt dùng tính vào gói Claude của bạn. Nếu dùng API key trả theo lượng dùng, thay `claude_token` bằng `anthropic_api_key`.

Khi đã bật, bot còn chạy lại bước CI bị lỗi với bản sửa đề xuất, nếu xác định được chắc chắn lệnh cần chạy. Nếu không, bình luận sẽ ghi rõ lý do.

### Nút tạo pull request sửa lỗi

1. Chép [`examples/ci-bot-fix.yml`](examples/ci-bot-fix.yml) vào `.github/workflows/`, giữ nguyên tên file.
2. Bật **Settings → Actions → General → Allow GitHub Actions to create and approve pull requests**.

Với lỗi biên dịch, chất lượng code, bản quyền và tài liệu, bình luận sẽ có ô để tick. Chỉ người có quyền ghi repo dùng được.

### Cấu hình

Chép [`examples/ci-triage.json`](examples/ci-triage.json) vào `.github/ci-triage.json`, giữ lại những mục bạn cần:

| Mục | Ý nghĩa | Mặc định |
|---|---|---|
| `mention` | Nhắc tên (@) người xử lý nếu họ có quyền trong repo | `true` |
| `ci` | Người phụ trách cấu hình CI | không có |
| `infra` | Người trực hạ tầng | không có |
| `language` | Ngôn ngữ phần nguyên nhân và cách sửa: `vi` hoặc `en` | `vi` |
| `agent_on_forks` | Cho Claude đọc PR đến từ fork | `false` |

Phần khung của bình luận hiện chỉ có tiếng Việt.

## Quyền và an toàn

| Quyền | Dùng để |
|---|---|
| `actions: read` | Đọc log của lần chạy lỗi |
| `contents: read` | Đọc code ở commit lỗi |
| `pull-requests: write`, `issues: write` | Bình luận và đặt gợi ý sửa |
| `contents: write` | Chỉ `ci-bot-fix.yml` cần, để tạo nhánh sửa lỗi |

- Bot không tự sửa code. Mọi thay đổi đều chờ người bấm.
- Claude chỉ được đọc và tìm trong code, không chạy lệnh, không ghi file.
- Code của PR chỉ chạy trong container, ở một job không có secret và không có quyền nào.
- Với PR từ fork, mặc định bot chỉ phân loại, không gọi Claude. Nhờ vậy người lạ không thể dùng hạn mức Claude của bạn hay chèn chỉ dẫn vào code để lừa AI.
- Phân loại lỗi chạy ngay trên máy GitHub Actions của bạn. Khi bật Claude, code và đoạn log liên quan được gửi tới Anthropic.

## Các loại lỗi

| Nhóm | Loại |
|---|---|
| Lỗi ở dự án | biên dịch, chất lượng code, tài liệu, cấu hình build, unit test, test tích hợp, thư viện phụ thuộc, bản quyền |
| Lỗi ở môi trường CI | cấu hình CI / runner, git, Android SDK, mạng, runner dừng giữa chừng |

## Độ chính xác và giới hạn

- Mô hình học từ log của 278 repo mã nguồn mở. Thử 5 lần trên những repo mô hình chưa từng thấy, macro-F1 theo loại lỗi trung bình đạt **0,79** (từ 0,68 đến 0,84). Macro-F1 là điểm trung bình giữa các loại lỗi, tối đa là 1.
- Con số trên so với nhãn do bộ quy tắc gán. Với những log mà bộ quy tắc không nhận ra, mô hình chỉ đúng khoảng 4 trên 10 lần (73 lần chạy do người gán nhãn). Hãy để ý dòng **Độ tin cậy**.
- Chưa hỗ trợ ngôn ngữ ngoài Java / Kotlin, và chưa nhận ra test chập chờn.
- Bot chỉ xem lần chạy do pull request kích hoạt, không xem lần chạy do push.
- Chạy thử bản sửa chỉ hỗ trợ job Ubuntu của repo công khai, dùng Maven hoặc Gradle Wrapper.

## Phiên bản

`@v1` tự nhận các bản cập nhật 1.x. Muốn cố định thì ghi đủ số, ví dụ `@v1.0.0`.

## Nguồn gốc

Bot là một phần của [đề tài phân loại nguyên nhân lỗi CI](https://github.com/DucanhDaniel/Hierachical_Contrastive_Learning_in_CICD_prediction). Mô hình được huấn luyện tiếp từ [UniXcoder](https://huggingface.co/microsoft/unixcoder-base) (Microsoft, Apache-2.0).

## Giấy phép

[Apache-2.0](LICENSE). Bản quyền © 2026 DucanhDaniel.
