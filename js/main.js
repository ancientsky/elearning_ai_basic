/**
 * 疾管署 AI 應用課程 — 核心功能
 * 語言、進度、單元導覽、分頁、複製、檢核表、證書資格。
 * 情境模擬元件在 js/lab.js、js/lab-mid.js 與 js/lab-adv.js，各章劇情資料在 js/cases/*.js。
 */

// ==================== Language ====================
// 繁體中文是原稿，放在網站根目錄；英文與日文是同樣結構的 en/、ja/ 目錄。
// 介面字串以中文原文當鍵，譯文在 js/ui/en.js、js/ui/ja.js。
const LANGS = { zh: '繁體中文', en: 'English', ja: '日本語' };
const LANG = { en: 'en', ja: 'ja' }[document.documentElement.lang.slice(0, 2)] || 'zh';
const ROOT = document.currentScript.src.replace(/js\/main\.js.*$/, '');
const BASE = ROOT + (LANG === 'zh' ? '' : LANG + '/');

/** 取得目前語言的字串。{名稱} 會換成 vars 裡的值 */
function T(text, vars) {
    // 同一個詞在不同地方譯法不同時，鍵的結尾加（註記），中文顯示時拿掉
    const out = (window.UI || {})[text] || text.replace(/（證書）$/, '');
    return vars ? out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : out;
}

// ==================== Course Structure ====================
// 單元數變動時只需要改這裡（首頁進度依此計算）
const MODULES = {
    module0: { title: '學前準備', units: 3 },
    module1: { title: '認識生成式 AI', units: 5 },
    module2: { title: '交辦的技術', units: 5 },
    module3: { title: '文書處理', units: 5 },
    module4: { title: '資料與證據', units: 5 },
    module5: { title: '代理人時代', units: 5 },
    mid1: { title: '選題與基準', units: 4 },
    mid2: { title: '脈絡與知識庫', units: 4 },
    mid3: { title: '測試與評估', units: 4 },
    mid4: { title: '流程與自動化', units: 4 },
    mid5: { title: '多語與對外服務', units: 4 },
    mid6: { title: '治理與決策', units: 5 },
    adv1: { title: '架構與自主程度', units: 4 },
    adv2: { title: '工具、脈絡與記憶', units: 4 },
    adv3: { title: '用 AI 寫分析程式', units: 4 },
    adv4: { title: '評測與紅隊', units: 4 },
    adv5: { title: '上線與事故應變', units: 4 },
    adv6: { title: '全署治理與決策', units: 5 }
};

const COURSES = {
    basic: {
        ids: ['module0', 'module1', 'module2', 'module3', 'module4', 'module5'],
        dir: 'modules/', exam: 'cdc_exam_best', cert: 'certificate.html', start: '開始值勤'
    },
    mid: {
        ids: ['mid1', 'mid2', 'mid3', 'mid4', 'mid5', 'mid6'],
        dir: 'intermediate/', exam: 'cdc_exam_mid', cert: 'certificate.html?course=mid', start: '開始試辦'
    },
    adv: {
        ids: ['adv1', 'adv2', 'adv3', 'adv4', 'adv5', 'adv6'],
        dir: 'advanced/', exam: 'cdc_exam_adv', cert: 'certificate.html?course=adv', start: '開始接手'
    }
};
// 模組與演練代號的開頭即課程：mid 中階班、adv 進階班，其餘為基礎班
const courseOf = id => (/^(mid|adv)/.exec(id) || ['basic'])[0];
const pageCourse = () => document.body.dataset.course || 'basic';
const moduleUrl = id => BASE + COURSES[courseOf(id)].dir + 'module' + id.slice(-1) + '.html';

const STORAGE_KEYS = {
    PROGRESS: 'cdc_learning_progress',
    QUIZ_RESULTS: 'cdc_quiz_results',   // 第一版結業測驗紀錄，仍承認其成績
    CHECKLIST: 'cdc_checklist',
    LAB_RESULTS: 'cdc_lab_results',     // 情境演練結果
    EXAM: 'cdc_exam_best',              // 基礎班結業評量最佳成績
    EXAM_MID: 'cdc_exam_mid',           // 中階班結業評量最佳成績
    PLAN: 'cdc_ai_plan',                // 學員自訂的工作流程
    EXAM_ADV: 'cdc_exam_adv',           // 進階班結業評量最佳成績
    MID_PLAN: 'cdc_mid_plan',           // 中階班的試辦提案
    ADV_PLAN: 'cdc_adv_plan',           // 進階班的系統說明書
    BRIEF: 'cdc_brief_draft'            // 基礎班模組 2 實作的草稿
};
// 進度、成績與演練結果三種語言共用；學員自己寫的文字各語言分開存
const textKey = key => (LANG === 'zh' ? key : key + '_' + LANG);

const APP_STATE = { progress: {}, currentModule: null, currentUnit: 0 };

// ==================== Storage ====================
function readStore(key, fallback) {
    try {
        const parsed = JSON.parse(localStorage.getItem(key));
        return parsed === null ? fallback : parsed;
    } catch (e) {
        return fallback;
    }
}

function writeStore(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        // 無痕模式或儲存空間已滿：課程仍可使用，只是不記錄進度
    }
}

// ==================== Initialization ====================
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    initLanguageSwitch();
    initMobileMenu();
    initTabs();
    initRecipeSearch();
    initAccordions();
    initChecklists();
    initCopyButtons();
    initModuleNavigation();
    initSidebarAutoHide();
    updateProgressDisplay();
    renderRecord();
});

// ==================== Progress ====================
function loadProgress() {
    const saved = readStore(STORAGE_KEYS.PROGRESS, {});
    Object.keys(MODULES).forEach(id => {
        const m = saved[id] || {};
        APP_STATE.progress[id] = { completed: !!m.completed, units: m.units || {}, quiz: m.quiz || null };
    });
}

function saveProgress() {
    writeStore(STORAGE_KEYS.PROGRESS, APP_STATE.progress);
    updateProgressDisplay();
}

function markUnitComplete(moduleId, unitId) {
    const m = APP_STATE.progress[moduleId];
    if (!m) return;
    m.units[unitId] = true;
    if (completedUnitCount(moduleId) >= MODULES[moduleId].units) m.completed = true;
    saveProgress();
}

function completedUnitCount(moduleId) {
    const units = APP_STATE.progress[moduleId].units;
    let n = 0;
    for (let i = 0; i < MODULES[moduleId].units; i++) if (units['unit' + i]) n++;
    return n;
}

function getModuleProgress(moduleId) {
    const m = APP_STATE.progress[moduleId];
    if (!m) return 0;
    if (m.completed) return 100;
    return Math.round((completedUnitCount(moduleId) / MODULES[moduleId].units) * 100);
}

function getOverallProgress(course) {
    const ids = COURSES[course || 'basic'].ids;
    return Math.round(ids.reduce((sum, id) => sum + getModuleProgress(id), 0) / ids.length);
}

function updateProgressDisplay() {
    document.querySelectorAll('[data-chapter]').forEach(card => {
        const id = card.dataset.chapter;
        const pct = getModuleProgress(id);
        const fill = card.querySelector('.progress-fill');
        const text = card.querySelector('.progress-text');
        if (fill) fill.style.width = pct + '%';
        if (text) text.textContent = pct === 100 ? T('已完成') : pct === 0 ? T('尚未開始') : T('完成 {pct}%', { pct });
        card.classList.toggle('completed', pct === 100);
    });

    document.querySelectorAll('[data-overall]').forEach(el => {
        el.textContent = getOverallProgress(el.dataset.overall || pageCourse()) + '%';
    });

    const resume = document.querySelector('[data-resume]');
    if (resume) {
        const course = COURSES[pageCourse()];
        const next = course.ids.find(id => getModuleProgress(id) < 100);
        const started = getOverallProgress(pageCourse()) > 0;
        if (!next) {
            resume.href = BASE + course.cert;
            resume.textContent = T('領取結業證書');
        } else {
            resume.href = moduleUrl(next);
            resume.textContent = started ? T('繼續：模組 {n} {title}', { n: next.slice(-1), title: T(MODULES[next].title) }) : T(course.start);
        }
    }

    const current = APP_STATE.currentModule && APP_STATE.progress[APP_STATE.currentModule];
    if (current) {
        document.querySelectorAll('.module-nav-link').forEach(link => {
            link.classList.toggle('completed', !!current.units['unit' + link.dataset.unit]);
        });
    }
}

// ==================== Language Switch ====================
/** 在頁首加上語言切換，連到同一頁、同一單元的其他語言版本 */
function initLanguageSwitch() {
    const head = document.querySelector('.header-content');
    if (!head) return;
    const box = document.createElement('div');
    box.className = 'lang-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Language');
    const page = location.href.split('#')[0].slice(BASE.length);
    Object.entries(LANGS).forEach(([code, name]) => {
        const a = document.createElement('a');
        a.href = ROOT + (code === 'zh' ? '' : code + '/') + page;
        a.textContent = name;
        a.lang = code === 'zh' ? 'zh-TW' : code;
        if (code === LANG) a.setAttribute('aria-current', 'true');
        a.addEventListener('click', () => { a.href = a.href.split('#')[0] + location.hash; });
        box.append(a);
    });
    head.insertBefore(box, head.querySelector('.mobile-menu-btn'));
}

// ==================== Mobile Menu ====================
function initMobileMenu() {
    const btn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('header nav');
    if (!btn || !nav) return;
    btn.setAttribute('aria-label', T('開啟選單'));
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
        btn.setAttribute('aria-expanded', String(nav.classList.toggle('show')));
    });
}

// ==================== Tabs / Accordions ====================
function initTabs() {
    document.querySelectorAll('.tabs').forEach(group => {
        const tabs = group.querySelectorAll('.tab');
        const contents = group.parentElement.querySelectorAll('.tab-content');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.toggle('active', t === tab));
                contents.forEach(c => c.classList.toggle('active', c.id === tab.dataset.tab));
            });
        });
    });
}

// 食譜搜尋：有關鍵字時跨分類顯示，清空後回到原本的分類
function initRecipeSearch() {
    const input = document.getElementById('recipe-search');
    if (!input) return;
    const status = document.getElementById('recipe-search-status');
    const tabs = document.querySelector('.tabs');
    const panels = Array.from(document.querySelectorAll('.tab-content')).map(el => ({
        el, cards: Array.from(el.querySelectorAll('.recipe-card')).map(card => ({ card, text: card.textContent.toLowerCase() }))
    }));
    const run = () => {
        const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
        const active = tabs.querySelector('.tab.active').dataset.tab;
        let total = 0;
        panels.forEach(p => {
            let hits = 0;
            p.cards.forEach(c => {
                const ok = words.every(w => c.text.includes(w));
                c.card.hidden = !ok;
                if (ok) hits++;
            });
            total += hits;
            p.el.classList.toggle('active', words.length ? hits > 0 : p.el.id === active);
        });
        tabs.hidden = words.length > 0;
        status.textContent = !words.length ? '' : total ? T('找到 {n} 個模板', { n: total }) : T('沒有符合的模板，換個關鍵字試試');
    };
    input.addEventListener('input', run);
}

function initAccordions() {
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.setAttribute('aria-expanded', 'false');
        header.addEventListener('click', () => {
            const willOpen = !header.classList.contains('active');
            header.closest('.accordion').querySelectorAll('.accordion-header').forEach(h => {
                const open = willOpen && h === header;
                h.classList.toggle('active', open);
                h.setAttribute('aria-expanded', String(open));
                h.nextElementSibling.classList.toggle('show', open);
            });
        });
    });
}

// ==================== Checklists ====================
function initChecklists() {
    const saved = readStore(STORAGE_KEYS.CHECKLIST, {});
    document.querySelectorAll('.checklist-item').forEach(item => {
        const id = item.dataset.itemId;
        const box = item.querySelector('.checklist-checkbox');
        box.setAttribute('role', 'checkbox');
        box.setAttribute('tabindex', '0');
        box.setAttribute('aria-label', item.querySelector('.checklist-text').textContent.trim());

        const paint = () => {
            const on = !!saved[id];
            box.classList.toggle('checked', on);
            item.classList.toggle('checked', on);
            box.textContent = on ? '✓' : '';
            box.setAttribute('aria-checked', String(on));
        };
        const toggle = () => {
            saved[id] = !saved[id];
            writeStore(STORAGE_KEYS.CHECKLIST, saved);
            paint();
        };
        item.addEventListener('click', toggle);
        box.addEventListener('keydown', e => {
            if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); }
        });
        paint();
    });
}

// ==================== Copy ====================
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
    } catch (err) {
        // file:// 或舊瀏覽器沒有 Clipboard API 時的備援
        const area = document.createElement('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
    }
}

function initCopyButtons() {
    document.querySelectorAll('.btn-copy[data-copy-target]').forEach(btn => {
        const label = btn.textContent;
        btn.addEventListener('click', async () => {
            const target = document.getElementById(btn.dataset.copyTarget);
            if (!target) return;
            await copyText(target.textContent.trim());
            btn.textContent = T('已複製');
            btn.classList.add('copied');
            setTimeout(() => {
                btn.textContent = label;
                btn.classList.remove('copied');
            }, 1800);
        });
    });
}

// ==================== Module Navigation ====================
function initModuleNavigation() {
    const layout = document.querySelector('.module-layout[data-module]');
    if (!layout) return;
    APP_STATE.currentModule = layout.dataset.module;
    const units = document.querySelectorAll('.unit-container');

    document.querySelectorAll('.module-nav-link').forEach(link => {
        link.setAttribute('href', '#u' + (Number(link.dataset.unit) + 1));
        link.addEventListener('click', e => {
            e.preventDefault();
            showUnit(Number(link.dataset.unit));
        });
    });

    document.querySelector('.prev-unit')?.addEventListener('click', () => {
        if (APP_STATE.currentUnit > 0) showUnit(APP_STATE.currentUnit - 1);
    });

    document.querySelector('.next-unit')?.addEventListener('click', () => {
        const i = APP_STATE.currentUnit;
        markUnitComplete(APP_STATE.currentModule, 'unit' + i);
        if (i < units.length - 1) showUnit(i + 1);
    });

    // 離開模組的連結：先寫入進度再跳轉（localStorage 為同步寫入，不需延遲）
    document.querySelectorAll('.complete-module').forEach(btn => {
        btn.addEventListener('click', () => {
            markUnitComplete(APP_STATE.currentModule, 'unit' + (units.length - 1));
            APP_STATE.progress[APP_STATE.currentModule].completed = true;
            saveProgress();
        });
    });

    const fromHash = () => {
        const n = Number((location.hash.match(/^#u(\d+)$/) || [])[1]) - 1;
        return n >= 0 && n < units.length ? n : null;
    };
    window.addEventListener('hashchange', () => {
        const n = fromHash();
        if (n !== null && n !== APP_STATE.currentUnit) showUnit(n);
    });
    showUnit(fromHash() ?? 0, true);
}

function showUnit(index, initial) {
    const units = document.querySelectorAll('.unit-container');
    const links = document.querySelectorAll('.module-nav-link');
    document.querySelector('.module-sidebar')?.classList.remove('sidebar-hidden');

    units.forEach((u, i) => u.classList.toggle('active', i === index));
    links.forEach((l, i) => {
        l.classList.toggle('active', i === index);
        if (i === index) l.setAttribute('aria-current', 'step'); else l.removeAttribute('aria-current');
    });
    // 手機版單元列可橫向捲動，讓目前單元保持可見
    const nav = document.querySelector('.module-nav');
    if (nav && links[index]) nav.scrollLeft += links[index].getBoundingClientRect().left - nav.getBoundingClientRect().left;
    APP_STATE.currentUnit = index;
    updateNavigationButtons(index, units.length);

    // 元件若需要知道自己何時可見（例如依前面結果更新的內容）
    units[index]?.dispatchEvent(new CustomEvent('unit:show'));

    if (initial) return;
    history.replaceState(null, '', '#u' + (index + 1));
    const list = document.querySelector('.module-nav');
    const active = links[index];
    if (list && active) list.scrollTo({ left: active.offsetLeft - 24, behavior: 'smooth' });
    document.querySelector('.module-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function updateNavigationButtons(index, total) {
    const last = index === total - 1;
    const set = (sel, show) => {
        document.querySelectorAll('.nav-buttons ' + sel).forEach(el => { el.style.display = show ? '' : 'none'; });
    };
    set('.prev-unit', index > 0);
    set('.next-unit', !last);
    set('.complete-module', last);
}

function initSidebarAutoHide() {
    const sidebar = document.querySelector('.module-sidebar');
    if (!sidebar) return;
    let lastY = window.scrollY;
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const y = window.scrollY;
            const delta = y - lastY;
            if (!window.matchMedia('(max-width: 860px)').matches) {
                sidebar.classList.remove('sidebar-hidden');
            } else if (Math.abs(delta) > 10) {
                sidebar.classList.toggle('sidebar-hidden', delta > 0 && y > 150);
            }
            lastY = y;
            ticking = false;
        });
    }, { passive: true });
}

// ==================== Lab Results ====================
function saveLabResult(id, result) {
    const all = readStore(STORAGE_KEYS.LAB_RESULTS, {});
    all[id] = Object.assign({ at: Date.now() }, result);
    writeStore(STORAGE_KEYS.LAB_RESULTS, all);
}

function getLabResults() {
    return readStore(STORAGE_KEYS.LAB_RESULTS, {});
}

/** 首頁的能力紀錄：把各演練結果依能力面向加總 */
function renderRecord() {
    const grid = document.querySelector('.record-grid');
    if (!grid) return;
    const skills = {
        basic: {
            verify: ['查核判讀', '看出錯誤、追到來源'],
            data: ['資料界線', '什麼能放進去，放到什麼程度'],
            brief: ['交辦設計', '讓 AI 不需要猜'],
            govern: ['授權與責任', '決定它能走到哪一步']
        },
        mid: {
            scope: ['選題與基準', '挑對工作、量得出改善'],
            build: ['知識與流程', '讓系統拿到對的資料、停在對的地方'],
            eval: ['測試與監測', '在別人發現之前先發現'],
            govern: ['治理與應變', '出事時知道誰做什麼']
        },
        adv: {
            design: ['架構與自主程度', '選最簡單夠用的做法，決定它能走多遠'],
            build: ['工具與分析', '讓代理和程式錯了會被看見'],
            assure: ['評測與紅隊', '在別人之前找到自己的弱點'],
            run: ['營運與治理', '出事時收得住，全署看得清楚']
        }
    }[pageCourse()];
    const results = Object.entries(getLabResults())
        .filter(([id, r]) => r.max > 0 && courseOf(id) === pageCourse()).map(([, r]) => r);
    Object.entries(skills).forEach(([key, words]) => {
        const [name, desc] = words.map(w => T(w));
        const mine = results.filter(r => r.skill === key);
        const got = mine.reduce((sum, r) => sum + r.score, 0);
        const max = mine.reduce((sum, r) => sum + r.max, 0);
        const item = document.createElement('div');
        item.className = 'record-item';
        const title = document.createElement('b');
        title.textContent = name;
        const big = document.createElement('div');
        big.className = 'big' + (mine.length ? '' : ' none');
        big.textContent = mine.length ? Math.round(got / max * 100) + '%' : T('未演練');
        const note = document.createElement('p');
        note.textContent = mine.length ? T('{desc}。已完成 {n} 項演練。', { desc, n: mine.length }) : T('{desc}。', { desc });
        item.append(title, big, note);
        grid.append(item);
    });
}

// ==================== Certificate ====================
function saveExamScore(correct, total, course) {
    const key = COURSES[course || 'basic'].exam;
    const best = readStore(key, null);
    if (!best || correct / total > best.correct / best.total) {
        writeStore(key, { correct, total, at: Date.now() });
    }
}

function getFinalExamScore(course) {
    if (course && course !== 'basic') {
        const best = readStore(COURSES[course].exam, { correct: 0, total: 10 });
        return { correct: best.correct, total: best.total, percentage: Math.round((best.correct / best.total) * 100) };
    }
    const legacy = readStore(STORAGE_KEYS.QUIZ_RESULTS, {}).module5 || {};
    let correct = 0;
    for (let i = 1; i <= 10; i++) if (legacy['final-' + i] === true) correct++;
    let total = 10;

    // 第一版已通過者成績照樣有效，兩者取高
    const best = readStore(STORAGE_KEYS.EXAM, null);
    if (best && best.correct / best.total >= correct / total) {
        correct = best.correct;
        total = best.total;
    }
    return { correct, total, percentage: Math.round((correct / total) * 100) };
}

function isCertificateEligible(course) {
    const ids = COURSES[course || 'basic'].ids;
    const last = ids[ids.length - 1];
    const examScore = getFinalExamScore(course);
    const examPassed = examScore.percentage >= 80;
    if (examPassed && !APP_STATE.progress[last].completed) {
        APP_STATE.progress[last].completed = true;
        saveProgress();
    }
    const modules = ids.map(id => ({
        id, title: T(MODULES[id].title), completed: APP_STATE.progress[id].completed
    }));
    const allModulesCompleted = modules.every(m => m.completed);
    return {
        eligible: allModulesCompleted && examPassed,
        details: { modules, allModulesCompleted, examScore, examPassed }
    };
}

function generateCertificateId(name, dateStr, score, course) {
    const str = name + dateStr + score; // 組合方式不可更動，否則已核發的證書編號會對不上
    let h1 = 5381, h2 = 52711;
    for (let i = 0; i < str.length; i++) {
        const c = str.charCodeAt(i);
        h1 = ((h1 << 5) + h1 + c) | 0;
        h2 = ((h2 << 5) + h2 + c) | 0;
    }
    const hex = n => Math.abs(n).toString(16).toUpperCase().padStart(8, '0').slice(-4);
    return 'TW-CDC-OASIS-' + ({ mid: 'M-', adv: 'A-' }[course] || '') + dateStr.replace(/[/-]/g, '') + '-' + hex(h1) + hex(h2);
}

function resetProgress() {
    if (confirm(T('確定要清除這台電腦上的所有學習紀錄嗎？清除後無法復原。'))) {
        Object.values(STORAGE_KEYS).forEach(k => ['', '_en', '_ja'].forEach(x => localStorage.removeItem(k + x)));
        location.reload();
    }
}

// ==================== Public API ====================
window.CDC_Learning = {
    LANG,
    T,
    MODULES,
    STORAGE_KEYS,
    textKey,
    readStore,
    writeStore,
    copyText,
    showUnit,
    markUnitComplete,
    getOverallProgress,
    getModuleProgress,
    saveLabResult,
    getLabResults,
    saveExamScore,
    getFinalExamScore,
    isCertificateEligible,
    generateCertificateId,
    resetProgress
};
