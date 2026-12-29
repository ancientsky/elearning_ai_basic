(() => {
    /* 逐段處理的一列：原文、處理方式、理由 */
    const row = (cue, tag, text, chip, cls, why) => `
        <div style="display:grid;grid-template-columns:130px 1fr 150px 470px;gap:26px;align-items:center;padding:19px 0;border-top:2px solid var(--line)">
            <b style="font-size:30px;color:var(--muted)">${tag}</b><span>${text}</span>
            <span data-in="${cue}" data-fx="fade"><span class="chip ${cls}">${chip}</span></span>
            <span data-in="${cue}+0.4" data-fx="fade" style="font-size:32px;color:var(--muted)">${why}</span>
        </div>`;
    /* 對外溝通：三個時間點的人數 */
    const bar = (cue, n, t, red) => `
        <div data-in="${cue}" style="display:grid;gap:12px">
            <p style="font-size:110px;line-height:1;font-weight:700" class="${red ? 'red' : ''}">${n}</p>
            <div style="height:${n * 3}px;background:var(${red ? '--red' : '--teal'})"></div>
            <p class="small">${t}</p>
        </div>`;
    /* 期限倒推：由右往左出現 */
    const stop = (cue, date, what, cls) => `
        <div data-in="${cue}" data-fx="right" style="position:relative;padding-top:62px">
            <i style="position:absolute;top:0;left:0;width:36px;height:36px;background:var(${cls === 'red' ? '--red' : '--teal'})"></i>
            <p class="${cls}" style="font-size:58px;font-weight:700;line-height:1.3">${date}</p><p>${what}</p>
        </div>`;

    window.VIDEO = {
        title: '模組 3　文書處理：從初稿到可以簽核',
        head: '模組 3　10/20（二）至 10/21（三）',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">模組 3　文書處理</p>
                    <h1>AI 兩分鐘擬好的稿子，<br>你敢不敢簽？</h1>
                    ${days('10/20', '10/21')}`,
                cues: [{ say: '初稿現在幾乎不花時間。花時間的，是決定它能不能從你手上出去。' }]
            },
            {
                html: `
                    <h2>這兩天，有三份東西等你點頭</h2>
                    <div class="cols c3 stretch">
                        <div class="paper" data-in="0+0.6"><span class="tag">10/20　17:10</span><h3>一份函</h3><p>發給青嶼縣衛生局</p></div>
                        <div class="paper" data-in="0+1.8"><span class="tag">10/21　11:20</span><h3>一份會議紀錄</h3><p>跨單位線上會議</p></div>
                        <div class="paper" data-in="0+3"><span class="tag">10/20 至 10/21</span><h3>一連串對外訊息</h3><p>記者、社群、民眾私訊</p></div>
                    </div>
                    <div class="say" data-in="1"><b>組長</b>格式我看過了，都沒問題。內容你再確認一下。</div>
                    <p data-in="2+2" style="font-size:54px;font-weight:700">AI 最會的是格式，要看的是格式以外的地方</p>`,
                cues: [
                    { say: '一份函，一份會議紀錄，還有一連串的對外訊息。' },
                    { who: '組長', say: '格式我看過了，都沒問題。內容你再確認一下。' },
                    { say: '格式沒問題，是因為 AI 最擅長的就是格式。真正要看的，在別的地方。' }
                ]
            },
            {
                html: `
                    <h2>一段一段看，每段只有四種處理</h2>
                    <div class="paper" style="padding:26px 40px 14px">
                        <span class="tag ai">示範：AI 擬的疫苗冰箱盤點函</span>
                        ${row(1, '主旨', '有關疫苗冰箱盤點一案，請查照惠復。', '保留', 'ok', '案由和要求都清楚')}
                        ${row(2, '說明', '貴局使用中的冰箱共 <span class="bad" data-hl="2">42 台</span>。', '修改', '', '登記 42 台，5 台已停用')}
                        ${row(3, '辦法一', '<span data-strike="3+0.3">逾 10 年的冰箱，請同步汰換。</span>', '刪除', 'red', '這次只盤點，沒有要汰換')}
                        ${row(4, '辦法二', '紀錄依<span data-hl="4">管理要點第 7 點</span>保存。', '查證', '', '先找到原文，再決定留不留')}
                    </div>`,
                cues: [
                    { say: '先看示範。這是另一件案子，AI 擬了一份冰箱盤點函。' },
                    { say: '先看主旨，寫得很清楚，保留。' },
                    { say: '說明寫四十二台使用中。手邊的資料是登記四十二台，其中五台已經停用。這段要改。' },
                    { say: '辦法一，要求對方汰換舊冰箱。沒有人交代過這件事，刪掉。' },
                    { say: '辦法二引用了管理要點。先查到原文，再決定留不留。' }
                ]
            },
            {
                html: `
                    <div class="cols wide-right" style="align-items:center">
                        <div><p class="sub">如果沒有刪</p><p class="big" style="font-size:96px">隔天早上，<br>電話來了</p></div>
                        <div style="display:grid;gap:30px">
                            <div class="say" data-in="1"><b>對方承辦人來電</b>你們要我們汰換冰箱，<br>請問經費從哪裡來？依據是什麼？</div>
                            <ul class="steps plain" style="gap:14px">
                                <li data-in="3"><span>我們有權要求這件事嗎？</span></li>
                                <li data-in="3+1.8"><span>依據的原文，有人看過嗎？</span></li>
                                <li data-in="3+3.6"><span>數字算的是什麼，算到幾點？</span></li>
                            </ul>
                        </div>
                    </div>`,
                cues: [
                    { say: '如果汰換冰箱那一段就這樣發出去，會怎麼樣？' },
                    { who: '來電', say: '你們要我們汰換冰箱，請問經費從哪裡來？依據是什麼？' },
                    { say: '那句話的文法完全正確，所以沒有人停下來看。' },
                    { say: '每一段都問三件事：有沒有權限要求，依據有沒有看過，數字算的是什麼。' }
                ]
            },
            {
                html: `
                    <h2>期限從你的下一步往回推</h2>
                    <p class="big"><span data-strike="2">請於 11 月底前函復</span></p>
                    <div style="position:relative;margin-top:26px">
                        <div style="position:absolute;top:15px;left:0;right:0;height:6px;background:var(--line)"></div>
                        <div class="cols c3" style="grid-template-columns:repeat(4,1fr)">
                            ${stop('3+0.8', '11/16（一）', '17:00 前收齊', 'red')}
                            ${stop('3', '11/17（二）', '彙整各單位回復', '')}
                            ${stop('2+1.6', '11/19（四）', '會議資料付印', '')}
                            ${stop('2', '11/20（五）', '審查會議', '')}
                        </div>
                    </div>
                    <p data-in="4" style="font-size:46px;font-weight:700">AI 不知道你哪一天要開會，除非你告訴它</p>`,
                cues: [
                    { say: '還有一個地方，AI 很少寫對，就是期限。' },
                    { say: '它會給你一個看起來合理的日子，例如十一月底前。' },
                    { say: '可是會議二十號就要開。從後面往前推，十九號要印資料。' },
                    { say: '十七號彙整，所以十六號下班前就要收齊。' },
                    { say: '這些日子只有你知道。交代的時候，就要告訴它。' }
                ]
            },
            {
                cls: 'top',
                html: `
                    <h2>會議紀錄，要回到原話</h2>
                    <div class="cols" style="align-items:start">
                        <div style="display:grid;gap:22px">
                            <p class="small muted">示範：志工訓練籌備會，11/5（四）</p>
                            <div class="say" data-in="1"><b>推廣組</b>訓練要不要乾脆改成線上？</div>
                            <div class="say" data-in="2"><b>主席</b><span data-hl="4+1.2">有些場次可以考慮，下次再談。</span></div>
                        </div>
                        <div class="paper" data-in="3"><span class="tag ai">AI 整理的會議紀錄</span>
                            <p style="font-size:48px;font-weight:700;line-height:1.5"><span class="bad" data-hl="4">決議：訓練改為線上辦理。</span></p></div>
                    </div>
                    <p data-in="4+2.4" class="big" style="font-size:64px">回到原話，<span class="red">沒有人做決定</span></p>`,
                cues: [
                    { say: '再來是會議紀錄。先聽一段籌備會。' },
                    { who: '同事', label: '推廣組', say: '訓練要不要乾脆改成線上？' },
                    { who: '組長', label: '主席', say: '有些場次可以考慮，下次再談。' },
                    { say: '會後十分鐘，AI 整理好了：決議，訓練改為線上辦理。' },
                    { say: '讀起來很正式，所以很少人會懷疑。但是回到原話，根本沒有人做決定。' }
                ]
            },
            {
                html: `
                    <h2>每一項都問三個問題，再決定留不留</h2>
                    <table>
                        <tr><th style="width:27%">問什麼</th><th style="width:37%">AI 寫的</th><th>逐字稿裡的原話</th></tr>
                        <tr><td><b>誰說的？</b></td><td data-in="1" data-fx="fade"><span class="bad" data-hl="1+1">推廣組</span>提供講義</td><td data-in="1+1" data-fx="fade"><b>訓練組</b>：「講義我們來寫」</td></tr>
                        <tr><td><b>決議還是建議？</b></td><td data-in="2" data-fx="fade"><span class="bad" data-hl="2+1">決議</span>改為線上</td><td data-in="2+1" data-fx="fade">「可以<b>考慮</b>，下次再談」</td></tr>
                        <tr><td><b>期限是哪一天？</b></td><td data-in="3" data-fx="fade"><span class="bad" data-hl="3+1.6">11/13</span> 前交定稿</td><td data-in="3+1.6" data-fx="fade">「<b>下週三</b>前給初稿」，是 11/11</td></tr>
                    </table>
                    <p data-in="4" style="font-size:46px;font-weight:700">請 AI 每一項都附上發言者和原句</p>`,
                cues: [
                    { say: '核對的時候，每一項都問三個問題。' },
                    { say: '第一，這句話是誰說的？單位寫錯，工作就派錯人。' },
                    { say: '第二，這是決議、建議，還是有人隨口問問？' },
                    { say: '第三，期限是哪一天？把下週三換算成日期，再對一次月曆。' },
                    { say: '請 AI 每一項都附上發言者和原句，你核對起來會快很多。' }
                ]
            },
            {
                html: `
                    <h2>三個數字都沒錯，差別在時間</h2>
                    <div class="cols" style="grid-template-columns:1.35fr 1fr;align-items:end;gap:70px">
                        <div class="cols c3" style="align-items:end">
                            ${bar('0+0.5', 47, '10/19　08:00')}
                            ${bar('0+1.3', 63, '10/19　17:00')}
                            ${bar('0+2.1', 69, '10/20　17:00', true)}
                        </div>
                        <div style="display:grid;gap:30px">
                            <div class="say" data-in="1"><b>記者來電</b>所以現在到底是幾個人？</div>
                            <p style="font-size:50px;font-weight:700;line-height:1.5" data-in="3">這句話，<br>現在還是真的嗎？<br>誰可以確認？</p>
                        </div>
                    </div>
                    <p class="small muted">青嶼縣運動會群聚，累計有症狀人數</p>`,
                cues: [
                    { say: '最後是對外溝通。從通報到隔天傍晚，有症狀的人數出現過三個數字。' },
                    { who: '記者', say: '所以現在到底是幾個人？' },
                    { say: 'AI 會用你給它的那個數字，寫得又快又順。它不會提醒你，那是昨天的。' },
                    { say: '開口之前先問：這句話，現在還是真的嗎？誰可以確認？' }
                ]
            },
            {
                html: `
                    <h2>還不清楚的時候，用四句話開口</h2>
                    <p>示範：載疫苗的冷藏車拋錨了　<span data-in="0+1.5" data-fx="fade"><span data-strike="1">「造成不便，敬請見諒。」</span></span></p>
                    <table style="margin-top:-14px">
                        <tr data-in="2"><td style="width:30%"><b>我們知道什麼</b></td><td>14:10 車輛故障，影響 3 個接種站</td></tr>
                        <tr data-in="3"><td><b class="red">還不知道什麼</b></td><td>疫苗溫度有沒有超標，正在檢查</td></tr>
                        <tr data-in="4"><td><b>正在做什麼</b></td><td>改派備用車，18:00 在這裡更新</td></tr>
                        <tr data-in="5"><td><b>你可以做什麼</b></td><td>下午有預約的人，請先等簡訊通知</td></tr>
                    </table>`,
                cues: [
                    { say: '資訊不完整，還是要開口。假設載疫苗的車子拋錨了。' },
                    { say: '「敬請見諒」讀完，還是不知道今天能不能打。' },
                    { say: '改用四句話。我們知道什麼，附上時間。' },
                    { say: '我們還不知道什麼。這一句最難寫，也最不能省。' },
                    { say: '我們正在做什麼，下次幾點更新。' },
                    { say: '最後，你現在可以做什麼。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>接下來換你</h2>
                    <ol class="steps">
                        <li data-in="1"><span>逐段審一份 AI 擬的函，決定要不要送陳核</span></li>
                        <li data-in="2"><span>拿逐字稿，逐項核對 AI 寫的會議紀錄</span></li>
                        <li data-in="3"><span>訊息發出去之後，處理接下來發生的事</span></li>
                    </ol>
                    <p class="big" data-in="4">簽下去的人是你</p>
                    <p class="end-note" data-in="4+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
                cues: [
                    { say: '接下來換你動手。' },
                    { say: '先審那份函。每一段讀起來都很像公文。' },
                    { say: '再拿逐字稿，核對會議紀錄。' },
                    { say: '最後是對外訊息。你的每個決定，都會影響後面的處境。' },
                    { say: '這份稿子是 AI 寫的，簽下去的人是你。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
