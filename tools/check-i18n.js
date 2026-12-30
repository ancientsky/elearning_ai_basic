/* 比對三種語言：頁面結構、演練資料結構、漏譯、介面字串、連結。
   用法：node tools/check-i18n.js [en|ja] [檔名片段…]   有問題時結束碼為 1 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const langs = args.filter(a => /^(en|ja)$/.test(a)).length ? args.filter(a => /^(en|ja)$/.test(a)) : ['en', 'ja'];
const only = args.filter(a => !/^(en|ja)$/.test(a));
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const exists = f => fs.existsSync(path.join(root, f));
const ls = (d, re) => (exists(d) ? fs.readdirSync(path.join(root, d)).filter(f => re.test(f)).map(f => (d === '.' ? '' : d + '/') + f) : []);
let bad = 0;
const say = (f, m) => { bad++; console.log(`${f}：${m}`); };

// 日文不會出現的繁體字形
const TRAD = /[這們沒還與說讓嗎呢麼為對會來關應將從數據處實單體點當學國發經驗總號變轉權專聯寫圖團擇區縣產價劃邊擔擴舉勵歸檢證險醫藥傳兩勞嚴戰續聽觀觸讀賣錢鐵隨隱雜靜顯餘黨齊徵錄覽圍獨樣狀氣營條樞廢廳濟燈雙歡澤譯釋齒龍黃黑麵蟲聲壓惡繼齡擊麽妳吧啊]/;
const HAN = /[\u4e00-\u9fff]/, KANA = /[\u3040-\u30ff]/;
// 專有名詞在日文保留原字形
const JA_OK = /人工智慧基本法|繁體中文|国際|伝染病/g;
const EN_OK = /繁體中文|日本語/g;

function text(f, lang, zh, tr, where) {
    if (typeof zh !== 'string' || !zh.trim()) return;
    const s = tr.replace(lang === 'ja' ? JA_OK : EN_OK, '');
    if (lang === 'en' && HAN.test(s)) say(f, `殘留中文 ${where}：${tr.slice(0, 50)}`);
    if (lang === 'en' && /[，。、；：？！「」（）【】]/.test(s)) say(f, `殘留全形標點 ${where}：${tr.slice(0, 50)}`);
    if (lang === 'ja') {
        const m = s.match(TRAD);
        if (m) say(f, `日文出現繁體字「${m[0]}」 ${where}：${tr.slice(0, 50)}`);
        if (where.startsWith('第') ? /[^目標標知病法公端]的[^確中]|[你它嗎呢]|請[您你]/.test(s) && !KANA.test(s) : zh === tr && /[的了是不在你它我]/.test(zh)) say(f, `未翻譯 ${where}：${tr.slice(0, 50)}`);
        else if (s.replace(/[^\u4e00-\u9fff]/g, '').length > 14 && !KANA.test(s)) say(f, `可能未翻譯 ${where}：${tr.slice(0, 50)}`);
    }
}

// ---------- 演練資料 ----------
function load(f) {
    const ctx = { window: {} };
    vm.runInNewContext(read(f), ctx, { filename: f });
    return ctx.window;
}
const FIXED = new Set(['skill', 'next', 'id', 'f', 'k', 'fn', 'first', 'bad', 'perm', 'unless', 'type@fields', 'course', 'store', 'tone', 'reg']);
function walk(f, lang, a, b, where, key) {
    if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) return say(f, `型別不同 ${where}`);
    if (typeof a === 'function') {
        const strip = s => String(s).replace(/'[^']*'|"[^"]*"|`[^`]*`/g, 'S').replace(/\s+/g, '');
        if (strip(a) !== strip(b)) say(f, `判斷式被改動 ${where}`);
        return;
    }
    if (a && typeof a === 'object') {
        const ka = Object.keys(a), kb = Object.keys(b);
        if (ka.join() !== kb.join()) return say(f, `欄位不同 ${where}：[${ka.filter(x => !kb.includes(x))}] / [${kb.filter(x => !ka.includes(x))}] 長度 ${ka.length}/${kb.length}`);
        return ka.forEach(x => walk(f, lang, a[x], b[x], `${where}.${x}`, x));
    }
    if (typeof a !== 'string') { if (a !== b) say(f, `數值不同 ${where}：${a} / ${b}`); return; }
    if ((FIXED.has(key) && !/\.(criteria\.\d+|titles)\.bad$/.test(where)) || /\.need\.\d+$/.test(where) || (key === 'type' && /\.fields\./.test(where))) { if (a !== b) say(f, `代號被改動 ${where}：${a} / ${b}`); return; }
    if (key === 're') return;
    if (a.trim() && !b.trim()) return say(f, `譯文空白 ${where}`);
    text(f, lang, a, b, where);
    // 數字應完全相同（中文數字除外）
    const num = s => (s.match(/\d+(?:[.,:/]\d+)*/g) || []).map(x => x.replace(/,/g, '')).sort().join(' ');
    const na = num(a), nb = num(b);
    if (na && lang === 'ja' && na.split(' ').some(x => !nb.split(' ').includes(x))) say(f, `數字可能不同 ${where}：${na} / ${nb}`);
    if (na && lang === 'en') { const miss = na.split(' ').filter(x => x.length > 1 && !/[/:]/.test(x) && !nb.split(' ').includes(x)); if (miss.length) say(f, `數字可能不同 ${where}：缺 ${miss}`); }
}
function cases(f, lang) {
    const g = `${lang}/${f}`;
    if (!exists(g)) return say(g, '缺少檔案');
    let A, B;
    try { A = load(f); B = load(g); } catch (e) { return say(g, '無法執行：' + e.message); }
    ['CASES', 'CARRY'].forEach(k => { if (A[k] || B[k]) walk(g, lang, A[k] || {}, B[k] || {}, k); });
    Object.entries(B.CASES || {}).forEach(([id, c]) => {
        (c.checks || []).forEach(k => { if (k.re && c.expert && !new RegExp(k.re, 'i').test(c.expert)) say(g, `${id}：規則「${k.name}」認不出範例答案`); });
        // 判斷式裡引用的選項文字必須存在
        if (c.rules) {
            const opts = c.fields.flatMap(x => x.options || []);
            c.rules.forEach((r, i) => (String(r.when).match(/'[^']*'/g) || []).map(x => x.slice(1, -1)).filter(x => x).forEach(x => { if (!opts.some(o => o.startsWith(x))) say(g, `${id}.rules.${i} 引用了不存在的選項「${x}」`); }));
        }
        // 正確選項不可以總是最長
        const qs = [].concat(c.items || [], c.pool || []).filter(q => q.o);
        const longest = qs.filter(q => { const L = q.o.map(o => o.t.length), ok = q.o.findIndex(o => o.ok); return L[ok] > 1.25 * Math.max(...L.filter((_, i) => i !== ok)); }).length;
        if (qs.length >= 4 && longest / qs.length > 0.3) say(g, `${id}：${longest}/${qs.length} 題的正確選項明顯最長`);
    });
}

// ---------- 頁面 ----------
const INLINE = /^(strong|b|em|i|br|a|span|small|code|sup)$/;
function skeleton(html) {
    const body = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script>[\s\S]*?<\/script>/g, '').replace(/<div class="transcript">[\s\S]*?<\/div>/, '');
    const block = [], inline = {};
    for (const m of body.matchAll(/<(\/?)([a-z][a-z0-9]*)((?:\s+[^<>]*?)?)\/?>/gi)) {
        const tag = m[2].toLowerCase();
        const at = [...m[3].matchAll(/(?<![\w-])(class|id|data-[\w-]+)(?:="([^"]*)")?/g)].map(x => x[1] + '=' + (x[2] || '')).join(' ');
        if (INLINE.test(tag) && !/class|data-/.test(at)) { if (!m[1] && tag === 'a') inline.a = (inline.a || 0) + 1; continue; }
        block.push(m[1] + tag + ' ' + at);
    }
    return { block, inline };
}
function links(f) {
    const dir = path.dirname(path.join(root, f));
    for (const m of read(f).matchAll(/(?:href|src|poster)="([^"#][^"]*)"/g)) {
        if (/^(https?:|mailto:|data:|javascript:)/.test(m[1])) continue;
        const p = decodeURIComponent(m[1].split(/[?#]/)[0]);
        if (p && !fs.existsSync(path.resolve(dir, p))) say(f, `連結失效 ${m[1]}`);
    }
}
function page(f, lang) {
    const g = `${lang}/${f}`;
    if (!exists(g)) return say(g, '缺少檔案');
    const zh = read(f), tr = read(g);
    if (!tr.includes(`<html lang="${lang}">`)) say(g, 'lang 屬性不正確');
    const A = skeleton(zh), B = skeleton(tr);
    const strip = x => x.filter(t => !/^\/?script/.test(t));
    const a = strip(A.block), b = strip(B.block);
    const i = a.findIndex((x, k) => x !== b[k]);
    if (i >= 0 || a.length !== b.length) say(g, `結構不同，第 ${i} 個標籤：${a[i]} / ${b[i]}（共 ${a.length} / ${b.length}）`);
    if ((A.inline.a || 0) !== (B.inline.a || 0)) say(g, `行內連結數不同 ${A.inline.a} / ${B.inline.a}`);
    const ext = s => [...s.matchAll(/href="(https?:[^"]+)"/g)].map(x => x[1]).sort().join('\n');
    if (ext(zh) !== ext(tr)) say(g, '外部連結被改動');
    const vis = tr.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<div class="transcript">[\s\S]*?<\/div><\/details>/, '').replace(/data-tab="[^"]*"/g, '');
    vis.split('\n').forEach((line, n) => {
        const t = line.replace(/<[^>]+?>/g, ' ') + [...line.matchAll(/(?:alt|aria-label|placeholder|title)="([^"]*)"/g)].map(x => ' ' + x[1]).join('');
        if (t.trim()) text(g, lang, t, t, `第 ${n + 1} 行`);
    });
}

// ---------- 介面字串 ----------
function ui(lang) {
    const f = `js/ui/${lang}.js`;
    if (!exists(f)) return say(f, '缺少檔案');
    const U = load(f).UI;
    const keys = new Set();
    const src = ['js/main.js', 'js/lab.js', 'js/lab-mid.js', 'js/lab-adv.js', 'certificate.html'].filter(exists);
    src.forEach(p => { for (const m of read(p).matchAll(/\bT\('((?:[^'\\]|\\.)*)'/g)) keys.add(m[1]); });
    const main = read('js/main.js');
    for (const m of main.matchAll(/(?:title|start): '([^']+)'/g)) keys.add(m[1]);
    for (const m of main.matchAll(/^\s+(?:verify|data|brief|govern|scope|build|eval|design|assure|run): \['([^']+)', '([^']+)'\]/gm)) { keys.add(m[1]); keys.add(m[2]); }
    for (const m of read('certificate.html').matchAll(/(?:course|file|linkedin): '([^']+)'/g)) keys.add(m[1]);
    keys.forEach(k => {
        if (!(k in U)) return say(f, `缺少「${k}」`);
        const ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
        if (ph(k) !== ph(U[k])) say(f, `變數不一致「${k}」→「${U[k]}」`);
        text(f, lang, k, U[k], '介面');
    });
    Object.keys(U).filter(k => !keys.has(k)).forEach(k => say(f, `多餘的鍵「${k}」`));
}

const pages = [...ls('.', /\.html$/), ...ls('modules', /\.html$/), ...ls('intermediate', /\.html$/), ...ls('advanced', /\.html$/), ...ls('recipes', /\.html$/), ...ls('resources', /\.html$/)];
const data = ls('js/cases', /\.js$/);
const want = f => !only.length || only.some(o => f.includes(o));
for (const lang of langs) {
    pages.filter(want).forEach(f => page(f, lang));
    data.filter(want).forEach(f => cases(f, lang));
    if (want('js/ui')) ui(lang);
    pages.filter(want).filter(f => exists(`${lang}/${f}`)).forEach(f => links(`${lang}/${f}`));
}
pages.filter(want).forEach(links);
console.log(bad ? `共 ${bad} 項` : '全部一致');
process.exit(bad ? 1 : 0);
