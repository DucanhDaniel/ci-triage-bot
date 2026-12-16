---
sidebar_label: File workflow
---

# File workflow

Các tùy chọn trong `ci-bot.yml`, dùng khi gọi `triage.yml`.

## Tham số

| Tên | Ý nghĩa | Mặc định |
|---|---|---|
| `claude-model` | Mô hình Claude dùng để tìm nguyên nhân | `claude-opus-5-5` |

```yaml
jobs:
  bot:
    uses: DucanhDaniel/ci-triage-bot/.github/workflows/triage.yml@v1
    with:
      claude-model: claude-sonnet-5-5
    secrets:
      claude_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}
```

## Secret

Cả hai đều không bắt buộc. Chỉ khai báo một.

| Tên | Ý nghĩa |
|---|---|
| `claude_token` | Token tạo bằng `claude setup-token` |
| `anthropic_api_key` | API key trả theo lượng dùng |

## Quyền

| Quyền | Dùng để |
|---|---|
| `actions: read` | Đọc log của lần chạy lỗi |
| `contents: read` | Đọc code ở commit lỗi |
| `pull-requests: write` | Bình luận và đặt gợi ý sửa |
| `issues: write` | Cập nhật bình luận |

Bỏ bớt một quyền thì GitHub từ chối chạy workflow. Riêng `ci-bot-fix.yml` cần thêm `contents: write` để tạo nhánh.
