# Phát hành (dành cho người bảo trì)

`src/`, `configs/`, `bundle/` và `tests/` được xuất từ repo đề tài, **đừng sửa trực tiếp ở đây**. README, workflow, `examples/`, `scripts/` và `requirements*.txt` thì sửa ở repo này.

## Lần đầu

1. Tạo repo công khai `ci-triage-bot` và push nhánh `main`.
2. Tạo GitHub Release tên `weights-v1`, đánh dấu pre-release, đính kèm 2 file trong `dist/weights/`.
3. Phát hành phiên bản đầu như bên dưới.

## Mỗi phiên bản

1. Ở repo đề tài: `python -m project3.demo.release`, rồi xem `git diff` ở repo này.
2. Commit và push. Chờ workflow **Test** xanh.
3. Gắn tag: `git tag v1.0.1 && git push origin v1.0.1`.

Workflow **Release** chạy test, tải weight (kiểm tra sha256), chạy mô hình thật trên một run mẫu, tạo GitHub Release rồi chuyển tag `v1` sang bản mới. Nếu một bước lỗi, `v1` giữ nguyên.

Thay đổi buộc người dùng sửa file của họ (đổi tên secret, thêm quyền) thì tăng số đầu: `v2.0.0`.

## Đổi weight

1. Cập nhật đường dẫn trong `WEIGHTS` của `src/project3/demo/release.py` ở repo đề tài.
2. Chạy `python -m project3.demo.release --weights-tag weights-v2`.
3. Tạo release `weights-v2` với 2 file mới **trước khi** gắn tag phiên bản. Giữ lại `weights-v1` cho những repo đang cố định bản cũ.
