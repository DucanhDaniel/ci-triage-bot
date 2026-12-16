---
sidebar_label: Độ chính xác và giới hạn
---

# Độ chính xác và giới hạn

## Trên những repo chưa từng thấy

Mô hình học từ log của 278 repo mã nguồn mở. Dữ liệu được chia thành 5 phần theo repo. Mỗi lần, mô hình học trên các phần còn lại và được chấm trên phần chưa từng thấy.

| Lần thử | 1 | 2 | 3 | 4 | 5 | Trung bình |
|---|---|---|---|---|---|---|
| Macro-F1 theo loại lỗi | 0,80 | 0,81 | 0,80 | 0,84 | 0,68 | **0,79** |

Macro-F1 là điểm trung bình giữa các loại lỗi, mỗi loại có trọng số như nhau. Tối đa là 1. Bản phát hành dùng mô hình của lần thử thứ 4.

## Con số này chưa nói hết

**Đáp án do bộ quy tắc tạo ra.** Điểm ở trên đo mức độ mô hình khớp với một bộ quy tắc dò dấu hiệu trong log, nên những log có dấu hiệu rõ ràng chiếm phần lớn.

**Với log lạ, kết quả kém hơn nhiều.** Trên 73 lần chạy mà bộ quy tắc không nhận ra và được người gán nhãn, mô hình đúng khoảng **4 trên 10** lần.

Vì vậy, hãy chú ý kết luận *chưa đủ tin cậy* trong bình luận.

## Những gì bot chưa làm được

- Không hỗ trợ ngôn ngữ ngoài Java và Kotlin, hay công cụ build ngoài Maven và Gradle.
- Không nhận ra test chập chờn và lỗi phá vỡ tương thích API.
- Không phân tích lần chạy do push kích hoạt.
- Khi nhiều job cùng lỗi, bot đưa ra một loại lỗi chung và chỉ đọc log của tối đa 2 job.
- Nguyên nhân và bản sửa do AI viết ra, có thể sai kể cả khi bản sửa đã chạy qua.

## Phần Claude

Chưa có số đo độ chính xác cho phần tìm nguyên nhân trong bản phát hành này. Hãy xem nó như gợi ý để bắt đầu, và đọc kỹ trước khi áp dụng.
