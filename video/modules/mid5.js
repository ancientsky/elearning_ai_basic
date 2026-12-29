(() => {
    const fade = c => `data-in="${c}" data-fx="fade"`;
    // 文件裡看不懂的字，用長條表示
    const bars = ws => ws.map(w => `<div style="height:24px;width:${w}%;background:var(--line);margin:24px 0"></div>`).join('');
    // 研究數字的一列
    const rate = (lang, m, p, at) => `
        <tr data-in="${at}"><td style="width:20%;padding:18px 24px 18px 0"><b>${lang}</b></td>
        <td style="width:52%;padding:18px 24px 18px 0"><div style="display:flex;gap:18px;align-items:center"><span style="display:inline-block;height:30px;width:${m * 7}px;background:var(--red)"></span><b class="red">${m}%</b></div></td>
        <td style="padding:18px 0"><div style="display:flex;gap:18px;align-items:center"><span style="display:inline-block;height:30px;width:${p * 7}px;background:var(--teal)"></span><b>${p}%</b></div></td></tr>`;
    const node = (a, b, at, extra = '') => `<div class="panel" data-in="${at}" style="padding:30px 28px;width:350px;min-height:220px;${extra}"><h3>${a}</h3><p style="font-size:32px;line-height:1.5">${b}</p></div>`;
    const arr = at => `<span ${fade(at)} style="font-size:56px;color:var(--muted);align-self:center">→</span>`;

    window.VIDEO = {
        title: '中階班模組 5　多語與對外服務：看不懂的內容怎麼負責',
        head: '中階班模組 5　6/7 至 6/11',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">中階班模組 5　多語與對外服務</p>
                    <h1>看不懂的內容，<br>怎麼負責</h1>
                    ${weeks(6)}`,
                cues: [{ say: '試辦第六週。通知要用你看不懂的語言發出去，網站也要開始回答民眾的問題。' }]
            },
            {
                html: `
                    <h2>發出去之前，你能檢查什麼？</h2>
                    <div class="cols" style="align-items:center">
                        <div class="paper"><span class="tag">中文通知</span><p>6 月 12 日起，二號水塔停水清洗。接到通知之前，請不要喝水龍頭的水。</p></div>
                        <div class="paper" data-in="0+1.2"><span class="tag ai">AI 譯文（你看不懂的語言）</span>${bars([96, 88, 72, 90, 54])}</div>
                    </div>
                    <p class="big" data-in="2" style="font-size:64px">逐字檢查做不到，責任還是在你</p>`,
                cues: [
                    { say: '中文是你寫的，譯文你一個字也看不懂。' },
                    { say: '收到的人會照著它決定要不要就醫、要不要上班、能不能喝水。' },
                    { say: '沒有辦法逐字檢查，但內容錯了，仍然算在你身上。' }
                ]
            },
            {
                html: `
                    <h2>流暢，讓錯誤更難察覺</h2>
                    <table style="font-size:40px">
                        <tr><th>譯成的語言</th><th>機器翻譯</th><th>專業翻譯</th></tr>
                        ${rate('西班牙文', 7, 7, 1)}${rate('簡體中文', 52, 20, '2')}${rate('越南文', 41, 14, '2+0.4')}${rate('索馬利文', 92, 13, '2+0.8')}
                    </table>
                    <p class="small muted" data-in="0">可能影響照護的錯誤段落比例。兒科急診出院指示，JAMA Network Open，2025 年</p>`,
                cues: [
                    { say: '2025 年有一項研究，比較急診出院指示的機器翻譯和專業翻譯。' },
                    { say: '西班牙文，兩者差不多。' },
                    { say: '換成別的語言，差距就很大。一種語言表現好，不代表另一種也好。' },
                    { say: '這項研究用的是較早的翻譯服務。手上的工具，仍然要分語言檢查。' }
                ]
            },
            {
                html: `
                    <h2>讀起來順，照做卻不一樣</h2>
                    <div class="cols">
                        <div class="paper"><span class="tag">原文</span><p>接到通知<span data-hl="1">之前</span>，請不要喝水龍頭的水。</p><p>三樓以下的住戶，請<span data-hl="2">到管理室領</span>瓶裝水。</p></div>
                        <div class="paper" data-in="0+0.8"><span class="tag ai">譯文翻回中文</span><p>接到通知<span class="bad" data-hl="1+0.6">之後</span>，請不要喝水龍頭的水。</p><p>三樓以下的住戶，<span class="bad" data-hl="2+0.6">管理員會送來</span>瓶裝水。</p></div>
                    </div>
                    <div class="cols">
                        <p data-in="1+1"><span class="chip red">條件變了</span></p>
                        <p data-in="2+1"><span class="chip red">做事的人換了</span></p>
                    </div>`,
                cues: [
                    { say: '舉一個停水通知的例子。兩邊看起來都很通順。' },
                    { say: '之前變成之後，住戶照著做，會在最不該喝的時候喝。' },
                    { say: '自己去領，變成有人送來，住戶就在家裡等。' }
                ]
            },
            {
                html: `
                    <h2>請另一個對話翻回來</h2>
                    <div style="display:flex;gap:18px;justify-content:center">
                        ${node('原文', '中文通知', '0')}${arr('1')}${node('譯文', '第一個對話翻出來', '1')}${arr('2')}${node('回譯', '新的對話，不附原文，照字面翻', '2')}${arr('3')}${node('比對', '只看會改變行動的差異', '3', 'background:var(--mist)')}
                    </div>
                    <p class="big" data-in="2+1.5" style="font-size:56px">看過原文的對話，可能自己把錯補回去</p>`,
                cues: [
                    { say: '看不懂譯文，可以用回譯。' },
                    { say: '先請一個對話把通知翻成外語。' },
                    { say: '再開一個新的對話，只貼譯文，照字面翻回中文。' },
                    { say: '最後比對原文和回譯，找出會讓人做出不同行動的地方。' }
                ]
            },
            {
                html: `
                    <h2>三關，抓的東西不一樣</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:22%">關卡</th><th style="width:40%">抓得到</th><th>抓不到</th></tr>
                        <tr data-in="0+0.8"><td><b>1. 程式比對</b></td><td>數字、日期、電話、網址</td><td class="muted">意思對不對</td></tr>
                        <tr data-in="1"><td><b>2. 回譯檢查</b></td><td>否定、條件、主詞被改變</td><td class="muted">語氣生硬、冒犯、看不懂</td></tr>
                        <tr data-in="2"><td><b>3. 母語審稿</b></td><td>語氣、用詞、文化差異</td><td class="muted">不熟悉的專業內容</td></tr>
                    </table>`,
                cues: [
                    { say: '回譯只是其中一關。第一關是程式比對，確認數字、電話和網址沒有少。' },
                    { say: '第二關是回譯，看否定、條件和主詞有沒有改變。' },
                    { say: '第三關請母語者看語氣和用詞，並且附上原文的說明。' },
                    { say: '前一關抓不到的，留給下一關。沒有一關可以代替另外兩關。' }
                ]
            },
            {
                html: `
                    <h2>風險愈高，關卡愈多</h2>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="1"><h3 class="red">影響健康行動或權益</h3><p class="big" style="font-size:60px;margin-top:20px">三關都要</p></div>
                        <div class="panel" data-in="2"><h3>一般衛教</h3><p class="big" style="font-size:60px;margin-top:20px">前兩關，抽查第三關</p></div>
                        <div class="panel" data-in="3"><h3>內部參考的外文資料</h3><p class="big" style="font-size:60px;margin-top:20px">第一關，引用時回原文</p></div>
                    </div>`,
                cues: [
                    { say: '要過幾關，看讀的人會拿它做什麼。' },
                    { say: '會影響健康行動或權益的，三關都要。' },
                    { say: '一般衛教，過前兩關，第三關抽查。' },
                    { say: '內部參考資料，先過第一關，要引用時回到原文。' }
                ]
            },
            {
                html: `
                    <h2>原文寫得清楚，譯文才會正確</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:30%">原本的寫法</th><th style="width:30%">卡在哪裡</th><th>改寫</th></tr>
                        <tr data-in="1"><td><b>如無不適始得返校</b></td><td>雙重否定、公文用語</td><td>身體沒有不舒服，才可以回學校</td></tr>
                        <tr data-in="2"><td><b>完成後請回傳</b></td><td>看不出誰要做</td><td>請家長填完後回傳給導師</td></tr>
                        <tr data-in="3"><td><b>請儘速辦理</b></td><td>不知道多快</td><td>寫出實際的日期</td></tr>
                    </table>
                    <p class="big" data-in="4" style="font-size:56px">改短句，不能刪掉條件</p>`,
                cues: [
                    { say: '要翻譯之前，先回頭看中文原文。' },
                    { say: '像是如無不適始得返校這種句子，機器可能翻錯，人也可能翻錯。' },
                    { say: '沒有主詞的句子，讀的人不知道是誰要做。' },
                    { say: '儘速、近期、適當這些詞，也要換成明確的說法。' },
                    { say: '改成短句的時候，條件要留著，可以拆成兩句寫。' }
                ]
            },
            {
                html: `
                    <h2>對外問答：先決定它不回答什麼</h2>
                    <div class="cols" style="align-items:center">
                        <div style="display:grid;gap:26px">
                            <div class="say" data-in="1"><b>內部同仁</b>這個答案怪怪的，我查一下。</div>
                            <div class="say" data-in="2"><b>民眾</b>網站這樣說，那我就這樣做。</div>
                        </div>
                        <ul class="steps plain">
                            <li data-in="3"><span>哪些主題可以回答？</span></li>
                            <li data-in="3+1.6"><span>哪些情況不能讓它臨場發揮？</span></li>
                            <li data-in="4"><span>答不了的時候，民眾找誰？</span></li>
                        </ul>
                    </div>`,
                cues: [
                    { say: '另一件事是對外問答。' },
                    { say: '內部同仁看到奇怪的答案，通常會起疑。' },
                    { say: '民眾多半分不出來，可能就照著做。' },
                    { say: '所以要從界線開始。哪些主題可以回答？哪些情況不能讓它自由發揮？' },
                    { say: '它答不了的時候，民眾下一步要找誰？' }
                ]
            },
            {
                html: `
                    <h2>上線之前，先找到人</h2>
                    <div class="paper" style="padding:44px 56px"><span class="tag">對外問答上線確認（節錄）</span>
                        <table style="font-size:44px">
                            <tr data-in="0+0.8"><td>回答的內容由誰審定、什麼時候審的</td></tr>
                            <tr data-in="1"><td>民眾看得出自己在和 AI 對話，也找得到真人</td></tr>
                            <tr data-in="2"><td style="border:0">誰能在<span data-hl="2+1">十分鐘內</span>把它關掉</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: '上線之前，還要能回答幾個問題。內容是誰審定的？什麼時候審的？' },
                    { say: '民眾知不知道自己在和 AI 對話？需要的時候找不找得到真人？' },
                    { say: '出問題的時候，誰可以在十分鐘內把它關掉？下班時間也要找得到這個人。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>接下來換你</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>審一份你看不懂的譯文</span></li>
                        <li data-in="1"><span>對外問答上線第一週：做四個決定</span></li>
                        <li data-in="2"><span>章節驗收：三個對外服務問題</span></li>
                    </ol>
                    <p class="end-note" data-in="2+1">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
                cues: [
                    { say: '接下來換你。先看回譯，點出意思跑掉、會影響行動的句子。' },
                    { say: '再替宿舍事件的問答服務做四個決定。' },
                    { say: '最後回答三個對外服務的問題。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
