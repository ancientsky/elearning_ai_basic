// 方塊流程：nodes 為 [名稱, 說明, 出現的 cue, 是否深色]
const flow = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:28px 26px;min-height:270px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:36px">${a}</p><p style="font-size:32px;margin-top:14px">${b}</p></div>`).join('')}</div>`;

// 依採檢日的長條：got 已收到，add 推估尚未到齊
const bars = (days, got, add, atGot, atAdd) => `<div style="display:flex;gap:70px;align-items:flex-end;height:400px">${days.map((d, i) => `<div style="width:150px;text-align:center;font-size:32px">
    ${add[i] ? `<div data-in="${atAdd}" data-fx="fade" style="height:${add[i] * 15}px;border:4px dashed var(--red);border-bottom:0;background:var(--red-bg);line-height:${add[i] * 15}px">+${add[i]}</div>` : ''}
    <div data-in="${atGot}+${(i * 0.15).toFixed(2)}" data-fx="fade" style="height:${got[i] * 15}px;background:var(--teal);color:#fff;font-weight:700;line-height:${got[i] * 15}px">${got[i]}</div>
    <div class="muted" style="margin-top:8px">${d}</div></div>`).join('')}</div>`;

window.VIDEO = {
    title: '進階班模組 3　用 AI 寫分析程式：跑得動，不等於算得對',
    head: '進階班模組 3　10/4 至 10/15',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">進階班模組 3　用 AI 寫分析程式</p>
                <h1>跑得動，<br>不等於算得對</h1>
                ${terms(3)}`,
            cues: [
                { say: '訊號台的分析，開始請 AI 寫程式。' },
                { say: 'AI 寫得很快，寫出來的也多半跑得動。' },
                { say: '問題是，它不知道你的資料有哪些例外。' }
            ]
        },
        {
            html: `
                <h2>沒有錯誤訊息，也可能是錯的</h2>
                <table style="font-size:40px">
                    <tr><th style="width:34%">排序後的順位</th><th>當成文字排序</th><th>當成日期排序</th></tr>
                    <tr data-in="1"><td>第一筆</td><td>9/10</td><td>9/3</td></tr>
                    <tr data-in="1+0.3"><td>第二筆</td><td>9/17</td><td>9/8</td></tr>
                    <tr data-in="1+0.6"><td>第三筆</td><td>9/3</td><td>9/10</td></tr>
                    <tr data-in="1+0.9"><td>最後一筆（當作最新）</td><td><span class="bad" data-hl="2">9/8</span></td><td><span class="good" data-hl="2">9/17</span></td></tr>
                </table>
                <p class="sub" data-in="0">污水採樣排程：最新一次採樣是哪一天？</p>`,
            cues: [
                { say: '舉個例子。污水採樣紀錄裡，要找最新的一次採樣。' },
                { say: '日期如果被當成文字來排，九月十日會排到九月三日前面。' },
                { say: '程式取最後一筆，拿到九月八日。整個過程沒有任何錯誤訊息。' }
            ]
        },
        {
            html: `
                <h2>審查的依據，在你手上</h2>
                <div class="cols c3 stretch">
                    <div class="paper" data-in="1"><span class="tag">欄位</span><p>哪些常常空白</p></div>
                    <div class="paper" data-in="1+1.2"><span class="tag">名稱</span><p>哪家醫院改過名字</p></div>
                    <div class="paper" data-in="1+2.4"><span class="tag">週次</span><p>一週從星期幾開始</p></div>
                </div>
                <p class="big" data-in="0" style="font-size:60px">不會寫程式，也可以審</p>`,
            cues: [
                { say: '不會寫程式，也可以審。因為你比 AI 更清楚這份資料。' },
                { say: '哪些欄位常常空白，哪家醫院改過名字，一週從星期幾開始。' },
                { say: '把這些事一條一條拿去問程式：在哪裡處理？' }
            ]
        },
        {
            html: `
                <h2>五個不用懂程式的測試</h2>
                <table>
                    <tr><th style="width:28%">測試</th><th>看什麼</th></tr>
                    <tr data-in="0+0.5"><td><b>對筆數</b></td><td>每一步多了少了都要有理由</td></tr>
                    <tr data-in="1"><td><b>手算</b></td><td>幾筆資料，先寫好答案再跑</td></tr>
                    <tr data-in="2"><td><b>放怪資料</b></td><td>空白、重複、否定句、跨週日期</td></tr>
                    <tr data-in="3"><td><b>抽掉一個縣市</b></td><td>顯示「未收到」，還是 0</td></tr>
                    <tr data-in="4"><td><b>和舊報表比</b></td><td>用公布過的數字重算</td></tr>
                </table>`,
            cues: [
                { say: '有五個測試，不用打開程式。第一，對每一步前後的筆數。' },
                { say: '第二，自己準備幾筆資料，先算好答案，再讓程式跑。' },
                { say: '第三，放進空白、重複、否定句和跨週的日期。' },
                { say: '第四，抽掉一個縣市，看它顯示未收到，還是顯示零。' },
                { say: '第五，拿去年公布過的數字重算一次。' }
            ]
        },
        {
            html: `
                <h2>手算測試：答案先寫好</h2>
                ${flow([['做小資料', '6 筆冷鏈紀錄，含重複上傳與跨午夜', '0+0.6'], ['手算答案', '超溫合計 2.5 小時', '1'], ['讓程式跑', '同一份檔案', '2'], ['比對', '不一樣就找出是哪一筆', '2+1.4', true]])}
                <p class="big" data-in="3" style="font-size:52px">每次改完程式，同一份再跑一次</p>`,
            cues: [
                { say: '例如疫苗冷鏈紀錄，做六筆小資料，放進一筆重複上傳和一段跨過午夜的超溫。' },
                { say: '先用手算出超溫時數，寫下來。' },
                { say: '再讓程式跑，兩個數字比一比。' },
                { say: '這份小資料留著，程式每改一次就再跑一次。' }
            ]
        },
        {
            html: `
                <h2>最近幾天，看起來像在下降</h2>
                <p class="sub" data-in="0+0.5">檢驗陽性件數，依採檢日。週五晚上看到的圖</p>
                ${bars(['週一', '週二', '週三', '週四', '週五'], [20, 20, 20, 15, 8], [0, 0, 0, 5, 12], '0+0.8', '3')}
                <p class="big" data-in="4" style="font-size:52px">補回還沒到的部分：即時推估</p>`,
            cues: [
                { say: '寫對程式之後，還要讀懂數字。這是週五晚上收到的檢驗件數。' },
                { say: '最後兩天，看起來明顯下降。' },
                { say: '可是今天發生的事，不會今天就全部收到。' },
                { say: '依過去的紀錄，把還沒到的部分補回來，這一週其實是持平的。' },
                { say: '這個做法叫做即時推估。' }
            ]
        },
        {
            html: `
                <h2>採用推估之前，確認三件事</h2>
                <table>
                    <tr><th style="width:28%">要確認的</th><th>具體怎麼問</th></tr>
                    <tr data-in="0+0.6"><td><b>回測過嗎</b></td><td>過去說的範圍，實際數有沒有落在裡面</td></tr>
                    <tr data-in="1"><td><b>延遲還一樣嗎</b></td><td>通報方式、傳送時間、連假有沒有變</td></tr>
                    <tr data-in="2"><td><b>畫得出差別嗎</b></td><td>已收到的和推估的，分得出來嗎</td></tr>
                </table>`,
            cues: [
                { say: '推估要先能回測：拿過去的資料比，實際數落在範圍裡的比率，和它宣稱的一不一樣。' },
                { say: '通報方式改了、遇到連假，過去的延遲規律就可能失效。' },
                { say: '圖上已經收到的和推估出來的，要讓人一眼分得出來。' }
            ]
        },
        {
            html: `
                <h2>讓下一個人接得下去</h2>
                <div class="cols">
                    <ol class="steps">
                        <li data-in="1"><span>定義、分母、排除條件</span></li>
                        <li data-in="1+0.8"><span>程式與版本</span></li>
                        <li data-in="1+1.6"><span>手算過的測試資料</span></li>
                        <li data-in="2"><span>資料擷取時間</span></li>
                        <li data-in="2+0.8"><span>審查人與意見</span></li>
                    </ol>
                    <div class="paper" data-in="3"><span class="tag">先寫規格，再寫程式</span>
                        <p>請先不要寫程式。</p><p>先列出定義、排除的資料和影響筆數。</p><p>等我確認後再寫。</p></div>
                </div>
                <p class="sub" data-in="0">每週都要跑的分析，三個月後可能換人接手</p>`,
            cues: [
                { say: '每週都要跑的分析，三個月後可能換人接手。' },
                { say: '定義和排除條件、程式版本、手算過的測試資料，都要留下。' },
                { say: '還有資料是什麼時候抓的，誰審查過。' },
                { say: '動手之前，先請 AI 列出規格，你確認了，才寫程式。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>接下來換你</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>審查一段十二行的程式，標出不該放行的行</span></li>
                    <li data-in="1"><span>判斷南灣縣的就診數是不是在下降</span></li>
                    <li data-in="2"><span>回答三個分析問題</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:58px">先想好要拿什麼來對答案</p>
                <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
            cues: [
                { say: '接下來換你。先審查一段十二行的程式，每一行旁邊有白話說明。' },
                { say: '再判斷南灣縣的就診數，是不是真的在下降。' },
                { say: '最後回答三個分析問題。' },
                { say: '動手之前，先想好要拿什麼來對答案。' }
            ],
            hold: 1.8
        }
    ]
};
