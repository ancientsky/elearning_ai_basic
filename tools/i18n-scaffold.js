/* 產生英日文骨架：複製中文檔案，改好路徑與語言屬性，內容留待翻譯。
   用法：node tools/i18n-scaffold.js modules/module1.html js/cases/m1.js …   （不會覆蓋既有檔案，加 --force 才會） */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const force = process.argv.includes('--force');
for (const file of process.argv.slice(2).filter(a => !a.startsWith('--'))) {
    for (const lang of ['en', 'ja']) {
        const dest = path.join(root, lang, file);
        if (fs.existsSync(dest) && !force) { console.log('已存在，略過', lang + '/' + file); continue; }
        let s = fs.readFileSync(path.join(root, file), 'utf8');
        if (file.endsWith('.html')) {
            const up = '../'.repeat(file.split('/').length - 1);
            const esc = up.replace(/\./g, '\\.');
            s = s.replace('<html lang="zh-TW">', `<html lang="${lang}">`)
                .replace(new RegExp(`(href|src|poster)="${esc}(css|js|video|slides)/`, 'g'), `$1="${up}../$2/`)
                .replace(new RegExp(`src="${esc}\\.\\./js/cases/`, 'g'), `src="${up}js/cases/`)
                .replace(`<script src="${up}../js/main.js"></script>`, `<script src="${up}../js/ui/${lang}.js"></script>\n    <script src="${up}../js/main.js"></script>`)
                .replace(/video\/output\//g, `video/output/${lang}/`)
                .replace(/slides\/output\/pdf\/(\w+?)_[^"]*\.pdf/g, `slides/output/${lang}/$1.pdf`)
                .replace(/<!-- transcript -->[\s\S]*?<!-- \/transcript -->/, '<!-- transcript --><!-- /transcript -->');
        }
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, s);
        console.log('建立', lang + '/' + file);
    }
}
