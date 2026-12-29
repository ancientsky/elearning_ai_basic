# /// script
# requires-python = ">=3.10"
# dependencies = ["python-pptx>=1.0"]
# ///
"""產生全部投影片：cd slides && uv run generate_all.py [模組編號 ...]

PPTX 寫入 output/，找得到 LibreOffice（soffice）時一併轉成 output/pdf/。
"""
import importlib
import os
import shutil
import subprocess
import sys

for n in sys.argv[1:] or "012345":
    f = importlib.import_module(f"generate_module{n}").build()
    office = os.environ.get("SOFFICE") or shutil.which("soffice")
    if office:
        subprocess.run([*office.split(), "--headless", "--convert-to", "pdf", "--outdir", str(f.parent / "pdf"), str(f.parent / "pdf" / f.name)],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    (f.parent / "pdf" / f.name).unlink()
