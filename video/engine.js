/* 影片引擎：window.VIDEO 描述內容，window.setTimeline() 接收旁白時間，window.seek(t) 畫出該時間點的畫面。
   同一個 t 永遠得到同一個畫面，因此可以逐格輸出，也可以直接在瀏覽器預覽。 */
(function () {
    const DUR = 0.5;                       // 每個動態的秒數
    const ease = x => 1 - Math.pow(1 - x, 3);
    const clamp = x => Math.max(0, Math.min(1, x));
    let V, TL, nodes = [];
    // 語言由檔案所在目錄決定：modules/en/、modules/ja/，其餘為繁體中文
    const NOTE = { en: 'Exercise scenario. People and figures are fictional', ja: '演習シナリオです。人物と数値はすべて架空です' }[document.documentElement.lang] || '演習情境，人物與數字皆為虛構';

    // 供 modules/*.js 使用：以方格堆疊的流行曲線。late 為後來才補上的例數，lateAt 為出現的 cue
    window.epi = (days, vals, o = {}) => '<div class="epi">' + days.map((d, i) => {
        const v = vals[i] || 0, late = (o.late || [])[i] || 0;
        const at = o.at === undefined ? '' : ` data-in="${o.at}+${(i * 0.12).toFixed(2)}" data-fx="fade"`;
        const cells = '<i></i>'.repeat(v) + `<i class="late" data-in="${o.lateAt}+${(i * 0.08).toFixed(2)}" data-fx="fade"></i>`.repeat(late);
        const n = late ? `<span class="n" data-in="${o.lateAt}" data-fx="fade">${v + late}</span>` : `<span class="n">${v || ''}</span>`;
        return `<div class="day"${at}>${n}<div class="cells">${cells}</div><span class="d">${d}</span></div>`;
    }).join('') + '</div>';

    // 封面用：五天日程，on 為今天（可多天）
    window.days = (...on) => '<div class="days">' + ['10/19', '10/20', '10/21', '10/22', '10/23'].map(d => `<span class="${on.includes(d) ? 'on' : ''}">${d}</span>`).join('') + '</div>';

    // 中階班封面用：八週日程，on 為本章所在的週次（1 到 8）
    window.weeks = (...on) => '<div class="days">' + ['5/3', '5/10', '5/17', '5/24', '5/31', '6/7', '6/14', '6/21'].map((d, i) => `<span class="${on.includes(i + 1) ? 'on' : ''}">${d}</span>`).join('') + '</div>';

    // 進階班：六個兩週，on 為模組編號
    window.terms = (...on) => '<div class="days">' + ['9/6', '9/20', '10/4', '10/18', '11/1', '11/15'].map((d, i) => `<span class="${on.includes(i + 1) ? 'on' : ''}">${d}</span>`).join('') + '</div>';

    function build() {
        V = window.VIDEO;
        const stage = document.getElementById('stage');
        document.getElementById('head').innerHTML = `<span>${V.head}</span><span>${NOTE}</span>`;
        V.scenes.forEach((s, i) => {
            const el = document.createElement('section');
            el.className = 'scene ' + (s.cls || '');
            el.innerHTML = s.html;
            stage.insertBefore(el, document.getElementById('head'));
            const items = [];
            el.querySelectorAll('[data-in],[data-out],[data-hl],[data-strike],[data-dim],[data-count]').forEach(n => {
                [['in', '--p'], ['out', '--q'], ['hl', '--h'], ['strike', '--s'], ['dim', '--d']].forEach(([k, css]) => {
                    if (n.dataset[k] !== undefined) items.push({ n, css, at: n.dataset[k] });
                });
                if (n.dataset.count !== undefined) items.push({ n, count: Number(n.dataset.count), at: n.dataset.in || '0' });
            });
            nodes.push({ el, items });
        });
    }

    const when = (sc, spec) => {
        const [c, add] = String(spec).split('+');
        const cue = sc.cues[Number(c)];
        if (!cue) throw new Error(`場景「${sc.i}」沒有第 ${c} 個 cue（${spec}）`);
        return cue.start + (Number(add) || 0);
    };

    window.setTimeline = tl => {
        TL = tl;
        tl.scenes.forEach((sc, i) => { sc.i = i; nodes[i].items.forEach(it => { it.t0 = when(sc, it.at); }); });
        return tl.duration;
    };

    const state = (it, t) => {
        const raw = clamp((t - it.t0) / (it.count !== undefined ? 1.1 : DUR));
        return ease(raw);
    };
    const sceneAt = t => { let k = 0; TL.scenes.forEach((s, i) => { if (t >= s.start) k = i; }); return k; };
    const capAt = t => TL.captions.find(c => t >= c.start && t < c.end);

    // 畫面狀態的指紋：與前一格相同就不必重拍
    window.stateKey = t => {
        const k = sceneAt(t), c = capAt(t);
        return [k, clamp((t - TL.scenes[k].start) / 0.4).toFixed(2), c ? c.id : '-', ...nodes[k].items.map(it => state(it, t).toFixed(3))].join('|');
    };

    window.seek = t => {
        const k = sceneAt(t), stage = document.getElementById('stage');
        nodes.forEach((x, i) => x.el.classList.toggle('on', i === k));
        const dark = nodes[k].el.classList.contains('dark');
        stage.classList.toggle('dark', dark);
        nodes[k].el.style.opacity = '1';
        const fade = ease(clamp((t - TL.scenes[k].start) / 0.4));
        [...nodes[k].el.children].forEach(ch => { ch.style.filter = fade < 1 ? `opacity(${fade})` : ''; });
        nodes[k].items.forEach(it => {
            const v = state(it, t);
            if (it.count !== undefined) it.n.textContent = Math.round(it.count * v).toLocaleString('en-US');
            else it.n.style.setProperty(it.css, v.toFixed(4));
        });
        const c = capAt(t), cap = document.getElementById('cap');
        cap.innerHTML = c ? (c.who ? `<span class="who">${c.who}</span>` : '') + `<span>${c.text}</span>` : '';
    };

    // 檢查：內容超出場景、字太小、字幕太長
    // 開場太久沒有內容
    const late = i => {
        const s = TL.scenes[i]; window.seek(s.start + 3.5);
        const seen = [...nodes[i].el.querySelectorAll('*')].some(n => {
            if (n.closest('h1,h2') || [...n.childNodes].every(c => c.nodeType !== 3 || !c.textContent.trim())) return false;
            for (let x = n; x !== nodes[i].el; x = x.parentElement) if (parseFloat(getComputedStyle(x).opacity) < 0.5) return false;
            return true;
        });
        return seen || nodes[i].el.querySelector('h1') ? null : '開場 3.5 秒後畫面仍只有標題，請讓某個元素在 cue 0 就出現';
    };

    window.audit = () => nodes.map((x, i) => {
        window.seek(TL.scenes[i].end - 0.05);
        const box = x.el.getBoundingClientRect(), out = [];
        const l = late(i); if (l) out.push(l);
        window.seek(TL.scenes[i].end - 0.05);
        x.el.querySelectorAll('*').forEach(n => {
            const r = n.getBoundingClientRect();
            if (r.width && (r.right > box.right - 60 || r.left < box.left + 60 || r.bottom > box.bottom - 30 || r.top < 96)) out.push(n.tagName + '.' + n.className + ':' + (n.textContent || '').slice(0, 14));
            if (n.scrollWidth > n.clientWidth + 2 && getComputedStyle(n).display !== 'inline') out.push('溢出 ' + (n.textContent || '').slice(0, 14));
            if ([...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()) && parseFloat(getComputedStyle(n).fontSize) < 26) out.push('字太小 ' + n.textContent.slice(0, 14));
        });
        return { scene: i, problems: [...new Set(out)].slice(0, 6) };
    }).filter(x => x.problems.length).concat(TL.captions.filter(c => { const cap = document.getElementById('cap'); window.seek((c.start + c.end) / 2); return [...cap.children].reduce((a, n) => a + n.getBoundingClientRect().width, 0) > 1780; }).map(c => ({ caption: c.text })));

    document.addEventListener('DOMContentLoaded', build);
})();
