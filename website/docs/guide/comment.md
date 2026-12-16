---
sidebar_label: Đọc bình luận của bot
---

# Đọc bình luận của bot

## Bảng tóm tắt

| Dòng | Ý nghĩa |
|---|---|
| **Loại lỗi** | Loại lỗi, sau đó là nhóm và hướng xử lý. Xem [danh sách loại lỗi](../reference/error-types.md). |
| **Độ tin cậy** | Xác suất mô hình gán cho loại lỗi này, và kết luận *đủ tin cậy* hoặc *chưa đủ tin cậy*. |
| **Người xử lý** | Người nên xem lỗi này, kèm lý do chọn. |
| **Job / bước lỗi** | Job và bước bị lỗi trên GitHub Actions. |

### Khi nào bot "chưa đủ tin cậy"

Mô hình đoán lại 5 lần trên cùng một log. Nếu kết quả phân tán giữa nhiều loại lỗi, bot ghi *chưa đủ tin cậy — nên có người xem lại*. Bot cũng ghi như vậy khi bước lỗi là thủ tục của PR, như kiểm tra tiêu đề hay changelog, vì đó không phải lỗi build.

Hãy chú ý kết luận này hơn con số xác suất: mô hình có thể cho xác suất cao cả khi gặp log lạ.

### Bot chọn người xử lý thế nào

| Loại lỗi | Người được chọn, theo thứ tự ưu tiên |
|---|---|
| Lỗi ở dự án | Tác giả PR nếu PR đã sửa file nghi ngờ → chủ file theo `CODEOWNERS` → người sửa file gần nhất → tác giả PR |
| Sai cấu hình CI | Người sửa file workflow gần nhất → người ghi ở mục [`ci`](../configuration/ci-triage-json.mdx) |
| Hạ tầng bên ngoài | Người ghi ở mục [`infra`](../configuration/ci-triage-json.mdx), kèm lời khuyên chạy lại job |

Danh sách file nghi ngờ chỉ có khi bật Claude. Ở mức mặc định, lỗi ở dự án được giao cho tác giả PR.

Bot chỉ nhắc tên (@) những người có quyền trong repo. Với người khác, bot ghi tên mà không gửi thông báo.

## Dòng log làm căn cứ

Tối đa 5 dòng, dòng quan trọng nhất ở đầu. Bot ẩn những dòng chỉ báo tải thư viện thành công. Các đường dẫn tuyệt đối trên máy CI được thay bằng `<ws>`.

## Prompt cho AI agent

Phần thu gọn này chứa mô tả lỗi kèm các đoạn log liên quan. Bạn có thể dán vào Claude Code hoặc công cụ AI khác đang mở repo, kể cả khi không bật Claude cho bot.

## Các phần chỉ có khi bật Claude

- **Nguyên nhân** và **Cách sửa đề xuất**.
- **Chạy thử bản sửa**: xem [Chạy thử bản sửa](verify-fix.md).
- **Gợi ý sửa** đặt trên dòng code trong tab *Files changed*, với nút *Apply suggestion*.
- **File nghi ngờ**: tối đa 5 file, kèm lý do. Số dòng do AI đưa ra nên có thể lệch.
