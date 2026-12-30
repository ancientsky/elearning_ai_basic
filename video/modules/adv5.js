(() => {
    const stage = (name, when, who, go, back, at) => `<tr data-in="${at}"><td><b>${name}</b><br><span class="muted" style="font-size:27px">${when}</span></td><td>${who}</td><td>${go}</td><td class="red">${back}</td></tr>`;
    const sw = (name, on, at) => `<div class="panel" data-in="${at}" style="padding:38px 40px;text-align:center"><h3>${name}</h3><div style="margin:28px auto 18px;width:190px;height:84px;border-radius:42px;background:${on ? 'var(--teal)' : '#b9c4c8'};position:relative"><i style="position:absolute;top:10px;${on ? 'right' : 'left'}:10px;width:64px;height:64px;border-radius:32px;background:#fff"></i></div><p>${on ? '照常運作' : '單獨停用'}</p></div>`;
    const cells = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

    window.VIDEO = {
        title: '進階班模組 5　上線與事故應變：出事時收得住',
        head: '進階班模組 5　11/1 至 11/12',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">進階班模組 5　上線與事故應變</p>
                    <h1>系統開始值班，<br>出事時收得住嗎</h1>
                    ${terms(5)}`,
                cues: [{ say: '訊號台要開始值班了。這兩週，它會真的出一次事。你要處理完，還要讓它不再同樣地發生。' }]
            },
            {
                html: `
                    <h2>測試環境碰不到的事</h2>
                    <div class="cols stretch">
                        <div class="paper" data-in="0"><span class="tag">測試環境</span><p>資料格式固定</p><p>出錯了，再跑一次</p><p>沒有人在等結果</p></div>
                        <div class="paper"><span class="tag ai">正式運作</span><p data-in="1">來源單位<span data-hl="1+0.6">半夜改了格式</span></p><p data-in="2"><span data-hl="2+0.6">07:50</span> 有人打電話來催</p><p data-in="3">寄出去的信收不回來</p></div>
                    </div>
                    <p class="big" data-in="4" style="font-size:64px">上線是一段逐步放開的過程</p>`,
                cues: [
                    { say: '測試的時候，資料整整齊齊，錯了再跑一次就好。' },
                    { say: '正式運作時，資料可能半夜換了格式。' },
                    { say: '早上七點五十分，有人打電話來催。' },
                    { say: '寄出去的信，也收不回來。' },
                    { say: '所以上線要分階段，一步一步放開。' }
                ]
            },
            {
                html: `
                    <h2>三個階段，每一段都有退路</h2>
                    <style>.scene table td { padding-top: 16px; padding-bottom: 16px; }</style>
                    <table style="font-size:32px">
                        <tr><th style="width:19%">階段</th><th style="width:21%">誰看得到</th><th style="width:31%">往下一步</th><th>退回</th></tr>
                        ${stage('並行', '9/20 至 10/29', '只有系統負責人', '連續 10 天沒有漏掉重要訊號', '漏掉任何一起', '1')}
                        ${stage('小範圍', '11/1 至 11/26', '值班同仁與組長', '準時率 95%，誤寄 0 次', '任何一次未經核可的對外動作', '2')}
                        ${stage('全面', '12/1 起，待審議', '全署晨會', '每季重新審查', '抽查 10 則錯 3 則，當天降級', '3')}
                    </table>
                    <p data-in="4">往前走和退回去的條件，<span data-hl="4+0.5">開始之前就寫好</span></p>`,
                cues: [
                    { say: '訊號台分三步走，看得到結果的人逐步變多。' },
                    { say: '先並行。結果只有你看得到，人工晨報照常做。' },
                    { say: '再小範圍使用。對外的動作，仍然由人送出。' },
                    { say: '最後才是全面啟用，這一步還要經過審議。' },
                    { say: '每一步往前走和退回去的條件，開始之前就寫好。' }
                ]
            },
            {
                html: `
                    <h2>先說好什麼叫正常</h2>
                    <p class="sub" data-in="0">每 20 個工作天，至少 19 天在 08:00 前完成晨報</p>
                    <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:22px">
                        ${cells(20, i => `<div data-in="1+${(i * 0.07).toFixed(2)}" data-fx="fade" style="height:120px;background:${i === 13 ? 'var(--red)' : 'var(--teal)'};color:#fff;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700">${i === 13 ? '遲交' : i + 1}</div>`)}
                    </div>
                    <div class="cols">
                        <div class="say" data-in="2"><b>容許的那一天</b>用來更新和演練</div>
                        <div class="say" data-in="3"><b>額度用完</b>先停止改動，找回穩定</div>
                    </div>`,
                cues: [
                    { say: '正常是什麼，也要先講清楚。目標用同仁在意的事來寫，例如晨報幾點完成。' },
                    { say: '二十個工作天，至少十九天準時。' },
                    { say: '容許的那一天，留給更新和演練。' },
                    { say: '額度用完了，就先停止改動，把穩定度找回來。' }
                ]
            },
            {
                html: `
                    <h2>每一項功能，都能單獨停下</h2>
                    <p class="sub" data-in="0">舉例：疫苗冷鏈系統</p>
                    <div class="cols c3 stretch">
                        ${sw('彙整溫度紀錄', true, '0+0.6')}${sw('寄超溫提醒', false, '1')}${sw('更新庫存表', true, '0+1.4')}
                    </div>
                    <p class="big" data-in="2" style="font-size:60px">值班同仁自己能停，不必等到上班</p>`,
                cues: [
                    { say: '舉一個疫苗冷鏈的例子。系統有好幾項功能。' },
                    { say: '寄提醒出了問題，只關掉寄送，紀錄照常彙整。' },
                    { say: '停用的人是值班同仁，不必等廠商，也不必等到上班。' }
                ]
            },
            {
                html: `
                    <h2>備援，每個月練一次</h2>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="0"><h3>誰接手</h3><p>指定到職稱，也指定代理人</p></div>
                        <div class="panel" data-in="1"><h3>打開什麼</h3><p>資料在哪裡、第一步做什麼</p></div>
                        <div class="panel" data-in="2"><h3>要多久</h3><p>實際做一次，量出時間</p></div>
                    </div>
                    <p class="big" data-in="3" style="font-size:64px">沒有練過的備援，<span class="red">當作沒有</span></p>`,
                cues: [
                    { say: '系統停下來以後，工作還是要有人完成。' },
                    { say: '接手的是誰，代理人是誰，要事先指定。接手的人，也要知道先打開什麼。' },
                    { say: '實際做一次，才知道要花多久。' },
                    { say: '沒有練過的備援，要當作沒有。' }
                ]
            },
            {
                html: `
                    <h2>出事前，先寫好一張應變卡</h2>
                    <p class="sub" data-in="0">清晨第一次遇到的人，也要能照著做</p>
                    <div class="paper" style="padding:30px 52px"><span class="tag">值班應變卡</span>
                        <table style="font-size:40px">
                            <tr data-in="1"><td style="width:32%"><b>系統與功能</b></td><td>有哪幾項，各自做什麼</td></tr>
                            <tr data-in="2"><td><b>單獨停用的步驟</b></td><td>每一步做完會看到什麼</td></tr>
                            <tr data-in="3"><td><b>聯絡人</b></td><td>職稱與順位</td></tr>
                            <tr data-in="4"><td style="border:0"><b>不能自己決定的事</b></td><td style="border:0">要先問誰</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: '出事的時候，沒有時間翻厚厚的手冊。值班的位子上，要有一張應變卡。' },
                    { say: '卡上列出系統有哪幾項功能。' },
                    { say: '每一項怎麼停，做完之後畫面會看到什麼。' },
                    { say: '要找誰，寫職稱和順位。' },
                    { say: '還有哪些事不能自己決定。資訊不足的地方寫待補，不要猜。' }
                ]
            },
            {
                html: `
                    <h2>十一月九日，清晨 06:40</h2>
                    <div class="cols wide-left" style="align-items:center">
                        <div style="display:grid;grid-template-columns:repeat(11,1fr);gap:14px">
                            ${cells(66, i => `<div data-in="${1 + Math.floor(i / 22)}+${((i % 22) * 0.04).toFixed(2)}" data-fx="fade" style="height:50px;border:3px solid var(--red);background:var(--red-bg);position:relative;overflow:hidden"><i style="position:absolute;left:12px;right:12px;top:-20px;height:36px;border:3px solid var(--red);transform:rotate(45deg) skew(12deg,12deg);width:36px;margin:auto"></i></div>`)}
                        </div>
                        <div class="say" data-in="0"><b>值班同仁來電</b>三個縣市剛收到我們的緊急查詢信。昨天只核可了一封。</div>
                    </div>
                    <p class="big" data-in="3" style="font-size:60px">每十分鐘，又寄出 22 封</p>`,
                cues: [
                    { say: '十一月九日清晨，值班同仁打電話來。' },
                    { say: '系統正在寄出沒有人核可的緊急查詢信。' },
                    { say: '十分鐘後，又是一輪。' },
                    { say: '每個處理動作都要花時間，先做哪一個，由你決定。' }
                ]
            },
            {
                html: `
                    <h2>更正說明，要讓人知道怎麼做</h2>
                    <div class="cols stretch">
                        <div class="paper" data-in="0+0.6"><span class="tag ai">寫法一（餐食名單示範）</span><p>系統發生異常，造成困擾敬請見諒。</p></div>
                        <div class="paper"><span class="tag">寫法二</span><p data-in="1">今早寄出的名單有誤，禁忌欄空白。</p><p data-in="2">請勿依該名單出餐，更正版已附上。</p><p data-in="3">中午前再說明原因。</p></div>
                    </div>`,
                cues: [
                    { say: '寄錯了東西，就要寄更正說明。只道歉，收到的人不知道下一步。' },
                    { say: '第一句先講事實。' },
                    { say: '再講對方要做什麼、不要做什麼。' },
                    { say: '然後約好下一次說明的時間。還沒確認的原因，先不要寫。' }
                ]
            },
            {
                html: `
                    <h2>前一週，手機響了 61 次</h2>
                    <p class="sub" data-in="0">值班手機的通知，一格代表一次</p>
                    <div style="display:grid;grid-template-columns:repeat(16,1fr);gap:18px">
                        ${cells(61, i => `<div data-in="0+${(i * 0.02).toFixed(2)}" data-fx="fade" style="height:52px;background:#b9c4c8;position:relative">${i % 21 === 8 ? '<i data-in="1" data-fx="fade" style="position:absolute;inset:0;background:var(--red)"></i>' : ''}</div>`)}
                    </div>
                    <p class="big" data-in="1" style="font-size:64px">需要處理的，只有 <span class="red">3 次</span></p>
                    <p data-in="2">值得叫醒人：<span data-hl="2+0.4">需要立刻處理</span>，而且<span data-hl="3+0.4">人能做些什麼</span></p>`,
                cues: [
                    { say: '事故檢討發現，那天清晨手機其實響過。' },
                    { say: '可是前一週響了六十一次，五十八次都不需要處理。' },
                    { say: '值得叫醒人的通知，是需要立刻處理的事。' },
                    { say: '而且接到的人，能做些什麼。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>接下來換你</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>在時間壓力下處理一次事故，再看檢討</span></li>
                        <li data-in="1"><span>替六種狀況重新設定通知</span></li>
                        <li data-in="2"><span>回答三個營運問題</span></li>
                    </ol>
                    <p class="end-note" data-in="2+0.8">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
                cues: [
                    { say: '接下來換你。事故演練有時間壓力，請照平常的反應做。' },
                    { say: '然後替六種狀況，決定系統該怎麼通知人。每一個選擇，都會告訴你後果。' },
                    { say: '最後回答三個營運問題。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
