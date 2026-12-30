# /// script
# requires-python = ">=3.10"
# dependencies = ["python-pptx>=1.0"]
# ///
"""產生投影片：cd slides && uv run generate_all.py [代號 ...]

代號例：module1、mid1、adv1、en/module1、ja/mid3。省略時產生全部。
PPTX 寫入 output/（英日文在 output/en、output/ja），找得到 LibreOffice（soffice）時一併轉成 PDF：
中文在 output/pdf/，英日文與 PPTX 同目錄。
"""
import importlib.util
import os
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
ALL = [str(f.relative_to(HERE)).replace("generate_", "")[:-3] for d in ("", "en", "ja") for f in sorted((HERE / d).glob("generate_[am]*[0-9].py"))]

for key in sys.argv[1:] or ALL:
    lang, _, name = key.rpartition("/")
    path = HERE / lang / f"generate_{name}.py"
    spec = importlib.util.spec_from_file_location(f"{lang or 'zh'}_{name}", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    f = mod.build()
    tmp = HERE / "output" / "tmp" / (lang or "zh") / f.name
    office = os.environ.get("SOFFICE") or shutil.which("soffice")
    if office:
        subprocess.run([*office.split(), "--headless", "--convert-to", "pdf", "--outdir", str(f.parent if lang else f.parent / "pdf"), str(tmp)],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    tmp.unlink()
