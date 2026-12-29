# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A static e-learning platform for Taiwan CDC (疾病管制署), "AI 應用課程". Pure HTML/CSS/JavaScript with zero dependencies, no build step for the site, no backend, and no AI calls. Two courses, each in Traditional Chinese (zh-TW, the source language), English and Japanese.

- 基礎班 (`modules/`): the learner is the duty officer for a five-day diarrhoea cluster in 青嶼縣, and reviews AI-generated drafts, minutes, tables and citations.
- 中階班 (`intermediate/`): the learner leads an eight-week pilot that turns weekly cluster-report compilation into an AI workflow, and decides at the end whether to continue.

Each course is one continuous fictional exercise. Earlier results change later scenes.

## Running Locally

```bash
python -m http.server 8000
```
Or open `index.html` directly. Everything must keep working on `file://`, so use plain `<script>` tags, not ES modules or `fetch`.

## Architecture

| File | Role |
|------|------|
| `js/main.js` | Progress, unit navigation (`#uN` hash), tabs, accordions, checklists, copy buttons, recipe search, exam score, certificate. Exposes `window.CDC_Learning` |
| `js/lab.js` | Exercise engine. Mounts every `<section class="lab" data-lab="KIND" data-case="ID">` |
| `js/lab-mid.js` | Extra exercise kinds for 中階班, registered on `CDC_Lab.LABS` |
| `js/cases/m0.js`–`m5.js`, `mid1.js`–`mid6.js` | Exercise content: `window.CASES[ID]`, plus `window.CARRY[ID]` for consequence scenes |
| `js/ui/en.js`, `ja.js` | UI strings, keyed by the Chinese text passed to `T()` |
| `en/`, `ja/` | Translated pages and case files, same paths and names as the Chinese ones |
| `recipes/data/*.json` | Recipe templates; `node tools/build-recipes.js` writes the three recipe pages |
| `css/style.css` | Site-wide styles and `:root` tokens (primary `#17566b`, accent `#c93f17`) |
| `css/lab.css` / `css/home.css` | Exercise components / landing page |

Module pages load `main.js` (after `js/ui/LANG.js` in translations), their case file, `lab.js`, and for 中階班 `lab-mid.js`.

**Languages:** edit the Chinese original first, then the same place in `en/` and `ja/`. New files: `node tools/i18n-scaffold.js FILE`. Always finish with `node tools/check-i18n.js` (structure, IDs, numbers, leftover Chinese, links). UI text in shared scripts must go through `T('…')`. Terms and principles: `docs/多語指南.md`. Progress and results are shared across languages.

`MODULES` in `main.js` holds each module's title and unit count (module0: 3, module1–5: 5, mid1–mid5: 4, mid6: 5). Change it when adding or removing a unit.

**localStorage keys** (all in `STORAGE_KEYS`, cleared by `resetProgress`):
`cdc_learning_progress`, `cdc_lab_results`, `cdc_exam_best`, `cdc_checklist`, `cdc_ai_plan`, `cdc_brief_draft`, `cdc_exam_mid`, `cdc_mid_plan`, and `cdc_quiz_results` (first-version exam; a pass there still counts).

Do not change how `generateCertificateId` builds its input string, or issued certificate IDs will no longer match.

## Exercise Kinds (`data-lab`)

| Kind | What the learner does |
|------|------|
| `calibrate` | Judge statements and state confidence |
| `tokens` | Sample next-token probabilities at different temperatures |
| `hunt` | Flag sentences in a draft that the source does not support |
| `redact` | Generalise or remove fields, trading re-identification risk against usefulness |
| `workbench` | Toggle prompt parts and see what the draft gets wrong |
| `brief` | Write a prompt; keyword rules check it, then compare with an expert version |
| `desk` | Decide how to handle each paragraph of a document |
| `trace` | Match minutes to the transcript |
| `story` | Branching scenario with meters and an after-action review |
| `bench` | Stress-test formulas with bad data |
| `curve` | Read an epi curve, then move the data cut-off date |
| `cite` | Verify citations, spending time per check |
| `agent` | Set agent permissions and run it against an injected email |
| `planner` | Write a one-page working rule |
| `check` | End-of-module questions with per-question feedback |
| `exam` | Final exam, draws 10 of 20 |
| `carry` | Scene that depends on earlier results (`data-carry`) |
| `portfolio` | 中階: pick pilot topics within a budget |
| `retrieval` | 中階: change knowledge-base settings and rerun the same questions |
| `evalset` | 中階: choose which cases to test, see which faults surface |
| `threshold` | 中階: move a review threshold, weigh misses against workload |
| `pipeline` | 中階: assign steps to AI, code or people, add safeguards, replay old batches |
| `logread` | 中階: find the root cause in a run log |
| `drift` | 中階: read daily indicators and decide when to intervene |

## 演習設定 (keep these consistent across all files)

- 青嶼縣聯合運動會 10/17（六）至 10/18（日），812 人，23 所參賽學校
- 10/19 08:00：47 人有症狀。10/19 17:00：63 人有症狀、18 人就醫、2 人住院、無重症或死亡（侵襲率 7.8%）
- 送驗 8 件，10/20 下午得知 6 件諾羅病毒 GII 陽性。10/20 17:00：69 人有症狀
- 依發病日統計，截至 10/22：4、31、28、12、4、2（共 81）。10/23 早上名單 92 列。截至 10/29 共 123
- 跨單位會議：10/21 10:00 與 10/23 14:00。留樣食品 10/23 未檢出
- 供膳人員症狀解除至少 48 小時後復工；酒精對諾羅病毒效果不佳

### 中階班

- 試辦期間 2027/5/3（一）至 6/25（五）共八週，學員是試辦負責人。縣市：青嶼縣、松崗縣、南灣縣
- 基準：每週 60 件、每件約 12 分鐘，共 12 小時；人工錯誤率 4%（50 件中 2 件）；去年漏掉 3 起應追查事件，平均晚 5 天發現
- 成功條件：每週人工（含覆核與維護）不超過 8 小時、欄位錯誤率不高於 4%
- 覆核每件 8 分鐘，每週最多 25 件。門檻 35 分：漏 0、覆核 25 件、正確率 78%；60 分：漏 4、正確率 92%
- 流程最佳解每週 4.75 小時（目標 5）。八週結果：每週 7.5 小時（含維護 2、抽查 1），錯誤率 2.5%，共處理 480 件
- 6/16 晚間供應商自動更新模型。決策會議 6/25 14:00

## Content Conventions

- Adult, professional tone. No emoji, sound effects or congratulation screens
- Distractors must be choices a real colleague might make. Avoid making the correct option the longest one
- Feedback states the consequence, not just right or wrong
- Fictional people, organisations, DOIs and domains only (`.example` domains)
- Regulations and product facts carry a date; re-check them against the original before editing
- Every wide table goes inside `.table-wrap`

## Other Content

- `certificate.html`: unlocked when all modules are complete and the exam is ≥ 80%
- `recipes/prompt-recipes.html`: 151 templates in 12 categories (查核與代理、文書類、資料類、溝通類、其他、疫情應變、防疫衛教、檢疫檢驗、政策法規、國際合作、行政管理、專業研究). Edit `recipes/data/*.json`, not the pages. Update the count in the pages, `index.html` (all languages) and `README.md` when adding one
- `resources/links.html`: regulations, courses and sources cited in the course
- Each module opens with a `<figure class="briefing">`: local video (`video/output/moduleN.mp4`), slide PDF link and transcript. The transcript between `<!-- transcript -->` markers and `docs/影片腳本.md` are generated; edit `video/modules/moduleN.js` instead
- Videos: scenes and narration in `video/modules/moduleN.js`, built by `video/build.py` (see `video/README.md`). Narration is synthetic (Kokoro, local); check readings with `--read` and layout with `--stills`
- Slides: `slides/generate_KEY.py` on top of `slides/shared.py`; build with `cd slides && uv run generate_all.py [KEY …]`
- Media keys: `module0`–`module5`, `mid1`–`mid6`, with `en/` or `ja/` in front for translations (`slides/en/`, `video/modules/ja/` …). Output goes to `slides/output/LANG/` and `video/output/LANG/`; Chinese stays at the top level
- Videos and slide pages must not reveal exercise answers. Answers go in slide speaker notes only, and module pages link the PDF, not the PPTX
- When a fact in the course changes, update the module page, its case file, the slides and the video together, in all three languages
