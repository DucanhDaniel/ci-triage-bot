---
sidebar_label: Thử bot
---

# Thử bot bằng một PR lỗi

Cách nhanh nhất để biết bot đã chạy là mở một PR có lỗi biên dịch cố ý.

1. Tạo nhánh mới và gọi một hàm không tồn tại trong một file Java:

   ```java
   studentService.searchByName("An"); // searchByName chưa được viết
   ```

2. Push nhánh và mở PR. Nhánh phải nằm trong chính repo này nếu bạn muốn thử cả phần Claude.
3. Chờ workflow build kết thúc với trạng thái lỗi. Sau đó workflow **CI bot** tự chạy, bạn xem được ở tab **Actions**.
4. Bình luận của bot xuất hiện trong PR. Trên [repo thử nghiệm](https://github.com/DucanhDaniel/SchoolManager/pulls), bước này mất khoảng 2 đến 3 phút.

Thử xong, đóng PR và xóa nhánh.

## Chạy lại sau khi đổi cấu hình

Mở lượt chạy của workflow **build** rồi chọn **Re-run failed jobs**. Đừng chạy lại lượt **CI bot**, vì GitHub sẽ dùng lại file cấu hình cũ của lượt đó.

Bot cập nhật bình luận cũ, không tạo bình luận mới. Mỗi workflow build có một bình luận riêng.

Không thấy bình luận? Xem [Xử lý sự cố](troubleshooting.md).
