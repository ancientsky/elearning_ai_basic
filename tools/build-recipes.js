/* 由 recipes/data/{zh,en,ja}.json 產生三種語言的食譜頁（<!-- recipes --> 標記之間的內容）。
   用法：node tools/build-recipes.js */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const COPY = { zh: '複製 Prompt', en: 'Copy prompt', ja: 'プロンプトをコピー' };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const zh = JSON.parse(fs.readFileSync(path.join(root, 'recipes/data/zh.json'), 'utf8'));
let bad = 0;
for (const lang of ['zh', 'en', 'ja']) {
    const src = path.join(root, 'recipes/data', lang + '.json');
    const page = path.join(root, lang === 'zh' ? '' : lang, 'recipes/prompt-recipes.html');
    if (!fs.existsSync(src) || !fs.existsSync(page)) { console.log(lang, '尚無資料或頁面'); continue; }
    const cats = JSON.parse(fs.readFileSync(src, 'utf8'));
    zh.forEach((c, i) => {                                       // 譯本的分類、順序與代號要和原稿相同
        const t = cats[i];
        if (!t || t.id !== c.id || t.items.map(x => x.id).join() !== c.items.map(x => x.id).join()) { console.log(`${lang}：分類 ${c.id} 與原稿不一致`); bad++; }
        else c.items.forEach((x, k) => {
            const n = s => (s.match(/\n/g) || []).length;
            if (x.tags.length !== t.items[k].tags.length) { console.log(`${lang}：${x.id} 標籤數不同`); bad++; }
            if (Math.abs(n(x.text) - n(t.items[k].text)) > 2) { console.log(`${lang}：${x.id} 行數 ${n(x.text)} / ${n(t.items[k].text)}`); bad++; }
        });
    });
    const tabs = cats.map((c, i) => `                    <button class="tab${i ? '' : ' active'}" data-tab="${c.id}">${esc(c.name)}</button>`).join('\n');
    const card = r => `                        <div class="recipe-card">
                            <div class="recipe-header"><span class="recipe-title">${esc(r.title)}</span></div>
                            <div class="recipe-body">
                                <div class="recipe-tags">${r.tags.map(t => `<span class="recipe-tag">${esc(t)}</span>`).join('')}</div>
                                <div class="recipe-content" id="${r.id}">${esc(r.text)}</div>
                            </div>
                            <div class="recipe-footer"><button class="btn btn-copy btn-sm" data-copy-target="${r.id}">${COPY[lang]}</button></div>
                        </div>`;
    const panels = cats.map((c, i) => `                <div class="tab-content${i ? '' : ' active'}" id="${c.id}">
                    <div class="recipe-grid">
${c.items.map(card).join('\n')}
                    </div>
                </div>`).join('\n\n');
    const html = fs.readFileSync(page, 'utf8');
    const out = html.replace(/<!-- recipes -->[\s\S]*<!-- \/recipes -->/, () => `<!-- recipes -->\n                <div class="tabs">\n${tabs}\n                </div>\n\n${panels}\n                <!-- /recipes -->`);
    fs.writeFileSync(page, out);
    console.log(lang, cats.reduce((a, c) => a + c.items.length, 0), '個模板');
}
process.exit(bad ? 1 : 0);
