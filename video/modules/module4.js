// 補登前後的數字都要看得到：第五天已知的例數先顯示在原本的高度，補登後換成新的總數
const lateEpi = (() => {
    const before = [[12, 39], [5, 39], [2, 78]];
    return epi(['第 1 天', '第 2 天', '第 3 天', '第 4 天', '第 5 天'], [3, 14, 12, 5, 2], { at: 0, late: [0, 0, 1, 6, 7], lateAt: 2 })
        .replace(/<span class="n" data-in[^>]*>\d+<\/span>/g, now => {
            const [v, y] = before.shift();
            return `<span class="n" style="display:grid;justify-items:center"><span style="grid-area:1/1;transform:translateY(${y}px)" data-out="2">${v}</span>${now.replace('<span', '<span style="grid-area:1/1"')}</span>`;
        });
})();

window.VIDEO = {
    title: '模組 4　資料與證據：驗算、判讀、查證',
    head: '模組 4　10/22（四）',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">模組 4　資料與證據</p>
                <h1>明天要報告，<br>哪個數字你敢擔保？</h1>
                ${days('10/22')}`,
            cues: [
                { say: '明天要向副署長報告。公式、圖表和文獻，AI 都幫你準備好了。' },
                { say: '看起來都很完整。但被問到的時候，回答的人是你。' }
            ]
        },
        {
            html: `
                <h2>沒有錯誤訊息，也可能少算一場</h2>
                <div class="cols" style="gap:90px;align-items:center">
                    <table>
                        <tr><th style="width:56%">衛教講座</th><th>到場人數</th></tr>
                        <tr><td>第一場</td><td>40</td></tr>
                        <tr><td>第二場</td><td><span class="bad" data-hl="2">約 30</span></td></tr>
                        <tr><td>第三場</td><td>25</td></tr>
                        <tr><td>第四場</td><td><span class="bad" data-hl="3" style="display:inline-block;width:150px;height:44px;vertical-align:middle"></span></td></tr>
                        <tr style="font-weight:700"><td>合計</td><td><span data-in="1" data-count="65">65</span></td></tr>
                    </table>
                    <div style="display:grid;gap:30px">
                        <div class="say" data-in="1"><b>同事</b>貼上去就有數字，65 人，沒有報錯。</div>
                        <p data-in="2+0.8"><span class="chip red">文字</span>　整場跳過，不算進去</p>
                        <p data-in="3+0.5"><span class="chip red">空白</span>　沒回報，也沒有提醒</p>
                        <p class="big" data-in="4" style="font-size:62px">能動，不等於正確</p>
                    </div>
                </div>`,
            cues: [
                { say: '先看公式。四場衛教講座的到場人數，同事請 AI 寫了加總。' },
                { who: '同事', say: '貼上去就有數字，65 人，沒有報錯。' },
                { say: '可是第二場填的是「約 30」。那是文字，加總會直接略過它。' },
                { say: '第四場是空白，也沒有任何提醒。' },
                { say: '公式能動，不等於算對。' }
            ]
        },
        {
            html: `
                <h2>正常資料測不出問題，要拿壞資料測</h2>
                <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:24px">
                    ${[['空白', '&nbsp;', '1'], ['文字', '約 30', '1+0.7'], ['零', '0', '1+1.4'], ['分子大於分母', '9 ÷ 7', '2'], ['重複列', '第三場<br>第三場', '2+1.2']].map(([n, v, a]) => `
                    <div data-in="${a}"><div style="border:3px solid var(--line);height:230px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${n === '重複列' ? 44 : 62}px;line-height:1.4;font-weight:700">${v}</div><p style="margin-top:16px;text-align:center">${n}</p></div>`).join('')}
                </div>
                <div class="cols stretch">
                    <div class="panel" data-in="3"><h3>貼進去之前</h3>先寫下每一列應該出現什麼</div>
                    <div class="panel" data-in="4"><h3>貼進去之後</h3>有問題的那一列，看得出來嗎？</div>
                </div>
                <p class="small muted" data-in="0" data-out="1" style="position:absolute;left:120px;top:310px;font-size:52px">漂亮的資料，每個公式都會過關</p>`,
            cues: [
                { say: '拿漂亮的資料去測，每個公式都會過關。' },
                { say: '所以故意放一格空白、一格文字、一個零。' },
                { say: '再放一列分子大於分母，還有一列重複的。' },
                { say: '每一列應該出現什麼，先寫下來，再貼進去比對。' },
                { say: '對答案的時候問自己：有問題的那一列，看得出來嗎？' }
            ]
        },
        {
            html: `
                <h2>第二樣：依發病日畫的流行曲線</h2>
                <div class="cols" style="grid-template-columns:1.35fr 1fr;align-items:center;gap:60px">
                    ${epi(['10/17', '10/18', '10/19', '10/20', '10/21', '10/22'], [4, 31, 28, 12, 4, 2], { at: 0 })}
                    <div style="display:grid;gap:34px">
                        <p data-in="1">資料截至 10/22，共 <b>81</b> 例</p>
                        <div class="say" data-in="2"><b>組長</b>曲線掉下來了。明天的簡報，可以寫疫情趨緩嗎？</div>
                        <p class="big" data-in="3" style="font-size:58px">先問：這些數字<br>是怎麼跑到圖上的？</p>
                    </div>
                </div>`,
            cues: [
                { say: '第二樣，是青嶼縣這次事件的流行曲線。' },
                { say: '依發病日統計，資料到今天為止，共 81 例。' },
                { who: '組長', say: '曲線掉下來了。明天的簡報，可以寫疫情趨緩嗎？' },
                { say: '先別急著回答。先問：這些數字，是怎麼跑到圖上的？' }
            ]
        },
        {
            html: `
                <h2>從發病到出現在圖上，隔了三天</h2>
                <p class="sub" data-in="0">松崗鎮課後班腹瀉事件，一位老師的經過</p>
                <div style="position:relative;display:grid;grid-template-columns:repeat(4,1fr);margin-top:10px">
                    <div style="position:absolute;left:0;right:0;top:91px;height:6px;background:var(--line)"></div>
                    <div data-in="0+2.6" data-fx="none" style="position:absolute;left:0;top:91px;height:6px;width:75%;background:var(--red);transform:scaleX(var(--p,0));transform-origin:left"></div>
                    ${[['第 4 天', '晚上開始腹瀉', '0+2.6', 1], ['第 5 天', '在家休息', '1', 0], ['第 6 天', '到診所就醫', '1+1.6', 0], ['第 7 天', '通報，登錄名單', '2', 1]].map(([d, t, a, r]) => `
                    <div data-in="${a}" data-fx="fade" style="position:relative"><p style="font-size:46px;font-weight:700;line-height:64px">${d}</p><div style="width:34px;height:34px;margin:13px 0 24px;background:var(--${r ? 'red' : 'teal'})"></div><p>${t}</p></div>`).join('')}
                </div>
                <div class="panel" data-in="3" style="margin-top:20px;display:grid;grid-template-columns:auto 1fr;gap:60px;align-items:center"><p class="big" style="font-size:64px">第 5 天的圖上，<span class="red">沒有她</span></p><p data-in="4">她已經發病，只是還沒被算進來</p></div>`,
            cues: [
                { say: '換一起小事件來看。松崗鎮的課後班，有位老師在第四天晚上開始腹瀉。' },
                { say: '她先在家休息，第六天才去看診。' },
                { say: '診所通報、登錄到名單上，已經是第七天。' },
                { say: '所以第五天畫的圖上，沒有她。' },
                { say: '她早就發病了，只是還沒被算進來。' }
            ]
        },
        {
            html: `
                <h2>同一張圖，第五天看和一週後看</h2>
                <div class="cols" style="grid-template-columns:1.6fr 1fr;align-items:center;gap:70px">
                    <div style="zoom:1.3">${lateEpi}</div>
                    <div style="display:grid;gap:30px">
                        <p data-in="0+1"><span class="chip">第 5 天已知</span></p>
                        <p data-in="2"><span class="chip red">後來才補上</span></p>
                        <p class="big" data-in="3">2 例 <span class="muted">→</span> <span class="red">9 例</span></p>
                        <p data-in="4">最右邊的長條，<br>是還沒收齊的資料</p>
                    </div>
                </div>`,
            cues: [
                { say: '這是課後班第五天畫的圖。從 14 例，一路掉到 2 例。' },
                { say: '看起來好像快結束了。' },
                { say: '一週後，晚通報的人補了進來。紅色都是後來才加上的。' },
                { say: '第五天的病例，從 2 例變成 9 例。' },
                { say: '圖的最右邊，是資料還不完整的地方。AI 只看見長條變短。' }
            ]
        },
        {
            html: `
                <h2>請它寫圖說之前，先交代四件事</h2>
                <div class="paper" style="font-size:40px;line-height:1.7"><span class="tag">給 AI 的說明　課後班事件</span>
                    <p data-in="0">請為這張圖寫 100 字以內的說明。</p>
                    <p data-in="1"><b>【日期】</b>依<span data-hl="1+0.6">發病日</span>統計，不是通報日</p>
                    <p data-in="2"><b>【截止】</b>第 5 天 18:00，從發病到通報<span data-hl="2+0.8">約延遲 3 天</span></p>
                    <p data-in="3"><b>【規則】</b>第 3 天起<span data-hl="3+0.8">主動詢問</span>請假學生的症狀</p>
                    <p data-in="4"><b>【不要寫】</b><span data-hl="4+0.6">原因、成效、預測</span></p>
                </div>`,
            cues: [
                { say: '這些背景，AI 從圖上看不出來。你要先告訴它。' },
                { say: '第一，依什麼日期統計。發病日和通報日，畫出來是兩張圖。' },
                { say: '第二，資料到什麼時候，通報通常會慢幾天。' },
                { say: '第三，這段期間有沒有改規則。開始主動詢問，病例自然會變多。' },
                { say: '第四，請它不要推論原因、成效，也不要預測。' }
            ]
        },
        {
            cls: 'top',
            html: `
                <h2>第三樣：這篇文獻查得到，然後呢？</h2>
                <div class="cols stretch">
                    <div class="paper" style="font-size:44px"><span class="tag ai">AI 寫的背景說明</span>
                        <p>張貼洗手海報，<br>可使學童洗手率<span class="bad" data-hl="2">提高 45%</span>。</p><p class="muted" style="font-size:32px">沈育安等人（2022），〈校園洗手海報的短期效果〉</p></div>
                    <div class="paper" data-in="1" style="font-size:44px"><span class="tag">原文段落</span>
                        <p>張貼兩週後，<br>洗手率<span data-hl="1+1">由 40% 上升至 45%</span>。</p><p><span data-hl="3">第八週回到 40%。</span></p></div>
                </div>
                <div class="cols">
                    <p data-in="2+0.6"><span class="chip red">數字的意義</span>　多了 5 個百分點</p>
                    <p data-in="3+0.6"><span class="chip red">適用條件</span>　效果沒有持續</p>
                </div>
                <p class="small muted">文獻為教學虛構</p>`,
            cues: [
                { say: '第三樣是文獻。這一筆有作者、有年份，文章也真的查得到。', tts: '第三樣是文獻。這一筆有作者、有年份，文章也真的查的到。' },
                { say: '可是翻開原文，洗手率是從 40% 升到 45%。' },
                { say: '只多了五個百分點，草稿卻寫成提高 45%。' },
                { say: '而且到了第八週，就回到原來的水準。草稿沒有提。' }
            ]
        },
        {
            html: `
                <h2>一筆引用，過三道檢查</h2>
                <div style="display:grid;grid-template-columns:1fr 60px 1fr 60px 1fr;align-items:center;gap:16px">
                    ${[['存在', '真的有這篇嗎？', '用標題或 DOI，<br>到 PubMed 或期刊網站查', 0, '0+0.6'], ['支持', '原文真的這樣說嗎？', '找到那一段，<br>核對對象、數字和條件', 1, '2'], ['有效', '現在還算數嗎？', '查撤稿與更正，<br>確認指引是不是最新版', 2, '3']].map(([a, b, c, i, at]) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 60 60" width="60" height="60"><path d="M6 30h42M32 12l18 18-18 18" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
                    <div class="panel" data-in="${at}" style="height:390px"><p class="big" style="color:var(--teal);font-size:76px">${a}</p><p style="font-weight:700">${b}</p><p style="font-size:34px;margin-top:22px" data-in="${i ? at + '+1' : '1'}">${c}</p></div>`).join('')}
                </div>
                <p data-in="4" class="big" style="font-size:52px">查得到，只過了<span class="red">第一道</span></p>`,
            cues: [
                { say: '所以一筆引用，要過三道檢查。' },
                { say: '先看存不存在。自己拿標題去查，不要只看它給的連結文字。' },
                { say: '再看支不支持。找到那一段，確認原文真的這樣說。' },
                { say: '最後看有沒有效。有沒有撤稿、更正，指引是不是最新版。' },
                { say: '很多人查到文章就停了，其實才通過第一道。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>接下來換你</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>用壞資料測三個公式</span></li>
                    <li data-in="1"><span>替一段流行曲線的圖說把關</span></li>
                    <li data-in="2"><span>查證五筆引用，決定用或不用</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:72px">每次查證都要花時間，你先查什麼？</p>
                <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
            cues: [
                { say: '接下來換你動手。先用壞資料，測 AI 寫的三個公式。' },
                { say: '再看它替流行曲線寫的那段圖說，決定能不能放進簡報。' },
                { say: '最後有五筆引用，每一筆都長得很像真的。' },
                { say: '每次查證都要花時間。查什麼、查多少，由你決定。' }
            ],
            hold: 1.8
        }
    ]
};
