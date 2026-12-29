// 流程圖：一排方塊與箭頭。nodes 為 [名稱, 說明, 負責者, 出現的 cue, 是否深色]
const pipe = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, c, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:28px 22px;min-height:330px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:36px">${a}</p><p style="font-size:32px;margin-top:14px">${b}</p>${c ? `<p style="margin-top:22px"><span class="chip">${c}</span></p>` : ''}</div>`).join('')}</div>`;

window.VIDEO = {
    title: '中階班模組 4　流程與自動化：把 AI 放在對的位置',
    head: '中階班模組 4　5/24 至 6/4',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">中階班模組 4　流程與自動化</p>
                <h1>五個步驟串起來，<br>錯了會停在哪裡？</h1>
                ${weeks(4, 5)}`,
            cues: [
                { say: '助理會錯在哪裡，上一章已經測出來了。' },
                { say: '現在要把五個步驟串起來。錯了，會停在哪裡？' }
            ]
        },
        {
            html: `
                <h2>每一步做對九成五，串起來呢</h2>
                <div style="display:grid;gap:30px">
                    ${[['一步', 95, '0+0.5'], ['兩步', 90, '1'], ['三步', 86, '1+0.5'], ['四步', 81, '1+1'], ['五步', 77, '2']].map(([n, v, a]) => `
                    <div class="meter" data-in="${a}" data-fx="fade"><span>${n}</span><div class="track"><div class="fill${v < 80 ? ' red' : ''}" style="--v:${v}"></div></div><b>${v}%</b></div>`).join('')}
                </div>
                <p class="big" data-in="4" style="font-size:58px">後面的步驟，不一定看得出前面錯了</p>`,
            cues: [
                { say: '假設每一步都做對九成五。' },
                { say: '兩步、三步、四步串下去，整串做對的比率一路往下掉。' },
                { say: '到第五步，剩下不到八成。' },
                { say: '也就是一百件裡，大約二十三件至少有一步出錯。' },
                { say: '更麻煩的是，後面的步驟不一定看得出前面錯了。' }
            ]
        },
        {
            html: `
                <h2>讓 AI 自己規劃，或把流程寫死</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0+0.5"><span class="tag ai">代理自己規劃步驟</span>
                        <p>每次走法可能不同</p><p>出錯時要先查它做了什麼</p></div>
                    <div class="paper" data-in="1"><span class="tag">流程寫死</span>
                        <p>每週同樣的順序</p><p>每一步都查得到</p></div>
                </div>
                <p class="big" data-in="2" style="font-size:56px">AI 只做需要理解意思的那幾步</p>`,
            cues: [
                { say: '會自己規劃步驟的 AI 代理很方便。' },
                { say: '不過每週固定要做、步驟清楚的工作，把流程寫死比較可靠，也比較好查。' },
                { say: '讓 AI 只做需要理解意思的那幾步。' }
            ]
        },
        {
            html: `
                <h2>三種角色</h2>
                <table>
                    <tr><th style="width:16%">交給誰</th><th style="width:40%">適合</th><th>要小心</th></tr>
                    <tr data-in="0+0.5"><td><b>程式</b></td><td>有固定正確答案的事</td><td>格式不合就直接失敗</td></tr>
                    <tr data-in="1"><td><b>AI</b></td><td>寫法很多、要讀懂意思的事</td><td>很有把握地出錯</td></tr>
                    <tr data-in="2"><td><b>人</b></td><td>收不回來、沒見過的事</td><td>件數太多只剩按核可</td></tr>
                </table>
                <p class="big" data-in="3" style="font-size:54px">先問有沒有固定答案，再問錯了能不能收回</p>`,
            cues: [
                { say: '程式適合有固定正確答案的事，但格式不合會直接失敗。' },
                { say: 'AI 適合寫法很多、要讀懂意思的事，但它會很有把握地出錯。' },
                { say: '人留給收不回來、或從沒見過的事。件數一多，就只剩按核可。' },
                { say: '分工時先問有沒有固定答案，再問錯了能不能收回。' }
            ]
        },
        {
            html: `
                <h2>舉例：疫苗冷鏈紀錄的週彙整</h2>
                ${pipe([['匯入紀錄', '讀記錄器的匯出檔', '程式', '0+0.6'], ['讀手寫備註', '整理超溫原因，附原文', 'AI', '1'], ['算超溫時數', '依溫度和時間計算', '程式', '2'], ['判定能否使用', '對照原廠與署內規定', '人', '3', true]])}
                <p data-in="4" class="big" style="font-size:52px">每個箭頭都是一次交接，要查得出來源</p>`,
            cues: [
                { say: '舉例來說，疫苗冷鏈的週彙整。匯入記錄器的檔案，交給程式。' },
                { say: '手寫備註寫法很多，讓 AI 整理，並且附上原文。' },
                { say: '超溫時數用程式算。' },
                { say: '疫苗還能不能用，後果重，由人判定。' },
                { say: '每一次交接，都要查得出東西是從哪裡來的。' }
            ]
        },
        {
            html: `
                <h2>看得見的錯在最後，原因在前面</h2>
                <style>.lg td { padding-top: 14px; padding-bottom: 14px; }</style>
                <p class="sub" data-in="0">甲衛生所已經交了紀錄，卻收到催繳通知</p>
                <table class="lg" style="font-size:34px;line-height:1.3">
                    <tr><th style="width:14%">時間</th><th style="width:32%">步驟</th><th>輸出</th></tr>
                    <tr data-in="0+0.8"><td>08:00</td><td>收檔</td><td>收到 12 個檔案</td></tr>
                    <tr data-in="0+1.2"><td>08:02</td><td>依檔名分類</td><td><span class="bad" data-hl="3">甲所用舊代碼，歸到乙所</span></td></tr>
                    <tr data-in="0+1.6"><td>08:05</td><td>彙整</td><td>甲所沒有資料</td></tr>
                    <tr data-in="0+2"><td>08:10</td><td>寄催繳通知</td><td><span data-hl="1">寄給甲所</span></td></tr>
                </table>
                <p data-in="2" class="big" style="font-size:46px">從結果往回讀，找第一個出錯的地方</p>`,
            cues: [
                { say: '流程出錯時要讀紀錄。這個例子，甲衛生所交了資料，卻收到催繳。' },
                { say: '看得見的錯誤，是最後那封通知。' },
                { say: '從它往回讀，一步一步問：拿到的東西對不對？' },
                { say: '源頭在分類那一步，檔名用了舊代碼。' }
            ]
        },
        {
            html: `
                <h2>每一步都要留下五樣東西</h2>
                <ol class="steps">
                    <li data-in="1"><span>來件編號</span></li>
                    <li data-in="1+1"><span>輸入與輸出</span></li>
                    <li data-in="2"><span>信心或檢查結果</span></li>
                    <li data-in="3"><span>模型、指示、知識庫的版本</span></li>
                    <li data-in="3+1.2"><span>誰核可、花了多久</span></li>
                </ol>
                <p data-in="0" class="muted">只存最後的報表，出錯時只能猜</p>`,
            cues: [
                { say: '能往回讀，是因為每一步都留了紀錄。' },
                { say: '來件編號，還有每一步的輸入和輸出。' },
                { say: '信心值或檢查的結果。' },
                { say: '用的是哪一版模型和指示，誰核可、花了多久。' }
            ]
        },
        {
            html: `
                <h2>接上系統時，能力給到剛好夠用</h2>
                ${pipe([['來件資料夾', '只開這一個，唯讀', '', '1'], ['專用帳號', '可以單獨停用', '', '2'], ['草稿匣', '只能存草稿', '', '3'], ['寄出', '由人核可', '', '3+1.6', true]])}
                <p class="big" data-in="0" style="font-size:54px">連接很容易，所以先想清楚範圍</p>
                <p data-in="4"><span class="chip red">附件裡寫的要求，一律當成資料</span>　<span class="chip" data-in="5">連接器：核可的來源</span></p>`,
            cues: [
                { say: '現在很多工具能直接讀檔案和信箱。連接很容易，所以要先想清楚範圍。' },
                { say: '只開流程要用的資料夾，而且唯讀。' },
                { say: '另外開一個專用帳號，有問題可以單獨停用。' },
                { say: '信箱只能存草稿，寄出由人核可。' },
                { say: '附件裡寫的任何要求，都當成資料，不當成指示。' },
                { say: '連接器也只用資訊單位核可的來源，更新前重新檢視。' }
            ]
        },
        {
            html: `
                <h2>讓覆核的人有東西可以判斷</h2>
                <div class="paper" style="font-size:40px"><span class="tag">覆核畫面　冷鏈週彙整</span>
                    <p data-in="0+0.6"><b>要決定：</b>這批疫苗能不能繼續使用？</p>
                    <p data-in="1"><b>系統建議：</b>暫停使用，超溫時間超過規定</p>
                    <p data-in="2"><b>原文：</b>「冰箱門沒關好」「已移到備用冰箱」</p>
                    <p data-in="3"><b>沒做成的檢查：</b>缺移置時間，時數無法確認</p>
                </div>
                <p data-in="4" class="big" style="font-size:52px">只列需要人決定的項目</p>`,
            cues: [
                { say: '最後是覆核畫面。先把要決定的事，寫成一個問題。' },
                { say: '附上系統的建議和理由。' },
                { say: '放上支持和不支持的原文。' },
                { say: '有哪些檢查沒有做成，也要寫出來。' },
                { say: '只列需要人決定的項目，每一次核可才有意義。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>接下來換你</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>替五個步驟分工、加防線，重播五批舊資料</span></li>
                    <li data-in="1"><span>讀一份執行紀錄，找第一個出錯的步驟</span></li>
                    <li data-in="2"><span>回答三個流程問題</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:66px">每週人工的目標：5 小時以內</p>
                <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
            cues: [
                { say: '接下來換你。替五個步驟分工、加上防線，再用五批舊資料重播。' },
                { say: '然後讀一份執行紀錄，找出第一個出錯的步驟。' },
                { say: '最後回答三個流程問題。' },
                { say: '原本每週要花十二小時。目標是五小時以內，錯誤也要擋得住。' }
            ],
            hold: 1.8
        }
    ]
};
