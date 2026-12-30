# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = ["kokoro-onnx>=0.4.8", "misaki[zh,ja]", "opencc-python-reimplemented", "soundfile", "numpy"]
# ///
"""產生課程影片。

    python build.py module1 --stills     # 快速預覽：各場景截圖與版面檢查，不合成語音
    python build.py module1 --read       # 列出每句的注音，檢查破音字
    python build.py module1              # 完整輸出 output/module1.mp4 與 .srt
    python build.py en/module1           # 英文版；日文為 ja/module1，中階班為 mid1、en/mid1
    python build.py --script             # 由 modules/*.js 更新 docs/影片腳本.md 與各模組頁的文字稿
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import tts

HERE = Path(__file__).parent
OUT = HERE / "output"
WORK = tts.CACHE
BASE = [f"module{i}" for i in range(6)] + [f"{c}{i}" for c in ("mid", "adv") for i in range(1, 7)]
MODULES = [p + m for p in ("", "en/", "ja/") for m in BASE if (HERE / "modules" / f"{p}{m}.js").exists()]
LEAD, GAP, HOLD = 0.7, 0.38, 0.75      # 場景開頭、句間、場景結尾的停頓（秒）
CAP_MAX = 25                           # 單行字幕最多字數


def node(*args: str) -> str:
    r = subprocess.run(["node", str(HERE / "render.js"), *args], capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr)
    return r.stdout


def lang_of(mod: str) -> str:
    return mod.split("/")[0] if "/" in mod else "zh"


def en_chunks(text: str, most: int = 72) -> list[str]:
    """英文字幕：長句切成長度相近的幾段，優先在標點或連接詞前斷開。"""
    out = []
    for sent in re.findall(r'.+?(?:[.?!]["\u201d]?(?= [A-Z"\u201c0-9])|$)', text):
        sent = sent.strip()
        while len(sent) > most:
            n = -(-len(sent) // most)
            goal = len(sent) / n
            spots = [m.start() for m in re.finditer(" ", sent) if m.start() <= most]
            cost = lambda i: abs(i - goal) - (14 if sent[i - 1] in ",;:" else 0) - (6 if re.match(r" (and|or|but|so|because|which|that|when|if|then|to|in|on|for|with|from) ", sent[i:]) else 0)
            i = min(spots, key=cost)
            out.append(sent[:i])
            sent = sent[i + 1:]
        if sent:
            out.append(sent)
    return [re.sub(r"[,;:]$", "", x) for x in out]


def width(s: str) -> float:
    return sum(0.55 if c.isascii() else 1 for c in s)


def chunks(text: str, lang: str = "zh") -> list[str]:
    """依標點切成單行字幕。引號不拆開標點，行尾不留逗號與句號。"""
    if lang == "en":
        return en_chunks(text)
    out: list[str] = []
    for sent in re.findall(r".*?(?:[。？！；](?:[」』）])?|$)", text):
        parts = [p for p in re.split(r"(?<=[，：、])(?![」』）])" if lang == "ja" else r"(?<=[，：])(?![」』）])", sent) if p.strip()]
        if not parts:
            continue
        # 同一句內切得愈平均愈好，避免只剩兩三個字自成一行
        n = len(parts)
        best: list[tuple[float, list[str]]] = [(0, [])] + [(1e9, [])] * n
        for j in range(1, n + 1):
            for i in range(j):
                s = "".join(parts[i:j])
                over = max(0, width(s) - CAP_MAX)
                cost = best[i][0] + 90 + over * 400 + (CAP_MAX - min(width(s), CAP_MAX)) ** 2 * 0.6
                if cost < best[j][0]:
                    best[j] = (cost, best[i][1] + [s])
        out += best[n][1]
    return [re.sub(r"[，。；：、]$", "", x.strip()) for x in out]


def timeline(mod: str, draft: bool) -> dict:
    spec, lang = json.loads(node("dump", mod)), lang_of(mod)
    t, cid = 0.0, 0
    tl = {"title": spec["title"], "scenes": [], "captions": [], "audio": []}
    for i, sc in enumerate(spec["scenes"]):
        s = {"start": t, "cues": []}
        t += LEAD if i else 0.5
        for c in sc["cues"]:
            who = c.get("who", "旁白")
            if who not in tts.VOICES:
                sys.exit(f"{mod} 場景 {i}：沒有「{who}」這個聲音，可用：{list(tts.VOICES)}")
            if draft:
                f, d = None, tts.estimate(c.get("tts", c["say"]), lang)
            else:
                f, d = tts.synth(c.get("tts", c["say"]), who, lang)
            s["cues"].append({"start": t, "end": t + d})
            if f:
                tl["audio"].append([str(f), t])
            caps = chunks(c["say"], lang)
            w = [width(x) + 1 for x in caps]
            a = t
            for x, k in zip(caps, w):
                e = a + d * k / sum(w)
                tl["captions"].append({"id": cid, "start": a, "end": e + 0.02, "text": x,
                                       **({"who": c.get("label", who)} if who != "旁白" else {})})
                if width(x) > (42 if lang == "en" else CAP_MAX + 6):
                    print(f"  字幕過長（場景 {i}）：{x}")
                cid += 1
                a = e
            tl["captions"][-1]["end"] = t + d + 0.25
            t += d + c.get("gap", GAP)
        t += sc.get("hold", HOLD)
        s["end"] = t
        tl["scenes"].append(s)
    tl["duration"] = t + 0.6
    return tl


def srt(tl: dict) -> str:
    def ts(x: float) -> str:
        ms = round(x * 1000)
        return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"
    return "\n".join(f"{i}\n{ts(c['start'])} --> {ts(c['end'] - 0.02)}\n{(c['who'] + (': ' if c['text'].isascii() else '：')) if 'who' in c else ''}{c['text']}\n"
                     for i, c in enumerate(tl["captions"], 1))


def mix(tl: dict, dest: Path) -> None:
    import numpy as np
    import soundfile as sf
    sr = 24000
    buf = np.zeros(int(tl["duration"] * sr) + sr, dtype="float32")
    for f, t in tl["audio"]:
        a, r = sf.read(f, dtype="float32")
        assert r == sr
        i = int(t * sr)
        buf[i:i + len(a)] += a
    sf.write(dest, buf[: int(tl["duration"] * sr)], sr)


def build(mod: str) -> None:
    tl = timeline(mod, draft=False)
    d = WORK / mod
    if (d / "tl.json").exists() and (d / "tl.json").read_text() == json.dumps(tl, ensure_ascii=False) and "--encode" in sys.argv:
        return encode(mod, tl, d)                 # 只重新編碼，沿用已截的畫面
    shutil.rmtree(d, ignore_errors=True)
    d.mkdir(parents=True)
    (d / "tl.json").write_text(json.dumps(tl, ensure_ascii=False))
    mix(tl, d / "voice.wav")
    print(node("frames", mod, str(d / "tl.json"), str(d)).strip())
    encode(mod, tl, d)


def encode(mod: str, tl: dict, d: Path) -> None:
    (OUT / mod).parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-i", str(d / "frames.txt"), "-i", str(d / "voice.wav"),
                    "-vf", "fps=25,scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p",
                    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-c:v", "libx264", "-preset", "medium", "-tune", "stillimage", "-crf", "25", "-g", "250",
                    "-af", "loudnorm=I=-17:TP=-2:LRA=11", "-ar", "44100", "-c:a", "aac", "-b:a", "80k", "-ac", "1",
                    "-metadata", f"title={tl['title']}", "-movflags", "+faststart", "-t", f"{tl['duration']:.2f}", str(d / "out.mp4")], check=True)
    shutil.move(d / "out.mp4", OUT / f"{mod}.mp4")          # 編碼完才放進 output，避免留下半成品
    (OUT / f"{mod}.srt").write_text(srt(tl), encoding="utf-8")
    # 封面圖：第一個場景結束時的畫面，去掉字幕區後補滿
    t, last = tl["scenes"][0]["end"] - 0.3, None
    for name, dur in re.findall(r"file '(.+?)'\nduration ([\d.]+)", (d / "frames.txt").read_text()):
        last, t = name, t - float(dur)
        if t <= 0:
            break
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(d / last), "-vf",
                    "format=rgb24,crop=1920:942:0:0,pad=1920:1080:0:69:color=0x17566b,scale=1280:-1", "-q:v", "3", str(OUT / f"{mod}.jpg")], check=True)
    print(f"{mod}.mp4  {tl['duration'] / 60:.1f} 分鐘  {(OUT / f'{mod}.mp4').stat().st_size / 1e6:.1f} MB")


PAGE = {"module": "modules/module", "mid": "intermediate/module", "adv": "advanced/module"}
META = {
    "zh": ("{m} 分 {s:02} 秒，有字幕。旁白為 AI 語音合成", "影片腳本.md", "# 課程影片腳本", "場景"),
    "en": ("{m} min {s:02} s, captioned. Narration is AI-generated speech", "影片腳本.en.md", "# Video scripts", "Scene"),
    "ja": ("{m}分{s:02}秒、字幕付き。ナレーションはAI音声合成", "影片腳本.ja.md", "# 動画スクリプト", "シーン"),
}


def script() -> None:
    for lang, (meta, doc, title, scene) in META.items():
        md = [title, "", "> 由 `video/build.py --script` 從 `video/modules/` 產生，請勿直接修改本檔。", ""]
        for m in [x for x in MODULES if lang_of(x) == lang]:
            spec = json.loads(node("dump", m))
            md += [f"## {spec['title']}", ""]
            paras = []
            join = " " if lang == "en" else ""
            for i, sc in enumerate(spec["scenes"], 1):
                buf: list[str] = []
                md += [f"**{scene} {i}**", ""]
                for c in sc["cues"]:                       # 人物對話獨立成段
                    who = c.get("label", c.get("who"))
                    md.append(f"- {(f'({who}) ' if lang == 'en' else f'（{who}）') if who else ''}{c['say']}")
                    if who:
                        paras += [join.join(buf), f"<strong>{who}</strong>{'&emsp;' if lang == 'en' else '　'}{c['say']}"]
                        buf = []
                    else:
                        buf.append(c["say"])
                paras.append(join.join(buf))
                md.append("")
            kind, num = re.match(r"(?:\w\w/)?(module|mid|adv)(\d)", m).groups()
            page = HERE.parent / ("" if lang == "zh" else lang) / f"{PAGE[kind]}{num}.html"
            html = page.read_text(encoding="utf-8")
            body = "".join(f"<p>{x}</p>\n" for x in paras if x)
            html = re.sub(r"<!-- transcript -->.*?<!-- /transcript -->", lambda _: f"<!-- transcript -->\n{body}<!-- /transcript -->", html, flags=re.S)
            srt_file = OUT / f"{m}.srt"
            if srt_file.exists():
                _, mi, sec = re.findall(r"--> (\d+):(\d+):(\d+)", srt_file.read_text(encoding="utf-8"))[-1]
                html = re.sub(r"(data-video-meta>)[^<]*", lambda k: k[1] + meta.format(m=int(mi), s=int(sec)), html)
            page.write_text(html, encoding="utf-8")
        (HERE.parent / "docs" / doc).write_text("\n".join(md), encoding="utf-8")


def main() -> None:
    flags = {a for a in sys.argv[1:] if a.startswith("--")}
    if flags - {"--read", "--stills", "--script"}:
        sys.exit("用法：build.py [--read|--stills|--script] [KEY …]；不給 KEY 代表全部重做")
    mods = [a for a in sys.argv[1:] if not a.startswith("--")] or MODULES
    if "--script" in flags:
        return script()
    for m in mods:
        if "--read" in flags:
            for i, sc in enumerate(json.loads(node("dump", m))["scenes"]):
                for c in sc["cues"]:
                    print(i, c["say"], "\n    ", tts.phonemes(c.get("tts", c["say"]), lang_of(m)))
        elif "--stills" in flags:
            tl = timeline(m, draft=True)
            WORK.mkdir(parents=True, exist_ok=True)
            f = WORK / f"{m.replace('/', '-')}.draft.json"
            f.write_text(json.dumps(tl, ensure_ascii=False))
            print(node("stills", m, str(f), str(WORK / "stills")).strip())
            print(f"{m}: {len(tl['scenes'])} 個場景，估計 {tl['duration'] / 60:.1f} 分鐘。截圖在 {WORK / 'stills'}")
        else:
            build(m)


if __name__ == "__main__":
    main()
