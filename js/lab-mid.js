/**
 * 中階班的情境模擬元件，接在 js/lab.js 之後載入。
 * 寫法與規則和 lab.js 相同：劇情放 js/cases/mid*.js，介面字串用 T('…')。
 */
(function () {
    'use strict';

    const { h, s, btn, verdict, tone, reveal, T, LABS } = window.CDC_Lab;
    const press = (group, on) => group.forEach(b => b.setAttribute('aria-pressed', String(b === on)));
    const again = (lab, label) => h('div', { class: 'lab-actions' }, btn(label, lab.restart, 'btn-outline'));

    // ==================== 選題：在有限人力內挑試辦項目 ====================
    LABS.portfolio = (body, c, lab) => {
        const on = new Set();
        const cost = h('b', {}), bar = h('div', { class: 'cal-fill' }), save = h('b', {});
        const used = () => [...on].reduce((t, i) => t + c.items[i].cost, 0);
        const paint = () => {
            const u = used();
            cost.textContent = T('{u} / {n} 人天', { u, n: c.budget });
            bar.style.width = Math.min(100, u / c.budget * 100) + '%';
            bar.className = 'cal-fill ' + (u > c.budget ? 'risk-hi' : 'risk-lo');
            save.textContent = T('{n} 小時', { n: [...on].reduce((t, i) => t + c.items[i].hours, 0) });
            submit.disabled = !on.size || u > c.budget;
        };
        const cards = c.items.map((x, i) => {
            const el = h('button', {
                type: 'button', class: 'pf-item', 'aria-pressed': 'false',
                onclick: () => {
                    on.has(i) ? on.delete(i) : on.add(i);
                    el.setAttribute('aria-pressed', String(on.has(i)));
                    paint();
                }
            }, h('strong', {}, x.name), h('span', { class: 'pf-desc' }, x.desc),
            h('span', { class: 'pf-facts' }, x.facts.map(f => h('span', {}, f))),
            h('span', { class: 'pf-cost' }, T('建置 {a} 人天，每週可省 {b} 小時', { a: x.cost, b: x.hours })));
            return el;
        });
        const submit = btn(T('提出這個組合'), () => {
            const picks = [...on].map(i => c.items[i]);
            const good = picks.filter(x => x.fit === 2).length, risky = picks.filter(x => x.fit === 0).length;
            const best = c.items.filter(x => x.fit === 2).length;
            const score = Math.max(0, good - risky);
            lab.save(score, best, { risky });
            cards.forEach((el, i) => {
                el.disabled = true;
                const x = c.items[i];
                el.classList.add(['no', 'so', 'ok'][x.fit]);
                el.append(h('span', { class: 'pf-fx' }, h('b', {}, on.has(i) ? T('八週後：') : T('如果選它：')), x.fx));
            });
            const panel = verdict({
                tone: risky ? 'bad' : tone(score / best), score: `${good} / ${best}`,
                title: risky ? c.titles.risky : good === best ? c.titles.good : c.titles.mid, body: [c.after]
            });
            foot.replaceWith(panel, again(lab, T('重新挑選')));
            reveal(panel);
        }, 'btn-primary', { disabled: true });
        const foot = h('div', { class: 'lab-actions sticky' }, submit,
            h('div', { class: 'pf-sum' }, h('span', {}, T('人力'), ' ', cost), h('div', { class: 'cal-track' }, bar), h('span', {}, T('預估每週省下'), ' ', save)));
        body.append(h('div', { class: 'pf' }, cards), foot);
        paint();
    };

    /** 設定條件比對：'cut=head' 要符合，'!cut=head' 要不符合 */
    const meets = (need, set) => need.every(n => {
        const [k, v] = n.replace('!', '').split('=');
        return (set[k] === v) !== (n[0] === '!');
    });

    /** 一列選項，回傳元素；選擇結果寫進 set */
    const setting = (o, set, onchange) => {
        const buttons = o.options.map(x => h('button', {
            type: 'button', class: 'choice', 'aria-pressed': String(set[o.id] === x.v),
            onclick: e => { set[o.id] = x.v; press(buttons, e.currentTarget); onchange && onchange(); }
        }, x.t));
        return h('div', { class: 'set-row' }, h('div', {}, h('b', {}, o.name), h('span', {}, o.desc)), h('div', { class: 'choice-row small', role: 'group', 'aria-label': o.name }, buttons));
    };

    // ==================== 知識庫設定台 ====================
    LABS.retrieval = (body, c, lab) => {
        const set = {};
        c.settings.forEach(o => { set[o.id] = o.def; });
        const out = h('div', {});
        const log = h('p', { class: 'lab-count' });
        const runs = [];
        const run = btn(T('用 {n} 個問題測試', { n: c.questions.length }), () => {
            let ok = 0;
            const rows = c.questions.map(q => {
                const r = q.outs.find(x => meets(x.need, set));
                if (r.ok) ok++;
                return h('li', { class: 'rq ' + (r.ok ? 'ok' : 'no') },
                    h('p', { class: 'rq-q' }, q.q),
                    h('p', { class: 'rq-src' }, h('b', {}, T('找到的段落：')), r.src),
                    h('p', {}, h('b', {}, T('回答：')), r.t),
                    r.issue && h('p', { class: 'wb-issue' }, r.issue));
            });
            runs.push(ok);
            const n = c.questions.length;
            lab.save(Math.max(...runs), n, { runs: runs.length });
            log.textContent = T('歷次結果：{list}', { list: runs.map(x => `${x}/${n}`).join(' → ') });
            const panel = verdict({
                tone: tone(ok / n), score: `${ok} / ${n}`,
                title: ok === n ? c.titles.good : c.titles.mid, body: [ok === n ? c.after : c.hint]
            });
            out.replaceChildren(panel, h('ol', { class: 'rqs' }, rows));
            reveal(panel);
        });
        body.append(h('div', { class: 'sets' }, c.settings.map(o => setting(o, set))), h('div', { class: 'lab-actions' }, run, log), out);
    };

    // ==================== 測試集：從過去的案件挑題 ====================
    LABS.evalset = (body, c, lab) => {
        const on = new Set();
        const count = h('span', { class: 'lab-count' });
        const items = c.items.map((x, i) => {
            const el = h('button', {
                type: 'button', class: 'ev-item', 'aria-pressed': 'false',
                onclick: () => {
                    if (!on.has(i) && on.size >= c.size) return;
                    on.has(i) ? on.delete(i) : on.add(i);
                    el.setAttribute('aria-pressed', String(on.has(i)));
                    paint();
                }
            }, h('b', {}, x.t), h('span', {}, x.d));
            return el;
        });
        const paint = () => {
            count.textContent = T('已選 {a} / {b} 件', { a: on.size, b: c.size });
            go.disabled = on.size < c.size;
            items.forEach((el, i) => el.classList.toggle('full', on.size >= c.size && !on.has(i)));
        };
        const go = btn(T('用這組題目測試系統'), () => {
            const picks = [...on].map(i => c.items[i]);
            const found = c.faults.filter(f => picks.some(x => x.hit === f.id));
            const wrong = picks.filter(x => x.hit).length;
            const acc = Math.round((c.size - wrong) / c.size * 100);
            lab.save(found.length, c.faults.length, { missed: c.faults.length - found.length });
            items.forEach((el, i) => { el.disabled = true; el.classList.remove('full'); if (c.items[i].hit) el.classList.add(on.has(i) ? 'ok' : 'no'); });
            const bars = h('div', { class: 'cal' }, [[T('你的測試集量到的正確率'), acc, 'conf-fill'], [T('上線後的實際正確率'), c.real, 'acc-fill']].map(([l, v, k]) =>
                h('div', { class: 'cal-row' }, h('span', {}, l), h('div', { class: 'cal-track' }, h('div', { class: 'cal-fill ' + k, style: `width:${v}%` })), h('b', {}, v + '%'))));
            const all = found.length === c.faults.length;
            const panel = verdict({
                tone: tone(found.length / c.faults.length), score: `${found.length} / ${c.faults.length}`,
                title: all ? c.titles.good : acc > c.real ? c.titles.high : c.titles.mid, body: [bars, c.after]
            });
            foot.replaceWith(panel,
                h('ul', { class: 'fault-list' }, c.faults.map(f => { const y = found.includes(f); return h('li', { class: y ? 'ok' : 'no' }, h('b', {}, y ? T('測到了') : T('沒測到')), h('p', {}, y ? f.found : f.missed)); })),
                again(lab, T('重新挑題')));
            reveal(panel);
        }, 'btn-primary', { disabled: true });
        const foot = h('div', { class: 'lab-actions sticky' }, go, count);
        body.append(h('div', { class: 'ev' }, items), foot);
        paint();
    };

    // ==================== 門檻：漏報與誤報 ====================
    LABS.threshold = (body, c, lab) => {
        let cut = c.start;
        const total = c.pos.length + c.neg.length;
        const stat = () => {
            const tp = c.pos.filter(x => x >= cut).length, fp = c.neg.filter(x => x >= cut).length;
            return { tp, fp, miss: c.pos.length - tp, load: tp + fp, acc: Math.round((tp + c.neg.length - fp) / total * 100) };
        };
        const plot = h('div', { class: 'th-plot' }), out = h('output', { class: 'conf-value' }), nums = h('div', { class: 'th-nums' });
        const range = h('input', { type: 'range', id: 'th-cut', min: 5, max: 95, step: 5, value: cut, oninput: e => { cut = Number(e.target.value); draw(); } });
        const result = h('div', {});

        function draw() {
            const w = Math.max(300, plot.clientWidth || 640), H = 160, B = 30, L = 8;
            const x = v => L + v / 100 * (w - L * 2);
            const svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: w, height: H, role: 'img', 'aria-label': T('{n} 件通報依分數分布，門檻 {c} 分', { n: total, c: cut }) });
            const step = 5, r = Math.min(7, (w - L * 2) / 20 / 2.6);
            const stack = {};
            svg.append(s('rect', { x: x(cut), y: 4, width: w - L - x(cut), height: H - B - 4, class: 'th-zone' }));
            [[c.neg, 'neg'], [c.pos, 'pos']].forEach(([list, k]) => list.forEach(v => {
                const b = Math.min(19, Math.floor(v / step)), n = stack[b] = (stack[b] || 0) + 1;
                const col = (n - 1) % 2, row = Math.floor((n - 1) / 2);
                svg.append(s('circle', { cx: x(b * step + 1.5) + col * r * 2.1 + r, cy: H - B - r - 2 - row * r * 2.1, r: r - 0.6, class: k + (k === 'pos' && v < cut ? ' lost' : '') }));
            }));
            svg.append(s('line', { x1: x(cut), x2: x(cut), y1: 4, y2: H - B, class: 'th-line' }), s('line', { x1: L, x2: w - L, y1: H - B, y2: H - B, class: 'grid' }));
            [0, 25, 50, 75, 100].forEach(v => svg.append(s('text', { x: x(v), y: H - 9, 'text-anchor': v === 0 ? 'start' : v === 100 ? 'end' : 'middle' }, String(v))));
            plot.replaceChildren(svg);
            const st = stat();
            out.textContent = String(cut);
            const cell = (v, l, bad) => h('div', { class: bad ? 'bad' : '' }, h('b', {}, v), h('span', {}, l));
            nums.replaceChildren(
                cell(st.miss, T('漏掉的（共 {n} 件該追查）', { n: c.pos.length }), st.miss > 0),
                cell(st.load, T('要人工看的件數'), st.load > c.capacity),
                cell(T('{n} 小時', { n: (st.load * c.minutes / 60).toFixed(1) }), T('每週覆核時間'), st.load > c.capacity),
                cell(st.acc + '%', T('正確率')));
        }
        const go = btn(T('採用這個門檻'), () => {
            const st = stat();
            const v = c.verdicts.find(x => (x.miss === undefined || st.miss <= x.miss) && (x.load === undefined || st.load <= x.load));
            lab.save(v.score, 2, { miss: st.miss, load: st.load });
            const panel = verdict({ tone: ['bad', 'mid', 'good'][v.score], title: v.title, body: [v.text, c.after] });
            result.replaceChildren(panel);
            reveal(panel);
        });
        body.append(plot,
            h('p', { class: 'th-key' }, h('i', { class: 'neg' }), T('例行通報'), ' ', h('i', { class: 'pos' }), T('事後證明該追查的')),
            h('label', { class: 'conf', for: 'th-cut' }, h('span', {}, T('幾分以上要人工看')), range, out), nums, h('div', { class: 'lab-actions' }, go), result);
        new ResizeObserver(draw).observe(plot);
        draw();
    };

    // ==================== 流程設計：誰做哪一步，防線放哪裡 ====================
    LABS.pipeline = (body, c, lab) => {
        const set = {}, guards = new Set();
        c.steps.forEach(o => { set[o.id] = o.def; });
        const minutes = () => c.steps.reduce((t, o) => t + o.options.find(x => x.v === set[o.id]).min, 0) + c.guards.filter(g => guards.has(g.id)).reduce((t, g) => t + g.min, 0);
        const sum = h('p', { class: 'wb-status' });
        const out = h('div', {});
        const paint = () => {
            const m = minutes();
            sum.textContent = T('每週人工 {h} 小時（目標 {g} 小時以內）', { h: (m / 60).toFixed(1), g: c.goal });
            sum.dataset.ok = String(m / 60 <= c.goal);
        };
        const gs = c.guards.map(g => {
            const el = h('button', {
                type: 'button', class: 'wb-toggle', 'aria-pressed': 'false',
                onclick: () => {
                    if (!guards.has(g.id) && guards.size >= c.maxGuards) return;
                    guards.has(g.id) ? guards.delete(g.id) : guards.add(g.id);
                    set['g-' + g.id] = guards.has(g.id) ? 'on' : 'off';
                    el.setAttribute('aria-pressed', String(guards.has(g.id)));
                    gs.forEach((b, i) => b.classList.toggle('full', guards.size >= c.maxGuards && !guards.has(c.guards[i].id)));
                    paint();
                }
            }, h('b', {}, g.name), h('span', {}, g.desc));
            return el;
        });
        const run = btn(T('用 {n} 批舊資料重播', { n: c.weeks.length }), () => {
            let ok = 0;
            const rows = c.weeks.map(w => {
                const r = w.outs.find(x => meets(x.need, set));
                if (r.ok) ok++;
                return h('li', { class: r.ok ? 'ok' : 'no' }, h('b', {}, w.name), h('p', { class: 'pl-event' }, w.event), h('p', {}, r.t));
            });
            const fits = minutes() / 60 <= c.goal, n = c.weeks.length;
            lab.save(ok === n && !fits ? n - 1 : ok, n, { escaped: n - ok, hours: minutes() / 60 });
            const panel = verdict({
                tone: ok === n && fits ? 'good' : ok >= n - 1 ? 'mid' : 'bad', score: `${ok} / ${n}`,
                title: ok < n ? c.titles.leak : fits ? c.titles.good : c.titles.slow, body: [ok < n ? c.hint : fits ? c.after : c.slowHint]
            });
            out.replaceChildren(panel, h('ol', { class: 'pl-weeks' }, rows));
            reveal(panel);
        });
        body.append(h('div', { class: 'sets' }, c.steps.map(o => setting(o, set, paint))),
            h('p', { class: 'field-label' }, T('再加防線，最多 {n} 道', { n: c.maxGuards })), h('div', { class: 'wb-toggles' }, gs), sum, h('div', { class: 'lab-actions' }, run), out);
        paint();
    };

    // ==================== 讀執行紀錄：找到第一個出錯的步驟 ====================
    LABS.logread = (body, c, lab) => {
        let step = null, cause = null;
        const lines = c.log.map((l, i) => h('button', {
            type: 'button', class: 'lg-line', 'aria-pressed': 'false',
            onclick: e => { step = i; press(lines, e.currentTarget); submit.disabled = cause === null; }
        }, h('time', {}, l.at), h('span', { class: 'lg-act' }, l.act), h('span', { class: 'lg-out' }, l.out)));
        const causes = c.causes.map((x, i) => h('button', {
            type: 'button', class: 'choice story-choice', 'aria-pressed': 'false',
            onclick: e => { cause = i; press(causes, e.currentTarget); submit.disabled = step === null; }
        }, x.t));
        const submit = btn(T('送出判斷'), () => {
            const okStep = step === c.first, okCause = !!c.causes[cause].ok;
            lab.save((okStep ? 1 : 0) + (okCause ? 1 : 0), 2);
            lines.forEach((b, i) => { b.disabled = true; if (i === c.first) b.classList.add('key'); else if (i === step) b.classList.add('wrong'); });
            causes.forEach((b, i) => { b.disabled = true; if (c.causes[i].ok) b.classList.add('key'); else if (i === cause) b.classList.add('wrong'); });
            const panel = verdict({
                tone: okStep && okCause ? 'good' : okStep || okCause ? 'mid' : 'bad', score: `${(okStep ? 1 : 0) + (okCause ? 1 : 0)} / 2`,
                title: okStep ? c.titles.found : c.titles.late, body: [okStep ? c.stepOk : c.stepNo, c.causes[cause].why, c.after]
            });
            foot.replaceWith(panel, again(lab, T('重新判斷')));
            reveal(panel);
        }, 'btn-primary', { disabled: true });
        const foot = h('div', { class: 'lab-actions' }, submit, h('span', { class: 'lab-count' }, T('兩題都選好才能送出')));
        body.append(h('p', { class: 'field-label' }, c.askStep), h('div', { class: 'lg' }, lines),
            h('p', { class: 'field-label' }, c.askCause), h('div', { class: 'story-choices' }, causes), foot);
    };

    // ==================== 監測：什麼時候該介入 ====================
    LABS.drift = (body, c, lab) => {
        let wk = c.start;
        const table = h('div', { class: 'table-wrap' }), note = h('div', { class: 'story-msg' }), foot = h('div', { class: 'lab-actions' }), result = h('div', {});
        const spark = (vals, max) => {
            const W = 150, H = 34, n = c.weeks.length, x = i => 4 + i * (W - 8) / (n - 1), y = v => H - 4 - v / max * (H - 8);
            const pts = vals.map((v, i) => `${x(i)},${y(v)}`).join(' ');
            return s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, 'aria-hidden': 'true', class: 'spark' },
                s('polyline', { points: pts }), s('circle', { cx: x(vals.length - 1), cy: y(vals[vals.length - 1]), r: 3.5 }));
        };
        const paint = () => {
            const seen = c.weeks.slice(0, wk + 1);
            table.replaceChildren(h('table', { class: 'data' },
                h('thead', {}, h('tr', {}, h('th', {}, T('指標')), seen.map(w => h('th', { class: 'num' }, w.name)), h('th', {}, T('走勢')))),
                h('tbody', {}, c.metrics.map((m, k) => h('tr', {}, h('td', {}, m.name), seen.map(w => h('td', { class: 'num' }, w.v[k] + (m.unit || ''))), h('td', {}, spark(seen.map(w => w.v[k]), m.max)))))));
            table.scrollLeft = table.scrollWidth;
            note.replaceChildren(h('b', {}, seen[wk].who), h('p', {}, seen[wk].note));
        };
        const stop = () => {
            const r = c.results.find(x => wk <= x.upto);
            lab.save(r.score, 2, { week: wk + 1 });
            const panel = verdict({ tone: ['bad', 'mid', 'good'][r.score], title: r.title, body: [r.text, c.after] });
            foot.remove();
            result.replaceChildren(panel, again(lab, T('從頭再監測一次')));
            reveal(panel);
        };
        const next = btn(T('一切正常，看下一週'), () => {
            if (wk === c.weeks.length - 1) return stop();
            wk++;
            paint();
            if (wk === c.weeks.length - 1) next.textContent = T('維持現狀，結束試辦');
        });
        foot.append(next, btn(T('現在介入'), stop, 'btn-outline'));
        body.append(table, note, foot, result);
        paint();
    };

    // 進階班的元件（js/lab-adv.js）共用
    Object.assign(window.CDC_Lab, { press, again, meets });
})();
