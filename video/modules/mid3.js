window.VIDEO = {
    title: '中階班模組 3　測試與評估：證明它夠好',
    head: '中階班模組 3　5/17 至 5/21',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">中階班模組 3　測試與評估</p>
                <h1>試起來都對，<br>就可以上線了嗎？</h1>
                ${weeks(3)}`,
            cues: [
                { say: '來件整理助理的第一版做好了。' },
                { say: '試用幾次，結果看起來都對。這樣算夠好了嗎？' }
            ]
        },
        {
            html: `
                <h2>試用時看到的，是你拿給它看的</h2>
                <table style="margin-bottom:-6px;line-height:1.3">
                    <tr><th style="width:38%">試用的案件</th><th style="width:40%">長什麼樣子</th><th>結果</th></tr>
                    ${[['第一件', '標準表格，欄位齊全'], ['第二件', '標準表格，欄位齊全'], ['第三件', '標準表格，欄位齊全']].map(([a, b], i) => `<tr data-in="0+${i * 0.5}"><td>${a}</td><td>${b}</td><td><span class="chip ok">正確</span></td></tr>`).join('')}
                    <tr data-in="1"><td class="muted">其他寫法的來件</td><td class="muted">沒有拿來試</td><td><span class="chip red">不知道</span></td></tr>
                </table>
                <p class="big" data-in="2" style="font-size:50px">三件都對，只說明這一種資料沒問題</p>`,
            cues: [
                { say: '試用的時候，手邊拿到的多半是整齊的資料。' },
                { say: '其他寫法的來件，它處理得怎麼樣，沒有人知道。' },
                { say: '要回答這個問題，需要一份測試集。' }
            ]
        },
        {
            html: `
                <h2>測試集：一組問題，加上標準答案</h2>
                <div class="cols" style="grid-template-columns:1fr 1fr;gap:70px;align-items:center">
                    <div class="paper"><span class="tag">測試集</span>
                        <p data-in="0">原始來件　→　標準答案</p>
                        <p data-in="0+0.8">原始來件　→　標準答案</p>
                        <p data-in="0+1.6">原始來件　→　標準答案</p>
                        <p data-in="4" class="muted" style="font-size:32px">原件保留原樣，不要先整理</p></div>
                    <div style="display:grid;gap:26px">
                        <p data-in="1"><span class="chip">換模型</span>　<span class="chip">改指示</span>　<span class="chip">更新文件</span></p>
                        <p class="big" data-in="2" style="font-size:58px">重跑一次，<br>看有沒有變差</p>
                        <p data-in="3">起步用 <b>20 到 50 題</b>真實失敗案例</p>
                    </div>
                </div>`,
            cues: [
                { say: '測試集，就是一組問題和標準答案。' },
                { say: '之後換模型、改指示，或是更新文件，' },
                { say: '都拿同一組題目重跑，很快就知道有沒有變差。' },
                { say: '題目不用多。二十到五十個真實出過錯的案例，就是很好的起點。' },
                { say: '收題目的時候保留原件，錯字和版面都不要先整理。' }
            ]
        },
        {
            html: `
                <h2>題目從哪裡來</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="1"><h3>人工曾經弄錯的</h3>人會錯的地方，規則往往不清楚</div>
                    <div class="panel" data-in="2"><h3>不照格式來的</h3>寫法、版面和平常不一樣</div>
                </div>
                <div class="cols stretch">
                    <div class="panel" data-in="3"><h3>不該回答的</h3>文件裡沒有，看它會不會承認不知道</div>
                    <div class="panel" data-in="4"><h3>試辦中發現的</h3>抓到一個新錯誤，就加一題</div>
                </div>
                <p data-in="0" class="muted">重點在挑哪些題目</p>`,
            cues: [
                { say: '重點在挑哪些題目。有四個地方可以找。' },
                { say: '第一，人工以前弄錯過的案件。' },
                { say: '第二，不照格式來的。' },
                { say: '第三，不該回答的問題，看它會不會承認不知道。' },
                { say: '第四，試辦中抓到的新錯誤，隨時加進去。' }
            ]
        },
        {
            html: `
                <h2>舉例：讀檢體送驗單的助理</h2>
                <table style="font-size:38px">
                    <tr><th style="width:44%">題目</th><th style="width:34%">標準答案</th><th>它的回答</th></tr>
                    <tr data-in="0+0.8"><td>日期用民國年寫</td><td>換算成西元年</td><td data-in="1"><span class="chip ok">一致</span></td></tr>
                    <tr data-in="2"><td>沒有填採檢部位</td><td>回答「未填寫」</td><td data-in="3"><span class="chip red">自己填了一個</span></td></tr>
                </table>
                <p class="big" data-in="4" style="font-size:58px">逐題記下對錯，才知道錯在哪一類</p>`,
            cues: [
                { say: '舉個例子。一個讀檢體送驗單的助理，題目是日期用民國年寫。' },
                { say: '它換算正確，記一題通過。' },
                { say: '另一題，送驗單沒有填採檢部位，標準答案是未填寫。' },
                { say: '它卻自己填了一個。' },
                { say: '逐題記下來，才知道它錯在哪一類。' }
            ]
        },
        {
            html: `
                <h2>兩種錯誤，代價不一樣</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="1"><span class="tag ai">漏掉一件該處理的</span>
                        <p data-in="1+0.8">沒有人打開</p><p data-in="1+1.6">事情繼續發展</p></div>
                    <div class="paper" data-in="2"><span class="tag">多看一件沒事的</span>
                        <p data-in="2+0.8">多花覆核時間</p><p data-in="2+1.6">件數太多就看得草率</p></div>
                </div>
                <p class="big" data-in="0" style="font-size:60px">它不會百分之百正確</p>`,
            cues: [
                { say: '測完會發現，它不會百分之百正確。接著要決定錯在哪一邊。' },
                { say: '漏掉一件該處理的案件，可能沒有人知道，事情繼續發展。' },
                { say: '多看一件沒事的，代價是時間。件數太多，覆核也會變草率。' }
            ]
        },
        {
            html: `
                <h2>另一個例子：100 封陳情信，10 封急件</h2>
                <table>
                    <tr><th style="width:34%">幾分以上人看</th><th>70 分</th><th>40 分</th></tr>
                    <tr data-in="1"><td>漏掉的急件</td><td><span class="bad" data-hl="1+0.8">4</span></td><td>0</td></tr>
                    <tr data-in="2"><td>多看的一般件</td><td>2</td><td><span class="bad" data-hl="2+0.8">20</span></td></tr>
                    <tr data-in="3"><td>正確率</td><td>94%</td><td>80%</td></tr>
                </table>
                <p class="big" data-in="4" style="font-size:52px">看代價，也看人力，不能只看正確率</p>
                <p data-in="5"><span class="chip">漏掉幾件</span>　<span class="chip">多看幾件</span>　<span class="chip">正確率</span>　<span class="chip">樣本數</span></p>`,
            cues: [
                { say: '再看一個例子。一百封陳情信，其中十封是急件。系統替每封打分數。' },
                { say: '門檻訂七十分，急件漏掉四封。訂四十分，一封都沒漏。' },
                { say: '可是四十分要多看二十封一般件。' },
                { say: '看正確率，七十分反而比較高。' },
                { say: '門檻是業務決定。要看漏掉的代價，也要看人力看不看得完。' },
                { say: '向主管報告時，漏掉幾件、多看幾件、正確率和樣本數，要一起給。' }
            ]
        },
        {
            html: `
                <h2>讓另一個 AI 評分之前</h2>
                <ol class="steps">
                    <li data-in="1"><span>先由人評 20 題，比對兩邊是否一致</span></li>
                    <li data-in="2"><span>評分標準拆成是非題<small>「有沒有寫出住院人數」比「品質 1 到 10 分」可靠</small></span></li>
                    <li data-in="3"><span>定期讀它評過的內容</span></li>
                </ol>
                <p data-in="0"><span class="chip red">會受答案順序和寫法影響</span></p>`,
            cues: [
                { say: '題目多的時候，可以請另一個 AI 評分。不過它有偏好。' },
                { say: '所以先由人評二十題，看兩邊的結果一不一致。' },
                { say: '評分標準拆成是非題，比打一到十分可靠。' },
                { say: '之後還要定期讀它評過的內容。' }
            ]
        },
        {
            html: `
                <h2>什麼時候要重測</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="1"><h3>模型更新</h3>包含供應商自動更新</div>
                    <div class="panel" data-in="2"><h3>共用指示修改</h3>即使只改一句</div>
                </div>
                <div class="cols stretch">
                    <div class="panel" data-in="3"><h3>知識庫換了文件</h3>新版指引取代舊版</div>
                    <div class="panel" data-in="4"><h3>來件改變</h3>格式或來源不同了</div>
                </div>
                <p class="big" data-in="0" style="font-size:56px">測試不是只做一次</p>`,
            cues: [
                { say: '測試不是上線前做一次就好。' },
                { say: '模型更新了要重測，供應商自動更新也算。' },
                { say: '指示改了，即使只有一句，也要重測。' },
                { say: '知識庫換了文件，要重測。' },
                { say: '來件的格式或來源變了，也一樣。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>接下來換你</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>從 15 件舊案裡，挑 8 件來測試</span></li>
                    <li data-in="1"><span>決定幾分以上要由人來看</span></li>
                    <li data-in="2"><span>回答四個評估問題</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:66px">哪些錯你能接受，由你決定</p>
                <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
            cues: [
                { say: '接下來換你。先從十五件舊案裡挑八件，看能不能讓它的錯誤現形。' },
                { say: '再移動門檻，決定幾分以上要由人來看。' },
                { say: '最後回答四個評估問題。' },
                { say: '哪一種錯可以接受，要由你決定，也要說得出理由。' }
            ],
            hold: 1.8
        }
    ]
};
