// 用法（通常由 build.py 呼叫）：
//   node render.js dump   module1                    輸出旁白清單（JSON）
//   node render.js stills module1 timeline.json DIR  每個場景結束時的畫面，並檢查版面
//   node render.js frames module1 timeline.json DIR  逐格輸出，另寫 frames.txt 供 ffmpeg concat
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const FPS = 25;
(async () => {
    const [mode, mod, tl, dir] = process.argv.slice(2);
    const b = await chromium.launch();
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(__dirname, 'engine.html') + '?m=' + mod);
    await p.evaluate(() => document.fonts.ready);
    if (errs.length) throw new Error(errs.join('\n'));
    if (mode === 'dump') {
        console.log(JSON.stringify(await p.evaluate(() => ({ title: VIDEO.title, scenes: VIDEO.scenes.map(s => ({ cues: s.cues, hold: s.hold })) }))));
        return b.close();
    }
    const T = JSON.parse(fs.readFileSync(tl, 'utf8'));
    const dur = await p.evaluate(t => setTimeline(t), T);
    fs.mkdirSync(dir, { recursive: true });
    const shot = f => p.screenshot({ path: path.join(dir, f), type: 'jpeg', quality: 94 });
    if (mode === 'stills') {
        const bad = await p.evaluate(() => audit());
        for (let i = 0; i < T.scenes.length; i++) {
            const s = T.scenes[i];
            await p.evaluate(t => seek(t), s.end - 0.05);
            await shot(`${mod.replace('/', '-')}-s${String(i).padStart(2, '0')}.jpg`);
        }
        console.log(bad.length ? '版面問題：\n' + bad.map(x => '  ' + JSON.stringify(x)).join('\n') : '版面檢查通過');
        return b.close();
    }
    let last = null, out = [], n = 0, held = 0;
    const total = Math.ceil(dur * FPS);
    for (let f = 0; f < total; f++) {
        const key = await p.evaluate(t => stateKey(t), f / FPS);
        if (key !== last) {
            if (last !== null) out.push(held);
            await p.evaluate(t => seek(t), f / FPS);
            await shot(`f${String(n++).padStart(5, '0')}.jpg`);
            last = key; held = 0;
        }
        held++;
    }
    out.push(held);
    const lines = out.map((h, i) => `file 'f${String(i).padStart(5, '0')}.jpg'\nduration ${(h / FPS).toFixed(3)}`);
    lines.push(`file 'f${String(out.length - 1).padStart(5, '0')}.jpg'`);
    fs.writeFileSync(path.join(dir, 'frames.txt'), lines.join('\n') + '\n');
    console.log(`${mod}: ${total} 格，實拍 ${n} 張`);
    await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
