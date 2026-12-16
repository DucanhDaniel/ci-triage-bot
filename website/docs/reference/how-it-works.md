---
sidebar_label: Cách hoạt động
---

# Cách hoạt động

## Từ lúc build lỗi đến lúc có bình luận

1. Workflow build của bạn kết thúc với trạng thái lỗi. GitHub kích hoạt `ci-bot.yml`, file này gọi `triage.yml` trong repo của bot.
2. Bot tải log của các job lỗi và danh sách file PR đã đổi.
3. Log được cắt thành nhiều đoạn. Bot giữ lại những đoạn có khả năng chứa lỗi nhất.
4. Mô hình đọc các đoạn đó, chọn loại lỗi và chấm điểm từng dòng log. Phần này chạy bằng CPU, mất dưới một phút ở các lần thử.
5. Nếu có token, Claude nhận loại lỗi và các dòng log đã chọn, rồi đọc code để tìm nguyên nhân và đề xuất bản sửa.
6. Bot kiểm tra phạm vi bản sửa, chọn người xử lý và đăng bình luận.
7. Nếu có bản sửa hợp lệ, một job riêng [chạy thử](../guide/verify-fix.md) rồi điền kết quả vào bình luận.

## Mô hình phân loại

Mô hình được huấn luyện tiếp từ [UniXcoder](https://huggingface.co/microsoft/unixcoder-base), một mô hình ngôn ngữ cho mã nguồn của Microsoft. Nó dùng ba nguồn thông tin:

- **Thay đổi của PR**: những loại file nào đã bị sửa.
- **Bước bị lỗi**: tên job, tên bước và công cụ đang chạy.
- **Nội dung log**: các đoạn log quanh chỗ lỗi.

Một mô hình thứ hai chọn những dòng log thể hiện nguyên nhân.

Bot đi kèm bản mô hình cố định, không học từ log trong repo của bạn. Khi có mô hình mới, nó được phát hành cùng một phiên bản mới của bot.

## Vì sao dùng cả mô hình riêng và Claude

Mô hình riêng chạy miễn phí trên mọi lần lỗi và không gửi log ra ngoài. Nó cũng rút log dài hàng nghìn dòng thành vài đoạn, nên Claude biết bắt đầu từ đâu.
