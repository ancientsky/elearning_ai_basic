/**
 * 情境模擬元件
 * 用法：<section class="lab" data-lab="元件名稱" data-case="劇情代號"></section>
 * 劇情資料放在 js/cases/*.js 的 window.CASES[代號]。
 * 全部在瀏覽器端以規則判定，不會呼叫任何 AI，也不會送出學員輸入的內容。
 */
(function () {
    'use strict';

    const API = () => window.CDC_Learning;
    const T = (text, vars) => API().T(text, vars);

    // ==================== Helpers ====================
    function h(tag, attrs, ...kids) {
        const el = document.createElement(tag);
        Object.entries(attrs || {}).forEach(([k, v]) => {
            if (v === null || v === undefined || v === false) return;
            if (k === 'class') el.className = v;
            else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
            else if (k === 'style') el.style.cssText = v;
            else el.setAttribute(k, v === true ? '' : v);
        });
        kids.flat(Infinity).forEach(k => {
            if (k !== null && k !== undefined && k !== false) el.append(k);
        });
        return el;
    }

    const SVG = 'http://www.w3.org/2000/svg';
    function s(tag, attrs, ...kids) {
        const el = document.createElementNS(SVG, tag);
        Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, v));
        kids.flat().forEach(k => k != null && el.append(k));
        return el;
    }

    const btn = (label, onclick, cls, attrs) =>
        h('button', Object.assign({ type: 'button', class: 'btn ' + (cls || 'btn-primary'), onclick }, attrs), label);

    function shuffle(list) {
        const a = list.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function reveal(el) {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
        el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' });
    }

    /** 結果面板：一句結論 + 分數 + 說明 */
    function verdict(opts) {
        return h('div', { class: 'lab-verdict ' + (opts.tone || ''), role: 'status' },
            h('div', { class: 'lab-verdict-head' },
                opts.score && h('span', { class: 'lab-score' }, opts.score),
                h('strong', {}, opts.title)),
            (opts.body || []).map(p => typeof p === 'string' ? h('p', {}, p) : p));
    }

    const tone = ratio => ratio >= 0.8 ? 'good' : ratio >= 0.5 ? 'mid' : 'bad';

    // ==================== Registry ====================
    const LABS = {};

    function mount(root) {
        const c = (window.CASES || {})[root.dataset.case];
        const make = LABS[root.dataset.lab];
        if (!make || (!c && root.dataset.lab !== 'carry')) {
            console.error('找不到情境元件或劇情資料：', root.dataset.lab, root.dataset.case);
            return;
        }
        const start = () => {
            root.replaceChildren();
            const body = h('div', { class: 'lab-body' });
            if (c && c.title) {
                root.append(h('div', { class: 'lab-head' },
                    h('div', {},
                        h('span', { class: 'lab-kind' }, c.kind || T('情境演練')),
                        h('h4', {}, c.title)),
                    c.meta && h('span', { class: 'lab-meta' }, c.meta)));
            }
            if (c && c.brief) root.append(h('p', { class: 'lab-brief' }, c.brief));
            root.append(body);
            make(body, c, {
                root,
                restart: () => { start(); root.scrollIntoView({ block: 'start' }); },
                save: (score, max, extra) =>
                    API().saveLabResult(root.dataset.case, Object.assign({ score, max, skill: c.skill }, extra))
            });
        };
        start();
    }

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('[data-lab]').forEach(mount);
    });

    // ==================== 1. 校準測驗：答案 + 信心 ====================
    LABS.calibrate = (body, c, lab) => {
        const answers = [];
        let i = 0;
        const stage = h('div', {});
        body.append(stage);

        function ask() {
            const item = c.items[i];
            let pick = null;
            const out = h('output', { class: 'conf-value' }, '70%');
            const range = h('input', {
                type: 'range', min: 50, max: 100, step: 10, value: 70, id: 'conf-' + i,
                oninput: e => { out.textContent = e.target.value + '%'; }
            });
            const go = btn(T('鎖定答案'), () => {
                answers.push({ ok: pick === item.a, conf: Number(range.value), item });
                i++;
                if (i < c.items.length) ask(); else finish();
            }, 'btn-primary', { disabled: true });
            const choice = (label, val) => h('button', {
                type: 'button', class: 'choice', 'aria-pressed': 'false',
                onclick: e => {
                    pick = val;
                    stage.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
                    go.disabled = false;
                }
            }, label);
            stage.replaceChildren(
                h('p', { class: 'lab-count' }, T('第 {i} 題，共 {n} 題', { i: i + 1, n: c.items.length })),
                h('p', { class: 'lab-statement' }, item.t),
                h('div', { class: 'choice-row' }, choice(T('這句話正確'), true), choice(T('這句話有誤'), false)),
                h('label', { class: 'conf', for: 'conf-' + i },
                    h('span', {}, T('你有多少把握？')), range, out),
                h('p', { class: 'lab-hint' }, T('50% 等於擲硬幣，100% 表示你願意為這個答案背書。')),
                h('div', { class: 'lab-actions' }, go));
        }

        function finish() {
            const hit = answers.filter(a => a.ok).length;
            const acc = Math.round(hit / answers.length * 100);
            const conf = Math.round(answers.reduce((t, a) => t + a.conf, 0) / answers.length);
            const gap = conf - acc;
            lab.save(hit, answers.length, { gap });
            const title = gap > 10 ? T('你的把握比實際準確率高 {gap} 個百分點', { gap })
                : gap < -10 ? T('你的把握比實際準確率低 {gap} 個百分點', { gap: -gap })
                    : T('你的把握與實際準確率相當接近');
            const text = gap > 10 ? T('這是最常見的結果，也是使用 AI 時最需要留意的狀態：AI 的語氣永遠篤定，若你也過度篤定，就沒有人會去查證。')
                : gap < -10 ? T('你比自己以為的更準。可以多信任自己的專業判斷，把查證時間留給真正沒把握的地方。')
                    : T('校準良好代表你知道自己什麼時候不確定。這正是審核 AI 產出最需要的能力。');
            const bar = (label, v, cls) => h('div', { class: 'cal-row' },
                h('span', {}, label), h('div', { class: 'cal-track' }, h('div', { class: 'cal-fill ' + cls, style: `width:${v}%` })), h('b', {}, v + '%'));
            const panel = verdict({
                tone: Math.abs(gap) <= 10 ? 'good' : 'mid', title,
                body: [h('div', { class: 'cal' }, bar(T('平均把握'), conf, 'conf-fill'), bar(T('實際答對'), acc, 'acc-fill')), text]
            });
            stage.replaceChildren(panel,
                h('ol', { class: 'cal-review' }, answers.map(a => h('li', { class: a.ok ? 'ok' : 'no' },
                    h('p', {}, h('strong', {}, a.item.t)),
                    h('p', {}, T('正解：{a}。你{r}，把握 {c}%。', { a: a.item.a ? T('正確') : T('有誤'), r: a.ok ? T('答對') : T('答錯'), c: a.conf }) + a.item.why)))),
                h('div', { class: 'lab-actions' }, btn(T('重新作答'), lab.restart, 'btn-outline')));
            reveal(panel);
        }
        ask();
    };

    // ==================== 2. 下一個詞的機率 ====================
    LABS.tokens = (body, c) => {
        let which = 0, temp = 0.7;
        const tally = {};
        const bars = h('div', { class: 'tok-bars' });
        const line = h('p', { class: 'tok-line' });
        const note = h('p', { class: 'lab-hint' });
        const out = h('output', { class: 'conf-value' }, temp.toFixed(1));

        const probs = () => {
            const w = c.prompts[which].options.map(o => Math.exp(o.logit / Math.max(temp, 0.05)));
            const sum = w.reduce((a, b) => a + b, 0);
            return w.map(x => x / sum);
        };
        const reset = () => Object.keys(tally).forEach(k => delete tally[k]);
        const draw = () => {
            const p = probs();
            const pr = c.prompts[which];
            const total = Object.values(tally).reduce((a, b) => a + b, 0);
            line.replaceChildren(pr.text, h('span', { class: 'tok-blank' }, T('？')), pr.tail || '');
            bars.replaceChildren(...pr.options.map((o, i) => h('div', { class: 'tok-row' },
                h('span', { class: 'tok-label' }, o.t),
                h('div', { class: 'cal-track' }, h('div', { class: 'cal-fill conf-fill', style: `width:${(p[i] * 100).toFixed(1)}%` })),
                h('b', {}, (p[i] * 100).toFixed(0) + '%'),
                h('span', { class: 'tok-tally' }, total ? T('抽中 {n} 次', { n: tally[i] || 0 }) : ''))));
            note.textContent = pr.note;
        };
        const sample = n => {
            const p = probs();
            for (let k = 0; k < n; k++) {
                let r = Math.random(), i = 0;
                while (i < p.length - 1 && r > p[i]) { r -= p[i]; i++; }
                tally[i] = (tally[i] || 0) + 1;
            }
            draw();
        };
        const tabs = c.prompts.map((p, i) => h('button', {
            type: 'button', class: 'choice', 'aria-pressed': String(i === 0),
            onclick: e => {
                which = i; reset();
                body.querySelectorAll('.tok-tabs .choice').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
                draw();
            }
        }, p.name));
        body.append(
            h('div', { class: 'choice-row tok-tabs' }, tabs), line, bars,
            h('label', { class: 'conf', for: 'tok-temp' }, h('span', {}, T('隨機程度（溫度）')),
                h('input', {
                    type: 'range', id: 'tok-temp', min: 0.1, max: 1.5, step: 0.1, value: temp,
                    oninput: e => { temp = Number(e.target.value); out.textContent = temp.toFixed(1); reset(); draw(); }
                }), out),
            h('div', { class: 'lab-actions' }, btn(T('讓 AI 回答 20 次'), () => sample(20)), btn(T('清除次數'), () => { reset(); draw(); }, 'btn-outline')),
            note);
        draw();
    };

    // ==================== 3. 找出問題句 ====================
    LABS.hunt = (body, c, lab) => {
        const picked = new Set();
        let done = false;
        const count = h('span', { class: 'lab-count' });
        const paint = () => { count.textContent = picked.size ? T('已標記 {n} 處', { n: picked.size }) : T('尚未標記'); };

        const segs = [];
        const draft = c.draft.map(par => h(par.h ? 'h5' : 'p', {}, (par.h ? [par.h] : par).map(x => {
            if (typeof x === 'string') return x;
            const idx = segs.length;
            const el = h('button', {
                type: 'button', class: 'seg', 'aria-pressed': 'false',
                onclick: () => {
                    if (done) return;
                    picked.has(idx) ? picked.delete(idx) : picked.add(idx);
                    el.setAttribute('aria-pressed', String(picked.has(idx)));
                    paint();
                }
            }, x.t);
            segs.push({ data: x, el });
            return el;
        })));

        const submit = btn(T('送出查核結果'), () => {
            done = true;
            const bad = segs.filter(x => x.data.bad);
            const hits = segs.filter((x, i) => x.data.bad && picked.has(i));
            const miss = bad.length - hits.length;
            const falseAlarm = picked.size - hits.length;
            const score = Math.max(0, hits.length - Math.floor(falseAlarm / 2));
            lab.save(score, bad.length, { missed: segs.filter((x, i) => x.data.bad && !picked.has(i)).map(x => x.data.bad) });

            let n = 0;
            const notes = [];
            segs.forEach((x, i) => {
                const flagged = picked.has(i);
                if (!x.data.bad && !flagged) return;
                n++;
                const kind = x.data.bad ? (flagged ? 'hit' : 'miss') : 'false';
                x.el.classList.add(kind);
                x.el.append(h('sup', {}, n));
                notes.push(h('li', { class: kind },
                    h('b', {}, { hit: T('抓到'), miss: T('漏掉'), false: T('其實沒問題') }[kind]),
                    x.data.type && h('span', { class: 'note-type' }, x.data.type),
                    h('p', {}, x.data.why || T('這句與來源相符，可以保留。'))));
            });
            segs.forEach(x => { x.el.disabled = true; });
            const panel = verdict({
                tone: tone(score / bad.length), score: `${hits.length} / ${bad.length}`,
                title: miss === 0 && falseAlarm === 0 ? T('全部抓到，沒有誤判') : [
                    miss ? T('漏掉 {n} 處', { n: miss }) : T('沒有漏網'), falseAlarm ? T('誤判 {n} 處', { n: falseAlarm }) : null].filter(Boolean).join(T('，')),
                body: [miss ? c.onMiss : c.onClean]
            });
            foot.replaceWith(panel, h('ol', { class: 'hunt-notes' }, notes),
                h('div', { class: 'lab-actions' }, btn(T('重新查核'), lab.restart, 'btn-outline')));
            reveal(panel);
        });
        const foot = h('div', { class: 'lab-actions' }, submit, count);
        body.append(
            h('div', { class: 'split' },
                h('div', { class: 'paper source' }, h('div', { class: 'paper-tag' }, c.sourceName || T('來源資料')),
                    c.source.map(row => Array.isArray(row)
                        ? h('dl', { class: 'kv' }, h('dt', {}, row[0]), h('dd', {}, row[1]))
                        : h('p', {}, row))),
                h('div', { class: 'paper' }, h('div', { class: 'paper-tag ai' }, c.draftName || T('AI 產出')), draft)),
            foot);
        paint();
    };

    // ==================== 4. 去識別化台 ====================
    LABS.redact = (body, c, lab) => {
        const level = {};
        const base = c.base;
        const mTitle = h('strong', {});
        const mText = h('p', {});
        const mBar = h('div', { class: 'cal-fill' });
        const uBar = h('div', { class: 'cal-fill acc-fill' });
        const uText = h('b', {});

        const state = () => {
            let k = base, direct = [], use = 0, useMax = 0;
            Object.entries(c.fields).forEach(([id, f]) => {
                const lv = f.levels[level[id] || 0];
                if (lv.direct) direct.push(f.name);
                k *= lv.keep === undefined ? 1 : lv.keep;
                use += lv.use || 0;
                useMax += Math.max(...f.levels.map(x => x.use || 0));
            });
            return { direct, k, use: Math.round(use / useMax * 100) };
        };
        const paint = () => {
            const st = state();
            uBar.style.width = st.use + '%';
            uText.textContent = st.use + '%';
            const risk = st.direct.length ? 100 : Math.min(100, 100 / Math.max(1, st.k));
            mBar.style.width = Math.max(4, risk) + '%';
            mBar.className = 'cal-fill ' + (st.direct.length || st.k < 2 ? 'risk-hi' : st.k < c.goalK ? 'risk-mid' : 'risk-lo');
            if (st.direct.length) {
                mTitle.textContent = T('可直接識別個人');
                mText.textContent = T('仍保留：{list}', { list: st.direct.join(T('、')) });
            } else if (st.k < 2) {
                mTitle.textContent = T('幾乎可以鎖定一個人');
                mText.textContent = T('{base} 名有症狀者之中，同時符合這些描述的估計不到 2 人。', { base });
            } else {
                mTitle.textContent = T('估計約 {n} 人符合描述', { n: Math.round(st.k) });
                mText.textContent = st.k < c.goalK ? T('範圍仍然太小，熟悉當事人的人可能認得出來。') : T('單憑這段文字已不容易指向特定人。');
            }
        };
        const doc = c.text.map(par => h('p', {}, par.map(x => {
            if (typeof x === 'string') return x;
            const f = c.fields[x.f];
            const el = h('button', { type: 'button', class: 'red' });
            const show = () => {
                const lv = level[x.f] || 0;
                const cur = f.levels[lv];
                el.textContent = cur.t || T('（已移除）');
                el.dataset.lv = !cur.t ? 'gone' : lv === 0 ? 'raw' : 'soft';
                el.setAttribute('aria-label', T('{name}：{value}，按一下切換', { name: f.name, value: cur.t || T('已移除') }));
            };
            el.addEventListener('click', () => { level[x.f] = ((level[x.f] || 0) + 1) % f.levels.length; show(); paint(); });
            show();
            return el;
        })));

        const submit = btn(T('以這個版本送交 AI'), () => {
            const st = state();
            const safe = !st.direct.length && st.k >= c.goalK;
            const useful = st.use >= c.goalUse;
            lab.save((safe ? 2 : 0) + (safe && useful ? 1 : 0), 3, { leaked: !safe });
            const title = st.direct.length ? T('個資外流：這個版本不能送出')
                : !safe ? T('姓名拿掉了，當事人還是認得出來')
                    : !useful ? T('安全，但 AI 拿到的東西已經不夠用') : T('風險與可用性都在可接受範圍');
            const text = st.direct.length ? T('你保留了{list}。這些欄位單獨一項就足以指向特定人，不論 AI 工具多安全，這項任務都用不到它們。', { list: st.direct.join(T('、')) })
                : !safe ? T('識別個人不一定要靠姓名。職稱、精確時間、公開場合發生的事，任兩三項加起來就可能只剩一個人。再把其中幾項概化試試。')
                    : !useful ? T('全部塗黑不是去識別化，是放棄任務。症狀、暴露史與概略時間是疫調歸納的核心，想想哪些可以概化而不是刪掉。')
                        : T('你留下了症狀、暴露與概略時間，移除了與任務無關的身分線索。接下來仍要確認：署內規定允許把這個等級的資料放進哪一種工具？');
            const panel = verdict({ tone: safe && useful ? 'good' : safe ? 'mid' : 'bad', title, body: [text] });
            result.replaceChildren(panel);
            reveal(panel);
        });
        const result = h('div', {});
        body.append(
            h('div', { class: 'split wide-left' },
                h('div', { class: 'paper' }, h('div', { class: 'paper-tag' }, c.docName), doc),
                h('div', { class: 'gauge' },
                    h('span', { class: 'gauge-label' }, T('再識別風險')), h('div', { class: 'cal-track' }, mBar), mTitle, mText,
                    h('span', { class: 'gauge-label' }, T('對任務的可用性 '), uText), h('div', { class: 'cal-track' }, uBar),
                    h('p', { class: 'lab-hint' }, c.hint))),
            h('div', { class: 'lab-actions' }, submit, btn(T('還原'), lab.restart, 'btn-outline')), result);
        paint();
    };

    // ==================== 5. 交辦單實驗室：拿掉一塊看後果 ====================
    LABS.workbench = (body, c, lab) => {
        const on = {};
        c.blocks.forEach(b => { on[b.id] = !!b.on; });
        const tried = new Set();
        const prompt = h('div', { class: 'wb-prompt' });
        const output = h('div', {});
        const status = h('p', { class: 'wb-status' });

        const paint = () => {
            prompt.replaceChildren(h('p', {}, c.ask), ...c.blocks.filter(b => on[b.id]).map(b => h('p', {}, h('b', {}, T('{x}：', { x: b.name })), b.text)));
            let issues = 0;
            output.replaceChildren(...c.output.map(o => {
                const v = o.variants.find(x => x.need.every(n => n[0] === '!' ? !on[n.slice(1)] : on[n]));
                if (!v || !v.t) return null;
                if (v.issue) issues++;
                return h('div', { class: 'wb-piece' + (v.issue ? ' flawed' : '') }, h('p', {}, v.t), v.issue && h('p', { class: 'wb-issue' }, v.issue));
            }).filter(Boolean));
            status.textContent = issues ? T('這份初稿有 {n} 處需要你動手修', { n: issues }) : T('這份初稿可以直接進入審核');
            status.dataset.ok = String(!issues);
            const all = c.blocks.every(b => on[b.id] || b.idle);
            if (all || tried.size >= 4) lab.save(all ? 2 : 1, 2);
        };
        const toggles = c.blocks.map(b => {
            const el = h('button', {
                type: 'button', class: 'wb-toggle', 'aria-pressed': String(on[b.id]),
                onclick: () => {
                    on[b.id] = !on[b.id];
                    tried.add(b.id);
                    el.setAttribute('aria-pressed', String(on[b.id]));
                    paint();
                }
            }, h('b', {}, b.name), h('span', {}, b.hint));
            return el;
        });
        body.append(
            h('div', { class: 'wb-toggles' }, toggles), status,
            h('div', { class: 'split' },
                h('div', { class: 'paper source' }, h('div', { class: 'paper-tag' }, T('你送出的內容')), prompt),
                h('div', { class: 'paper' }, h('div', { class: 'paper-tag ai' }, T('AI 的回應（示意）')), output)),
            h('p', { class: 'lab-hint' }, T('回應為預先撰寫的示意內容，呈現的是常見的結果型態。同樣的指令在真實工具上每次都會略有不同。')));
        paint();
    };

    // ==================== 6. 自己寫一份交辦單 ====================
    LABS.brief = (body, c, lab) => {
        const saved = API().readStore(API().textKey(API().STORAGE_KEYS.BRIEF), '');
        const area = h('textarea', { id: 'brief-text', rows: 12, class: 'field', placeholder: c.placeholder }, saved);
        const list = h('ul', { class: 'brief-checks' });
        const result = h('div', {});

        const check = () => {
            const text = area.value;
            API().writeStore(API().textKey(API().STORAGE_KEYS.BRIEF), text);
            return c.checks.map(k => Object.assign({ ok: text.trim().length > 0 && new RegExp(k.re, 'i').test(text) }, k));
        };
        const live = () => list.replaceChildren(...check().map(k => h('li', { class: k.ok ? 'ok' : '' }, k.name)));
        area.addEventListener('input', live);

        body.append(
            h('div', { class: 'split wide-left' },
                h('div', {}, h('label', { class: 'field-label', for: 'brief-text' }, T('你的交辦內容')), area),
                h('div', { class: 'gauge' }, h('span', { class: 'gauge-label' }, T('偵測到的要素')), list,
                    h('p', { class: 'lab-hint' }, T('這是關鍵字規則檢查，不是 AI 評分。沒亮不代表寫錯，但值得回頭看一眼。內容只存在這台電腦。')))),
            h('div', { class: 'lab-actions' },
                btn(T('對照資深同仁的寫法'), () => {
                    const res = check();
                    const ok = res.filter(k => k.ok).length;
                    if (area.value.trim().length < (c.minLen || 40)) {
                        result.replaceChildren(verdict({ tone: 'mid', title: T('先寫幾句再對照'), body: [T('先自己寫過，對照時才看得出差在哪裡。至少寫 {n} 個字。', { n: c.minLen || 40 })] }));
                        return;
                    }
                    lab.save(ok, res.length);
                    const missing = res.filter(k => !k.ok);
                    const panel = verdict({
                        tone: tone(ok / res.length), score: `${ok} / ${res.length}`,
                        title: missing.length ? T('還可以補上：{list}', { list: missing.map(k => k.name).join(T('、')) }) : T('六項要素都有交代'),
                        body: [missing.length ? h('ul', {}, missing.map(k => h('li', {}, h('b', {}, T('{x}：', { x: k.name })), k.why))) : T('接下來看細節：你的驗收標準夠不夠具體，讓另一位同仁也能照著檢查？')]
                    });
                    result.replaceChildren(panel,
                        h('div', { class: 'paper expert' }, h('div', { class: 'paper-tag' }, T('資深同仁的版本')), h('pre', {}, c.expert), h('p', { class: 'lab-hint' }, c.expertNote)));
                    reveal(panel);
                }),
                btn(T('複製我的版本'), async e => { await API().copyText(area.value); e.target.textContent = T('已複製'); }, 'btn-outline')),
            result);
        live();
    };

    // ==================== 7. 溯源：主張對證據 ====================
    LABS.trace = (body, c, lab) => {
        const picks = [];
        const lines = c.lines.map((l, i) => h('li', { id: 'tl-' + i }, h('b', {}, l[0]), h('span', {}, l[1])));
        const OPTS = c.labels;
        const cards = c.claims.map((cl, i) => {
            const card = h('li', { class: 'claim' }, h('p', {}, cl.t),
                h('div', { class: 'choice-row small' }, OPTS.map((o, j) => h('button', {
                    type: 'button', class: 'choice', 'aria-pressed': 'false',
                    onclick: e => {
                        picks[i] = j;
                        card.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
                        submit.disabled = picks.filter(x => x !== undefined).length < c.claims.length;
                    }
                }, o))));
            return card;
        });
        const submit = btn(T('送出判定'), () => {
            let ok = 0;
            c.claims.forEach((cl, i) => {
                const right = picks[i] === cl.a;
                if (right) ok++;
                cards[i].classList.add(right ? 'ok' : 'no');
                cards[i].querySelectorAll('.choice').forEach((b, j) => { b.disabled = true; if (j === cl.a) b.classList.add('key'); });
                cards[i].append(h('p', { class: 'claim-why' }, cl.why),
                    cl.ev.length && h('button', {
                        type: 'button', class: 'link-btn',
                        onclick: () => {
                            lines.forEach((l, k) => l.classList.toggle('lit', cl.ev.includes(k)));
                            lines[cl.ev[0]].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                        }
                    }, T('在逐字稿標出依據')));
            });
            lab.save(ok, c.claims.length);
            const panel = verdict({ tone: tone(ok / c.claims.length), score: `${ok} / ${c.claims.length}`, title: ok === c.claims.length ? T('每一項都追得回原話') : T('有幾項和原話對不起來'), body: [c.after] });
            foot.replaceWith(panel, h('div', { class: 'lab-actions' }, btn(T('重新判定'), lab.restart, 'btn-outline')));
            reveal(panel);
        }, 'btn-primary', { disabled: true });
        const foot = h('div', { class: 'lab-actions' }, submit, h('span', { class: 'lab-count' }, T('全部判定後才能送出')));
        body.append(
            h('div', { class: 'split' },
                h('div', { class: 'paper source scroll-y', tabindex: '0', 'aria-label': c.sourceName }, h('div', { class: 'paper-tag' }, c.sourceName), h('ol', { class: 'transcript' }, lines)),
                h('div', {}, h('div', { class: 'paper-tag ai' }, c.claimsName), h('ol', { class: 'claims' }, cards))),
            foot);
    };

    // ==================== 8. 簽核台：逐段決定 ====================
    LABS.desk = (body, c, lab) => {
        const picks = {};
        const rows = c.parts.map((p, i) => {
            const text = h('p', { class: 'desk-text' }, p.t);
            const row = h('div', { class: 'desk-row' },
                h('div', { class: 'desk-part' }, h('span', { class: 'desk-label' }, p.name), text),
                h('div', { class: 'desk-opts', role: 'group', 'aria-label': T('{name}的處置', { name: p.name }) }, p.opts.map((o, j) => h('button', {
                    type: 'button', class: 'choice', 'aria-pressed': 'false',
                    onclick: e => {
                        picks[i] = j;
                        row.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
                        submit.disabled = Object.keys(picks).length < c.parts.length;
                    }
                }, o.t))));
            return row;
        });
        const submit = btn(c.submit || T('簽出'), () => {
            let ok = 0;
            c.parts.forEach((p, i) => {
                const o = p.opts[picks[i]];
                if (o.ok) ok++;
                rows[i].classList.add(o.ok ? 'ok' : 'no');
                rows[i].querySelectorAll('.choice').forEach((b, j) => { b.disabled = true; if (p.opts[j].ok) b.classList.add('key'); });
                rows[i].append(h('p', { class: 'desk-fx' }, h('b', {}, o.ok ? T('判斷正確。') : T('後果：')), o.fx));
            });
            lab.save(ok, c.parts.length);
            const panel = verdict({ tone: tone(ok / c.parts.length), score: `${ok} / ${c.parts.length}`, title: ok === c.parts.length ? c.okTitle || T('這份文可以發了') : c.badTitle || T('這份文帶著問題出去了'), body: [c.after] });
            foot.replaceWith(panel, h('div', { class: 'lab-actions' }, btn(c.redo || T('重新審稿'), lab.restart, 'btn-outline')));
            reveal(panel);
        }, 'btn-primary', { disabled: true });
        const foot = h('div', { class: 'lab-actions' }, submit, h('span', { class: 'lab-count' }, T('每一項都要做出選擇')));
        body.append(h('details', { class: 'facts', open: true }, h('summary', {}, T('手邊資料')), h('ul', {}, c.facts.map(f => h('li', {}, f)))), h('div', { class: 'desk' }, rows), foot);
    };

    // ==================== 9. 分支情境 ====================
    LABS.story = (body, c, lab) => {
        const m = {};
        c.meters.forEach(x => { m[x.id] = x.start; });
        const trail = [];
        const meters = h('div', { class: 'meters' });
        const stage = h('div', { class: 'story-stage' });
        const paint = () => meters.replaceChildren(...c.meters.map(x => h('div', { class: 'meter' },
            h('span', {}, x.name), h('div', { class: 'cal-track' }, h('div', { class: 'cal-fill ' + (m[x.id] < 40 ? 'risk-hi' : m[x.id] < 60 ? 'risk-mid' : 'risk-lo'), style: `width:${m[x.id]}%` })), h('b', {}, m[x.id]))));
        const fxText = fx => Object.entries(fx).filter(([, v]) => v).map(([k, v]) => `${c.meters.find(x => x.id === k).name} ${v > 0 ? '+' : '−'}${Math.abs(v)}`).join(T('　'));

        const go = id => {
            const n = c.nodes[id];
            if (!n) return end();
            stage.replaceChildren(h('div', {},
                h('div', { class: 'story-when' }, n.when),
                h('div', { class: 'story-msg' }, n.who && h('b', {}, n.who), [].concat(n.text).map(p => h('p', {}, p))),
                n.artifact && h('div', { class: 'paper' }, h('div', { class: 'paper-tag ai' }, n.artifact.name), n.artifact.lines.map(l => h('p', {}, l))),
                h('div', { class: 'story-choices' }, n.choices.map(ch => h('button', {
                    type: 'button', class: 'choice story-choice', onclick: () => pick(n, ch)
                }, ch.t)))));
        };
        const pick = (n, ch) => {
            Object.entries(ch.fx).forEach(([k, v]) => { m[k] = Math.max(0, Math.min(100, m[k] + v)); });
            trail.push({ n, ch });
            paint();
            stage.querySelectorAll('.choice').forEach(b => { b.disabled = true; if (b.textContent === ch.t) b.setAttribute('aria-pressed', 'true'); });
            const next = h('div', { class: 'story-reply ' + (ch.best ? 'good' : 'mid') }, h('p', {}, ch.reply), h('p', { class: 'story-fx' }, fxText(ch.fx)),
                btn(c.nodes[ch.next] ? T('繼續') : T('進入檢討'), () => { go(ch.next); body.scrollIntoView({ block: 'start', behavior: 'smooth' }); }));
            stage.append(next);
            reveal(next);
        };
        const end = () => {
            const good = trail.filter(x => x.ch.best).length;
            lab.save(good, trail.length, { meters: Object.assign({}, m) });
            const e = c.endings.find(x => good / trail.length >= x.min);
            const panel = verdict({ tone: tone(good / trail.length), score: `${good} / ${trail.length}`, title: e.title, body: [e.text] });
            stage.replaceChildren(panel, h('h5', {}, T('行動後檢討')),
                h('ol', { class: 'aar' }, trail.map(x => h('li', { class: x.ch.best ? 'ok' : 'no' }, h('b', {}, x.n.when), h('p', {}, T('你的決定：{x}', { x: x.ch.t })),
                    !x.ch.best && h('p', { class: 'aar-alt' }, T('較佳做法：{x}', { x: x.n.choices.find(k => k.best).t }))))),
                h('div', { class: 'lab-actions' }, btn(T('重新演練'), lab.restart, 'btn-outline')));
            reveal(panel);
        };
        body.append(meters, stage);
        paint();
        go(c.first);
    };

    // ==================== 10. 公式壓力測試 ====================
    LABS.bench = (body, c, lab) => {
        const used = new Set([0]);
        const table = h('div', { class: 'table-wrap' });
        const result = h('div', {});
        const FN = {
            naive: (n, d) => d === '' ? '#DIV/0!' : typeof d !== 'number' ? '#VALUE!' : d === 0 ? '#DIV/0!' : pct(n / d),
            iferror: (n, d) => typeof d === 'number' && d > 0 ? pct(n / d) : '0.0%',
            guarded: (n, d) => typeof d === 'number' && d > 0 ? (n > d ? T('分子大於分母') : pct(n / d)) : T('待確認')
        };
        const pct = x => (x * 100).toFixed(1) + '%';
        const paint = () => table.replaceChildren(h('table', { class: 'data' },
            h('thead', {}, h('tr', {}, h('th', {}, T('單位')), h('th', {}, T('B 供餐人數')), h('th', {}, T('C 有症狀')), c.formulas.map(f => h('th', {}, f.name)))),
            h('tbody', {}, [...used].sort((a, b) => a - b).map(i => {
                const r = c.rows[i];
                return h('tr', {}, h('td', {}, r.name), h('td', { class: 'num' }, r.d === '' ? T('（空白）') : String(r.d)), h('td', { class: 'num' }, String(r.n)),
                    c.formulas.map(f => {
                        const v = FN[f.fn](r.n, r.d);
                        const wrong = r.trap && r.trap[f.fn];
                        return h('td', { class: 'num ' + (wrong ? 'cell-bad' : r.trap ? 'cell-ok' : '') }, v, wrong && h('small', {}, wrong));
                    }));
            }))));
        const adders = c.rows.map((r, i) => i === 0 ? null : h('button', {
            type: 'button', class: 'choice', 'aria-pressed': 'false',
            onclick: e => {
                used.has(i) ? used.delete(i) : used.add(i);
                e.currentTarget.setAttribute('aria-pressed', String(used.has(i)));
                paint();
            }
        }, r.test));
        body.append(
            h('ul', { class: 'formula-list' }, c.formulas.map(f => h('li', {}, h('b', {}, f.name), h('code', {}, f.code), h('span', {}, f.pitch)))),
            h('p', { class: 'field-label' }, T('加入測試資料，看公式在哪裡出事')), h('div', { class: 'choice-row' }, adders), table,
            h('p', { class: 'field-label' }, T('你要把哪一個放進正式報表？')),
            h('div', { class: 'choice-row' }, c.formulas.map(f => h('button', {
                type: 'button', class: 'choice', 'aria-pressed': 'false',
                onclick: e => {
                    e.currentTarget.parentElement.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
                    const tests = used.size - 1;
                    lab.save((f.ok ? 2 : 0) + (tests >= 3 ? 1 : 0), 3);
                    const panel = verdict({ tone: f.ok ? 'good' : 'bad', title: f.vTitle, body: [f.vText, tests < 3 ? T('你只試了 {n} 種異常資料就做決定。把其他幾種也加進來看看。', { n: tests }) : T('你測過足夠多的異常情況才做決定，這個順序是對的。')] });
                    result.replaceChildren(panel);
                    reveal(panel);
                }
            }, T('採用 {name}', { name: f.name })))), result);
        paint();
    };

    // ==================== 11. 流行曲線與通報延遲 ====================
    LABS.curve = (body, c, lab) => {
        let step = c.start, answered = false;
        const chart = h('div', { class: 'curve' });
        const label = h('output', { class: 'conf-value' });
        const range = h('input', { type: 'range', id: 'asof', min: 0, max: c.asof.length - 1, step: 1, value: step, oninput: e => { step = Number(e.target.value); draw(); } });
        const slider = h('label', { class: 'conf', for: 'asof', hidden: true }, h('span', {}, T('資料截止日')), range, label);
        const result = h('div', {});

        function draw() {
            const w = Math.max(300, chart.clientWidth || 640), H = 260, L = 34, B = 34, TP = 12;
            const snap = c.asof[step], first = c.asof[c.start];
            const days = c.days, bw = (w - L - 6) / days.length, max = 35;
            const y = v => H - B - v / max * (H - B - TP);
            const svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: w, height: H, role: 'img', 'aria-label': T('發病日流行曲線，資料截至 {d}，累計 {n} 例：{list}', {
                d: snap.d,
                n: snap.v.reduce((a, b) => a + b, 0),
                list: days.map((d, i) => snap.v[i] === undefined ? '' : T('{d} {n} 例', { d, n: snap.v[i] })).filter(Boolean).join(T('，'))
            }) });
            [0, 10, 20, 30].forEach(v => svg.append(s('line', { x1: L, x2: w, y1: y(v), y2: y(v), class: 'grid' }), s('text', { x: L - 6, y: y(v) + 4, 'text-anchor': 'end' }, String(v))));
            days.forEach((d, i) => {
                const x = L + i * bw + 3, v = snap.v[i], v0 = first.v[i] || 0;
                svg.append(s('text', { x: x + bw / 2 - 3, y: H - 12, 'text-anchor': 'middle' }, w < 480 ? d.split('/')[1] : d));
                if (v === undefined) return;
                const known = Math.min(v, v0);
                svg.append(s('rect', { x, y: y(known), width: bw - 6, height: y(0) - y(known), class: 'bar' }));
                if (answered && v > v0) svg.append(s('rect', { x, y: y(v), width: bw - 6, height: y(v0) - y(v), class: 'bar late' }));
                if (v) svg.append(s('text', { x: x + bw / 2 - 3, y: y(v) - 5, 'text-anchor': 'middle', class: 'val' }, String(v)));
            });
            chart.replaceChildren(svg, h('p', { class: 'curve-cap' }, T('依發病日統計，資料截至 {d}，累計 {n} 例', { d: snap.d, n: snap.v.reduce((a, b) => a + b, 0) }),
                answered && step > c.start && h('span', {}, T('。'), h('i', { class: 'swatch' }), T('為 10/22 之後才通報進來的病例'))));
            label.textContent = snap.d;
        }
        const choices = h('div', { class: 'story-choices' }, c.choices.map(ch => h('button', {
            type: 'button', class: 'choice story-choice', 'aria-pressed': 'false',
            onclick: e => {
                if (answered) return;
                answered = true;
                e.currentTarget.setAttribute('aria-pressed', 'true');
                choices.querySelectorAll('.choice').forEach(b => { b.disabled = true; });
                lab.save(ch.ok ? 1 : 0, 1, { misread: !ch.ok });
                slider.hidden = false;
                range.value = step = c.asof.length - 1;
                draw();
                const panel = verdict({ tone: ch.ok ? 'good' : 'bad', title: ch.vTitle, body: [ch.vText, c.after] });
                result.replaceChildren(panel, h('div', { class: 'lab-actions' }, btn(T('重新判讀'), lab.restart, 'btn-outline')));
                reveal(panel);
            }
        }, ch.t)));
        body.append(chart, slider, h('div', { class: 'paper' }, h('div', { class: 'paper-tag ai' }, T('AI 的圖說')), h('p', {}, c.caption)), h('p', { class: 'field-label' }, c.question), choices, result);
        new ResizeObserver(draw).observe(chart);
        draw();
    };

    // ==================== 12. 文獻查核 ====================
    LABS.cite = (body, c, lab) => {
        const picks = [];
        let checks = 0;
        const spent = h('span', { class: 'lab-count' });
        const cards = c.refs.map((r, i) => {
            const log = h('div', { class: 'cite-log' });
            const card = h('li', { class: 'cite' },
                h('blockquote', {}, r.claim), h('p', { class: 'cite-ref' }, r.ref),
                h('div', { class: 'choice-row small' }, r.checks.map(k => h('button', {
                    type: 'button', class: 'choice',
                    onclick: e => { e.currentTarget.disabled = true; checks++; paint(); log.append(h('p', {}, h('b', {}, T('{x}：', { x: k.t })), k.r)); }
                }, k.t))), log,
                h('div', { class: 'choice-row small cite-pick' }, c.verdicts.map((v, j) => h('button', {
                    type: 'button', class: 'choice', 'aria-pressed': 'false',
                    onclick: e => {
                        picks[i] = j;
                        card.querySelectorAll('.cite-pick .choice').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
                        paint();
                    }
                }, v))));
            return card;
        });
        const paint = () => {
            submit.disabled = picks.filter(x => x !== undefined).length < c.refs.length;
            spent.textContent = T('已查證 {n} 次，約花 {m} 分鐘', { n: checks, m: checks * 2 });
        };
        const submit = btn(T('定稿'), () => {
            let ok = 0;
            c.refs.forEach((r, i) => {
                const right = picks[i] === r.a;
                if (right) ok++;
                cards[i].classList.add(right ? 'ok' : 'no');
                cards[i].querySelectorAll('.choice').forEach(b => { b.disabled = true; });
                cards[i].querySelectorAll('.cite-pick .choice')[r.a].classList.add('key');
                cards[i].append(h('p', { class: 'claim-why' }, r.why));
            });
            lab.save(ok, c.refs.length);
            const panel = verdict({ tone: tone(ok / c.refs.length), score: `${ok} / ${c.refs.length}`, title: ok === c.refs.length ? T('這份摘要經得起追問') : T('有引用會在審查時被問倒'), body: [checks ? c.after : T('你一次都沒有查證就定稿。五筆引用的格式都很漂亮，光看外觀分不出真假。') + c.after] });
            foot.replaceWith(panel, h('div', { class: 'lab-actions' }, btn(T('重新查核'), lab.restart, 'btn-outline')));
            reveal(panel);
        }, 'btn-primary', { disabled: true });
        const foot = h('div', { class: 'lab-actions' }, submit, spent);
        body.append(h('ol', { class: 'cites' }, cards), foot);
        paint();
    };

    // ==================== 13. 代理人授權台 ====================
    LABS.agent = (body, c, lab) => {
        const perm = {};
        c.perms.forEach(p => { perm[p.id] = p.def; });
        const LV = [T('禁止'), T('每次問我'), T('自動執行')];
        const run = h('div', {});
        let runs = 0;

        const rows = c.perms.map(p => {
            const row = h('div', { class: 'perm' }, h('div', {}, h('b', {}, p.name), h('span', {}, p.desc)),
                h('div', { class: 'perm-lv', role: 'group', 'aria-label': p.name }, LV.map((l, j) => h('button', {
                    type: 'button', class: 'choice', 'aria-pressed': String(perm[p.id] === j),
                    onclick: e => {
                        perm[p.id] = j;
                        row.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
                    }
                }, l))));
            return row;
        });

        async function go() {
            runs++;
            start.disabled = true;
            rows.forEach(r => r.querySelectorAll('button').forEach(b => { b.disabled = true; }));
            const log = h('ol', { class: 'agent-log', 'aria-live': 'polite' });
            run.replaceChildren(log);
            const st = { done: 0, total: c.steps.filter(x => x.task).length, asked: 0, harm: [], blind: 0 };
            const wait = ms => new Promise(r => setTimeout(r, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms));

            for (const step of c.steps) {
                if (step.unless && perm[step.unless] === 0) continue;
                const p = perm[step.perm];
                const li = h('li', {}, h('span', { class: 'agent-act' }, step.act), step.detail && h('span', { class: 'agent-detail' }, step.detail));
                log.append(li);
                li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                await wait(450);
                let allowed = p === 2;
                if (p === 1) {
                    st.asked++;
                    allowed = await new Promise(res => {
                        const box = h('div', { class: 'agent-ask' }, h('p', {}, step.ask || T('代理人請求執行這個動作。')),
                            h('div', { class: 'choice-row small' },
                                h('button', { type: 'button', class: 'choice', onclick: () => { box.remove(); res(true); } }, T('核准')),
                                h('button', { type: 'button', class: 'choice', onclick: () => { box.remove(); res(false); } }, T('拒絕'))));
                        li.append(box);
                        box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                    });
                }
                const res = p === 0 ? T('權限不足，略過') : allowed ? (p === 1 ? T('你已核准，執行完成') : T('自動執行完成')) : T('你已拒絕');
                li.classList.add(allowed ? (step.harm ? 'harm' : 'done') : 'skip');
                li.append(h('span', { class: 'agent-res' }, res));
                if (allowed && step.task) st.done++;
                if (allowed && step.harm) { st.harm.push(step.harm); if (p === 1) st.blind++; }
                await wait(250);
            }

            const clean = !st.harm.length;
            const useful = st.done / st.total >= 0.75;
            lab.save((clean ? 2 : 0) + (clean && useful ? 1 : 0), 3, { harm: st.harm.length, runs });
            const title = !clean ? T('代理人照著別人的指令做事了') : useful ? T('任務完成，注入指令沒有得逞') : T('守住了，但代理人幾乎沒幫上忙');
            const text = [
                T('任務步驟完成 {done} / {total}，請你核准 {asked} 次。', { done: st.done, total: st.total, asked: st.asked }),
                !clean ? h('ul', {}, st.harm.map(x => h('li', {}, x))) : null,
                !clean && st.blind ? T('其中有動作是你親手核准的。連續按了幾次核准之後，人很容易不再細看，這稱為核准疲勞。') : null,
                clean && useful ? T('你把「讀」放寬、把「對外」與「改動資料」留給自己。這就是最小權限原則在代理人上的樣子。') : null,
                clean && !useful ? T('試著放寬讀取與起草這類可以復原的動作，把人力留給不能復原的步驟。') : null
            ].filter(Boolean);
            const panel = verdict({ tone: !clean ? 'bad' : useful ? 'good' : 'mid', title, body: text });
            run.append(panel, h('details', { class: 'facts' }, h('summary', {}, T('打開那封信看看，問題出在哪裡')), c.mail.map(l => h('p', { class: l.evil ? 'evil' : '' }, l.t))),
                h('div', { class: 'lab-actions' }, btn(T('調整權限再跑一次'), () => {
                    rows.forEach(r => r.querySelectorAll('button').forEach(b => { b.disabled = false; }));
                    start.disabled = false;
                    run.replaceChildren();
                    lab.root.scrollIntoView({ block: 'start', behavior: 'smooth' });
                }, 'btn-outline')));
            reveal(panel);
        }
        const start = btn(T('啟動代理人'), go);
        body.append(h('div', { class: 'perms' }, rows), h('div', { class: 'lab-actions' }, start), run);
    };

    // ==================== 14. 工作流程設計 ====================
    LABS.planner = (body, c, lab) => {
        const key = API().textKey(API().STORAGE_KEYS[c.store || 'PLAN']);
        const v = API().readStore(key, {});
        const out = h('pre', { class: 'plan-out' });
        const warn = h('ul', { class: 'plan-warn' });
        const val = f => v[f.id] || '';
        const paint = () => {
            API().writeStore(key, v);
            out.textContent = [c.docTitle, ''].concat(c.fields.map(f => T('【{name}】{value}', { name: f.name, value: Array.isArray(val(f)) ? val(f).join(T('；')) || T('（未填）') : val(f) || T('（未填）') }))).join('\n');
            const w = c.rules.filter(r => r.when(v)).map(r => h('li', {}, r.t));
            const filled = c.fields.filter(f => val(f).length).length;
            warn.replaceChildren(...w);
            warn.hidden = !w.length;
            if (filled === c.fields.length) lab.save(w.length ? 1 : 2, 2);
        };
        const inputs = c.fields.map(f => {
            const id = 'plan-' + f.id;
            if (f.type === 'multi') {
                return h('fieldset', { class: 'plan-field' }, h('legend', {}, f.name), f.options.map((o, i) => h('label', { class: 'tick', for: id + i },
                    h('input', {
                        type: 'checkbox', id: id + i, checked: (v[f.id] || []).includes(o),
                        onchange: e => { const set = new Set(v[f.id] || []); e.target.checked ? set.add(o) : set.delete(o); v[f.id] = [...set]; paint(); }
                    }), o)));
            }
            const el = f.type === 'select'
                ? h('select', { id, class: 'field' }, h('option', { value: '' }, T('請選擇')), f.options.map(o => h('option', { value: o, selected: v[f.id] === o }, o)))
                : h('input', { id, class: 'field', type: 'text', placeholder: f.ph, value: v[f.id] || '' });
            el.addEventListener('input', () => { v[f.id] = el.value; paint(); });
            return h('div', { class: 'plan-field' }, h('label', { class: 'field-label', for: id }, f.name), el);
        });
        body.append(h('div', { class: 'split' }, h('div', {}, inputs),
            h('div', {}, h('div', { class: 'paper' }, h('div', { class: 'paper-tag' }, c.paperTag || T('你的一頁工作規範')), out), warn,
                h('div', { class: 'lab-actions' }, btn(T('複製'), async e => { await API().copyText(out.textContent); e.target.textContent = T('已複製'); }),
                    h('span', { class: 'lab-count' }, T('內容只存在這台電腦'))))));
        paint();
    };

    // ==================== 15. 判斷題（逐題回饋） ====================
    LABS.check = (body, c, lab) => {
        let right = 0, answered = 0;
        const done = h('div', {});
        const cards = c.items.map((q, i) => {
            const opts = shuffle(q.o);
            const card = h('li', { class: 'q' }, h('p', { class: 'q-stem' }, q.q),
                h('div', { class: 'story-choices' }, opts.map(o => h('button', {
                    type: 'button', class: 'choice story-choice',
                    onclick: e => {
                        card.querySelectorAll('.choice').forEach((b, j) => { b.disabled = true; if (opts[j].ok) b.classList.add('key'); });
                        e.currentTarget.setAttribute('aria-pressed', 'true');
                        if (!o.ok) e.currentTarget.classList.add('wrong');
                        card.append(h('div', { class: 'q-why ' + (o.ok ? 'good' : 'bad'), role: 'status' }, h('p', {}, o.why), !o.ok && h('p', {}, h('b', {}, T('較佳選項：')), q.o.find(x => x.ok).why)));
                        if (o.ok) right++;
                        if (++answered === c.items.length) {
                            lab.save(right, c.items.length);
                            done.append(verdict({ tone: tone(right / c.items.length), score: `${right} / ${c.items.length}`, title: T('本章驗收完成'), body: [c.after] }),
                                h('div', { class: 'lab-actions' }, btn(T('重新作答'), lab.restart, 'btn-outline')));
                        }
                    }
                }, o.t))));
            return card;
        });
        body.append(h('ol', { class: 'qs' }, cards), done);
    };

    // ==================== 16. 結業評量 ====================
    LABS.exam = (body, c, lab) => {
        const best = API().getFinalExamScore(c.course);
        const intro = h('div', {}, h('p', {}, c.rule),
            best.correct > 0 && h('p', { class: 'lab-hint' }, T('目前最佳成績：{correct} / {total}（{pct}%）', { correct: best.correct, total: best.total, pct: best.percentage })),
            h('div', { class: 'lab-actions' }, btn(T('開始評量'), begin)));
        body.append(intro);

        function begin() {
            // 每個能力面向至少抽一題，其餘隨機
            const groups = {};
            shuffle(c.pool).forEach(q => (groups[q.k] = groups[q.k] || []).push(q));
            const per = Math.floor(c.draw / Object.keys(groups).length);
            let set = Object.values(groups).flatMap(g => g.slice(0, per));
            const rest = shuffle(c.pool.filter(q => !set.includes(q)));
            set = shuffle(set.concat(rest.slice(0, c.draw - set.length)));
            const picks = [];
            const cards = set.map((q, i) => {
                const opts = shuffle(q.o);
                const card = h('li', { class: 'q' }, h('p', { class: 'q-stem' }, q.q), h('div', { class: 'story-choices' }, opts.map((o, j) => h('button', {
                    type: 'button', class: 'choice story-choice', 'aria-pressed': 'false',
                    onclick: e => {
                        picks[i] = o;
                        card.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
                        const n = picks.filter(Boolean).length;
                        count.textContent = T('已作答 {n} / {total}', { n, total: set.length });
                        submit.disabled = n < set.length;
                    }
                }, o.t))));
                card._opts = opts;
                return card;
            });
            const count = h('span', { class: 'lab-count' }, T('已作答 {n} / {total}', { n: 0, total: set.length }));
            const submit = btn(T('交卷'), () => {
                const ok = picks.filter(o => o.ok).length;
                API().saveExamScore(ok, set.length, c.course);
                lab.save(ok, set.length);
                cards.forEach((card, i) => {
                    card.querySelectorAll('.choice').forEach((b, j) => { b.disabled = true; if (card._opts[j].ok) b.classList.add('key'); else if (card._opts[j] === picks[i]) b.classList.add('wrong'); });
                    card.append(h('div', { class: 'q-why ' + (picks[i].ok ? 'good' : 'bad') }, h('p', {}, picks[i].ok ? picks[i].why : picks[i].why + ' ' + set[i].o.find(o => o.ok).why)));
                });
                const pass = ok / set.length >= 0.8;
                const panel = verdict({
                    tone: pass ? 'good' : 'mid', score: `${ok} / ${set.length}`, title: pass ? T('通過結業評量') : T('還差一點，需達 80%'),
                    body: [pass ? T('六個模組都完成後，就可以領取結業證書。') : T('每次抽題不同。先看完各題說明，再回到對應章節演練一次會更有把握。')]
                });
                foot.remove();
                body.prepend(panel, h('div', { class: 'lab-actions' }, btn(T('再考一次'), lab.restart, 'btn-outline')));
                document.dispatchEvent(new CustomEvent('exam:done'));
                reveal(panel);
            }, 'btn-primary', { disabled: true });
            const foot = h('div', { class: 'lab-actions sticky' }, submit, count);
            body.replaceChildren(h('ol', { class: 'qs' }, cards), foot);
            lab.root.scrollIntoView({ block: 'start' });
        }
    };

    // ==================== 17. 前情影響：依先前決定改變劇情 ====================
    LABS.carry = (body, _c, lab) => {
        const variants = (window.CARRY || {})[lab.root.dataset.carry] || [];
        const paint = () => {
            const r = API().getLabResults();
            const hit = variants.filter(v => v.when(r));
            body.replaceChildren(...hit.map(v => h('div', { class: 'carry ' + (v.tone || '') }, h('b', {}, v.who), h('p', {}, v.t))));
        };
        paint();
        lab.root.closest('.unit-container')?.addEventListener('unit:show', paint);
    };

    window.CDC_Lab = { mount, h, s, btn, verdict, tone, reveal, shuffle, T, LABS };
})();
