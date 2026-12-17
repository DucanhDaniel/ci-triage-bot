<img src="website/static/img/logo.svg" alt="" width="72">

# CI Triage Bot

Khi CI của một pull request bị đỏ, bot đọc log rồi bình luận vào PR: **lỗi thuộc loại nào, dòng log nào là căn cứ, ai nên xử lý**. Nếu bạn thêm token Claude, bot còn tìm nguyên nhân trong code, đề xuất cách sửa và chạy thử bản sửa.

Dành cho repo **Java / Kotlin dùng Maven hoặc Gradle** (kể cả Android), chạy CI bằng GitHub Actions.

**[Trang tài liệu](https://ducanhdaniel.github.io/ci-triage-bot/vi/)** ([English](https://ducanhdaniel.github.io/ci-triage-bot/)) · [Cài đặt](https://ducanhdaniel.github.io/ci-triage-bot/vi/docs/installation) · [Các loại lỗi](https://ducanhdaniel.github.io/ci-triage-bot/vi/docs/reference/error-types) · [Xử lý sự cố](https://ducanhdaniel.github.io/ci-triage-bot/vi/docs/troubleshooting)

## Bot trả lời như thế nào

Rút gọn từ [một bình luận thật](https://github.com/DucanhDaniel/SchoolManager/pull/1#issuecomment-7762214573) (có bật Claude):

> | | |
> |---|---|
> | **Loại lỗi** | Unit test lỗi (`testfailure`) · Lỗi ở dự án → Tái hiện lỗi ở máy để sửa |
> | **Độ tin cậy** | xác suất 1.00 · đủ tin cậy |
> | **Người xử lý** | tác giả pull request, đã sửa `StudentServiceImpl.java` trong PR này |
> | **Job / bước lỗi** | build · Maven Verify |
>
> **Nguyên nhân:** `deleteStudent` (dòng 53) được sửa để trả về chuỗi "StudentId not found!" thay vì ném `RuntimeException`. Test `deletingUnknownStudentFails` vẫn yêu cầu ném ngoại lệ nên thất bại.
>
> **Chạy thử bản sửa:** ✅ chạy qua bước `Maven Verify`

## Cài đặt

1. Tạo file `.github/workflows/ci-bot.yml` trên **nhánh mặc định** của repo:

   ```yaml
   name: CI bot
   on:
     workflow_run:
       workflows: [Build]   # ← đổi thành tên workflow build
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

| Tính năng | Cách bật |
|---|---|
| Nguyên nhân, cách sửa và chạy thử bản sửa | [Thêm token Claude](https://ducanhdaniel.github.io/ci-triage-bot/vi/docs/guide/claude) |
| Nút tạo pull request sửa lỗi | [Thêm `ci-bot-fix.yml`](https://ducanhdaniel.github.io/ci-triage-bot/vi/docs/guide/fix-pull-request) |
| Nhắc tên người phụ trách, đổi ngôn ngữ | [Thêm `ci-triage.json`](https://ducanhdaniel.github.io/ci-triage-bot/vi/docs/configuration/ci-triage-json) |

## An toàn

- Bot không tự sửa code. Mọi thay đổi đều chờ người bấm.
- Claude chỉ được đọc và tìm trong code, không chạy lệnh, không ghi file.
- Code của PR chỉ chạy trong container, ở một job không có secret và không có quyền nào.
- Log chỉ rời khỏi GitHub khi bạn bật Claude.

Chi tiết: [Quyền và an toàn](https://ducanhdaniel.github.io/ci-triage-bot/vi/docs/security).

## Độ chính xác

Trên những repo chưa từng thấy, macro-F1 theo loại lỗi trung bình đạt **0,79** (đo trên 61.552 lần chạy lỗi từ 263 repo mã nguồn mở). Khi bật Claude, bot tìm đúng nguyên nhân trên **58/65** lỗi thật và giảm **34%** lượng token so với đưa toàn bộ log. Xem [chi tiết kết quả đo](https://ducanhdaniel.github.io/ci-triage-bot/vi/docs/reference/accuracy).

## Đóng góp

Xem [hướng dẫn phát triển](https://ducanhdaniel.github.io/ci-triage-bot/vi/docs/contributing/development). Trang tài liệu nằm ở [`website/`](website).

## Nguồn gốc và giấy phép

Bot là một phần của [đề tài phân loại nguyên nhân lỗi CI](https://github.com/DucanhDaniel/Hierachical_Contrastive_Learning_in_CICD_prediction). Mô hình được huấn luyện tiếp từ [UniXcoder](https://huggingface.co/microsoft/unixcoder-base) (Microsoft, Apache-2.0).

Giấy phép [Apache-2.0](LICENSE). Bản quyền © 2026 DucanhDaniel.
