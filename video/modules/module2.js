(() => {
    // 同一個位置先後出現兩段文字：舊的淡出、新的淡入
    const later = at => { const [c, s] = at.split('+'); return `${c}+${(Number(s) || 0) + 0.45}`; };
    const swap = (at, was, now) => `<p style="display:grid;margin:0"><span style="grid-area:1/1" class="muted" data-out="${at}">${was}</span><span style="grid-area:1/1" data-in="${later(at)}" data-fx="fade">${now}</span></p>`;
    const cell = (at, name, sub, hot) => `<div class="panel" data-in="${at}" style="padding:26px 34px${hot ? ';background:var(--red-bg)' : ''}"><h3${hot ? ' class="red"' : ''}>${name}</h3><p style="font-size:34px">${sub}</p></div>`;

    window.VIDEO = {
        title: '模組 2　交辦的技術：從四要素到脈絡設計',
        head: '模組 2　10/20（二）',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">模組 2　交辦的技術</p>
                    <h1>同一個工具，<br>有人拿到初稿，有人拿到空話</h1>
                    ${days('10/20')}`,
                cues: [{ say: '昨天你攔下一份新聞稿。今天換你開口，把工作交代給 AI。' }]
            },
            {
                html: `
                    <div class="cols wide-right" style="align-items:center">
                        <p class="huge red">08:40</p>
                        <div style="display:grid;gap:28px">
                            <div class="say" data-in="1"><b>組長</b>23 所學校今天都要收到通知。你先請 AI 擬一版。</div>
                            <div class="say" data-in="2"><b>同事</b>上次訓練改期，我也是叫它寫。寫得很客氣，<br>結果一堆人跑錯教室。</div>
                        </div>
                    </div>`,
                cues: [
                    { say: '早上八點四十分，組長走到你桌邊。' },
                    { who: '組長', say: '23 所學校今天都要收到通知。你先請 AI 擬一版。' },
                    { who: '同事', say: '上次訓練改期，我也是叫它寫。寫得很客氣，結果一堆人跑錯教室。' },
                    { say: '先別急著動手。看看她那一次，是怎麼交代的。' }
                ]
            },
            {
                html: `
                    <h2>一句話交代，換來一篇客氣的空話</h2>
                    <div class="cols wide-right">
                        <div class="prompt" data-in="0"><b>她交代的</b>
請寫一則教育訓練改期的通知。</div>
                        <div class="paper" data-in="0+1.6"><span class="tag ai">AI 寫的</span>
                            <p>各位同仁您好：</p>
                            <p>原訂之教育訓練<span class="bad" data-hl="1">因故調整時間</span>，造成不便，敬請見諒。詳情<span class="bad" data-hl="1+0.6">請洽承辦單位</span>。</p></div>
                    </div>
                    <div class="cols c3 big" style="font-size:54px">
                        <p data-in="1+1.2">改到哪一天？</p><p data-in="1+2.2">在哪裡？</p><p data-in="1+3">要重新報名嗎？</p>
                    </div>`,
                cues: [
                    { say: '她只給了一句話。AI 很快寫好了，語氣也很得體。' },
                    { say: '可是收到的人會問：改到哪一天？在哪裡？我要重新報名嗎？' },
                    { say: '它答不出來，因為沒有人告訴過它。' }
                ]
            },
            {
                html: `
                    <h2>四要素還能用，份量變了</h2>
                    <table>
                        <tr><th style="width:17%">四要素</th><th style="width:20%">現在的份量</th><th>怎麼調整</th></tr>
                        <tr data-in="0+0.4"><td><b>角色</b></td><td class="muted"><span data-in="1">↓ 下降</span></td><td><span data-in="1+0.4">一句話帶過，它主要影響語氣</span></td></tr>
                        <tr data-in="0+0.7"><td><b>任務</b></td><td class="red"><span data-in="2">↑ 上升</span></td><td><span data-in="2+0.4">給誰看，看完要做什麼決定</span></td></tr>
                        <tr data-in="0+1"><td><b>格式</b></td><td><span data-in="3">→ 持平</span></td><td><span data-in="3+0.4">附一份範例，比描述更有效</span></td></tr>
                        <tr data-in="0+1.3"><td><b>限制</b></td><td class="red"><span data-in="4">↑ 上升</span></td><td><span data-in="4+0.4">說明為什麼不行</span></td></tr>
                    </table>`,
                cues: [
                    { say: '你可能學過四要素：角色、任務、格式、限制。現在還是好用，只是份量變了。' },
                    { say: '角色一句話就好。它主要影響語氣，不會讓內容變正確。' },
                    { say: '任務要說得更完整：給誰看，看完要做什麼決定。' },
                    { say: '格式一樣重要。附一份你認可的範例，比描述更有效。' },
                    { say: '限制要加上理由。待會你會看到差別。' }
                ]
            },
            {
                html: `
                    <h2>同一件事，再交代一次</h2>
                    <div class="cols stretch">
                        <div class="panel" style="display:grid;gap:22px;align-content:start;font-size:35px">
                            <p style="font-size:27px;font-weight:700" class="muted">你交代的</p>
                            <p data-in="0+1.6"><b style="color:var(--teal)">讀者</b>　已報名的 40 位同仁，要決定來不來</p>
                            <p data-in="2"><b style="color:var(--teal)">素材</b>　只用這些：改到 11/12 14:00，二樓訓練教室；不必重新報名；不能來的 11/9 前回信</p>
                            <p data-in="3"><b style="color:var(--teal)">形式</b>　標題加三行</p>
                        </div>
                        <div class="paper" style="display:grid;gap:24px;align-content:start"><span class="tag ai" style="margin:0">AI 寫的</span>
                            <div style="font-size:44px;font-weight:700;line-height:1.45">${swap('1', '關於教育訓練調整之通知', '【改期】已報名的同仁，<br>請確認能否參加')}</div>
                            ${swap('2+1.6', '原訂之訓練因故調整時間，', '11/12 14:00，二樓訓練教室')}
                            ${swap('2+2.2', '詳情請洽承辦單位。', '已報名者不必重新報名')}
                            ${swap('3+1.2', '造成不便，敬請見諒。', '不能來的人，11/9 前回信')}
                        </div>
                    </div>`,
                cues: [
                    { say: '同樣是改期通知，換一種交代法。先說讀者是誰，看完要決定什麼。' },
                    { say: '標題馬上變了。收到的人一看就知道，這件事跟自己有關。' },
                    { say: '再給素材，並且說清楚，只能用這些。日期和地點，就都有了。' },
                    { say: '最後說形式：標題加三行。客套話不見了，要做的事留下來。', tts: '最後說形式：標題加三航。客套話不見了，要做的事留下來。' }
                ]
            },
            {
                html: `
                    <h2>說「不要」的時候，把理由一起說</h2>
                    <div class="cols">
                        <div style="display:grid;gap:26px">
                            <div class="prompt" data-in="0+2"><b>只給禁令</b>
不要寫講師姓名。</div>
                            <div class="paper" data-in="1"><span class="tag ai">AI 寫的</span><p>本次邀請<span class="bad" data-hl="1+2.4">某醫院感染科主任</span>授課。</p></div>
                        </div>
                        <div style="display:grid;gap:26px">
                            <div class="prompt" data-in="2"><b>加上理由</b>
不要寫講師姓名，<span class="good" data-hl="2+1.2">因為對方還沒有答應。</span></div>
                            <div class="paper" data-in="3"><span class="tag ai">AI 寫的</span><p><span class="good" data-hl="3+0.8">講師確定後另行通知。</span></p></div>
                        </div>
                    </div>
                    <p class="big" data-in="4" style="font-size:54px">理由，會替你擋住沒想到的情況</p>`,
                cues: [
                    { say: '接著是限制。講師還在邀請，所以你說：不要寫講師姓名。' },
                    { say: '它照做了。姓名沒有寫，卻寫了「某醫院感染科主任」。' },
                    { say: '換成把理由說出來：因為對方還沒有答應。' },
                    { say: '這次它連職稱都避開了，只說確定後再通知。' },
                    { say: '禁令只能擋住你想到的。理由，能擋住你沒想到的。' }
                ]
            },
            {
                html: `
                    <h2>缺資料的時候，讓它可以說不知道</h2>
                    <p class="big" style="display:flex;align-items:baseline;gap:36px"><span data-in="0+0.6">自備電腦：</span>
                        <span style="display:grid"><span class="red" style="grid-area:1/1" data-in="1+1" data-out="2+1.6" data-fx="fade">現場提供 40 台，免自備</span>
                        <span style="grid-area:1/1" data-in="2+2.1" data-fx="fade"><span data-hl="3">【待補】</span></span></span></p>
                    <div class="cols stretch" style="margin-top:36px;font-size:44px">
                        <div class="panel" data-in="1+1.4"><h3>沒有交代</h3>它填了一個合理的答案，<br>你很可能看不出來</div>
                        <div class="panel" data-in="2"><h3 style="color:var(--teal)">多交代一句</h3>我沒有提供的資訊，<br>用【待補】標出，不要自行填上</div>
                    </div>`,
                cues: [
                    { say: '還有一件事，你忘了說：上課要不要自己帶電腦？' },
                    { say: '沒有交代，它可能就替你決定了，而且寫得很肯定。' },
                    { say: '所以要多加一句：我沒有提供的資訊，請標成待補，不要自己填。' },
                    { say: '缺口還在，但是你看得見。問一聲，就補上了。' }
                ]
            },
            {
                html: `
                    <h2>說不清楚的時候，讓它先問你</h2>
                    <div style="display:grid;gap:20px;margin-top:-10px">
                        <div class="say" data-in="0+1.8" style="padding:20px 36px"><b>你</b>開始寫之前，先問我最多 5 個問題。只問會明顯改變內容的，並附上你目前的假設。</div>
                        <div class="paper" data-in="1+2" style="width:1240px;margin-left:auto;padding:20px 40px"><span class="tag ai" style="margin:0">AI</span>
                            <p>1. <span data-hl="2">已經報名的人，需要重新報名嗎？</span>（假設：不用）</p>
                            <p>2. 不能來的人，要在哪一天以前告知？（假設：前一天）</p></div>
                        <div class="say" data-in="2" style="width:900px;padding:20px 36px"><b>同事</b>啊，重新報名那件事，我真的忘了講。</div>
                    </div>`,
                cues: [
                    { say: '如果你自己也說不清楚要什麼，就請它先發問。' },
                    { say: '限制題數，只問會改變內容的，並且附上它目前的假設。' },
                    { who: '同事', say: '啊，重新報名那件事，我真的忘了講。' },
                    { say: '它問的，往往就是你以為不用說的事。' }
                ]
            },
            {
                html: `
                    <h2>合起來，就是一張交辦單</h2>
                    <div class="cols c3 stretch">
                        ${cell('0+0.5', '目的與讀者', '誰會看，看完要決定什麼')}
                        ${cell('0+0.8', '素材', '根據哪些資料，只能用這些嗎')}
                        ${cell('0+1.1', '產出形式', '長度、結構，最好附範例')}
                        ${cell('0+1.4', '邊界與理由', '什麼不能做，為什麼')}
                        ${cell('0+1.7', '不確定時', '標出來、留空，還是先問我')}
                        ${cell('1', '驗收方式', '我會怎麼檢查，請先附上我需要的東西', true)}
                    </div>
                    <p class="big" data-in="3" style="font-size:58px">最少但足夠的資訊，讓它不需要猜</p>`,
                cues: [
                    { say: '把剛才這些合起來，就是一張交辦單。前五項，你都看過了。' },
                    { say: '第六項最容易漏掉：你打算怎麼驗收。' },
                    { say: '例如請它把用到的日期都列在最後，你對照一次就好。' },
                    { say: '資訊給得剛剛好，它就不需要猜。這就是脈絡設計。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>接下來換你</h2>
                    <ol class="steps">
                        <li data-in="1"><span>拆解一則給學校的通知，看初稿怎麼變</span></li>
                        <li data-in="2"><span>寫一份交辦：14 封回報信，整理成一張表</span></li>
                    </ol>
                    <p class="big" data-in="3">第二關沒有選項，只有你寫的字</p>
                    <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
                cues: [
                    { say: '接下來換你動手。' },
                    { say: '先做拆解實驗。一塊一塊加進去，再拿掉，看初稿怎麼變。' },
                    { say: '再寫一份交辦。14 封回報信，格式都不同，組長下午三點要看到一張表。' },
                    { say: '這一關沒有選項。先寫完你的版本，再打開對照。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
