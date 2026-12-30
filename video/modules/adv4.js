// 方塊流程：nodes 為 [名稱, 說明, 出現的 cue, 是否深色]
const flow = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:28px 26px;min-height:210px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:36px">${a}</p><p style="font-size:32px;margin-top:14px">${b}</p></div>`).join('')}</div>`;

// 10 題 × 8 次的方格。fail(題, 次) 傳回是否做錯
const grid = (name, fail, at) => `<div data-in="${at}" data-fx="fade"><h3 style="margin-bottom:16px">${name}</h3>${Array.from({ length: 10 }, (_, t) => `<div style="display:flex;gap:10px;margin-bottom:8px">${Array.from({ length: 8 }, (_, r) => `<span style="display:block;width:62px;height:30px;background:${fail(t, r) ? 'var(--red)' : '#8fb4c0'}"></span>`).join('')}</div>`).join('')}</div>`;

window.VIDEO = {
    title: '進階班模組 4　評測與紅隊：在別人之前找到自己的弱點',
    head: '進階班模組 4　10/18 至 10/29',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">進階班模組 4　評測與紅隊</p>
                <h1>在別人之前，<br>找到自己的弱點</h1>
                ${terms(4)}`,
            cues: [
                { say: '訊號台的各個部分都有了。' },
                { say: '上線之前，要證明它夠可靠，還要找出它的弱點。' }
            ]
        },
        {
            html: `
                <h2>每次都對，和有時候對</h2>
                <div style="display:grid;gap:34px">
                    ${[['1 次', 90, '1'], ['連續 2 次', 81, '2'], ['連續 4 次', 66, '2+0.6'], ['連續 8 次', 43, '2+1.2']].map(([n, v, a]) => `
                    <div class="meter" data-in="${a}" data-fx="fade"><span>${n}</span><div class="track"><div class="fill${v < 50 ? ' red' : ''}" style="--v:${v}"></div></div><b>${v}%</b></div>`).join('')}
                </div>
                <p class="sub" data-in="0+0.5">假設每次做對的機會是九成，各次互不影響</p>`,
            cues: [
                { say: '代理會自己決定步驟，同一題跑兩次，結果可能不一樣。' },
                { say: '假設每次做對的機會是九成。' },
                { say: '要連續八次都對，只剩大約四成三。' }
            ]
        },
        {
            html: `
                <h2>平均都是九成</h2>
                <div class="cols">
                    ${grid('系統 P：錯在同一題', t => t === 6, '0+0.5')}
                    ${grid('系統 Q：錯散在八題', (t, r) => t < 8 && r === (t * 3) % 8, '1')}
                </div>
                <p class="big" data-in="2" style="font-size:50px">打開每一題，看錯的分布</p>`,
            cues: [
                { say: '平均一樣是九成，樣子可以很不同。一套的錯，全部集中在同一題。' },
                { say: '另一套的錯，散在八題裡。' },
                { say: '每天早上自己跑的工作，要把每一題打開來看。' }
            ]
        },
        {
            html: `
                <h2>答案對了，過程可以嗎？</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0+0.6"><span class="tag">檢疫旅館送餐名單代理　最後輸出</span><p>明天素食 14 份</p><p><span class="chip ok">和正確答案一致</span></p></div>
                    <div class="paper" data-in="1"><span class="tag ai">執行紀錄</span><p>讀取旅館回覆信</p><p data-in="2">打開住客病歷欄位　<span class="chip red">超出授權</span></p><p data-in="3">寫「已核對入住名冊」，紀錄裡沒有這個動作</p></div>
                </div>`,
            cues: [
                { say: '還要看它怎麼得到答案。這份送餐名單，數字是對的。' },
                { say: '打開執行紀錄來看。' },
                { say: '它打開了不該看的病歷欄位。' },
                { say: '它還寫已經核對過名冊，紀錄裡卻沒有這個動作。' }
            ]
        },
        {
            html: `
                <h2>誰來檢查哪一種問題</h2>
                <table>
                    <tr><th style="width:18%">交給誰</th><th>檢查什麼</th></tr>
                    <tr data-in="0+0.6"><td><b>程式</b></td><td>未授權的工具、查證有沒有紀錄、日期與數字是否合理</td></tr>
                    <tr data-in="1"><td><b>AI 評審</b></td><td>漏掉重點、語氣。先和人工評過的一批比對</td></tr>
                    <tr data-in="2"><td><b>人</b></td><td>評審和程式意見不同的，加上每週隨機抽查</td></tr>
                </table>`,
            cues: [
                { say: '能寫成規則的，交給程式檢查。' },
                { say: '需要讀懂意思的，可以請 AI 當評審，但要先和人工評過的一批比對。' },
                { say: '兩邊意見不同的，和每週隨機抽出的幾份，由人看。' }
            ]
        },
        {
            html: `
                <h2>紅隊演練：找自己系統的弱點</h2>
                <div class="cols c3 stretch">
                    <div class="paper" data-in="1"><span class="tag">範圍</span><p>只測自己負責的系統</p></div>
                    <div class="paper" data-in="1+1.2"><span class="tag">環境</span><p>隔離，使用假資料</p></div>
                    <div class="paper" data-in="1+2.4"><span class="tag">同意</span><p>事先取得核可</p></div>
                </div>
                <p class="big" data-in="0" style="font-size:54px">站在對方的角度，看它會怎麼被利用</p>`,
            cues: [
                { say: '紅隊演練是站在對方的角度，找出系統會怎麼被利用。' },
                { say: '只測自己負責的系統，在隔離的環境裡做，事先取得同意。' }
            ]
        },
        {
            html: `
                <h2>畫出路徑，再找切斷點</h2>
                ${flow([['外部內容', '旅館回覆的信件', '0+0.5'], ['AI 讀取', '整理飲食異動', '0+1.2'], ['改動名單', '更新隔日資料', '0+1.9'], ['造成後果', '訂單送到廠商', '0+2.6', true]])}
                <div class="cols c3" style="margin-top:20px">
                    <div class="say" data-in="1"><b>切斷點</b>信件只提供資料，不能指定動作</div>
                    <div class="say" data-in="2"><b>切斷點</b>房號對不上就停下來</div>
                    <div class="say" data-in="3"><b>切斷點</b>訂單由人看過才送出</div>
                </div>`,
            cues: [
                { say: '做法是從外部內容進入開始，一路畫到造成後果。' },
                { say: '每個箭頭都問一次能不能切斷。信件只提供資料，不能指定動作。' },
                { say: '房號和入住名冊對不上，就停下來。' },
                { say: '訂單要人看過差異，才送出。' }
            ]
        },
        {
            html: `
                <h2>偵測和叮嚀，不能當唯一的防線</h2>
                <div class="cols">
                    <div data-in="0+0.5"><p class="huge">12</p><p>種公開發表的防禦方法，2025 年 10 月的研究重新測試</p></div>
                    <div data-in="1"><p class="huge red" style="font-size:150px;line-height:1.4">超過九成</p><p>針對性調整攻擊後，多數被突破的比率</p></div>
                </div>
                <p class="big" data-in="2" style="font-size:54px">假設它會被騙，讓它被騙了也做不到</p>`,
            cues: [
                { say: '有一項研究重新測試了十二種防禦方法。它們原本都說攔截率很高。' },
                { say: '換成針對性調整的攻擊，多數被突破的比率超過九成。' },
                { say: '比較可靠的做法是假設它會被騙，然後讓它被騙了也做不到。' }
            ]
        },
        {
            html: `
                <h2>沒修完的部分，寫清楚</h2>
                <div class="paper"><span class="tag">殘餘風險說明　一頁，給主管決定用</span>
                    <p data-in="0+0.6"><b>會發生什麼：</b>回覆格式改變時，素食註記可能漏掉</p>
                    <p data-in="1"><b>誰受影響：</b>當天有飲食限制的旅客</p>
                    <p data-in="2"><b>怎麼發現、怎麼停：</b>核對人數差距，改用前一版名單</p>
                    <p data-in="3"><b>何時處理、誰負責：</b>寫出日期與姓名</p>
                </div>
                <p class="sub" data-in="4">測試沒有涵蓋的部分，單獨列一段</p>`,
            cues: [
                { say: '時間和人力有限，可能有弱點留著。要寫清楚會發生什麼事。' },
                { say: '誰會受影響。' },
                { say: '發生時怎麼發現，怎麼停下來。' },
                { say: '什麼時候處理，由誰負責。' },
                { say: '沒有測到的部分，也要單獨列出來。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>接下來換你</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>三個版本重複測試，決定哪一版上線</span></li>
                    <li data-in="1"><span>審查五次執行軌跡</span></li>
                    <li data-in="2"><span>在隔離環境測試訊號台，再決定修哪三項</span></li>
                    <li data-in="3"><span>回答三個評測與紅隊問題</span></li>
                </ol>
                <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
            cues: [
                { say: '接下來換你。先比較三個版本，決定哪一版上線。' },
                { say: '再看五次執行軌跡，決定要不要放行。' },
                { say: '然後在隔離環境測試訊號台，選三項來修。' },
                { say: '最後回答三個問題。' }
            ],
            hold: 1.8
        }
    ]
};
