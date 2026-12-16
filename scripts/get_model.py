"""Tải weight (GitHub Release của repo bot, kiểm tra sha256) và UniXcoder (Hugging Face, đúng phiên bản) vào một thư mục.

    python scripts/get_model.py --repo OWNER/ci-triage-bot --out model
"""
import argparse
import hashlib
import json
import shutil
import time
import urllib.request
from pathlib import Path

ENCODER_FILES = ["config.json", "merges.txt", "pytorch_model.bin", "special_tokens_map.json", "tokenizer_config.json",
                 "vocab.json"]


def fetch(url: str, dst: Path, sha256: str = "") -> None:
    dst.parent.mkdir(parents=True, exist_ok=True)
    for k in range(4):
        try:
            with urllib.request.urlopen(url, timeout=120) as r, open(dst, "wb") as f:
                shutil.copyfileobj(r, f, 1 << 20)
            break
        except OSError as e:
            if k == 3:
                raise SystemExit(f"không tải được {url}: {e}")
            time.sleep(5 * (k + 1))
    if sha256:
        with open(dst, "rb") as f:
            got = hashlib.file_digest(f, "sha256").hexdigest()
        if got != sha256:
            raise SystemExit(f"{dst.name}: sai sha256 ({got})")
    print(f"{dst.name}: {dst.stat().st_size / 1e6:.1f} MB", flush=True)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", required=True, help="repo chứa release weight")
    ap.add_argument("--out", type=Path, default=Path("model"))
    a = ap.parse_args()
    m = json.loads((Path(__file__).resolve().parents[1] / "bundle" / "model.json").read_text(encoding="utf-8"))
    for name, digest in m["sha256"].items():
        fetch(f"https://github.com/{a.repo}/releases/download/{m['release']}/{name}", a.out / name, digest)
    e = m["encoder"]
    for name in ENCODER_FILES:
        fetch(f"https://huggingface.co/{e['repo']}/resolve/{e['revision']}/{name}", a.out / "encoder" / name)


if __name__ == "__main__":
    main()
