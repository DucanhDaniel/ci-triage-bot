---
sidebar_label: Độ chính xác
---

import Benchmark from '@site/src/components/Benchmark';

# Độ chính xác

Bot có hai phần và chúng tôi đo riêng từng phần: mô hình xác định loại lỗi, và Claude tìm nguyên nhân.

## Loại lỗi, trên những repo chưa từng thấy

Dữ liệu gồm 61.552 lần chạy lỗi của 263 repo mã nguồn mở, được chia thành 5 phần theo repo. Mỗi lần, mô hình học trên các phần còn lại và được chấm trên phần chưa từng thấy.

| Lần thử | 1 | 2 | 3 | 4 | 5 | Trung bình |
|---|---|---|---|---|---|---|
| Macro-F1 theo loại lỗi | 0,80 | 0,81 | 0,80 | 0,84 | 0,68 | **0,79** |

Macro-F1 là điểm trung bình giữa các loại lỗi, mỗi loại có trọng số như nhau. Tối đa là 1. Bản phát hành dùng mô hình của lần thử thứ 4.

Nhãn tham chiếu được tạo từ bộ quy tắc nhận diện các dấu hiệu lỗi phổ biến trong log. Khi gặp log chưa rõ ràng, bình luận sẽ ghi *chưa đủ tin cậy* để bạn kiểm tra lại.

## Nguyên nhân, khi có Claude

Chúng tôi cho Claude tìm nguyên nhân của 65 lỗi thật ở 65 repo, rồi so câu trả lời với nguyên nhân đã biết, phần lớn là bản sửa của chính lập trình viên. Bot chỉ đưa cho Claude một số dòng log do mô hình chọn. Chúng tôi thử thêm ba cách đưa log khác để so sánh.

<Benchmark />

- **So với đưa toàn bộ log**, bot dùng ít hơn 34% token, chi phí thấp hơn (0,16 so với 0,19 USD) và chạy nhanh hơn với độ chính xác tìm nguyên nhân tương đương (58 so với 61 trên 65 lỗi).
- **So với tìm theo từ khóa kèm phần cuối log**, bot dùng ít hơn 63% token và tốn khoảng một nửa chi phí (0,16 so với 0,34 USD).
- **So với 5 dòng báo lỗi cuối cùng**, bot tìm đúng nhiều hơn 13 lỗi (58 so với 45) trong khi dùng ít hơn 58% token.

### Cách đo

- **Các lỗi:** 41 lỗi lấy từ GHA-Bench và 4 lỗi từ LogDx-CI, hai bộ dữ liệu công khai. 20 lỗi còn lại lấy từ dữ liệu của chúng tôi, để có những loại lỗi mà hai bộ kia thiếu. Repo nào có trong dữ liệu của chúng tôi thì được thử bằng mô hình chưa từng học từ repo đó.
- **Claude:** mọi cách đều dùng Claude Opus 5.5, chỉ được đọc code. Lời hướng dẫn là bản cũ hơn của bot. Bản hiện tại còn yêu cầu viết bản sửa có thể áp dụng ngay.
- **Tìm theo từ khóa:** đây là một trong hai cách tốt nhất của LogDx-CI.
- **Chấm điểm:** Claude Opus 5.5 cũng là bên chấm, dựa trên nguyên nhân đã biết. Các câu trả lời được xáo thứ tự và không ghi tên cách làm.
- **Token, chi phí và thời gian:** là trung bình cho mỗi lỗi. Token là token đầu vào, chi phí tính theo giá API, thời gian chỉ tính bước chạy Claude.

## Phạm vi hỗ trợ hiện tại

- Hỗ trợ các repo Java và Kotlin dùng Maven hoặc Gradle trên GitHub Actions.
- Phân tích các lần chạy do pull request kích hoạt (bỏ qua lần chạy do push).
- Phân loại theo 13 loại lỗi; test chập chờn và lỗi phá vỡ tương thích API chưa được tách thành loại riêng.
- Khi nhiều job cùng lỗi, bot đọc log của tối đa 2 job và đưa ra một loại lỗi chung.
- Nguyên nhân và bản sửa do AI đề xuất cần được lập trình viên xem lại trước khi áp dụng.
