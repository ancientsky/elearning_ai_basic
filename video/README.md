# 課程影片

每部影片由一個場景檔產生：`modules/moduleN.js` 寫旁白與畫面，`build.py` 合成語音、逐格截圖，再用 ffmpeg 輸出 MP4。改一句話或一個數字，重跑一次即可，不需要錄音或剪輯。

| 檔案 | 用途 |
|------|------|
| `modules/KEY.js` | 各模組的旁白與畫面。`cues` 是旁白，`data-in="1"` 表示第 1 句開始時出現（從 0 起算） |
| `engine.css`、`engine.js`、`engine.html` | 1920×1080 舞台、動態、字幕與版面檢查 |
| `tts.py` | 語音合成、台灣讀音修正（`TW`）、英文讀音（`EN`）、人物聲音（`VOICES`） |
| `modules/en/`、`modules/ja/` | 英文、日文版場景檔。`who` 沿用中文代號，畫面稱呼寫在 `label` |
| `output/` | 成品：`.mp4`、封面 `.jpg`、字幕 `.srt`（上傳影音平台時使用，影片本身已有字幕） |

## 重新產生

需要 [uv](https://docs.astral.sh/uv/)、Node.js 與 Playwright（含 Chromium）、ffmpeg、Noto Sans CJK TC 或微軟正黑體。

代號為 `module0` 至 `module5`（基礎班）、`mid1` 至 `mid6`（中階班）、`adv1` 至 `adv6`（進階班），英日文加上語言，例如 `en/module1`、`ja/mid3`。

英文與日文使用 [Kokoro-82M v1.0](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0)，另下載 `kokoro-v1.0.onnx` 與 `voices-v1.0.bin` 放進同一資料夾。

中文語音模型為 [Kokoro-82M v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh)（Apache-2.0），在本機執行，稿子不會送到外部服務。從 [kokoro-onnx 的發布頁](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1)下載 `kokoro-v1.1-zh.onnx` 與 `voices-v1.1-zh.bin`，連同模型頁的 `config.json` 放進 `video/.model/`。

```bash
cd video && uv run build.py module1 --stills   # 預覽畫面與版面檢查，不合成語音
```

```bash
cd video && uv run build.py module1 --read     # 列出注音，檢查破音字
```

```bash
cd video && uv run build.py module1            # 輸出影片，每部約 3 分鐘
```

```bash
cd video && uv run build.py --script           # 更新文字稿（docs/ 與各模組頁）
```

人物對話用 `who` 選聲音；畫面上的稱呼和聲音名稱不同時，加 `label`。

讀音不對時，先改寫句子；避不開就在該句加 `tts: '同音字版本'`，字幕仍顯示 `say`。 日文若出現「音素不在模型字表」的錯誤，把該符號加進 `tts.py` 的 `JA_PALATAL`。
