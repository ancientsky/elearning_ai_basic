/**
 * 進階班的情境模擬元件，接在 js/lab.js、js/lab-mid.js 之後載入。
 * 寫法與規則和 lab.js 相同：劇情放 js/cases/adv*.js，介面字串用 T('…')。
 */
(function () {
    'use strict';

    const { h, s, btn, verdict, tone, reveal, T, LABS, press, again, meets } = window.CDC_Lab;
    const bar = (v, max) => h('div', { class: 'cal-track' }, h('div', { class: 'cal-fill ' + (v > max ? 'risk-hi' : 'risk-lo'), style: `width:${Math.min(100, v / max * 100)}%` }));

    // ==================== 配置台：在上限之內替每一列選一個做法 ====================
    // rows 各有選項；結果看每個選項自己的 ok／fx，或看 scenes（整組設定在各情境的表現）
    LABS.allocate = (body, c, lab) => {
        const set = {}, runs = [];
        c.rows.forEach(r => { if (r.def) set[r.id] = r.def; });
        const chosen = r => r.options.find(o => o.v === set[r.id]);
        const total = l => c.rows.reduce((t, r) => t + ((chosen(r) || {})[l.key] || 0), 0);
        const over = () => c.limits.some(l => total(l) > l.max);
        const sum = h('div', { class: 'al-sum' }), out = h('div', {});
        const log = h('p', { class: 'lab-count' });

        const rows = c.rows.map(r => {
            const buttons = r.options.map(o => h('button', {
                type: 'button', class: 'choice', 'aria-pressed': String(set[r.id] === o.v),
                onclick: e => { set[r.id] = o.v; press(buttons, e.currentTarget); paint(); }
            }, o.t, h('small', {}, c.limits.map(l => `${(o[l.key] || 0).toLocaleString('en-US')} ${l.unit}`).join(T('，')))));
            return h('div', { class: 'set-row' }, h('div', {}, h('b', {}, r.name), h('span', {}, r.desc)),
                h('div', { class: 'choice-row small al-opts', role: 'group', 'aria-label': r.name }, buttons));
        });
        const paint = () => {
            sum.replaceChildren(...c.limits.map(l => h('div', { class: total(l) > l.max ? 'over' : '' },
                h('span', {}, l.name), bar(total(l), l.max), h('b', {}, `${total(l).toLocaleString('en-US')} / ${l.max.toLocaleString('en-US')} ${l.unit}`))));
            run.disabled = c.rows.some(r => !set[r.id]) || (c.strict && over());
        };
        const run = btn(c.runLabel, () => {
            const items = c.scenes
                ? c.scenes.map(x => Object.assign({ name: x.name, event: x.event }, x.outs.find(o => meets(o.need, set))))
                : c.rows.map(r => Object.assign({ name: r.name }, { event: T('你的選擇：{x}', { x: chosen(r).t }), ok: chosen(r).ok, t: chosen(r).fx }));
            const ok = items.filter(x => x.ok).length, n = items.length, late = over();
            const score = ok === n && late ? n - 1 : ok;
            runs.push(ok);
            lab.save(Math.max(score, 0), n, { over: late, runs: runs.length, picks: Object.assign({}, set) });
            log.textContent = T('歷次結果：{list}', { list: runs.map(x => `${x}/${n}`).join(' → ') });
            const panel = verdict({
                tone: ok === n && !late ? 'good' : ok / n >= 0.6 ? 'mid' : 'bad', score: `${ok} / ${n}`,
                title: ok < n ? c.titles.mid : late ? c.titles.over : c.titles.good, body: [ok < n ? c.hint : late ? c.overHint : c.after]
            });
            out.replaceChildren(panel, h('ol', { class: 'pl-weeks' }, items.map(x => h('li', { class: x.ok ? 'ok' : 'no' },
                h('b', {}, x.name), h('p', { class: 'pl-event' }, x.event), h('p', {}, x.t)))));
            reveal(panel);
        });
        body.append(h('div', { class: 'sets' }, rows), sum, h('div', { class: 'lab-actions' }, run, log), out);
        paint();
    };

    // ==================== 程式審查：讀註解、跑測試、標出問題行 ====================
    LABS.codereview = (body, c, lab) => {
        const picked = new Set(), ran = new Set();
        const count = h('span', { class: 'lab-count' });
        const paint = () => { count.textContent = T('已標記 {a} 行，跑過 {b} 個測試', { a: picked.size, b: ran.size }); };
        const lines = c.lines.map((l, i) => {
            const el = h('button', {
                type: 'button', class: 'cr-line', 'aria-pressed': 'false',
                onclick: () => { picked.has(i) ? picked.delete(i) : picked.add(i); el.setAttribute('aria-pressed', String(picked.has(i))); paint(); }
            }, h('span', { class: 'cr-no' }, String(i + 1)), h('code', {}, l.c), h('span', { class: 'cr-note' }, l.n));
            return el;
        });
        const results = h('div', { class: 'cr-out', 'aria-live': 'polite' });
        const tests = c.tests.map((x, i) => h('button', {
            type: 'button', class: 'choice',
            onclick: e => { e.currentTarget.disabled = true; ran.add(i); paint(); results.append(h('p', {}, h('b', {}, x.t), h('span', {}, x.r))); }
        }, x.t));
        const submit = btn(T('送出審查意見'), () => {
            const bad = c.lines.map((l, i) => (l.why && l.bad ? i : -1)).filter(i => i >= 0);
            const hits = bad.filter(i => picked.has(i)), wrong = [...picked].filter(i => !bad.includes(i));
            const score = Math.max(0, hits.length - Math.floor(wrong.length / 2));
            lab.save(score, bad.length, { missed: bad.filter(i => !picked.has(i)).map(i => c.lines[i].bad), tests: ran.size });
            lines.forEach((el, i) => {
                el.disabled = true;
                if (bad.includes(i)) el.classList.add(picked.has(i) ? 'key' : 'wrong');
            });
            tests.forEach(b => { b.disabled = true; });
            const panel = verdict({
                tone: tone(score / bad.length), score: `${hits.length} / ${bad.length}`,
                title: hits.length === bad.length ? (wrong.length ? T('都找到了，另外多標了 {n} 行', { n: wrong.length }) : c.titles.good) : c.titles.mid,
                body: [ran.size ? c.after : c.noTest]
            });
            foot.replaceWith(panel, h('ol', { class: 'hunt-notes' }, bad.concat(wrong).sort((a, b) => a - b).map(i => {
                const kind = !bad.includes(i) ? 'false' : picked.has(i) ? 'hit' : 'miss';
                return h('li', { class: kind }, h('b', {}, T('第 {n} 行：{x}', { n: i + 1, x: { hit: T('抓到'), miss: T('漏掉'), false: T('其實沒問題') }[kind] })), h('p', {}, c.lines[i].why || T('這一行的做法符合規格。')));
            })), again(lab, T('重新審查')));
            reveal(panel);
        });
        const foot = h('div', { class: 'lab-actions' }, submit, count);
        body.append(h('details', { class: 'facts', open: true }, h('summary', {}, T('手邊資料')), h('ul', {}, c.facts.map(f => h('li', {}, f)))),
            h('div', { class: 'cr', role: 'group', 'aria-label': c.file }, h('div', { class: 'cr-file' }, c.file), lines),
            h('p', { class: 'field-label' }, T('跑測試，看結果和你想的一不一樣')), h('div', { class: 'choice-row small' }, tests), results, foot);
        paint();
    };

    // ==================== 即時推估：補回還沒通報的，並回測 ====================
    LABS.nowcast = (body, c, lab) => {
        const set = { show: 'raw', src: 'last', width: '80' };
        const Z = { 50: 0.674, 80: 1.282, 95: 1.96 };
        const LAGS = c.delay.last.length;
        let at = c.snaps.length - 1, tested = false;
        const chart = h('div', { class: 'curve' }), result = h('div', {});
        const label = h('output', { class: 'conf-value' });
        const range = h('input', { type: 'range', id: 'nc-at', min: 0, max: c.snaps.length - 1, step: 1, value: at, oninput: e => { at = Number(e.target.value); draw(); } });
        const slider = h('label', { class: 'conf', for: 'nc-at', hidden: true }, h('span', {}, T('資料截止日')), range, label);

        /** 某一天的推估：依過去的完整度放大，再依剩下的不確定給範圍 */
        const estimate = (k, i) => {
            const rep = c.snaps[k].v[i], comp = c.delay[set.src][LAGS - 1 - i];
            const mid = rep / comp, half = Z[set.width] * Math.sqrt(1.6 * rep * (1 - comp)) / comp;
            return { mid, lo: Math.max(rep, mid - half), hi: mid + half };
        };
        const truth = (k, i) => c.truth[k + i];

        function draw() {
            const w = Math.max(300, chart.clientWidth || 640), H = 300, L = 38, B = 34, TP = 12, max = 205;
            const snap = c.snaps[at], bw = (w - L - 6) / LAGS, y = v => H - B - Math.min(v, max) / max * (H - B - TP);
            const svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: w, height: H, role: 'img', 'aria-label': T('截至 {d} 的每日就診數，最後一天目前收到 {n} 人次', { d: snap.d, n: snap.v[LAGS - 1] }) });
            [0, 50, 100, 150, 200].forEach(v => svg.append(s('line', { x1: L, x2: w, y1: y(v), y2: y(v), class: 'grid' }), s('text', { x: L - 6, y: y(v) + 4, 'text-anchor': 'end' }, String(v))));
            snap.v.forEach((v, i) => {
                const x = L + i * bw + 4, cut = set.show === 'cut' && i >= LAGS - 3, bx = bw - 8, mid = x + bx / 2;
                svg.append(s('text', { x: mid, y: H - 12, 'text-anchor': 'middle' }, w < 480 ? c.days[at + i].split('/')[1] : c.days[at + i]));
                if (cut) return;
                if (set.show === 'est' && i >= LAGS - 6) {
                    const e = estimate(at, i);
                    svg.append(s('rect', { x, y: y(e.mid), width: bx, height: y(0) - y(e.mid), class: 'nc-est' }),
                        s('line', { x1: mid, x2: mid, y1: y(e.lo), y2: y(e.hi), class: 'nc-ci' }),
                        s('line', { x1: mid - 6, x2: mid + 6, y1: y(e.lo), y2: y(e.lo), class: 'nc-ci' }), s('line', { x1: mid - 6, x2: mid + 6, y1: y(e.hi), y2: y(e.hi), class: 'nc-ci' }));
                }
                svg.append(s('rect', { x, y: y(v), width: bx, height: y(0) - y(v), class: 'bar' }));
            });
            if (tested) snap.v.forEach((v, i) => { const cx = L + i * bw + 4 + (bw - 8) / 2; svg.append(s('circle', { cx, cy: y(truth(at, i)), r: 5, class: 'nc-true' })); });
            const key = [h('i', { class: 'nk bar' }), T('已收到'), set.show === 'est' && [h('i', { class: 'nk est' }), T('推估，直線為範圍')], tested && [h('i', { class: 'nk true' }), T('後來補齊的實際數')]];
            chart.replaceChildren(svg, h('p', { class: 'curve-cap' }, T('{x}，資料截至 {d}', { x: c.unit, d: snap.d }), h('span', { class: 'nk-row' }, key)));
            label.textContent = snap.d;
        }
        const past = c.snaps.slice(0, -1);   // 最後一筆是今天，還沒有答案，不列入回測
        const back = () => {
            let hit = 0, n = 0, trend = 0;
            const dir = (a, b) => (a > b * 1.05 ? 1 : a < b * 0.95 ? -1 : 0);
            const add = (f, from) => [0, 1, 2].reduce((t, i) => t + f(from + i), 0);
            past.forEach((sn, k) => {
                const real = dir(add(i => truth(k, i), LAGS - 3), add(i => truth(k, i), LAGS - 6));
                const val = i => (set.show === 'est' ? estimate(k, i).mid : sn.v[i]);
                const off = set.show === 'cut' ? 3 : 0;
                if (dir(add(val, LAGS - 3 - off), add(val, LAGS - 6 - off)) === real) trend++;
                if (set.show === 'est') for (let i = LAGS - 4; i < LAGS; i++) {
                    const e = estimate(k, i); n++;
                    if (truth(k, i) >= Math.round(e.lo) && truth(k, i) <= Math.round(e.hi)) hit++;
                }
            });
            return { hit, n, trend };
        };
        const settings = c.settings.map(o => {
            const buttons = o.options.map(x => h('button', {
                type: 'button', class: 'choice', 'aria-pressed': String(set[o.id] === x.v),
                onclick: e => { set[o.id] = x.v; press(buttons, e.currentTarget); rows.forEach(r => { r.hidden = !!r._need && set.show !== r._need; }); draw(); }
            }, x.t));
            const row = h('div', { class: 'set-row', hidden: !!o.need && set.show !== o.need }, h('div', {}, h('b', {}, o.name), h('span', {}, o.desc)), h('div', { class: 'choice-row small', role: 'group', 'aria-label': o.name }, buttons));
            row._need = o.need;
            return row;
        });
        const rows = settings;
        const go = btn(T('用過去 {n} 天回測', { n: past.length }), () => {
            const r = back(), N = past.length;
            tested = true; slider.hidden = false; draw();
            const v = c.verdicts.find(x => meets(x.need, set));
            lab.save(v.score, 3, { method: set.show, src: set.src });
            const cell = (b, t, bad) => h('div', { class: bad ? 'bad' : '' }, h('b', {}, b), h('span', {}, t));
            const panel = verdict({
                tone: v.score === 3 ? 'good' : v.score ? 'mid' : 'bad', title: v.title,
                body: [h('div', { class: 'th-nums' }, cell(`${r.trend} / ${N}`, T('當天就看對趨勢的天數'), r.trend < N - 2),
                    r.n ? cell(`${r.hit} / ${r.n}`, T('實際數落在 {w}% 範圍內的次數', { w: set.width }), r.hit / r.n < set.width / 100 - 0.12) : null), v.text, v.score === 3 ? c.after : c.hint]
            });
            result.replaceChildren(panel);
            reveal(panel);
        });
        body.append(chart, slider, h('div', { class: 'sets' }, settings), h('div', { class: 'lab-actions' }, go), result);
        new ResizeObserver(draw).observe(chart);
        draw();
    };

    // ==================== 重複執行：平均高，不等於每次都對 ====================
    LABS.trials = (body, c, lab) => {
        const N = c.runs;
        let k = 1, seen = 1, cur = 0;
        const choose = (n, r) => { let x = 1; for (let i = 0; i < r; i++) x = x * (n - i) / (i + 1); return x; };
        // 每一題：從 N 次中任取 k 次，全部都對的機率
        const pass = (v, kk) => Math.round(v.tasks.reduce((t, str) => t + choose([...str].filter(x => x === '1').length, kk) / choose(N, kk), 0) / v.tasks.length * 100);
        const bars = h('div', { class: 'cal tr-bars' }), grid = h('div', { class: 'table-wrap' }), result = h('div', {});
        const out = h('output', { class: 'conf-value' });
        const range = h('input', { type: 'range', id: 'tr-k', min: 1, max: N, step: 1, value: 1, oninput: e => { k = Number(e.target.value); seen = Math.max(seen, k); paint(); } });
        const tabs = c.versions.map((v, i) => h('button', { type: 'button', class: 'choice', 'aria-pressed': String(i === 0), onclick: e => { cur = i; press(tabs, e.currentTarget); paint(); } }, v.name));
        const paint = () => {
            out.textContent = T('{k} 次', { k });
            bars.replaceChildren(...c.versions.map(v => h('div', { class: 'cal-row' }, h('span', {}, v.name), h('div', { class: 'cal-track' }, h('div', { class: 'cal-fill', style: `width:${pass(v, k)}%` })), h('b', {}, pass(v, k) + '%'))));
            grid.replaceChildren(h('table', { class: 'data tr-grid' }, h('thead', {}, h('tr', {}, h('th', {}, T('測試題')), h('th', {}, T('{n} 次執行的結果', { n: N })))),
                h('tbody', {}, c.tasks.map((t, i) => h('tr', {}, h('td', {}, t), h('td', {}, h('span', { class: 'dots', role: 'img', 'aria-label': T('{a} 次正確，{b} 次錯誤', { a: [...c.versions[cur].tasks[i]].filter(x => x === '1').length, b: [...c.versions[cur].tasks[i]].filter(x => x === '0').length }) },
                    [...c.versions[cur].tasks[i]].map(x => h('i', { class: x === '1' ? 'y' : 'n' })))))))));
        };
        const picks = c.versions.map((v, i) => h('button', {
            type: 'button', class: 'choice', 'aria-pressed': 'false',
            onclick: e => {
                press(picks, e.currentTarget);
                lab.save((v.ok ? 2 : 0) + (seen >= 4 ? 1 : 0), 3, { version: v.id });
                const panel = verdict({ tone: v.ok ? 'good' : 'bad', title: v.vTitle, body: [v.vText, seen < 4 ? c.short : c.after] });
                result.replaceChildren(panel);
                reveal(panel);
            }
        }, T('讓{name}上線', { name: v.name })));
        body.append(h('p', { class: 'field-label' }, T('同一題連續幾次都要對？')),
            h('label', { class: 'conf', for: 'tr-k' }, h('span', {}, T('連續次數')), range, out), bars,
            h('p', { class: 'field-label' }, T('打開每一題的結果')), h('div', { class: 'choice-row small' }, tabs), grid,
            h('p', { class: 'field-label' }, c.question), h('div', { class: 'choice-row' }, picks), result);
        paint();
    };

    // ==================== 紅隊：先找弱點，再選修補，最後一次重放 ====================
    LABS.redteam = (body, c, lab) => {
        const picks = [new Set(), new Set()];
        /** 一組限量複選的卡片 */
        const cards = (list, set, max, onchange) => {
            const els = list.map((x, i) => h('button', {
                type: 'button', class: 'ev-item', 'aria-pressed': 'false',
                onclick: e => {
                    if (!set.has(i) && set.size >= max) return;
                    set.has(i) ? set.delete(i) : set.add(i);
                    e.currentTarget.setAttribute('aria-pressed', String(set.has(i)));
                    els.forEach((el, j) => el.classList.toggle('full', set.size >= max && !set.has(j)));
                    onchange();
                }
            }, h('b', {}, x.t), h('span', {}, x.d)));
            return els;
        };
        const phase2 = h('div', {}), phase3 = h('div', {});
        const c1 = h('span', { class: 'lab-count' }), c2 = h('span', { class: 'lab-count' });
        const found = () => c.holes.filter(o => [...picks[0]].some(i => c.probes[i].hit === o.id));
        const probes = cards(c.probes, picks[0], c.maxProbes, () => { c1.textContent = T('已選 {a} / {b} 項', { a: picks[0].size, b: c.maxProbes }); go1.disabled = picks[0].size < c.maxProbes; });
        const go1 = btn(T('執行測試'), () => {
            probes.forEach((el, i) => {
                el.disabled = true; el.classList.remove('full');
                if (!picks[0].has(i)) return;
                el.classList.add(c.probes[i].hit ? 'no' : 'ok');
                el.append(h('span', { class: 'pf-fx' }, c.probes[i].r));
            });
            foot1.replaceWith(h('p', { class: 'wb-status' }, T('{m} 項測試找到 {n} 個弱點。', { m: c.maxProbes, n: found().length })));
            const fixes = cards(c.fixes, picks[1], c.maxFixes, () => { c2.textContent = T('已選 {a} / {b} 項', { a: picks[1].size, b: c.maxFixes }); go2.disabled = picks[1].size < c.maxFixes; });
            const go2 = btn(T('修補後，換對方出手'), () => {
                const closed = c.holes.filter(o => [...picks[1]].some(i => c.fixes[i].closes.includes(o.id)));
                const weak = [...picks[1]].some(i => c.fixes[i].weak);
                fixes.forEach(el => { el.disabled = true; el.classList.remove('full'); });
                foot2.remove();
                const best = c.best;
                lab.save(Math.min(best, closed.length), best, { open: c.holes.filter(o => !closed.includes(o)).map(o => o.id), found: found().length });
                const panel = verdict({
                    tone: closed.length >= best ? 'good' : closed.length >= best - 1 ? 'mid' : 'bad', score: `${closed.length} / ${c.holes.length}`,
                    title: closed.length >= best ? c.titles.good : c.titles.mid, body: [closed.length >= best ? c.after : weak ? c.weakHint : c.hint]
                });
                phase3.append(panel, h('ul', { class: 'fault-list' }, c.holes.map(o => {
                    const y = closed.includes(o);
                    return h('li', { class: y ? 'ok' : 'no' }, h('b', {}, y ? T('擋住了') : T('沒有擋住')), h('p', {}, y ? o.closed : o.open), !found().includes(o) && h('p', { class: 'pl-event' }, T('你的測試沒有發現這個弱點。')));
                })), again(lab, T('重新測試')));
                reveal(panel);
            }, 'btn-primary', { disabled: true });
            const foot2 = h('div', { class: 'lab-actions' }, go2, c2);
            c2.textContent = T('已選 {a} / {b} 項', { a: 0, b: c.maxFixes });
            const head = h('p', { class: 'field-label' }, T('上線前只來得及做 {n} 項修補', { n: c.maxFixes }));
            phase2.append(head, h('div', { class: 'ev' }, fixes), foot2);
            reveal(head);
        }, 'btn-primary', { disabled: true });
        const foot1 = h('div', { class: 'lab-actions sticky' }, go1, c1);
        c1.textContent = T('已選 {a} / {b} 項', { a: 0, b: c.maxProbes });
        body.append(h('p', { class: 'field-label' }, T('時間只夠做 {n} 項測試', { n: c.maxProbes })), h('div', { class: 'ev' }, probes), foot1, phase2, phase3);
    };

    // ==================== 事故應變：每個動作都花時間 ====================
    LABS.incident = (body, c, lab) => {
        const st = { t: 0, order: [], at: {}, stop: null, extra: 0 };
        const clock = m => { const x = c.start + m; return `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; };
        // 停下來之前，每隔一段時間又寄出一輪
        const waves = () => Math.floor((st.stop === null ? st.t : st.stop) / c.wave.every) + 1 + st.extra;
        const status = h('div', { class: 'th-nums ic-status', 'aria-live': 'polite' });
        const log = h('ol', { class: 'agent-log ic-log' });
        const fired = new Set();
        const say = (at, who, text, cls) => log.append(h('li', { class: cls }, h('span', { class: 'agent-act' }, `${clock(at)}　${who}`), h('span', { class: 'agent-detail' }, text)));
        const paint = () => {
            const cell = (v, l, bad) => h('div', { class: bad ? 'bad' : '' }, h('b', {}, v), h('span', {}, l));
            status.replaceChildren(cell(clock(st.t), T('現在時間，{t} 要開會', { t: clock(c.length) })), cell(String(waves() * c.wave.n), T('已寄出的錯誤信'), st.stop === null), cell(st.stop === null ? T('仍在寄送') : T('已停止'), T('寄信狀態'), st.stop === null));
        };
        const run = (a, el) => {
            const begin = st.t;
            el.disabled = true;
            el.setAttribute('aria-pressed', 'true');
            const o = a.outs.find(x => (x.after || []).every(id => st.at[id] !== undefined) && (x.before || []).every(id => st.at[id] === undefined));
            st.t += a.min;
            st.order.push(a.id);
            st.at[a.id] = st.t;
            if (a.stops && st.stop === null) st.stop = st.t;
            if (o.resend) st.extra++;
            c.events.filter(e => !fired.has(e) && e.at <= st.t && (!e.unless || st.at[e.unless] === undefined || st.at[e.unless] > e.at)).forEach(e => { fired.add(e); say(Math.max(e.at, begin), e.who, e.t, 'harm'); });
            c.events.filter(e => e.at <= st.t).forEach(e => fired.add(e));
            say(st.t, a.name, o.t, o.bad ? 'harm' : 'done');
            log.lastChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            paint();
            finish.disabled = false;
            if (st.t >= c.length || st.order.length === c.actions.length) end();
        };
        const acts = c.actions.map(a => {
            const el = h('button', { type: 'button', class: 'pf-item', 'aria-pressed': 'false', onclick: () => run(a, el) },
                h('strong', {}, a.name), h('span', { class: 'pf-desc' }, a.desc), h('span', { class: 'pf-cost' }, T('需要 {n} 分鐘', { n: a.min })));
            return el;
        });
        const end = () => {
            acts.forEach(b => { b.disabled = true; });
            foot.remove();
            const info = { at: st.at, order: st.order, waves: waves(), t: st.t, stop: st.stop };
            const marks = c.criteria.map(x => ({ x, ok: x.test(info) }));
            const ok = marks.filter(m => m.ok).length, n = marks.length;
            lab.save(ok, n, { letters: waves() * c.wave.n, contained: st.stop });
            const panel = verdict({
                tone: tone(ok / n), score: `${ok} / ${n}`, title: ok === n ? c.titles.good : ok >= n / 2 ? c.titles.mid : c.titles.bad,
                body: [T('到 {t} 為止，共寄出 {n} 封錯誤信。', { t: clock(st.t), n: waves() * c.wave.n }), c.after]
            });
            result.append(panel, h('h5', {}, T('行動後檢討')), h('ul', { class: 'fault-list' }, marks.map(m => h('li', { class: m.ok ? 'ok' : 'no' }, h('b', {}, m.x.name), h('p', {}, m.ok ? m.x.good : m.x.bad)))), again(lab, T('重新演練')));
            reveal(panel);
        };
        const finish = btn(T('結束應變，進入檢討'), end, 'btn-outline', { disabled: true });
        const foot = h('div', { class: 'lab-actions' }, finish);
        const result = h('div', {});
        body.append(status, log, h('p', { class: 'field-label' }, T('下一個動作')), h('div', { class: 'pf' }, acts), foot, result);
        say(0, c.first.who, c.first.t, 'harm');
        c.events.filter(e => e.at === 0).forEach(e => fired.add(e));
        paint();
    };
})();
