"""Thử mô hình thật trên một run mẫu trước khi phát hành (chạy trong GitHub Actions, cần thư mục model/).

    PYTHONPATH=src P3_ENCODER=model/encoder python scripts/smoke.py
"""
import json
import sys
from pathlib import Path

from project3.demo.predict import Predictor

rec = json.loads(Path("tests/sample_run.json").read_text(encoding="utf-8"))
p = Predictor(Path("bundle"), "model/classifier.pt", device="cpu", cause_weights="model/cause-lines.pt")
o = p.predict(rec, mc=5, per_job=False)
print(o["pred"]["leaf"], round(o["pred"]["p_leaf"], 3), f"{o['seconds']}s")
print("\n".join(x["text"][:200] for x in o["cause_lines"]))
# kết quả của chính mô hình này trên run mẫu lúc đánh giá (Kaggle): lá `compile`, dòng nhiều điểm nhất là lỗi TS1192
if o["pred"]["leaf"] != "compile" or "error TS1192" not in o["lines"][0]["text"]:
    sys.exit("kết quả khác lúc đánh giá: kiểm tra weight, phiên bản thư viện")
