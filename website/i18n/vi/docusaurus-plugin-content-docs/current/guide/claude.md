---
sidebar_label: Tìm nguyên nhân bằng Claude
---

# Tìm nguyên nhân bằng Claude

Khi có token Claude, bot đọc code ở đúng commit bị lỗi, tìm nguyên nhân và đề xuất cách sửa.

## Bật Claude

### 1. Lấy token

Ở máy bạn, cài [Claude Code](https://code.claude.com/docs) rồi chạy:

```bash
claude setup-token
```

Trình duyệt mở ra để bạn đăng nhập. Sau đó token hiện trong cửa sổ lệnh. Lượt dùng tính vào gói Claude của bạn.

### 2. Lưu token vào GitHub

Vào **Settings → Secrets and variables → Actions → New repository secret**:

- **Name:** `CLAUDE_CODE_OAUTH_TOKEN`
- **Secret:** token vừa nhận

Đừng ghi token vào file trong repo.

### 3. Khai báo trong workflow

Thêm 2 dòng `secrets` vào `ci-bot.yml`, thẳng cột với `uses`:

```yaml title=".github/workflows/ci-bot.yml"
jobs:
  bot:
    uses: DucanhDaniel/ci-triage-bot/.github/workflows/triage.yml@v1
    // highlight-start
    secrets:
      claude_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}
    // highlight-end
```

Để áp dụng cho một PR đang lỗi, [chạy lại workflow build](../try-it.md#chạy-lại-sau-khi-đổi-cấu-hình).

## Dùng API key

Nếu dùng API key trả theo lượng dùng, lưu key vào một secret rồi truyền qua `anthropic_api_key`:

```yaml
    secrets:
      anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
```

Chỉ khai báo một trong hai.

## Chi phí

Bot gọi Claude một lần cho mỗi lượt build lỗi của PR. Số token tùy độ lớn của repo và độ khó của lỗi, và được ghi ở cuối bình luận. Ở [ví dụ này](https://github.com/DucanhDaniel/SchoolManager/pull/1#issuecomment-7762214573), một repo nhỏ, Claude dùng khoảng 27.000 token trong 13 giây. Với [65 lỗi thật](../reference/accuracy.md#nguyên-nhân-khi-có-claude), phần lớn ở repo lớn hơn, trung bình là 72.000 token, tức khoảng 0,16 USD theo giá API.

Có thể chọn mô hình khác bằng [`claude-model`](../configuration/workflow.md#tham-số).

## Claude được làm gì

- Chỉ đọc file, tìm chữ và tìm file. Không chạy lệnh, không ghi file.
- Không có token GitHub.
- Bỏ qua cấu hình Claude Code nằm trong PR (`.claude/`, `.mcp.json`).

Code và đoạn log liên quan được gửi tới Anthropic. Hãy kiểm tra quy định của tổ chức trước khi bật trên repo riêng tư.

## Giới hạn phạm vi bản sửa

Bot kiểm tra bản sửa bằng quy tắc cố định và bỏ **toàn bộ** nếu có thay đổi:

- nằm ngoài 3 file nghi ngờ hàng đầu và ngoài những file PR đã sửa;
- nằm trong file workflow, file build (`pom.xml`, `build.gradle`…) hoặc cấu hình lint;
- nằm trong file test, trừ khi Claude kết luận test đã lỗi thời.

Khi bản sửa bị bỏ, bình luận vẫn có nguyên nhân và cách sửa bằng lời, kèm lý do bị bỏ.

## Pull request từ fork

Mặc định bot không gọi Claude cho PR từ fork. Người ngoài có thể chèn chỉ dẫn vào code để lừa AI, hoặc dùng hết hạn mức của bạn. Nếu chấp nhận rủi ro, đặt [`agent_on_forks`](../configuration/ci-triage-json.mdx) thành `true`.
