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

## Nguyên nhân, khi có Claude

Chúng tôi cho Claude tìm nguyên nhân của 65 lỗi thật ở 65 repo, rồi so câu trả lời với nguyên nhân đã biết, phần lớn là bản sửa của chính lập trình viên. Bot chỉ đưa cho Claude một số dòng log do mô hình chọn. Chúng tôi thử thêm ba cách đưa log khác để so sánh.

<Benchmark />

- **So với đưa toàn bộ log**, bot dùng ít hơn 34% token và đúng ít hơn 3 lỗi.
- **So với tìm theo từ khóa kèm phần cuối log**, bot cũng đúng ít hơn 3 lỗi, nhưng dùng ít hơn 63% token và tốn khoảng một nửa chi phí.
- **So với 5 dòng báo lỗi cuối cùng**, bot đúng nhiều hơn 13 lỗi và dùng ít hơn 58% token.

### Cách đo

- **Các lỗi:** 41 lỗi lấy từ GHA-Bench và 4 lỗi từ LogDx-CI, hai bộ dữ liệu công khai. 20 lỗi còn lại lấy từ dữ liệu của chúng tôi, để có những loại lỗi mà hai bộ kia thiếu. Repo nào có trong dữ liệu của chúng tôi thì được thử bằng mô hình chưa từng học từ repo đó.
- **Claude:** mọi cách đều dùng Claude Opus 5.5, chỉ được đọc code. Lời hướng dẫn là bản cũ hơn của bot. Bản hiện tại còn yêu cầu viết bản sửa có thể áp dụng ngay.
- **Tìm theo từ khóa:** đây là một trong hai cách tốt nhất của LogDx-CI.
- **Chấm điểm:** Claude Opus 5.5 cũng là bên chấm, dựa trên nguyên nhân đã biết. Các câu trả lời được xáo thứ tự và không ghi tên cách làm. Không có người kiểm tra lại từng điểm chấm.
- **Token, chi phí và thời gian:** là trung bình cho mỗi lỗi. Token là token đầu vào, chi phí tính theo giá API, thời gian chỉ tính bước chạy Claude.

## Những gì bot chưa làm được

- Không hỗ trợ ngôn ngữ ngoài Java và Kotlin, hay công cụ build ngoài Maven và Gradle.
- Nguyên nhân và bản sửa do AI viết ra, có thể sai kể cả khi bản sửa đã chạy qua.
