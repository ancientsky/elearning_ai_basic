(() => {
    // 三個圓：同時具備時重疊處才有風險
    const ring = (cx, cy, color, attr) => `<circle cx="${cx}" cy="${cy}" r="172" fill="${color}" fill-opacity="0.17" stroke="${color}" stroke-width="4" ${attr}/>`;
    const label = (x, y, a, b, attr) => `<g ${attr}><text x="${x}" y="${y}" text-anchor="middle" font-size="36" font-weight="700" fill="#12252c">${a}</text><text x="${x}" y="${y + 44}" text-anchor="middle" font-size="36" font-weight="700" fill="#12252c">${b}</text></g>`;
    const fade = c => `data-in="${c}" data-fx="fade"`;
    // 授權五級的階梯
    const stair = (i, name, you, at) => `
        <div data-in="${at}" style="height:${170 + i * 58}px;background:var(--mist);padding:22px 26px">
            <h3>${name}</h3><p style="font-size:30px;line-height:1.45;color:var(--muted)">${you}</p></div>`;

    window.VIDEO = {
        title: '模組 5　代理人時代：授權、防線與綜合演習',
        head: '模組 5　10/23（五）',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">模組 5　代理人時代</p>
                    <h1>信是它寄的，<br>寄件者寫的是你</h1>
                    ${days('10/23')}`,
                cues: [{ say: '值勤最後一天。今天這個 AI 會讀信、會改檔案，還能用你的名義，把信寄出去。' }]
            },
            {
                html: `
                    <div class="cols wide-right" style="align-items:center">
                        <p class="huge red">08:15</p>
                        <div style="display:grid;gap:28px">
                            <div class="say" data-in="1"><b>組長</b>今天的學校回報信，讓代理人去處理。</div>
                            <div class="say" data-in="2"><b>同事</b>我裝好了，權限都是預設值，按下啟動就會跑。</div>
                            <p class="big" data-in="3" style="font-size:72px">按下去之前，你交出了什麼？</p>
                        </div>
                    </div>`,
                cues: [
                    { say: '早上八點十五分，信箱裡又是一排回報信。' },
                    { who: '組長', say: '今天的學校回報信，讓代理人去處理。' },
                    { who: '同事', say: '我裝好了，權限都是預設值，按下啟動就會跑。' },
                    { say: '先等一下。按下去之前，你知道自己交出了什麼嗎？' }
                ]
            },
            {
                html: `
                    <h2>從回答到動手</h2>
                    <div style="display:grid;grid-template-columns:230px 1fr 330px;gap:34px 40px;align-items:center">
                        <h3 class="muted">對話工具</h3>
                        <div style="display:flex;gap:18px;align-items:center"><span class="panel" style="padding:24px 34px">你提問</span>→<span class="panel" style="padding:24px 34px">它給文字</span>→<span class="panel" style="padding:24px 34px;background:var(--ok-bg)"><b>你決定，你送出</b></span></div>
                        <p data-in="0+1.5">錯了，是<b>錯的文字</b></p>
                        <h3 data-in="1">代理人</h3>
                        <div style="display:flex;gap:18px;align-items:center" data-in="1"><span class="panel" style="padding:24px 34px">你給目標</span>→
                            <span style="display:flex;gap:18px;align-items:center;border:4px solid var(--teal);padding:22px 24px"><span data-in="2">選步驟</span><span data-in="2">→</span><span data-in="2+0.5">用工具</span><span data-in="2+0.5">→</span><span data-in="2+1">看結果，再來一次</span></span></div>
                        <p data-in="3">錯了，是<b class="red">做錯的事</b></p>
                    </div>
                    <p class="big" data-in="3+1.6" style="font-size:68px">中間沒有「你看過才送出」那一步，除非你設定它</p>`,
                cues: [
                    { say: '前幾天的 AI 只給你文字。最後按下送出的，是你。' },
                    { say: '代理人不一樣。你給它一個目標。' },
                    { say: '它自己選步驟、用工具、看結果，再決定下一步。' },
                    { say: '所以它出錯的時候，事情已經做完了。要不要在中間停下來，由你設定。' }
                ]
            },
            {
                html: `
                    <h2>放手到哪一級，看兩件事</h2>
                    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:16px;align-items:end">
                        ${stair(0, '建議', '你決定，你執行', '0+0.3')}
                        ${stair(1, '代擬', '你檢查，你送出', '0+0.6')}
                        ${stair(2, '逐步核准', '每一步你先同意', '0+0.9')}
                        ${stair(3, '例外才問', '你設規則，處理異常', '0+1.2')}
                        ${stair(4, '全自動', '你事後抽查', '0+1.5')}
                    </div>
                    <div class="cols">
                        <p class="big" data-in="1" style="font-size:60px">做錯了，能不能復原？</p>
                        <p class="big" data-in="1+1.4" style="font-size:60px">錯了，誰會受影響？</p>
                    </div>
                    <div class="cols" style="margin-top:-26px">
                        <p data-in="2"><span class="chip ok">全自動</span>　整理自己的筆記</p>
                        <p data-in="3"><span class="chip red">代擬</span>　以機關名義對外寄信</p>
                    </div>`,
                cues: [
                    { say: '放手有五個等級，愈往右，愈少經過你。但這不代表比較進步。' },
                    { say: '看兩件事就好。做錯了能不能復原？錯了，會影響到誰？' },
                    { say: '整理自己的筆記，可以全自動。錯了，重來就好。' },
                    { say: '用機關名義寄信，停在代擬。它寫好草稿，由你送出。' }
                ]
            },
            {
                html: `
                    <h2>三件事，不要放在同一個代理人身上</h2>
                    <div class="cols wide-left" style="align-items:center">
                        <svg viewBox="0 0 960 600" style="width:100%;height:600px;display:block" font-family="inherit">
                            ${ring(370, 190, '#17566b', fade('0+0.3'))}${ring(590, 190, '#17566b', fade('1'))}
                            <g data-dim="4">${ring(480, 385, '#c93f17', fade('2'))}</g>
                            ${label(300, 150, '讀敏感', '資料', fade('0+0.3'))}${label(660, 150, '讀外部', '內容', fade('1'))}
                            <g data-dim="4">${label(480, 455, '對外', '傳送', fade('2'))}</g>
                            <g data-in="3" data-fx="fade" data-out="4"><circle cx="480" cy="262" r="62" fill="#c93f17"/><text x="480" y="276" text-anchor="middle" font-size="38" font-weight="700" fill="#fff">外洩</text></g>
                        </svg>
                        <div style="display:grid;gap:30px">
                            <p class="big" data-in="3" style="font-size:60px">三者同時具備，<br>資料就帶得走</p>
                            <p class="big ok" data-in="4" style="font-size:60px">拿掉其中一個，<br>就很難帶走</p>
                        </div>
                    </div>`,
                cues: [
                    { say: '權限要怎麼給？先看它同時拿到幾種能力。它讀得到敏感資料嗎？' },
                    { say: '它會不會讀到外面寄來的內容？' },
                    { say: '它能不能自己把東西送出去？' },
                    { say: '三件事同時成立，資料就可能被帶走。' },
                    { say: '拿掉其中一個，風險就小很多。讀不到的東西，就洩不出去。' }
                ]
            },
            {
                html: `
                    <h2>全部都設成「每次問我」，就安全了嗎？</h2>
                    <div class="cols" style="align-items:center;grid-template-columns:1fr 1.25fr">
                        <div style="display:grid;gap:26px">
                            <div class="say"><b>同事</b>全部設成每次問我，不就最安全？</div>
                            <div class="paper" data-in="1" style="padding:28px 40px 34px"><span class="tag">代理人請求核准</span>
                                <p style="font-size:60px;line-height:1.3;font-weight:700">第 <span class="red" data-in="1" data-count="37" data-fx="none">0</span> 次</p>
                                <p style="display:flex;gap:20px"><span class="chip">核准</span><span class="chip" style="background:var(--panel);color:var(--muted)">拒絕</span></p></div>
                        </div>
                        <table style="font-size:38px">
                            <tr data-in="2"><td style="width:46%"><b>用不到的資料</b></td><td>不給</td></tr>
                            <tr data-in="2+1.8"><td><b>可以復原的動作</b></td><td>自動執行</td></tr>
                            <tr data-in="3"><td><b>收不回來的動作</b></td><td class="red"><b>停下來問你</b></td></tr>
                            <tr data-in="4"><td><b>做過的每一步</b></td><td>留下紀錄</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { who: '同事', say: '全部設成每次問我，不就最安全？' },
                    { say: '問到第三十七次，你還會認真看嗎？人很容易一路按核准，這叫核准疲勞。' },
                    { say: '這樣分比較好：用不到的，不給。可以復原的，讓它自動做。' },
                    { say: '收不回來的，像是對外寄送，才停下來問你。' },
                    { say: '每一步都留下紀錄，出事的時候才查得到。' }
                ]
            },
            {
                html: `
                    <h2>最後，把規則寫成一頁</h2>
                    <div class="paper" style="padding:30px 48px">
                        <span class="tag">AI 協作工作規範（示範）</span>
                        <table style="font-size:38px">
                            <tr><td style="width:27%;padding:15px 0"><b>工作項目</b></td><td style="padding:15px 0">每月研習報名彙整</td></tr>
                            <tr data-in="1"><td style="padding:15px 0"><b>交給 AI</b></td><td style="padding:15px 0">統一格式，列出重複報名</td></tr>
                            <tr data-in="1+1.6"><td style="padding:15px 0"><b>由我決定</b></td><td style="padding:15px 0"><span data-hl="1+2.2">要不要加開場次</span></td></tr>
                            <tr data-in="2"><td style="padding:15px 0"><b>查核與紀錄</b></td><td style="padding:15px 0">抽查 5 封原始信件，記下核對的人</td></tr>
                            <tr data-in="3"><td style="padding:15px 0;border:0"><b>停用條件</b></td><td style="padding:15px 0;border:0"><span class="bad" data-hl="3+0.8">同一類錯誤出現兩次，改回人工</span></td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: '這些原則，寫下來才有用。一頁就夠，先挑一件你固定要做的事。' },
                    { say: '哪些交給 AI？哪些一定由你決定？兩邊都寫清楚。' },
                    { say: '怎麼查核、留下什麼紀錄，也寫進去。' },
                    { say: '還有最常被漏掉的一項：什麼情況下，要停下來改回人工。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>接下來換你</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>設定代理人的權限，然後啟動它</span></li>
                        <li data-in="1"><span>值勤第五天：六個決定，沒有提示</span></li>
                        <li data-in="2"><span>為你自己的工作，寫一頁規範</span></li>
                    </ol>
                    <p class="big" data-in="3" style="font-size:72px">資料去了哪裡？錯了誰受影響？誰能確認？</p>
                    <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
                cues: [
                    { say: '接下來換你。先設定代理人的權限，再按啟動，看看它做了什麼。' },
                    { say: '然後是值勤第五天。六個決定，沒有人會提示你該用哪一招。' },
                    { say: '最後，為你自己的工作寫一頁規範，帶回去用。' },
                    { say: '每一關先停三秒，問自己：資料去了哪裡？錯了誰會受影響？誰能確認？' }
                ],
                hold: 1.8
            }
        ]
    };
})();
