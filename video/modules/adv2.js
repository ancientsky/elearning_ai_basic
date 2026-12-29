window.VIDEO = {
    title: '進階班模組 2　工具、脈絡與記憶：它看得到什麼，決定它想得到什麼',
    head: '進階班模組 2　9/20 至 10/1',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">進階班模組 2　工具、脈絡與記憶</p>
                <h1>它看得到什麼，<br>決定它想得到什麼</h1>
                ${terms(2)}`,
            cues: [
                { say: '架構和權限定了。接下來看代理每天早上手上有什麼。' },
                { say: '判斷出錯時，問題常常出在它拿到的東西。' }
            ]
        },
        {
            html: `
                <h2>每天早上，代理手上有三樣東西</h2>
                <div class="cols c3 stretch">
                    <div class="panel" data-in="0+0.5" style="min-height:360px"><h3>脈絡</h3><p style="margin-top:24px">這次放進去讓它讀的內容</p></div>
                    <div class="panel" data-in="1" style="min-height:360px"><h3>工具</h3><p style="margin-top:24px">它怎麼查資料、怎麼做事</p></div>
                    <div class="panel" data-in="2" style="min-height:360px"><h3>記憶</h3><p style="margin-top:24px">前幾天留下來的筆記</p></div>
                </div>
                <p class="big" data-in="3" style="font-size:54px">任何一樣出問題，判斷都會跟著偏</p>`,
            cues: [
                { say: '這兩週看三樣東西。第一是脈絡，也就是放給它讀的內容。' },
                { say: '第二是工具，它靠工具查資料、做事情。' },
                { say: '第三是記憶，前幾天留下來的筆記。' },
                { say: '任何一樣出問題，判斷都會跟著偏掉。' }
            ]
        },
        {
            html: `
                <h2>放得下，不代表看得到</h2>
                <div style="display:grid;gap:44px">
                    <div class="meter" data-in="1"><span>一次能處理</span><div class="track"><div class="fill" style="--v:45"></div></div><b>100 格</b></div>
                    <div class="meter" data-in="2"><span>六種資料全放</span><div class="track"><div class="fill red" style="--v:100"></div></div><b>222 格</b></div>
                </div>
                <p class="big" data-in="3" style="font-size:58px">放得越滿，重點越容易被忽略</p>
                <p class="muted" data-in="0">脈絡：模型這一次讀得到的全部內容</p>`,
            cues: [
                { say: '脈絡，是模型這一次讀得到的全部內容。' },
                { say: '在訊號台，協調代理一次能處理一百格。' },
                { say: '可是六種資料全部放進去，要兩百二十二格。' },
                { say: '就算放得下，內容越多，重點也越容易被忽略。' }
            ]
        },
        {
            html: `
                <h2>當成每天早上的一張桌子</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="0+0.5" style="min-height:430px"><h3>桌上：今天要用的</h3>
                        <p class="paper" style="margin-top:26px;padding:16px 30px">要處理的資料</p><p class="paper" style="margin-top:18px;padding:16px 30px">要對照的規定</p><p class="paper" style="margin-top:18px;padding:16px 30px">回查原文的編號</p></div>
                    <div class="panel" data-in="1" style="background:var(--teal);color:#fff"><h3>櫃子：貼好標籤</h3>
                        <p style="margin-top:26px">歷年紀錄</p><p>完整手冊</p><p>其他工具</p><p>查詢過程</p></div>
                </div>
                <p data-in="2" style="font-size:44px">每一項附上日期，新舊看得出來</p>`,
            cues: [
                { say: '把它當成一張桌子。桌上只放今天要用的東西。' },
                { say: '其他的收在櫃子裡，貼好標籤，需要時再拿。' },
                { say: '準則、紀錄、過去的晨報，都要看得出新舊。' }
            ]
        },
        {
            html: `
                <h2>舉例：每週疫苗冷鏈彙整</h2>
                <table>
                    <tr><th style="width:22%">資料</th><th style="width:40%">放上桌</th><th>留在櫃子</th></tr>
                    <tr data-in="0+0.6"><td><b>溫度紀錄</b></td><td>本週超溫時段</td><td>全年逐分鐘讀值</td></tr>
                    <tr data-in="1"><td><b>操作規定</b></td><td>超溫處置條文與版本日期</td><td>整本作業手冊</td></tr>
                    <tr data-in="2"><td><b>過去週報</b></td><td>同一冰箱上次的處置</td><td>整年週報全文</td></tr>
                </table>
                <p class="big" data-in="3" style="font-size:54px">留下清單和編號，它才找得回去</p>`,
            cues: [
                { say: '例如冷鏈週彙整。溫度紀錄只放本週超溫的時段。' },
                { say: '規定只放相關條文，附上版本日期。' },
                { say: '過去週報只放同一台冰箱上次的處置。', tts: '過去週報只放同一台冰箱上一次的處置。' },
                { say: '其他留下清單和編號，需要時才找得回去。' }
            ]
        },
        {
            html: `
                <h2>工具是寫給代理看的說明書</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0"><span class="tag">人看到奇怪的結果</span><p>停下來想一想</p><p>打電話問一聲</p></div>
                    <div class="paper" data-in="1"><span class="tag ai">代理看到奇怪的結果</span><p>通常接著往下做</p><p>只知道工具告訴它的事</p></div>
                </div>
                <p class="big" data-in="2" style="font-size:56px">工具要自己把話說清楚</p>`,
            cues: [
                { say: '再來是工具。人看到奇怪的結果，會停下來想。' },
                { say: '代理通常接著往下做，它只知道工具告訴它的事。' },
                { say: '所以工具的名稱、說明和回傳內容，都要自己說清楚。' }
            ]
        },
        {
            html: `
                <h2>舉例：改寫一個排程工具的說明</h2>
                <div class="cols wide-right stretch">
                    <div class="paper" data-in="0+0.4"><span class="tag">原本</span><p><b>set_date</b></p><p>更新採樣日期。</p></div>
                    <div class="paper" data-in="1"><span class="tag ai">改寫後</span><p><b>reschedule_sampling</b></p>
                        <p data-in="1+0.6">變更一個廠一次的採樣日</p><p data-in="2">只查排程，請改用 get_schedule</p><p data-in="3">日期格式 2027-10-04；回傳舊日期與新日期</p></div>
                </div>
                <p data-in="4" style="font-size:44px">用第一天上班的同事當標準</p>`,
            cues: [
                { say: '這是一個改採樣日的工具，原本的說明只有一行。' },
                { say: '改寫後，名稱看得出它會改資料，也寫明改的範圍。' },
                { say: '和相近的查詢工具怎麼分，要寫出來。' },
                { say: '日期格式和回傳內容，也先講好。' },
                { say: '標準很簡單：第一天上班的同事看得懂嗎？' }
            ]
        },
        {
            html: `
                <h2>接工具時，權限分開看</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0+0.5"><span class="tag">查詢工具</span><p>只讀資料</p><p>可以放寬給它用</p></div>
                    <div class="paper" data-in="1"><span class="tag ai">更動工具</span><p>改資料、寄出、刪除</p><p>另外授權</p></div>
                </div>
                <p data-in="2" style="font-size:44px">連接工具的 MCP 規格，2026 年 7 月有一次大改版</p>
                <p data-in="3" class="big" style="font-size:52px">舊的連接器，先請資訊窗口確認版本</p>`,
            cues: [
                { say: '接工具時，查詢和更動要分成兩個工具。' },
                { say: '會改資料、寄信或刪除的，另外授權。' },
                { say: '常用的連接規格 MCP，在 2026 年七月有一次大改版。' },
                { say: '舊的連接器不一定相容，先請資訊窗口確認版本。' }
            ]
        },
        {
            html: `
                <h2>記憶：一個錯誤會影響以後每一天</h2>
                <div class="paper" style="font-size:40px"><span class="tag">記憶卡片</span>
                    <p data-in="0+0.6">甲所冰箱記錄器週末離線，資料週一補傳</p>
                    <p data-in="1"><b>來源：</b>甲所承辦，9/15 來電</p>
                    <p data-in="2"><b>期限：</b>10/15 到期，到期後重新確認</p>
                    <p data-in="3"><b>範圍：</b>只限 2 號冰箱的週末缺值</p>
                    <p data-in="4"><b>核可：</b>系統負責人</p>
                </div>`,
            cues: [
                { say: '記憶讓代理不用每天重學，錯誤也會跟著留下來。', tts: '記憶讓代理不用每天重新學習，錯誤也會跟著留下來。' },
                { say: '每一則要寫清楚誰說的、什麼時候說的。' },
                { say: '什麼時候到期，到期後重新確認。' },
                { say: '適用的範圍，越具體越好。' },
                { say: '而且要由人核可，才能生效。' },
                { say: '這樣寫下來，以後才知道什麼時候該拿掉。' }
            ]
        },
        {
            html: `
                <h2>記憶要定期盤點</h2>
                <table>
                    <tr><th style="width:46%">每一則問</th><th>發現問題時</th></tr>
                    <tr data-in="0+0.6"><td>有沒有來源</td><td>補上，或停用</td></tr>
                    <tr data-in="1"><td>有沒有過期</td><td>重新確認</td></tr>
                    <tr data-in="2"><td>兩則互相矛盾嗎</td><td>並列出來，由人判斷</td></tr>
                    <tr data-in="3"><td>會讓它忽略某類訊息嗎</td><td>一律由人確認</td></tr>
                </table>`,
            cues: [
                { say: '寫進去之後，還要定期盤點。先看每一則有沒有來源。' },
                { say: '有沒有過期，過期的要重新確認。' },
                { say: '兩則互相矛盾時，並列出來，不要讓它自己挑。' },
                { say: '會讓系統不理會某類訊息的，一律由人確認。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>接下來換你</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>用一百格配置六種資料，重播六個早上</span></li>
                    <li data-in="1"><span>讀一份執行紀錄，找第一個出錯的步驟</span></li>
                    <li data-in="2"><span>回答三個工具與記憶的問題</span></li>
                </ol>
                <p class="end-note" data-in="2+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
            cues: [
                { say: '接下來換你。用一百格配置六種資料，再重播六個早上。' },
                { say: '然後追查一次工具回報成功、結果卻不對的紀錄。' },
                { say: '最後回答三個工具和記憶的問題。' },
                { say: '配置台可以改了設定再重播，看看哪一天的結果跟著改變。' }
            ],
            hold: 1.8
        }
    ]
};
