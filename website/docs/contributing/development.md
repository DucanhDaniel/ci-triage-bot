---
sidebar_label: Phát triển
---

# Phát triển

Mọi góp ý đều được chào đón qua [issue](https://github.com/DucanhDaniel/ci-triage-bot/issues) và pull request.

## Cấu trúc repo

| Thư mục | Nội dung | Sửa ở đâu |
|---|---|---|
| `.github/workflows/` | `triage.yml` và `fix.yml` là phần repo khác gọi tới | Repo này |
| `examples/` | File mẫu cho người dùng | Repo này |
| `scripts/` | Tải mô hình, thử mô hình trước khi phát hành | Repo này |
| `website/` | Trang tài liệu này | Repo này |
| `src/`, `configs/`, `bundle/`, `tests/` | Code và cấu hình của bot | [Repo đề tài](https://github.com/DucanhDaniel/Hierachical_Contrastive_Learning_in_CICD_prediction), rồi xuất sang đây |

Nếu pull request của bạn sửa `src/`, người bảo trì sẽ đưa thay đổi về repo đề tài để lần xuất sau không ghi đè.

## Chạy test

Cần Python 3.12. Test không tải mô hình và không gọi mạng.

```bash
pip install -r requirements.txt pytest
PYTHONPATH=src python -m pytest -q
```

## Sửa tài liệu

Cần Node.js 20 trở lên.

```bash
cd website
npm ci
npm start
```

Mỗi trang có link **Sửa trang này** ở cuối. Trang web tự cập nhật khi thay đổi vào nhánh `main`.
