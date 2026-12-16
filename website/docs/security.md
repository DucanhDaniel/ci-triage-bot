---
sidebar_label: Quyền và an toàn
---

# Quyền và an toàn

Bot đọc code do người khác viết, nên được thiết kế để code trong PR không bao giờ chạm tới token của bạn.

## Ba job tách biệt

| Job | Việc | Secret | Chạy code của PR |
|---|---|---|---|
| **triage** | Đọc log, phân loại, gọi Claude, bình luận | Có | Không |
| **verify** | Chạy thử bản sửa trong container Docker | Không, và không có quyền nào | Có |
| **report** | Điền kết quả chạy thử vào bình luận | Chỉ token bình luận của GitHub | Không |

Mức mặc định chỉ dùng job đầu tiên.

## Dữ liệu đi đâu

- **Phân loại lỗi** chạy trên máy của GitHub Actions. Log không được gửi tới máy chủ nào của bot.
- **Khi bật Claude**, code và đoạn log liên quan được gửi tới Anthropic.
- Bot tải mô hình từ [GitHub Releases](https://github.com/DucanhDaniel/ci-triage-bot/releases) và Hugging Face. File mô hình của bot được kiểm tra mã sha256 trước khi dùng.

## Chống lạm dụng

- PR từ fork không được gọi Claude theo mặc định.
- Claude chỉ có công cụ đọc và tìm kiếm. Cấu hình Claude Code trong PR bị xóa trước khi chạy, vì có thể chứa lệnh tự động.
- Bản sửa không được đụng tới file workflow, file build và cấu hình lint.
- Mọi thay đổi đều chờ người bấm. Bot không tự merge hay push vào nhánh của bạn.

Danh sách quyền cụ thể nằm ở trang [File workflow](configuration/workflow.md#quyền).

## Cố định phiên bản

Tag `@v1` được chuyển sang bản mới mỗi lần phát hành. Nếu quy định của bạn yêu cầu, hãy ghi mã commit đầy đủ thay cho tag.

## Báo lỗ hổng

Đừng mô tả lỗ hổng trong issue công khai. Hãy mở một issue chỉ ghi rằng bạn cần báo lỗi bảo mật, người bảo trì sẽ liên hệ để trao đổi riêng.
