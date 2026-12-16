---
sidebar_label: Giới thiệu
---

# Giới thiệu

Khi CI của một pull request (PR) bị lỗi, bạn thường phải mở log dài hàng nghìn dòng để tìm ra vài dòng quan trọng. CI Triage Bot làm việc đó thay bạn và viết kết quả thành một bình luận trong PR.

Bình luận cho biết:

- **Lỗi thuộc loại nào**, trong [13 loại](reference/error-types.md), ví dụ lỗi biên dịch, unit test lỗi, lỗi mạng.
- **Dòng log nào là căn cứ**.
- **Ai nên xử lý**: tác giả PR, chủ của file, người phụ trách CI hay người trực hạ tầng.

Nếu bạn [thêm token Claude](guide/claude.md), bot còn tìm nguyên nhân trong code, đề xuất cách sửa và chạy thử bản sửa đó.

## Bot phù hợp với repo nào

| | Hỗ trợ |
|---|---|
| Ngôn ngữ | Java, Kotlin (kể cả Android) |
| Công cụ build | Maven, Gradle |
| Nơi chạy CI | GitHub Actions |
| Lần chạy được phân tích | Do pull request kích hoạt và kết thúc với trạng thái lỗi |

Bot không xem những lần chạy do push trực tiếp lên nhánh. Phần khung của bình luận hiện chỉ có tiếng Việt.

## Ví dụ

Hai bình luận dưới đây là thật:

- [Unit test lỗi, có bật Claude](https://github.com/DucanhDaniel/SchoolManager/pull/1#issuecomment-7762214573): bot tìm ra dòng code gây lỗi, đặt gợi ý sửa và chạy thử thành công.
- [Lỗi biên dịch](https://github.com/DucanhDaniel/SchoolManager/pull/2#issuecomment-7762208330): bot chỉ đúng file và dòng gọi một hàm không tồn tại.

## Bước tiếp theo

1. [Cài đặt](installation.mdx) bằng một file.
2. [Thử bot](try-it.md) bằng một PR lỗi cố ý.
