(() => {
    // 十二個段落方塊；hit 為被找出來的段落
    const chunks = (at, hit = [], hitAt) => `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:18px">${Array.from({ length: 12 }, (_, i) =>
        `<div data-in="${at}+${(i * 0.06).toFixed(2)}" data-fx="fade" style="position:relative;height:104px;background:var(--mist);display:flex;align-items:center;justify-content:center;font-size:32px">段落 ${i + 1}${hit.includes(i) ? `<span data-in="${hitAt}" data-fx="fade" style="position:absolute;inset:0;background:var(--red);color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center">段落 ${i + 1}</span>` : ''}</div>`).join('')}</div>`;

    window.VIDEO = {
        title: '中階班模組 2　脈絡與知識庫：讓系統拿到對的資料',
        head: '中階班模組 2　第 2 週',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">中階班模組 2　脈絡與知識庫</p>
                    <h1>它答錯的時候，<br>讀到的是什麼？</h1>
                    ${weeks(2)}`,
                cues: [
                    { say: '內部手冊問答上線了。有時候，它很肯定地給出錯的答案。' },
                    { say: '原因常常出在它讀到的資料。' }
                ]
            },
            {
                html: `
                    <h2>它沒有每次都讀完全部</h2>
                    <div class="cols wide-right" style="align-items:center;gap:80px">
                        <div class="paper" data-in="0" style="height:430px"><span class="tag">內部手冊與公告</span><p class="big" style="font-size:70px">140 份</p><p class="muted">有版本日期，也有舊版</p></div>
                        <div>${chunks('1')}<p data-in="2" style="margin-top:30px">每一段分開存放</p></div>
                    </div>`,
                cues: [
                    { say: '單位的手冊和公告，有一百四十份。' },
                    { say: '放進知識庫之後，系統先把文件切成段落。' },
                    { say: '每一段分開存放。' },
                    { say: '切法不同，之後它能看到的內容就不一樣。' }
                ]
            },
            {
                html: `
                    <h2>先找段落，再根據段落回答</h2>
                    <div class="say" data-in="0" style="justify-self:start"><b>同仁</b>支援防疫的加班，補休期限是多久？</div>
                    <div class="cols" style="align-items:center;gap:80px">
                        ${chunks('0', [4, 5], '1')}
                        <div style="display:grid;gap:36px">
                            <p data-in="1"><span class="chip red">找出最相近的幾段</span></p>
                            <p data-in="2" class="big" style="font-size:56px">只根據這幾段回答</p>
                            <p data-in="3" class="muted">其他段落寫了什麼，這一題用不到</p>
                        </div>
                    </div>`,
                cues: [
                    { who: '同事', label: '同仁', say: '支援防疫的加班，補休期限是多久？' },
                    { say: '系統收到問題，先找出最相近的幾段。' },
                    { say: '再請 AI 根據這幾段回答。' },
                    { say: '沒有被找出來的內容，它這一次看不到。' }
                ]
            },
            {
                html: `
                    <h2>回答照著段落寫，卻少了一半</h2>
                    <div class="cols stretch">
                        <div class="paper" data-in="0" style="font-size:44px"><span class="tag">文件原文　自編例子</span>
                            <p>加班補休應於<span data-hl="0+1">六個月內</span>休畢。</p>
                            <p data-in="2"><span data-hl="2+0.5">但支援疫情應變者，得延長至一年。</span></p></div>
                        <div class="paper" data-in="1" style="font-size:44px"><span class="tag ai">問答助理的回答</span>
                            <p>加班補休要在<span class="bad" data-hl="3">六個月內</span>休完。</p><p class="muted" style="font-size:32px">出處：差勤規定</p></div>
                    </div>
                    <p data-in="3+0.6" class="big" style="font-size:52px">語氣肯定，出處也對，支援疫情的人卻被誤導</p>`,
                cues: [
                    { say: '看一個例子。原文第一句說，補休要在六個月內休完。' },
                    { say: '問答助理也這樣回答，還附上出處。' },
                    { say: '可是後面有一句但書，支援疫情的人可以延長到一年。' },
                    { say: '但書分在另一段，沒有被找到。' }
                ]
            },
            {
                html: `
                    <h2>答錯時，依順序查三件事</h2>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="1" style="min-height:420px"><p class="big" style="font-size:60px;color:var(--teal)">一　文件</p><p>文件裡到底有沒有答案</p><p data-in="2" style="margin-top:30px"><span class="chip">沒有，先處理文件</span></p></div>
                        <div class="panel" data-in="3"><p class="big" style="font-size:60px;color:var(--teal)">二　段落</p><p>取回的段落裡有沒有那一句</p><p data-in="4" style="margin-top:30px"><span class="chip">沒有，看怎麼放、怎麼找</span></p></div>
                        <div class="panel" data-in="5"><p class="big" style="font-size:60px;color:var(--teal)">三　回答</p><p>段落對了，回答有沒有讀對</p><p data-in="6" style="margin-top:30px"><span class="chip">這時才看指示和模型</span></p></div>
                    </div>`,
                cues: [
                    { say: '所以答錯時，有一個固定的查法。' },
                    { say: '第一，文件裡到底有沒有答案。' },
                    { say: '如果沒有，換再好的模型也查不出來。' },
                    { say: '第二，打開取回的段落，看那一句在不在裡面。' },
                    { say: '不在，就回頭看文件是怎麼放、怎麼找的。' },
                    { say: '第三，段落對了，回答卻和它不一致。' },
                    { say: '到這一步，才輪到改指示或換模型。' }
                ]
            },
            {
                html: `
                    <h2>放進知識庫之前，先問五件事</h2>
                    <ol class="steps">
                        <li data-in="0"><span>舊版的文件怎麼處理？</span></li>
                        <li data-in="1"><span>每一段看得出來自哪一份、給誰用嗎？</span></li>
                        <li data-in="2"><span>表格和但書還完整嗎？</span></li>
                        <li data-in="3"><span>不同權限的人，查到的內容一樣嗎？</span></li>
                        <li data-in="4"><span>文件改版時，誰負責換新？</span></li>
                    </ol>`,
                cues: [
                    { say: '放文件之前，先想清楚舊版要怎麼處理。' },
                    { say: '單獨看一段，認得出它來自哪一份、給誰用嗎？' },
                    { say: '表格和但書有沒有被切開？' },
                    { say: '原本限閱的內容，放進來以後誰查得到？' },
                    { say: '文件改版時，由誰負責換新？' }
                ]
            },
            {
                html: `
                    <h2>留一組固定問題，改一次問一次</h2>
                    <table>
                        <tr><th style="width:50%">固定問題　自編例子</th><th>改設定前</th><th>改設定後</th></tr>
                        <tr data-in="0"><td>補休期限有沒有例外？</td><td data-in="1">　</td><td data-in="2">　</td></tr>
                        <tr data-in="0+0.5"><td>國內出差旅費多久內報支？</td><td data-in="1">　</td><td data-in="2">　</td></tr>
                        <tr data-in="0+1"><td>手冊沒寫的事，它怎麼回答？</td><td data-in="1">　</td><td data-in="2">　</td></tr>
                    </table>
                    <p class="big" data-in="3" style="font-size:52px">換設定、換文件、換模型，都重問一次</p>`,
                cues: [
                    { say: '另外留一組固定的問題，包含手冊沒有寫的事。' },
                    { say: '改之前問一次，記下找到的段落和回答。' },
                    { say: '改之後再問一次，看有沒有原本對的變成錯的。' },
                    { say: '換設定、換文件或換模型，都照做。' }
                ]
            },
            {
                html: `
                    <h2>共用指示：每一件都照它處理</h2>
                    <div class="cols wide-right" style="align-items:center;gap:80px">
                        <div style="display:grid;gap:26px">
                            <div class="say" data-in="0"><b>個人使用</b>不對，我再補一句。</div>
                            <p class="muted" data-in="1">團隊流程沒有這一步</p>
                        </div>
                        <div>
                            <div class="paper" data-in="2"><span class="tag">同一份指示</span><p>套用在每週的 60 件來件</p></div>
                            <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:12px;margin-top:30px">${Array.from({ length: 60 }, (_, i) => `<i data-in="2+${(0.4 + i * 0.02).toFixed(2)}" data-fx="fade" style="display:block;height:44px;background:var(--teal)"></i>`).join('')}</div>
                        </div>
                    </div>`,
                cues: [
                    { say: '第二件事是指示。自己用的時候，結果不對，你會再補一句。' },
                    { say: '團隊流程沒有這個機會。' },
                    { say: '六十件來件，用的是同一份指示。' },
                    { say: '寫得不清楚的地方，會在很多件上重複出現。' }
                ]
            },
            {
                html: `
                    <h2>沒寫到的狀況，它自己決定</h2>
                    <div class="paper" data-in="0" style="font-size:42px"><span class="tag">來件　自編例子</span>
                        <p>本所 5 月衛教場次，<span data-hl="1">更正上次回報</span>。</p>
                        <p>出席<span data-hl="2">約二十人</span>。</p></div>
                    <div class="cols">
                        <p data-in="1+0.5"><span class="chip red">要取代舊的，還是另外算一場？</span></p>
                        <p data-in="2+0.5"><span class="chip red">填二十，還是標待確認？</span></p>
                    </div>
                    <p data-in="3" class="big" style="font-size:52px">寫指示時就要想好</p>`,
                cues: [
                    { say: '例如衛生所寄來一封更正信。' },
                    { say: '它要取代舊的那一筆，還是另外算一場？' },
                    { say: '人數寫約二十，要填二十，還是標出來等人確認？' },
                    { say: '這些事沒寫在指示裡，就由 AI 自己決定。' }
                ]
            },
            {
                html: `
                    <h2>指示、範例、知識，分開放</h2>
                    <table>
                        <tr><th style="width:38%">內容</th><th style="width:34%">放在哪裡</th><th>多久改一次</th></tr>
                        <tr data-in="1"><td>角色、步驟、停下來的條件</td><td><b>共用指示</b></td><td>規則改變時</td></tr>
                        <tr data-in="2"><td>好的與不好的實例</td><td><b>指示的附件</b></td><td>出現新錯誤類型時</td></tr>
                        <tr data-in="3"><td>手冊、公告、表單</td><td><b>知識庫</b></td><td>文件改版當天</td></tr>
                        <tr data-in="4"><td>這一次的來件</td><td><b>執行時提供</b></td><td>每次</td></tr>
                    </table>`,
                cues: [
                    { say: '東西要分開放，因為更新的時機不同。' },
                    { say: '角色、步驟和停下來的條件，寫在共用指示。' },
                    { say: '幾個做得好和不好的實例，附在指示後面。' },
                    { say: '手冊和公告放知識庫，改版當天就換。' },
                    { say: '這一次的來件，執行的時候才給。' },
                    { say: '同一條規定抄在兩個地方，改版時容易只改到一邊。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>接下來換你</h2>
                    <ol class="steps">
                        <li data-in="0+0.5"><span>調整知識庫設定，重跑六個問題</span></li>
                        <li data-in="1"><span>增減共用指示，看輸出哪裡改變</span></li>
                        <li data-in="2"><span>回答三個知識庫問題</span></li>
                    </ol>
                    <p class="big" data-in="3" style="font-size:66px">每改一次，都打開找到的段落看一看</p>
                    <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
                cues: [
                    { say: '接下來換你。先調整知識庫的設定，用同樣六個問題測試。' },
                    { say: '再一段一段加上共用指示，看輸出哪裡改變。' },
                    { say: '最後回答三個知識庫問題。' },
                    { say: '結果不對時，先看它找到了什麼。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
