// 一排方塊與箭頭。nodes 為 [名稱, 說明, 出現的 cue, 是否深色]
const row = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:30px 24px;min-height:270px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:38px">${a}</p><p style="font-size:32px;margin-top:16px">${b}</p></div>`).join('')}</div>`;

window.VIDEO = {
    title: '進階班模組 1　架構與自主程度：選最簡單夠用的做法',
    head: '進階班模組 1　9/6 至 9/17',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">進階班模組 1　架構與自主程度</p>
                <h1>哪些地方需要代理，<br>它可以做到哪一步？</h1>
                ${terms(1)}`,
            cues: [
                { say: '十二週後，審議會要決定訊號台能不能全天候運作。' },
                { say: '你是系統負責人。第一件事，是決定架構和權限。' }
            ]
        },
        {
            html: `
                <h2>訊號台每天清晨的工作</h2>
                ${row([['四個來源', '縣市通報、實驗室檢驗、急診就診、國際與媒體', '0+0.4'], ['約 180 則', '目前兩位值班同仁，每天 6 人時', '1'], ['08:00 晨報', '比媒體晚知道的重要訊號，去年有 2 起', '2']])}
                <p data-in="3" style="font-size:42px"><span class="chip">08:00 前完成</span>　<span class="chip">漏掉的不比人工多</span>　<span class="chip">對外動作由人核可</span>　<span class="chip">每月 60,000 元內</span></p>`,
            cues: [
                { say: '訊號台整理四個來源的訊息。' },
                { say: '每天大約一百八十則，現在由兩位同仁花六個人時處理。' },
                { say: '去年流感季的九起重要訊號，有兩起比媒體晚知道。' },
                { say: '啟用有四項條件，時間、漏失、核可和費用，缺一不可。' }
            ]
        },
        {
            html: `
                <h2>四種做法，從簡單的開始試</h2>
                <table>
                    <tr><th style="width:24%">做法</th><th style="width:44%">適合</th><th>代價</th></tr>
                    <tr data-in="1"><td><b>程式</b></td><td>規則固定，答案唯一</td><td>沒預期的格式會停下</td></tr>
                    <tr data-in="2"><td><b>單次 AI 呼叫</b></td><td>要讀懂意思，材料在手上</td><td>不能自己去查</td></tr>
                    <tr data-in="3"><td><b>一個代理</b></td><td>邊查邊決定下一步</td><td>時間費用不固定</td></tr>
                    <tr data-in="4"><td><b>多個代理分工</b></td><td>可拆成獨立部分，量大</td><td>溝通成本，錯誤放大</td></tr>
                </table>
                <p data-in="0+0.5" class="muted">廠商提案：全部交給多個代理</p>`,
            cues: [
                { say: '廠商提案把工作全部交給多個代理。其實還有更簡單的選擇。' },
                { say: '規則固定、答案唯一的事，用程式。' },
                { say: '要讀懂意思，材料又在手上，呼叫一次 AI 就好。' },
                { say: '需要邊查邊決定下一步，才用代理。' },
                { say: '能拆成彼此獨立的部分，而且量大，才考慮分工。' }
            ]
        },
        {
            html: `
                <h2>舉例：污水監測的採樣排程</h2>
                ${row([['排定每週採樣日', '固定週二、週四，遇假日順延<br><br><span class="chip">程式</span>', '0+0.5'], ['讀廠方改期回信', '寫法各不相同，信就在手上<br><br><span class="chip">單次 AI 呼叫</span>', '1'], ['查某廠連續缺樣', '看到什麼，才知道下一步查什麼<br><br><span class="chip">一個代理</span>', '2']])}
                <p class="big" data-in="3" style="font-size:58px">一件工作，不同步驟用不同做法</p>`,
            cues: [
                { say: '舉例來說，污水監測的排程。固定日期、遇假日順延，交給程式。' },
                { say: '廠方來信改期，寫法不一，讓 AI 讀一次。' },
                { say: '某廠一直缺樣，要一路查下去，才用代理。' },
                { say: '同一件工作，不同步驟可以用不同做法。' }
            ]
        },
        {
            html: `
                <h2>代理多，不一定比較好</h2>
                <p class="sub" data-in="0">2025 年 12 月一項研究，比較 180 種代理配置</p>
                <div class="cols stretch">
                    <div class="panel" data-in="1"><h3>可以分頭進行的工作</h3><p>多代理有幫助</p></div>
                    <div class="panel" data-in="2" style="background:var(--red-bg)"><h3>需要依序推理的工作</h3><p class="big">39～70%</p><p>各種多代理架構的表現都下降了</p></div>
                </div>
                <p data-in="3" style="font-size:44px">沒有協調者的獨立代理，錯誤放大得最嚴重</p>`,
            cues: [
                { say: '2025 年十二月，有研究比較了一百八十種代理配置。' },
                { say: '能分頭進行的工作，多代理有幫助。' },
                { say: '需要依序推理的工作，多代理架構的表現反而下降三成九到七成。' },
                { say: '彼此獨立、沒有協調者時，錯誤放大得最嚴重。' }
            ]
        },
        {
            html: `
                <h2>自主程度：逐個動作給</h2>
                <ol class="steps">
                    <li data-in="0+0.4"><span>只提建議</span></li>
                    <li data-in="1+0.9"><span>備妥內容，由人送出</span></li>
                    <li data-in="1+1.8"><span>先執行，立即通知人</span></li>
                    <li data-in="1+2.7"><span>自動執行，留下紀錄</span></li>
                </ol>
                <p class="big" data-in="2" style="font-size:54px">錯了收不收得回來？影響到誰？</p>`,
            cues: [
                { say: '要不要自動化，整套一起問，是答不出來的。' },
                { say: '把動作一個一個拆開，分四級：建議、備妥、先做後通知、自動執行。' },
                { say: '決定級別看兩件事：錯了收不收得回來，以及影響到誰。' }
            ]
        },
        {
            html: `
                <h2>舉例：檢疫旅館的供餐作業</h2>
                <table>
                    <tr><th style="width:14%">級別</th><th style="width:40%">它做什麼</th><th>例子</th></tr>
                    <tr data-in="0+0.6"><td><b>一級</b></td><td>只提建議</td><td>是否更換供膳廠商</td></tr>
                    <tr data-in="1"><td><b>二級</b></td><td>備妥內容，由人送出</td><td>給旅館的改餐通知</td></tr>
                    <tr data-in="2"><td><b>三級</b></td><td>先執行，立即通知人</td><td>合併重複的訂餐</td></tr>
                    <tr data-in="3"><td><b>四級</b></td><td>自動執行，留下紀錄</td><td>依樓層重排送餐清單</td></tr>
                </table>
                <p class="big" data-in="4" style="font-size:52px">同一套系統，不同動作給不同權限</p>`,
            cues: [
                { say: '用供餐作業來看。要不要換廠商，它只能提建議。' },
                { say: '給旅館的改餐通知，它寫好，由人送出。' },
                { say: '重複的訂餐，它先合併，同時告訴承辦。' },
                { say: '內部送餐清單依樓層重排，它自己做，留下紀錄。' },
                { say: '所以同一套系統裡，不同動作可以有不同的權限。' }
            ]
        },
        {
            html: `
                <h2>三種能力，不要同時給</h2>
                <div class="cols c3 stretch">
                    <div class="paper" data-in="1"><span class="tag">能力一</span><p>讀不可信的內容</p></div>
                    <div class="paper" data-in="1+1.2"><span class="tag">能力二</span><p>看得到內部資料</p></div>
                    <div class="paper" data-in="1+2.4"><span class="tag">能力三</span><p>對外寄送或更動資料</p></div>
                </div>
                <p data-in="2" class="big" style="font-size:52px">三種湊齊，藏在網頁裡的文字就可能把資料寄出去</p>
                <p data-in="0" class="muted">Meta，2025 年 10 月：最多同時擁有兩種，三種都要時由人核可</p>`,
            cues: [
                { say: '權限也要看組合。同一個代理，下面三種能力最多給兩種。' },
                { say: '讀不可信的內容、看內部資料、對外寄送或更動資料。' },
                { say: '三種湊齊時，藏在網頁裡的一段文字，就可能讓它把資料寄出去。' },
                { say: '三種都需要，就要由人核可。' }
            ]
        },
        {
            html: `
                <h2>什麼時候可以往上放一級</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>看攔截紀錄<small>人在核可時改了幾次、改了什麼</small></span></li>
                    <li data-in="1"><span>一次只放一個動作<small>出問題時知道是哪一個</small></span></li>
                    <li data-in="2"><span>先寫好怎麼降回來<small>條件有數字，由誰決定寫清楚</small></span></li>
                </ol>`,
            cues: [
                { say: '放寬權限要有依據。先看人在送出前改過幾次、改了什麼。' },
                { say: '一次只放寬一個動作，出問題才知道原因。' },
                { say: '放寬之前，先寫好什麼情況要降回來。' }
            ]
        },
        {
            html: `
                <h2>審查提案，逐個元件問</h2>
                <div class="paper" style="font-size:40px"><span class="tag">廠商架構提案</span>
                    <p data-in="0+0.6">這一步的規則固定嗎？固定的話，為什麼不用程式？</p>
                    <p data-in="1">需要邊查邊決定下一步嗎？</p>
                    <p data-in="2">多個代理分的工作，彼此獨立嗎？</p>
                    <p data-in="3">有沒有元件同時具備三種能力？</p>
                </div>
                <p data-in="4" class="big" style="font-size:52px">提案沒寫到的，就記成「未說明」</p>`,
            cues: [
                { say: '看廠商提案時，不必先爭論先不先進，逐個元件問就好。' },
                { say: '規則固定嗎？固定的話，為什麼不用程式？' },
                { say: '需要邊查邊決定下一步嗎？' },
                { say: '如果分給多個代理，這些部分真的彼此獨立嗎？' },
                { say: '有沒有哪個元件三種能力都有？提案沒寫的，就回頭問廠商。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>接下來換你</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>替六件工作選做法，用一天的資料試跑</span></li>
                    <li data-in="1"><span>替六個動作決定自主程度</span></li>
                    <li data-in="2"><span>回答三個架構問題</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:60px">上限：90 分鐘，每天 2,000 元</p>
                <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
            cues: [
                { say: '接下來換你。替六件工作各選一種做法，用一天的資料試跑。' },
                { say: '再替六個動作決定自主程度。' },
                { say: '最後回答三個架構問題。' },
                { say: '晨報要在九十分鐘內完成，每天費用不超過兩千元。' }
            ],
            hold: 1.8
        }
    ]
};
