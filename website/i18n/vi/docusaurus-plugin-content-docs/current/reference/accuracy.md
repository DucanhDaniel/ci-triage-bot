---
sidebar_label: Độ chính xác và giới hạn
---

import Benchmark from '@site/src/components/Benchmark';

# Độ chính xác và giới hạn

Bot có hai phần và chúng tôi đo riêng từng phần: mô hình xác định loại lỗi, và Claude tìm nguyên nhân.

## Loại lỗi, trên những repo chưa từng thấy

Dữ liệu gồm 61.552 lần chạy lỗi của 263 repo mã nguồn mở, được chia thành 5 phần theo repo. Mỗi lần, mô hình học trên các phần còn lại và được chấm trên phần chưa từng thấy.

| Lần thử | 1 | 2 | 3 | 4 | 5 | Trung bình |
|---|---|---|---|---|---|---|
| Macro-F1 theo loại lỗi | 0,80 | 0,81 | 0,80 | 0,84 | 0,68 | **0,79** |

Macro-F1 là điểm trung bình giữa các loại lỗi, mỗi loại có trọng số như nhau. Tối đa là 1. Bản phát hành dùng mô hình của lần thử thứ 4.

### Con số này chưa nói hết

**Đáp án do bộ quy tắc tạo ra.** Điểm ở trên đo mức độ mô hình khớp với một bộ quy tắc dò dấu hiệu trong log, nên những log có dấu hiệu rõ ràng chiếm phần lớn.

**Với log lạ, kết quả kém hơn nhiều.** Trên 73 lần chạy mà bộ quy tắc không nhận ra và được người gán nhãn, mô hình đúng khoảng **4 trên 10** lần.

Vì vậy, hãy chú ý kết luận *chưa đủ tin cậy* trong bình luận.

## Nguyên nhân, khi có Claude

Chúng tôi cho Claude tìm nguyên nhân của 65 lỗi thật ở 65 repo, rồi so câu trả lời với nguyên nhân đã biết, phần lớn là bản sửa của chính lập trình viên. Bot chỉ đưa cho Claude một số dòng log do mô hình chọn. Chúng tôi thử thêm ba cách đưa log khác để so sánh.

<Benchmark />

- **So với đưa toàn bộ log**, bot dùng ít hơn 34% token và đúng ít hơn 3 lỗi.
- **So với tìm theo từ khóa kèm phần cuối log**, bot cũng đúng ít hơn 3 lỗi, nhưng dùng ít hơn 63% token và tốn khoảng một nửa chi phí.
- **So với 5 dòng báo lỗi cuối cùng**, bot đúng nhiều hơn 13 lỗi và dùng ít hơn 58% token.

### Một lần thử cho kết quả kém hơn

Chúng tôi cũng thử trên 60 lỗi khác, đều lấy từ dữ liệu của chúng tôi, với cùng mô hình chọn dòng log. Cách của bot đúng 46 lỗi, đúng một phần 12 và sai 2, còn đưa toàn bộ log thì đúng 55. Bot kém nhất ở lỗi thư viện phụ thuộc.

Vì vậy, hãy xem nguyên nhân bot đưa ra như gợi ý để bắt đầu, và kiểm tra trước khi áp dụng.

### Cách đo

- **Các lỗi:** 41 lỗi lấy từ GHA-Bench và 4 lỗi từ LogDx-CI, hai bộ dữ liệu công khai. 20 lỗi còn lại lấy từ dữ liệu của chúng tôi, để có những loại lỗi mà hai bộ kia thiếu. Repo nào có trong dữ liệu của chúng tôi thì được thử bằng mô hình chưa từng học từ repo đó.
- **Claude:** mọi cách đều dùng Claude Opus 5.5, chỉ được đọc code. Lời hướng dẫn là bản cũ hơn của bot. Bản hiện tại còn yêu cầu viết bản sửa có thể áp dụng ngay.
- **Tìm theo từ khóa:** đây là một trong hai cách tốt nhất của LogDx-CI.
- **Chấm điểm:** Claude Opus 5.5 cũng là bên chấm, dựa trên nguyên nhân đã biết. Các câu trả lời được xáo thứ tự và không ghi tên cách làm. Không có người kiểm tra lại từng điểm chấm.
- **Token, chi phí và thời gian:** là trung bình cho mỗi lỗi. Token là token đầu vào, chi phí tính theo giá API, thời gian chỉ tính bước chạy Claude.

## Những gì bot chưa làm được

- Không hỗ trợ ngôn ngữ ngoài Java và Kotlin, hay công cụ build ngoài Maven và Gradle.
- Không nhận ra test chập chờn và lỗi phá vỡ tương thích API.
- Không phân tích lần chạy do push kích hoạt.
- Khi nhiều job cùng lỗi, bot đưa ra một loại lỗi chung và chỉ đọc log của tối đa 2 job.
- Nguyên nhân và bản sửa do AI viết ra, có thể sai kể cả khi bản sửa đã chạy qua.
