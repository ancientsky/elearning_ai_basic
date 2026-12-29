window.VIDEO = {
    title: '中階班模組 1　選題與基準：先決定什麼值得做',
    head: '中階班模組 1　第 1 週',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">中階班模組 1　選題與基準</p>
                <h1>八週試辦，<br>第一週先決定什麼？</h1>
                ${weeks(1)}`,
            cues: [
                { say: '你帶了一年 AI 工具。組長要你把經驗變成團隊的流程。' },
                { say: '手上有一位資訊窗口、兩位承辦同仁，還有八週。' },
                { say: '第一週要決定做哪一題，以及怎樣才算成功。' }
            ]
        },
        {
            html: `
                <h2>從一份產出，到每週六十份</h2>
                <div class="cols wide-right" style="align-items:center;gap:90px">
                    <div class="paper" data-in="0" style="height:430px"><span class="tag">基礎班</span><p class="big" style="font-size:58px">這一份<br>能不能用？</p></div>
                    <div>
                        <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:14px">
                            ${Array.from({ length: 60 }, (_, i) => `<i data-in="1+${(i * 0.02).toFixed(2)}" data-fx="fade" style="display:block;height:58px;background:var(--teal)"></i>`).join('')}
                        </div>
                        <p class="big" data-in="2" style="font-size:54px;margin-top:40px">由不同人經手，能不能<span class="red">持續可靠</span>？</p>
                    </div>
                </div>`,
            cues: [
                { say: '基礎班問的是，手上這一份產出能不能用。' },
                { say: '中階班面對的是每週六十份，而且由不同的人經手。' },
                { say: '問題變成，這套做法能不能持續可靠。' }
            ]
        },
        {
            html: `
                <h2>八週怎麼走</h2>
                <table>
                    <tr><th style="width:30%">時間</th><th>要做的事</th></tr>
                    <tr data-in="0"><td><b class="red">第 1 週</b></td><td><b>選題與基準</b></td></tr>
                    <tr data-in="1"><td>第 2 至 3 週</td><td>整理資料與指示，做測試</td></tr>
                    <tr data-in="2"><td>第 4 至 6 週</td><td>接上流程，處理對外服務</td></tr>
                    <tr data-in="3"><td>第 7 至 8 週</td><td>監測，決定要不要繼續</td></tr>
                </table>`,
            cues: [
                { say: '八週裡，第一週只做兩件事：選題目，量現況。' },
                { say: '接下來兩週整理資料和指示，再用測試檢查。' },
                { say: '然後把它接進工作流程，也處理對外服務的問題。' },
                { say: '最後兩週持續監測，並決定這件事要不要做下去。' }
            ]
        },
        {
            html: `
                <h2>第一個決定：題目</h2>
                <table>
                    <tr><th style="width:40%">先問</th><th>要看的是</th></tr>
                    <tr data-in="0+1.5"><td><b>多久做一次？</b></td><td>試辦期間碰得到幾次</td></tr>
                    <tr data-in="1"><td><b>有答案可以比嗎？</b></td><td>舊資料和人工整理的結果還在不在</td></tr>
                    <tr data-in="2"><td><b>出錯時誰會看到？</b></td><td>下一個經手的人能不能對照原件</td></tr>
                    <tr data-in="3"><td><b>來得及改嗎？</b></td><td>發現時，東西送出去了沒有</td></tr>
                </table>`,
            cues: [
                { say: '題目選錯，後面做得再好也說不出成效。先看做的次數。' },
                { say: '再看有沒有答案可以比，例如留下來的舊資料。' },
                { say: '出錯的時候，有沒有人看得出來。' },
                { say: '最後是看出來以後，還來不來得及改。' }
            ]
        },
        {
            html: `
                <h2>拿一件工作走一遍</h2>
                <div class="cols wide-right" style="gap:70px">
                    <div class="paper" data-in="0"><span class="tag">自編例子</span><p class="big" style="font-size:54px">衛教場次<br>回報彙整</p><p class="muted" style="font-size:32px">各衛生所寄來，格式不一</p></div>
                    <div style="display:grid;gap:30px">
                        <p data-in="1"><span class="chip">次數</span>　每週都有新的回報</p>
                        <p data-in="2"><span class="chip">答案</span>　去年的來件和彙整表都留著</p>
                        <p data-in="3"><span class="chip">看得到</span>　承辦人打開原件就能對</p>
                        <p data-in="4"><span class="chip">來得及</span>　內部彙整表，月底才送出</p>
                    </div>
                </div>`,
            cues: [
                { say: '舉一個例子：各衛生所寄來的衛教場次回報。' },
                { say: '它每週都有。' },
                { say: '去年的來件和彙整表都還留著。' },
                { say: '填錯了，打開原件就能對。' },
                { say: '而且月底才送出，中間有時間修正。' },
                { say: '四題裡有答不上來的，就先想辦法補，或換一題。' }
            ]
        },
        {
            html: `
                <h2>量基準：現在到底花多久？</h2>
                <div class="cols" style="gap:80px;align-items:center">
                    <div style="display:grid;gap:30px">
                        <div class="say" data-in="0"><b>同事</b>大概三小時吧，每週都差不多。</div>
                        <p class="big" data-in="1" style="font-size:58px">這是印象。<br>紀錄要另外做。</p>
                    </div>
                    <table>
                        <tr><th style="width:62%">按步驟記一週</th><th>分鐘</th></tr>
                        <tr data-in="2"><td>收件開檔</td><td class="muted">　</td></tr>
                        <tr data-in="2+0.5"><td>讀內容填表</td><td class="muted">　</td></tr>
                        <tr data-in="2+1"><td>打電話補資料</td><td class="muted">　</td></tr>
                        <tr data-in="2+1.5"><td>核對</td><td class="muted">　</td></tr>
                    </table>
                </div>`,
            cues: [
                { who: '同事', label: '同事', say: '大概三小時吧，每週都差不多。' },
                { say: '這是大家的說法。實際是多少，要量了才知道。' },
                { say: '請經手的人按步驟記一週，從收件到核對。' }
            ]
        },
        {
            html: `
                <h2>紀錄表要好填</h2>
                <div class="cols c3 stretch">
                    <div class="panel" data-in="0" style="min-height:360px"><p class="big" style="color:var(--teal)">15 秒</p><p>每處理一件，填寫只花這麼久</p></div>
                    <div class="panel" data-in="1"><p class="big" style="color:var(--teal);font-size:64px">等待｜動手</p><p>兩種時間分開記</p></div>
                    <div class="panel" data-in="2"><p class="big" style="color:var(--teal);font-size:64px">為什麼久</p><p>留一欄寫特別花時間的原因</p></div>
                </div>
                <p data-in="3" class="big" style="font-size:52px">資料只用來評估流程，表上要寫清楚</p>`,
            cues: [
                { say: '表格要簡單，一件大約十五秒就填完。' },
                { say: '等待的時間和實際動手的時間分開記。' },
                { say: '另外留一欄，寫這件為什麼特別久。' },
                { say: '並且說明資料只用來評估流程，和考核無關。' }
            ]
        },
        {
            html: `
                <h2>記完一週，看每一段有多長</h2>
                <p class="sub" data-in="0">衛教場次回報彙整　自編例子，單位為分鐘</p>
                <div style="display:grid;gap:34px">
                    <div class="meter" data-in="0+0.5"><span>收件開檔</span><div class="track"><div class="fill" style="--v:25"></div></div><b>40</b></div>
                    <div class="meter" data-in="1"><span>讀內容填表</span><div class="track"><div class="fill" style="--v:88"></div></div><b>140</b></div>
                    <div class="meter" data-in="2"><span>打電話補資料</span><div class="track"><div class="fill red" style="--v:56"></div></div><b>90</b></div>
                    <div class="meter" data-in="0+1"><span>核對</span><div class="track"><div class="fill" style="--v:38"></div></div><b>60</b></div>
                </div>
                <p class="big" data-in="3" style="font-size:52px">先看清楚每一段，再決定 AI 放在哪裡</p>`,
            cues: [
                { say: '記完一週，把每個步驟的時間加起來。' },
                { say: '這個例子裡，讀內容和填表花了一百四十分鐘。' },
                { say: '打電話補資料九十分鐘。就算換了工具，電話還是要有人打。' },
                { say: '看清楚每一段，才知道 AI 能幫上哪一步。' }
            ]
        },
        {
            html: `
                <h2>停止條件怎麼寫</h2>
                <div class="paper" style="font-size:44px;line-height:1.8"><span class="tag">衛教場次回報彙整　停止條件</span>
                    <p data-in="1"><b>【哪一種錯】</b>有一場的回報<span data-hl="1+0.6">沒有進總表</span></p>
                    <p data-in="2"><b>【多嚴重】</b>一場就算，而且覆核也沒發現</p>
                    <p data-in="3"><b>【誰來看】</b>覆核同仁，<span data-hl="3+0.6">每週對件數</span></p>
                    <p data-in="4"><b>【做什麼】</b>當週暫停，改回人工</p>
                </div>`,
            cues: [
                { say: '試辦也要寫下什麼情況要停。先寫下來，再開始。' },
                { say: '寫出是哪一種錯，例如有一場回報沒有進總表。' },
                { say: '寫出多嚴重才算。' },
                { say: '指定誰來看、多久看一次。' },
                { say: '最後寫清楚，發生的時候要做什麼。' },
                { say: '照著這幾行，換一位同仁接手，也知道何時該停。' }
            ]
        },
        {
            html: `
                <h2>成功條件也寫成看得出結果的句子</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="0" style="min-height:330px"><h3>一句願景</h3><p class="big" style="font-size:58px;margin-top:30px">「提升彙整效率」</p><p class="muted" data-in="1">八週後，各人解讀不同</p></div>
                    <div class="paper" data-in="2"><span class="tag">可以檢查的寫法</span><p>指標：每週人工時間</p><p>門檻：降到 ＿＿ 小時以下</p><p>誰看：試辦負責人，每週五</p></div>
                </div>`,
            cues: [
                { say: '成功條件也一樣。只寫提升效率，' },
                { say: '八週後每個人的解讀都不同。' },
                { say: '要寫出看哪個指標、到多少、由誰在什麼時候看。' },
                { say: '讓任何人拿到紀錄，都能判斷有沒有做到。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>接下來換你</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>八個提案，二十個人天，挑要試辦的項目</span></li>
                    <li data-in="1"><span>判斷五句關於基準與條件的話</span></li>
                    <li data-in="2"><span>回答三個選題問題</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:66px">選好之後，看八週後發生什麼事</p>
                <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
            cues: [
                { say: '接下來換你。八個提案、二十個人天，挑出要試辦的項目。' },
                { say: '再判斷幾句關於基準和條件的話，並標出你有多確定。' },
                { say: '最後是三個選題問題。' },
                { say: '每個選擇，都會看到它帶來的後果。' }
            ],
            hold: 1.8
        }
    ]
};
