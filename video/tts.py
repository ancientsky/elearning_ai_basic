"""旁白語音：在本機以 CPU 合成。中文用 Kokoro-82M v1.1-zh，英文與日文用 Kokoro-82M v1.0（皆為 Apache-2.0）。

文字先轉成簡體供斷詞與注音，再以同音字換成台灣讀音。字幕仍使用原本的繁體文字。
"""
from __future__ import annotations

import functools
import hashlib
import os
import re
from pathlib import Path

MODEL_DIR = Path(os.environ.get("KOKORO_DIR", Path(__file__).parent / ".model"))
CACHE = Path(os.environ.get("TTS_CACHE", Path(__file__).parent / ".cache"))

# 說話者：旁白固定一位，劇中人物用其他聲音
VOICES = {
    "旁白": ("zf_001", 1.0),
    "組長": ("zm_010", 1.0),
    "同事": ("zf_042", 1.08),
    "記者": ("zf_078", 1.12),
    "來電": ("zm_031", 1.08),
}

# 英文、日文的聲音。who 仍用中文名稱當代號，畫面上的稱呼寫在 label
VOICES_L10N = {
    "en": {"旁白": ("af_heart", 1.0), "組長": ("am_michael", 1.0), "同事": ("af_bella", 1.05), "記者": ("af_sarah", 1.1), "來電": ("am_fenrir", 1.05)},
    "ja": {"旁白": ("jf_alpha", 1.0), "組長": ("jm_kumo", 1.0), "同事": ("jf_tebukuro", 1.05), "記者": ("jf_gongitsune", 1.1), "來電": ("jm_kumo", 1.1)},
}
MONTHS = "January February March April May June July August September October November December".split()

# 台灣讀音（以同音字代換；左為簡體）
TW = [
    ("垃圾", "乐色"), ("研究", "研就"), ("究", "就"), ("危", "维"), ("微", "维"), ("企", "气"),
    ("识", "是"), ("质", "直"), ("期", "其"), ("息", "习"), ("惜", "习"), ("综合", "纵合"), ("综", "纵"),
    ("档", "党"), ("击", "集"), ("暂", "站"), ("亚", "讶"), ("署", "鼠"), ("播", "簸"),
    # 破音字與斷詞錯誤
    ("哪一行", "哪一航"), ("那一行", "那一航"), ("每一行", "每一航"), ("还没收", "还梅收"), 
]
# 英文讀音（Kokoro 音標）。未列出的全大寫縮寫逐字母念
EN = {
    "AI": "ˌAˈI", "Excel": "ɪksˈɛl", "Email": "ˈimˌAl", "Prompt": "pɹˈɑmpt", "Gemini": "ʤˈɛmənˌI",
    "Notebook": "nˈOtbˌʊk", "Copilot": "kˈOpˌIlət", "Microsoft": "mˈIkɹəsˌɔft", "Claude": "klˈɔd",
    "ChatGPT": "ʧˈæt ʤˌipˌitˈi", "Deloitte": "dəlˈYt", "OK": "ˌOkˈA", "OpenAI": "ˈOpᵊn ˌAˈI",
}
LETTER = dict(A="ˈA", B="bˈi", C="sˈi", D="dˈi", E="ˈi", F="ˈɛf", G="ʤˈi", H="ˈAʧ", I="ˈI", J="ʤˈA",
              K="kˈA", L="ˈɛl", M="ˈɛm", N="ˈɛn", O="ˈO", P="pˈi", Q="kjˈu", R="ˈɑɹ", S="ˈɛs", T="tˈi",
              U="jˈu", V="vˈi", W="dˈʌbəljˌu", X="ˈɛks", Y="wˈI", Z="zˈi")
DIGIT = dict(zip("0123456789", "零一二三四五六七八九"))


def _en(word: str) -> str:
    parts = []
    for w in word.split():
        if w in EN:
            parts.append(EN[w])
        elif w.isupper():
            parts.append(" ".join(LETTER[c] for c in w if c in LETTER))
        else:
            raise ValueError(f"英文「{w}」沒有讀音，請加進 tts.py 的 EN，或在 cue 用 tts 改寫")
    return " ".join(parts)


@functools.lru_cache
def _g2p():
    from misaki import zh
    from opencc import OpenCC
    return zh.ZHG2P(version="1.1", en_callable=_en), OpenCC("t2s")


def _english(text: str) -> str:
    """日期與時間改成口語，其餘交給模型自己的斷詞。"""
    t = re.sub(r"\b(\d{1,2})/(\d{1,2})\b", lambda m: f"{MONTHS[int(m[1]) - 1]} {int(m[2])}" if 1 <= int(m[1]) <= 12 else m[0], text)
    t = re.sub(r"\b(\d{1,2}):(\d{2})\b", lambda m: f"{(int(m[1]) - 1) % 12 + 1}{'' if m[2] == '00' else ':' + m[2]} {'a.m.' if int(m[1]) < 12 else 'p.m.'}", t)
    return re.sub(r"\b1922\b", "one nine two two", t)


@functools.lru_cache
def _ja():
    from misaki import ja
    return ja.JAG2P(version="pyopenjtalk")


JA_READ = [("青嶼", "せいしょ"), ("松崗", "しょうこう"), ("南湾", "なんわん"), ("県市", "けんし"), ("署内", "しょない"), ("当署", "とうしょ")]      # 地名與易誤讀的詞


# 拗音在 misaki 用單一符號（例：りょ＝ᶉo），模型字表沒有，會整個被略過，改寫成兩個符號
JA_PALATAL = {"ᶄ": "kʲ", "ᶃ": "ɡʲ", "ᶀ": "bʲ", "ᶈ": "pʲ", "ᶆ": "mʲ", "ᶉ": "rj"}


def _japanese(text: str) -> str:
    for a, b in JA_READ:
        text = text.replace(a, b)
    t = re.sub(r"\b1922\b|(?<!\d)1922(?!\d)", "いちきゅうにいにい", text)
    t = re.sub(r"(\d{1,2})/(\d{1,2})", r"\1月\2日", t)
    t = re.sub(r"(\d{1,2}):00", r"\1時", t)
    t = re.sub(r"(\d{1,2}):0?(\d{1,2})", r"\1時\2分", t)
    r = _ja()(t)[0]
    r = r[: len(r) // 2].replace("g", "ɡ")      # 後半是音高標記，模型不使用
    for a, b in JA_PALATAL.items():
        r = r.replace(a, b)
    return r


def phonemes(text: str, lang: str = "zh") -> str:
    if lang != "zh":
        return _english(text) if lang == "en" else _japanese(text)
    g2p, cc = _g2p()
    t = re.sub(r"(\d{4})(?= ?年)", lambda m: "".join(DIGIT[c] for c in m[1]), text)
    t = re.sub(r"\b1922\b", "一九二二", t)
    t = re.sub(r"(\d{1,2}):00", r"\1 點", t)
    t = re.sub(r"(\d{1,2}):(\d{2})", r"\1 點 \2 分", t)
    t = re.sub(r"(\d{1,2})/(\d{1,2})", r"\1 月 \2 日", t)
    t = re.sub(r"(?<!顯)(?<!名)著(?![名作手稱])", "着", t)
    t = cc.convert(t)
    for a, b in TW:
        t = t.replace(a, b)
    ph = g2p(t)[0]
    return ph.replace("❓", "")


@functools.lru_cache
def _model(lang: str = "zh"):
    from kokoro_onnx import Kokoro
    if lang != "zh":
        return Kokoro(str(MODEL_DIR / "kokoro-v1.0.onnx"), str(MODEL_DIR / "voices-v1.0.bin"))
    return Kokoro(str(MODEL_DIR / "kokoro-v1.1-zh.onnx"), str(MODEL_DIR / "voices-v1.1-zh.bin"),
                  vocab_config=str(MODEL_DIR / "config.json"))


def synth(text: str, who: str = "旁白", lang: str = "zh") -> tuple[Path, float]:
    """合成一句，回傳 wav 路徑與秒數。相同內容會使用快取。"""
    import numpy as np
    import soundfile as sf
    voice, speed = (VOICES if lang == "zh" else VOICES_L10N[lang])[who]
    ph = phonemes(text, lang)
    CACHE.mkdir(parents=True, exist_ok=True)
    f = CACHE / (hashlib.sha1(f"{ph}|{voice}|{speed}|2".encode()).hexdigest()[:16] + ".wav")
    if not f.exists():
        if lang != "en" and (miss := set(ph) - set(_model("zh" if lang == "zh" else "en").tokenizer.vocab)):
            raise ValueError(f"音素 {miss} 不在模型字表，合成時會被略過：{text}")
        a, sr = (_model("en").create(ph, voice=voice, speed=speed, lang="en-us") if lang == "en"
                 else _model("zh" if lang == "zh" else "en").create(ph, voice=voice, speed=speed, is_phonemes=True))
        loud = np.where(np.abs(a) > 0.01)[0]                       # 去頭尾靜音
        a = a[max(0, loud[0] - 600): loud[-1] + 1800]
        rms = np.sqrt((a[np.abs(a) > 0.01] ** 2).mean())           # 各聲音音量一致
        a = np.clip(a * (0.11 / rms), -0.95, 0.95)
        sf.write(f, a, sr)
    return f, sf.info(f).duration


def estimate(text: str, lang: str = "zh") -> float:
    """不合成時的估計秒數，供預覽使用。"""
    if lang == "en":
        return max(1.0, len(text) * 0.088)
    return max(1.0, len(re.sub(r"[^\w]", "", text)) * (0.215 if lang == "ja" else 0.142) + len(re.findall(r"[，。；：？！]", text)) * 0.15)
