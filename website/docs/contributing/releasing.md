---
sidebar_label: Phát hành
---

# Phát hành phiên bản mới

Dành cho người bảo trì.

1. Ở repo đề tài, chạy `python -m project3.demo.release`, rồi xem `git diff` ở repo này.
2. Commit, push và chờ workflow **Test** xanh.
3. Gắn tag:

   ```bash
   git tag v1.0.1
   git push origin v1.0.1
   ```

Workflow **Release** chạy test, tải mô hình và kiểm tra sha256, chạy mô hình trên một log mẫu, tạo GitHub Release, rồi chuyển tag `v1` sang bản mới. Nếu một bước lỗi, `v1` giữ nguyên.

## Đánh số

| Thay đổi | Ví dụ |
|---|---|
| Sửa lỗi | `v1.0.1` |
| Thêm tính năng, người dùng không phải sửa gì | `v1.1.0` |
| Người dùng phải sửa file của họ, như đổi tên secret hoặc thêm quyền | `v2.0.0` |

## Đổi mô hình

File mô hình nằm ở release riêng, như `weights-v1`.

1. Cập nhật đường dẫn trong `src/project3/demo/release.py` ở repo đề tài.
2. Chạy `python -m project3.demo.release --weights-tag weights-v2`.
3. Tạo release `weights-v2`, đánh dấu pre-release, đính kèm 2 file trong `dist/weights/`.
4. Phát hành phiên bản như trên. Giữ lại `weights-v1` cho những repo đang cố định bản cũ.
