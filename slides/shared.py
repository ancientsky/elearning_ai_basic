"""投影片共用版型。

每個 generate_moduleN.py 建立一個 Deck，依序呼叫版型方法，最後 save()。
文字可用兩種標記：**粗體**、{{紅字強調}}。頁面文字最小 16pt。
答案與帶領說明只寫在 notes（備忘稿），PDF 不會出現。
"""
from __future__ import annotations

import re
from pathlib import Path

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION, XL_LEGEND_POSITION
from pptx.enum.dml import MSO_THEME_COLOR as T
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Emu, Inches, Pt

OUT = Path(__file__).parent / "output"
# 各語言的字型與固定文字。course：basic 基礎班、mid 中階班、adv 進階班
LANGS = {
    "zh": dict(tag="zh-TW", font="Microsoft JhengHei", note="演習情境，人物、單位與數字皆為虛構", module="模組 {n}", sep="　",
               basic="AI 應用基礎班", mid="AI 應用中階班", adv="AI 應用進階班", org="疾病管制署", kind="教學投影片", heads=("來源", "AI 草稿")),
    "en": dict(tag="en-US", font="Arial", note="Exercise scenario. People, organizations and figures are fictional", module="Module {n}", sep="   ",
               basic="AI in Practice: Foundation Course", mid="AI in Practice: Intermediate Course", adv="AI in Practice: Advanced Course", org="Taiwan CDC", kind="Course slides", heads=("Source", "AI draft")),
    "ja": dict(tag="ja-JP", font="Yu Gothic", note="演習シナリオです。人物・組織・数値はすべて架空です", module="モジュール{n}", sep="　",
               basic="AI活用 基礎コース", mid="AI活用 中級コース", adv="AI活用 上級コース", org="台湾CDC", kind="講義スライド", heads=("情報源", "AIの下書き")),
}

# 主題色：在 PowerPoint 換佈景主題即可整份換色
THEME = {
    "dk1": "12252C", "lt1": "FFFFFF", "dk2": "17566B", "lt2": "F1F3F3",
    "accent1": "17566B", "accent2": "C93F17", "accent3": "1D7446", "accent4": "8FB4C0",
    "accent5": "0C2F3C", "accent6": "51646B", "hlink": "17566B", "folHlink": "51646B",
}
TEXT, WHITE, TEAL, PANEL = T.TEXT_1, T.BACKGROUND_1, T.ACCENT_1, T.BACKGROUND_2
RED, GREEN, MIST, INK, MUTED = T.ACCENT_2, T.ACCENT_3, T.ACCENT_4, T.ACCENT_5, T.ACCENT_6

W, H = 13.333, 7.5
L, R = 0.75, 0.75                  # 左右邊界
CW = W - L - R                     # 內容寬度
TOP = 1.95                         # 內容起點
BOTTOM = 6.75                      # 內容終點


class Deck:
    def __init__(self, num: int, title: str, when: str, lang: str = "zh", course: str = "basic"):
        self.num, self.title, self.when = num, title, when
        self.lang, self.course, self.l = lang, course, LANGS[lang]
        self.module = self.l["module"].format(n=num)
        self.p = Presentation()
        self.p.slide_width, self.p.slide_height = Inches(W), Inches(H)
        self._master()
        cp = self.p.core_properties
        cp.title, cp.author, cp.subject = f"{self.module}{self.l['sep']}{title}", f"{self.l['org']} {self.l[course]}", self.l["kind"]
        cp.language = self.l["tag"]

    # ── 母片與版面 ────────────────────────────────────────────────────────
    def _master(self) -> None:
        m = self.p.slide_master
        theme = next(r.target_part for r in m.part.rels.values() if r.reltype.endswith("/theme"))
        x = theme.blob.decode("utf8")
        for k, v in THEME.items():
            x = re.sub(rf"(<a:{k}>).*?(</a:{k}>)", rf'\g<1><a:srgbClr val="{v}"/>\2', x, flags=re.S)
        x = re.sub(r'(<a:(?:major|minor)Font>\s*)<a:latin [^>]*/>\s*<a:ea [^>]*/>',
                   rf'\1<a:latin typeface="{self.l["font"]}"/><a:ea typeface="{self.l["font"]}"/>', x)
        theme._blob = x.replace('name="Office Theme"', f'name="{self.l[self.course]}"').encode("utf8")

        keep = {"Title Slide": "封面", "Section Header": "提問", "Title Only": "標題與內容"}
        for lay in list(self.p.slide_layouts):
            if lay.name not in keep:
                self.p.slide_layouts.remove(lay)
        self.lay = {}
        for lay in self.p.slide_layouts:
            zh = keep[lay.name]
            lay._element.cSld.set("name", zh)
            self.lay[zh] = lay
            for ph in list(lay.placeholders):
                if ph.placeholder_format.type in (13, 15, 16):         # 頁碼、頁尾、日期改由母片處理
                    ph._element.getparent().remove(ph._element)
        for ph in list(m.placeholders):
            t = ph.placeholder_format.type
            if t in (15, 16):
                ph._element.getparent().remove(ph._element)
            elif t == 1:
                self._place(ph, L, 0.62, CW, 1.05)
            elif t == 2:
                self._place(ph, L, TOP, CW, BOTTOM - TOP)
            elif t == 13:
                self._place(ph, W - R - 1, 6.95, 1, 0.3)
        self._style(self.lay["標題與內容"], {1: (L, 0.62, CW, 1.05, 36, TEXT, MSO_ANCHOR.MIDDLE)})
        dark = {3: (L, 2.0, 10.6, 2.3, 54, WHITE, MSO_ANCHOR.BOTTOM), 4: (L, 4.55, 10.2, 1.4, 22, WHITE, MSO_ANCHOR.TOP)}
        self._style(self.lay["封面"], dark, bg=TEAL)
        self._style(self.lay["提問"], {1: (L, 1.5, 10.9, 2.6, 44, WHITE, MSO_ANCHOR.BOTTOM),
                                        2: (L, 4.4, 10.9, 2.0, 22, WHITE, MSO_ANCHOR.TOP)}, bg=INK)

    @staticmethod
    def _place(sh, x, y, w, h):
        sh.left, sh.top, sh.width, sh.height = Inches(x), Inches(y), Inches(w), Inches(h)

    def _style(self, lay, spec, bg=None):
        if bg is not None:
            lay.background.fill.solid()
            lay.background.fill.fore_color.theme_color = bg
        for ph in lay.placeholders:
            s = spec.get(ph.placeholder_format.type)
            if not s:
                continue
            x, y, w, h, size, color, anchor = s
            self._place(ph, x, y, w, h)
            tf = ph.text_frame
            tf.vertical_anchor, tf.word_wrap = anchor, True
            tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
            body = ph._element.txBody
            lst = body.find(qn("a:lstStyle"))
            for c in list(lst):
                lst.remove(c)
            lvl = lst.makeelement(qn("a:lvl1pPr"), {"marL": "0", "indent": "0", "algn": "l"})
            lst.append(lvl)
            ls = lvl.makeelement(qn("a:lnSpc"), {}); lvl.append(ls)
            ls.append(ls.makeelement(qn("a:spcPct"), {"val": "112000"}))
            lvl.append(lvl.makeelement(qn("a:buNone"), {}))
            rp = lvl.makeelement(qn("a:defRPr"), {"sz": str(size * 100), "b": "1" if size >= 30 else "0", "cap": "none"})
            lvl.append(rp)
            fill = rp.makeelement(qn("a:solidFill"), {}); rp.append(fill)
            fill.append(fill.makeelement(qn("a:schemeClr"), {"val": {TEXT: "tx1", WHITE: "bg1"}[color]}))

    # ── 基本元件（版型不夠用時可直接使用，單位為英吋） ──────────────────────
    def runs(self, para, text: str, size: float, color=TEXT, bold=False):
        for part in re.split(r"(\*\*.+?\*\*|\{\{.+?\}\})", text):
            if not part:
                continue
            r = para.add_run()
            hot = part.startswith("{{")
            r.text = part[2:-2] if hot or part.startswith("**") else part
            r.font.size = Pt(size)
            r.font.bold = bold or hot or part.startswith("**")
            r.font.color.theme_color = RED if hot else color
            r._r.get_or_add_rPr().set("lang", self.l["tag"])

    def text(self, sl, x, y, w, h, text, size=20, color=TEXT, bold=False, align=PP_ALIGN.LEFT,
             anchor=MSO_ANCHOR.TOP, gap=6, line=1.2):
        """文字方塊。text 可為字串或字串清單（每項一段）。"""
        assert size >= 14, f"字級 {size} 太小"
        tb = sl.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
        self.fill_text(tb.text_frame, text, size, color, bold, align, anchor, gap, line, 0)
        return tb

    def fill_text(self, tf, text, size, color=TEXT, bold=False, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, gap=6, line=1.2, pad=0.0):
        tf.word_wrap, tf.vertical_anchor = True, anchor
        tf.margin_left = tf.margin_right = Inches(pad)
        tf.margin_top = tf.margin_bottom = Inches(pad * 0.7)
        for i, t in enumerate(text if isinstance(text, list) else text.split("\n")):
            p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            p.alignment, p.line_spacing = align, line
            if i:
                p.space_before = Pt(gap)
            self.runs(p, t, size, color, bold)

    def box(self, sl, x, y, w, h, fill=PANEL, name="底色"):
        s = sl.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
        s.fill.solid(); s.fill.fore_color.theme_color = fill
        s.line.fill.background()
        s._element.remove(s._element.find(qn("p:style")))             # 去掉預設陰影與主題效果
        s.name = name
        return s

    def panel(self, sl, x, y, w, h, head, body, fill=PANEL, color=TEXT, head_color=TEAL, size=20, head_size=22):
        """底色區塊：小標＋內文，同一個圖形，方便在 PowerPoint 編輯。"""
        s = self.box(sl, x, y, w, h, fill, "區塊")
        tf = s.text_frame
        body = body if isinstance(body, list) else body.split("\n")
        self.fill_text(tf, ([head] if head else []) + body, size, color, pad=0.3, gap=8)
        if head:
            for r in tf.paragraphs[0].runs:
                r.font.size, r.font.bold, r.font.color.theme_color = Pt(head_size), True, head_color
        return s

    @staticmethod
    def lines(texts: list[str], size: float, w: float) -> int:
        """估計折行後的行數（中文字寬＝字級，英數約 0.55）。"""
        n = 0
        for t in texts:
            t = re.sub(r"\*\*|\{\{|\}\}", "", t)
            em = sum(0.56 if c.isascii() else 1 for c in t)
            n += max(1, -(-int(em * size * 1.02) // int(w * 72)))
        return n

    def height(self, texts: list[str], size: float, w: float, gap=8, line=1.2) -> float:
        return (self.lines(texts, size, w) * size * line * 1.22 + (len(texts) - 1) * gap) / 72

    def put(self, ph, text: str):
        """填入版面配置區。\\n 為同一段內換行。"""
        ph.text_frame.text = text.replace("\n", "\v")
        for r in ph.text_frame.paragraphs[0].runs:
            r._r.get_or_add_rPr().set("lang", self.l["tag"])

    def content(self, title: str, notes: str, src: str = ""):
        """空白內容頁：只有標題，其餘自行擺放。"""
        assert title[-1] not in "。.", title
        sl = self.p.slides.add_slide(self.lay["標題與內容"])
        self.put(sl.shapes.title, title)
        self._foot(sl, src)
        self._notes(sl, notes)
        return sl

    def _foot(self, sl, src=""):
        n = len(self.p.slides)
        self.text(sl, L, 6.98, CW - 1.2, 0.3, src or self.l["sep"].join((self.module, self.when, self.l["note"])), 14, MUTED, line=1.0)
        self.text(sl, W - R - 1, 6.98, 1, 0.3, str(n), 14, MUTED, align=PP_ALIGN.RIGHT, line=1.0)

    def _notes(self, sl, notes: str):
        assert notes and len(notes) >= 30, f"第 {len(self.p.slides)} 頁缺少備忘稿"
        sl.notes_slide.notes_text_frame.text = notes.strip()

    # ── 版型 ────────────────────────────────────────────────────────────
    def cover(self, hook: str, notes: str, days_on: list[str] | None = None):
        sl = self.p.slides.add_slide(self.lay["封面"])
        self.put(sl.shapes.title, re.sub(r"：|: ", "\n", self.title))
        self.put(sl.placeholders[1], hook)
        self.text(sl, L, 0.7, 9, 0.5, f"{self.l[self.course]}{self.l['sep']}{self.module}", 20, WHITE, bold=True)
        # 日程：基礎班五天，中階班八週，進階班六個兩週（days_on 為本章所在的日期）
        days = {"basic": ["10/19", "10/20", "10/21", "10/22", "10/23"], "mid": ["5/3", "5/10", "5/17", "5/24", "5/31", "6/7", "6/14", "6/21"],
                "adv": ["9/6", "9/20", "10/4", "10/18", "11/1", "11/15"]}[self.course]
        for i, d in enumerate(days):
            on = d in (days_on or re.findall(r"\d+/\d+", self.when))
            s = self.box(sl, L + i * 1.3, 6.3, 1.18, 0.5, RED if on else INK, "日程")
            self.fill_text(s.text_frame, d, 16, WHITE, bold=on, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, line=1.0)
        self._notes(sl, notes)
        return sl

    def ask(self, question: str, sub: str, notes: str):
        """深色提問頁：討論或轉場。"""
        sl = self.p.slides.add_slide(self.lay["提問"])
        self.put(sl.shapes.title, question)
        self.put(sl.placeholders[1], sub)
        self._notes(sl, notes)
        return sl

    def steps(self, title: str, items: list[tuple[str, str]], notes: str, src=""):
        """編號步驟，2 到 6 項；每項（做什麼, 補充）。"""
        sl = self.content(title, notes, src)
        n = len(items); pitch = min((BOTTOM - TOP) / n, 1.35)
        em = max(sum(0.56 if c.isascii() else 1 for c in a) for a, _ in items)
        aw = min(max(em * 24 * 1.05 / 72, 3.0), 5.4)
        for i, (a, b) in enumerate(items):
            y = TOP + i * pitch
            self.text(sl, L, y, 0.8, 0.7, str(i + 1), 34, RED, bold=True, line=1.0)
            self.text(sl, L + 0.9, y + 0.05, aw, pitch - 0.1, a, 24, bold=True)
            self.text(sl, L + 1.3 + aw, y + 0.09, CW - 1.3 - aw, pitch - 0.1, b, 20, MUTED)
        return sl

    def compare(self, title: str, left: tuple[str, list[str]], right: tuple[str, list[str]], notes: str, bottom="", src=""):
        """左右對照。右側為建議作法時用深色。bottom 為結論句。"""
        sl = self.content(title, notes, src)
        w = (CW - 0.4) / 2; room = (BOTTOM - TOP) - (0.95 if bottom else 0)
        for size in (24, 22, 20, 18):
            h = max(self.height([x[0]] + x[1], size, w - 0.6, 10) for x in (left, right)) + 0.55
            if h <= room:
                break
        h = min(max(h, 2.6), room)
        self.panel(sl, L, TOP, w, h, left[0], left[1], head_color=MUTED, size=size, head_size=size)
        self.panel(sl, L + w + 0.4, TOP, w, h, right[0], right[1], fill=TEAL, color=WHITE, head_color=WHITE, size=size, head_size=size)
        if bottom:
            self.text(sl, L, TOP + h + 0.4, CW, 0.6, bottom, 24, bold=True)
        return sl

    def table(self, title: str, head: list[str], rows: list[list[str]], widths: list[float], notes: str, size=18, src="", bottom=""):
        """表格。widths 為相對寬度。"""
        sl = self.content(title, notes, src)
        h = (BOTTOM - TOP) - (0.85 if bottom else 0)
        rh = min(h / (len(rows) + 1), 0.95)
        gf = sl.shapes.add_table(len(rows) + 1, len(head), Inches(L), Inches(TOP), Inches(CW), Inches(rh * (len(rows) + 1)))
        t = gf.table
        pr = t._tbl.tblPr
        pr.set("bandRow", "0"); pr.set("firstRow", "1")
        st = pr.find(qn("a:tableStyleId"))
        st.text = "{2D5ABB26-0587-4C30-8999-92F81FD0307C}"          # 無樣式、無格線
        tot = sum(widths)
        # 換行的列加高，上下才不會貼邊；放不下時維持等高
        need = [max(self.lines(v.split("\n"), size, CW * x / tot - 0.34) for v, x in zip(row, widths)) * size * 1.12 * 1.3 / 72 + 0.26 for row in rows]
        hs = [max(rh, n) if n > rh else min(rh, 0.95) for n in need]
        if sum(hs) + 0.55 > h:
            spare = h - 0.55 - sum(need)
            hs = [n + spare / len(rows) for n in need] if spare >= 0 else [rh] * len(rows)
        for i, x in enumerate(widths):
            t.columns[i].width = Emu(int(Inches(CW) * x / tot))
        for r, row in enumerate([head] + rows):
            t.rows[r].height = Inches(hs[r - 1] if r else 0.55)
            for c, v in enumerate(row):
                cell = t.cell(r, c)
                cell.vertical_anchor = MSO_ANCHOR.MIDDLE
                cell.margin_left = cell.margin_right = Inches(0.16)
                cell.margin_top = cell.margin_bottom = Inches(0.05)
                cell.fill.solid()
                cell.fill.fore_color.theme_color = TEAL if r == 0 else (PANEL if r % 2 == 0 else WHITE)
                tf = cell.text_frame
                for i, line in enumerate(v.split("\n")):
                    p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
                    p.line_spacing = 1.12
                    self.runs(p, line, size, WHITE if r == 0 else TEXT, bold=(r == 0 or c == 0))
        if bottom:
            self.text(sl, L, BOTTOM - 0.55, CW, 0.6, bottom, 22, bold=True)
        return sl

    def review(self, title: str, source: list[str], draft: list[str], marks: list[str], notes: str,
               heads=None, src=""):
        """來源與草稿並排，{{}} 標出有問題的字；marks 為下方的說明。"""
        sl = self.content(title, notes, src)
        w = (CW - 0.4) / 2
        heads = heads or self.l["heads"]
        size = 22
        h = max(self.height([heads[0]] + x, size, w - 0.6) for x in (source, draft)) + 0.5
        if h > 3.2:
            size = 20; h = max(self.height([heads[0]] + x, size, w - 0.6) for x in (source, draft)) + 0.5
        for i, (hd, body) in enumerate(((heads[0], source), (heads[1], draft))):
            s = self.panel(sl, L + i * (w + 0.4), TOP, w, h, hd, body, fill=WHITE, head_color=TEAL if i == 0 else RED, head_size=18, size=size)
            s.line.color.theme_color, s.line.width = MIST, Pt(1.25)
        for i, m in enumerate(marks):
            cw = CW / len(marks)
            self.text(sl, L + i * cw, TOP + h + 0.35, cw - 0.3, 1.6, m, 20)
        return sl

    def prompt(self, title: str, lines: list[str], side: list[tuple[str, str]], notes: str, src="", size=17):
        """可直接帶走的提示詞範本（左）與每段的用意（右）。"""
        sl = self.content(title, notes, src)
        s = self.panel(sl, L, TOP, 7.4, BOTTOM - TOP, "", lines, size=size)
        for p in s.text_frame.paragraphs:
            p.space_before = Pt(5)
        n = len(side); pitch = (BOTTOM - TOP) / n
        for i, (a, b) in enumerate(side):
            y = TOP + i * pitch
            self.text(sl, L + 7.8, y, CW - 7.8, 0.45, a, 20, TEAL, bold=True)
            self.text(sl, L + 7.8, y + 0.42, CW - 7.8, pitch - 0.5, b, 17, TEXT)
        return sl

    def numbers(self, title: str, items: list[tuple[str, str]], takeaway: str, notes: str, src="", hot: int = -1):
        """2 到 4 個大數字與一句結論。hot 為要標紅的索引。"""
        sl = self.content(title, notes, src)
        cw = CW / len(items)
        for i, (n, lab) in enumerate(items):
            red = i == (hot % len(items))
            num, unit = re.match(r"([\d,.:%/～~+–-]*)(.*)", n).groups()   # 單位縮小
            tb = self.text(sl, L + i * cw, TOP + 0.15, cw - 0.3, 1.5, num or n, 80 if len(num) < 6 else 60, RED if red else TEAL, bold=True, line=1.0)
            if num and unit:
                self.runs(tb.text_frame.paragraphs[0], unit, 32, RED if red else TEAL, bold=True)
            self.text(sl, L + i * cw, TOP + 1.75, cw - 0.4, 1.2, lab, 20)
        h = self.height([takeaway], 24, CW - 0.6) + 0.5
        more = max(self.lines([lab], 20, cw - 0.4) for _, lab in items) - 2      # 說明超過兩行時，結論往下讓
        self.panel(sl, L, min(5.1 + 0.32 * max(0, more), BOTTOM - h), CW, h, "", takeaway, size=24)
        return sl

    def chart(self, title: str, cats: list[str], series: list[tuple[str, list[float]]], comment: list[str], notes: str,
              stacked=True, src="", colors=(TEAL, RED, MIST), kind="col", axis=""):
        """原生圖表（左，可在 PowerPoint 編輯資料）與解讀（右）。"""
        sl = self.content(title, notes, src)
        cd = CategoryChartData(); cd.categories = cats
        for n, v in series:
            cd.add_series(n, v)
        ct = {("col", True): XL_CHART_TYPE.COLUMN_STACKED, ("col", False): XL_CHART_TYPE.COLUMN_CLUSTERED,
              ("bar", True): XL_CHART_TYPE.BAR_STACKED, ("bar", False): XL_CHART_TYPE.BAR_CLUSTERED}[(kind, stacked)]
        ch = sl.shapes.add_chart(ct, Inches(L - 0.1), Inches(TOP), Inches(7.6), Inches(BOTTOM - TOP), cd).chart
        ch.font.size, ch.font.name = Pt(16), self.l["font"]
        ch.font.color.theme_color = TEXT
        ch.has_title = False
        ch.has_legend = len(series) > 1
        if ch.has_legend:
            ch.legend.position, ch.legend.include_in_layout = XL_LEGEND_POSITION.TOP, False
        ch.value_axis.visible = False
        ch.value_axis.has_major_gridlines = False
        ch.category_axis.format.line.color.theme_color = MUTED
        ch.category_axis.has_major_gridlines = False
        if kind == "bar":
            ch.category_axis.reverse_order = True
        if axis:
            ch.category_axis.has_title = True
            ch.category_axis.axis_title.text_frame.text = axis
            r = ch.category_axis.axis_title.text_frame.paragraphs[0].runs[0]
            r.font.size, r.font.bold = Pt(16), False
        pl = ch.plots[0]
        pl.gap_width = 25 if len(series) == 1 or stacked else 60
        if stacked:
            pl.overlap = 100
        for i, s in enumerate(pl.series):
            s.format.fill.solid(); s.format.fill.fore_color.theme_color = colors[i]
            s.invert_if_negative = False
            dl = s.data_labels
            dl.show_value = True
            dl.number_format, dl.number_format_is_linked = '#,##0;;', False
            dl.font.size, dl.font.bold = Pt(16), True
            dl.font.color.theme_color = WHITE if stacked and colors[i] != MIST else TEXT
            dl.position = XL_LABEL_POSITION.CENTER if stacked else XL_LABEL_POSITION.OUTSIDE_END
        self.text(sl, L + 7.9, TOP + 0.1, CW - 7.9, BOTTOM - TOP, comment, 20, gap=14)
        return sl

    def closing(self, title: str, items: list[tuple[str, str]], last: str, notes: str):
        """結尾：帶走的作法與接下來的演練。"""
        sl = self.p.slides.add_slide(self.lay["提問"])
        t = sl.shapes.title
        self.put(t, title)
        self._place(t, L, 0.75, CW, 1.0)
        for r in t.text_frame.paragraphs[0].runs:
            r.font.size = Pt(36)
        sub = sl.placeholders[1]
        self.put(sub, last)
        self._place(sub, L, 6.0, CW, 0.9)
        pitch = 3.9 / len(items)
        for i, (a, b) in enumerate(items):
            y = 2.0 + i * pitch
            self.text(sl, L, y, 4.6, pitch, a, 22, WHITE, bold=True)
            self.text(sl, L + 4.8, y + 0.02, CW - 4.8, pitch, b, 20, WHITE)
        self._notes(sl, notes)
        return sl

    def save(self) -> Path:
        stem = {"basic": "module"}.get(self.course, self.course) + str(self.num)
        out = OUT if self.lang == "zh" else OUT / self.lang
        out.mkdir(parents=True, exist_ok=True)
        f = out / (f"{stem}_{self.title.split('：')[0].replace(' ', '')}.pptx" if self.lang == "zh" else f"{stem}.pptx")
        self.p.save(f)
        # 轉 PDF 用的版本。LibreOffice 會自動在中英文之間加空隙，先拿掉手打的空格
        tmp = OUT / "tmp" / self.lang; tmp.mkdir(parents=True, exist_ok=True)
        if self.lang != "en":
            cjk = r"[\u3000-\u9fff\uff00-\uffef]"
            for sl in self.p.slides:
                for t in sl._element.iter(qn("a:t")):
                    if t.text:
                        t.text = re.sub(rf"(?<={cjk}) (?=[!-~])|(?<=[!-~]) (?={cjk})", "", t.text)
        self.p.save(tmp / f.name)
        print(f"{f.relative_to(OUT)}  {len(self.p.slides)} 頁")
        return f
