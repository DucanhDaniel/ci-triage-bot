---
sidebar_label: Các loại lỗi
---

# Các loại lỗi

Bot phân loại theo ba tầng: lỗi nằm ở đâu, hướng xử lý, và loại lỗi cụ thể. Có 13 loại. Tên trong ngoặc là mã xuất hiện trong bình luận.

## Lỗi ở dự án

Cần thay đổi trong repo: code, test, file build hoặc tài liệu.

### Sửa code theo thông báo lỗi

Thông báo lỗi đã chỉ ra file và dòng cần sửa.

| Loại | Ý nghĩa | Dấu hiệu thường gặp trong log |
|---|---|---|
| Lỗi biên dịch (`compile`) | Code không biên dịch được: sai cú pháp, sai kiểu, gọi hàm không tồn tại | `COMPILATION ERROR`, `cannot find symbol`, `Unresolved reference` |
| Kiểm tra chất lượng code (`quality`) | Vi phạm quy tắc định dạng, lint hoặc phân tích tĩnh | `The following files had format violations`, lỗi Checkstyle |
| Lỗi tài liệu (`doc`) | Javadoc tham chiếu sai hoặc có thẻ không hợp lệ | `error: reference not found` |
| Cấu hình build sai (`buildconfig`) | `pom.xml` hoặc `build.gradle` khai báo sai | `'dependencies.dependency.version' … is missing`, `Script compilation error` |

### Tái hiện lỗi ở máy để sửa

Log CI thường không đủ. Chạy lại `mvn verify` hoặc `gradle check` ở máy để xem chi tiết.

| Loại | Ý nghĩa | Dấu hiệu thường gặp trong log |
|---|---|---|
| Unit test lỗi (`testfailure`) | Unit test không đạt | `Tests run: …, Failures: …`, `… tests completed, … failed` |
| Lỗi thư viện phụ thuộc (`dependency`) | Không tìm thấy thư viện hoặc xung đột phiên bản | `Could not find …`, `Non-resolvable parent POM` |
| Thiếu ghi chú bản quyền (`license`) | File thiếu phần header bản quyền | `Some files do not have the expected license header` |

### Sửa dựa trên kết quả CI

Lỗi cần môi trường của CI mới thấy, nên khó tái hiện ở máy.

| Loại | Ý nghĩa | Dấu hiệu thường gặp trong log |
|---|---|---|
| Test tích hợp lỗi (`itestfailure`) | Test cần server thật, container hoặc máy ảo Android không đạt | Test tên kết thúc bằng `IT`, `connected…AndroidTest` |

## Lỗi ở môi trường CI

Code của dự án thường không cần đổi.

### Sửa cấu hình CI

Chạy lại vẫn lỗi cho tới khi sửa cấu hình.

| Loại | Ý nghĩa | Dấu hiệu thường gặp trong log |
|---|---|---|
| Cấu hình CI / runner sai (`infra`) | Sai file workflow, secret, quyền hoặc thiết lập runner | `Can't find 'action.yml'`, lỗi token |
| Lỗi thao tác git (`git`) | Workflow không đẩy hoặc kéo được repo | `failed to push some refs` |
| Lỗi môi trường Android (`androidsdk`) | Máy ảo chưa sẵn sàng hoặc không cài được SDK | `could not connect to TCP port 5554` |

### Kiểm tra hạ tầng ngoài

Kiểm tra dịch vụ bên ngoài, khi ổn thì chạy lại job.

| Loại | Ý nghĩa | Dấu hiệu thường gặp trong log |
|---|---|---|
| Lỗi mạng / dịch vụ ngoài (`network`) | Không tải được thư viện, action hoặc image | `Docker pull failed`, `Too Many Requests` |
| Runner dừng giữa chừng (`crash`) | Máy chạy CI bị tắt, hết bộ nhớ hoặc quá thời gian | `The runner has received a shutdown signal`, `Java heap space` |

:::note
Mô hình không chỉ tìm các dấu hiệu trên mà đọc cả đoạn log xung quanh. Các dấu hiệu được liệt kê để bạn dễ đối chiếu.
:::

## Một số trường hợp khác

- **Test chập chờn** (lúc đạt lúc không) hiện được xếp vào nhóm unit test lỗi (`testfailure`).
- **Phá vỡ tương thích API** dự kiến sẽ được tách thành loại riêng ở phiên bản sau.
