---
sidebar_label: Xử lý sự cố
---

# Xử lý sự cố

## Workflow CI bot không chạy

- **Sai tên workflow.** Tên trong `workflows: [...]` phải khớp từng ký tự với dòng `name:` của workflow build.
- **File chưa ở nhánh mặc định.** GitHub chỉ đọc `ci-bot.yml` trên nhánh mặc định, không đọc bản trong PR.
- **Actions đang tắt.** Repo fork phải bật Actions thủ công ở tab **Actions**.

## CI bot chạy nhưng hiện "skipped"

Đây là bình thường khi build không lỗi, bị hủy, hoặc do push kích hoạt. Bot chỉ phân tích lần chạy lỗi của PR.

## GitHub báo file workflow không hợp lệ

- **Thiếu quyền.** Giữ đủ 4 dòng trong `permissions`.
- **Tổ chức chặn workflow bên ngoài.** Quản trị viên cần cho phép `DucanhDaniel/ci-triage-bot`.
- **Sai thụt lề.** `secrets:` phải thẳng cột với `uses:`.

## CI bot chạy xong nhưng không có bình luận

Mở bước **Triage** của lượt chạy để xem thông báo. Thường gặp nhất là không lấy được log: GitHub chỉ giữ log trong thời gian giới hạn (mặc định 90 ngày). Bot cũng không bình luận nếu không tìm được PR đang mở ứng với nhánh.

## Đã thêm token nhưng không có phần nguyên nhân

1. Kiểm tra `ci-bot.yml` trên nhánh mặc định đã có 2 dòng `secrets`.
2. Tên secret phải là `CLAUDE_CODE_OAUTH_TOKEN`.
3. Chạy lại workflow **build**, không chạy lại **CI bot**.
4. Nếu PR đến từ fork, bot [không gọi Claude theo mặc định](guide/claude.md#pull-request-từ-fork).

Nếu bình luận ghi *Agent chưa chạy được*, lý do nằm ngay sau đó. Thường là token hết hạn hoặc gói Claude đã hết hạn mức.

## Bình luận ghi "Không chạy thử bản sửa"

Xem [bảng lý do](guide/verify-fix.mdx#khi-nào-bot-không-chạy-thử).

## Không thấy ô tạo PR sửa lỗi

Xem [điều kiện](guide/fix-pull-request.mdx#khi-nào-có-ô-này). File phải tên đúng là `ci-bot-fix.yml`.

## Bot phân loại sai

Hãy [mở issue](https://github.com/DucanhDaniel/ci-triage-bot/issues/new) kèm link tới lượt build lỗi và loại lỗi đúng. Đừng dán log chứa thông tin riêng tư.
