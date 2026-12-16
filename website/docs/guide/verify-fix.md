---
sidebar_label: Chạy thử bản sửa
---

# Chạy thử bản sửa

Khi Claude đề xuất một bản sửa, bot áp bản sửa vào một bản sao của code rồi chạy lại đúng bước CI đã lỗi. Kết quả được điền vào bình luận, thường sau phần phân tích vài phút. Tính năng này tự bật cùng [Claude](claude.md).

## Kết quả

| Ký hiệu | Ý nghĩa |
|---|---|
| ✅ chạy qua | Bước bị lỗi đã qua với bản sửa, file test giữ nguyên bản gốc. |
| ❌ chưa qua | Bước vẫn lỗi. Bình luận ghi rõ do test, do biên dịch hay lý do khác. |
| ⚠️ không kết luận được | Không tải được thư viện, thiếu công cụ, hoặc quá 12 phút. |

Kết quả ✅ chỉ nói rằng bước đó đã qua. Bạn vẫn cần đọc thay đổi trước khi áp dụng.

### Khi Claude cho rằng test đã lỗi thời

Bot chạy test đã sửa hai lần. Test phải **đạt** trên code của PR và **lỗi** trên code trước PR. Nếu test đạt cả hai lần, nó không còn phân biệt được hành vi cũ và mới, nên bot khuyên không áp dụng.

## Khi nào bot không chạy thử

Bot chỉ chạy khi chắc chắn về lệnh và môi trường. Nếu không, bình luận ghi *Không chạy thử bản sửa* kèm lý do:

| Lý do | Giải thích |
|---|---|
| không tìm thấy bước lỗi trong file workflow | Ví dụ bước nằm trong một reusable workflow khác. |
| bước … là một action, không phải lệnh | Bước dùng `uses:` thay vì `run:`. |
| lệnh của bước lỗi dùng biến hoặc secret của GitHub Actions | Lệnh, thư mục hoặc biến môi trường có `${{ … }}`. |
| chỉ chạy thử được job Ubuntu | Job chạy trên Windows, macOS hoặc máy riêng. |
| job dùng container hoặc service riêng | Job khai báo `container:` hoặc `services:`. |
| phiên bản Java khai báo ngoài file workflow | Dùng `java-version-file`, nên bot không biết phiên bản. |
| nhiều job lỗi với lệnh hoặc phiên bản Java khác nhau | Không rõ nên chạy lại lệnh nào. |
| repo riêng tư | Job chạy thử không có token nên không tải được code. |

## Môi trường chạy

Bot dùng image Docker `maven:3.9-eclipse-temurin-<phiên bản Java>`. Repo Gradle cần có Gradle Wrapper (`./gradlew`). Job này không có secret và không có quyền nào với repo. Xem [Quyền và an toàn](../security.md).
