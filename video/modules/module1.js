window.VIDEO = {
    title: '模組 1　認識生成式 AI：能力、錯誤與界線',
    head: '模組 1　10/19（一）下午',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">模組 1　認識生成式 AI</p>
                <h1>讀起來很順的稿子，<br>哪裡會出錯？</h1>
                ${days('10/19')}`,
            cues: [{ say: '這是你值勤的第一個下午。待會你會拿到兩份東西，都和 AI 有關，也都不能照單全收。' }]
        },
        {
            html: `
                <div class="cols wide-right" style="align-items:center">
                    <p class="huge red">17:20</p>
                    <div style="display:grid;gap:28px">
                        <div class="say" data-in="1"><b>組長</b>新聞稿五點半要發。AI 已經擬好了，你看過就送。</div>
                        <p class="big" data-in="2">「看過」是什麼意思？</p>
                    </div>
                </div>`,
            cues: [
                { say: '下午五點二十分，組長從走廊探頭進來。' },
                { who: '組長', say: '新聞稿五點半要發。AI 已經擬好了，你看過就送。' },
                { say: '問題來了。「看過」，到底是要看什麼？' }
            ]
        },
        {
            html: `
                <h2>先更新你對它的印象</h2>
                <table>
                    <tr><th style="width:44%">2023 年的說法</th><th>現在</th></tr>
                    <tr data-in="1"><td><span data-strike="1+0.6">不知道最近的事</span></td><td>多半會自己上網查，但要確認這次有沒有查</td></tr>
                    <tr data-in="2"><td><span data-strike="2+0.6">不會算數</span></td><td>會寫程式來算，附上程式碼就能驗算</td></tr>
                    <tr data-in="3"><td><span data-strike="3+0.6">錯得很明顯</span></td><td>錯得更少，也更像真的</td></tr>
                </table>`,
            cues: [
                { say: '如果你對 AI 的印象停在 2023 年，有幾件事已經不一樣了。' },
                { say: '它多半會自己上網查資料。你要確認的，是它這次有沒有查。' },
                { say: '它會寫程式來計算。請它附上程式碼，你就能驗算。' },
                { say: '它也比以前少犯錯。但剩下的錯，更難用感覺察覺。' }
            ]
        },
        {
            html: `
                <h2>它不是在查資料，是在選下一個詞</h2>
                <p class="big">諾羅病毒的潛伏期約為 <span style="border-bottom:6px solid var(--red);padding:0 40px"><span data-in="2" data-fx="fade">24 至 48 小時</span></span></p>
                <div style="display:grid;gap:20px;max-width:1450px">
                    <div class="meter" data-in="1"><span>24 至 48 小時</span><div class="track"><div class="fill" data-in="1" style="--v:57"></div></div><b>57%</b></div>
                    <div class="meter" data-in="1+0.2"><span>12 至 48 小時</span><div class="track"><div class="fill" data-in="1+0.2" style="--v:32"></div></div><b>32%</b></div>
                    <div class="meter" data-in="1+0.4"><span>其他說法</span><div class="track"><div class="fill" data-in="1+0.4" style="--v:11"></div></div><b>11%</b></div>
                </div>
                <p class="small muted">機率為教學示意</p>`,
            cues: [
                { say: '要知道看哪裡，先看它怎麼寫出這些字。' },
                { say: '它每次寫一小段，依據是「接下來最可能出現什麼」。' },
                { say: '題目很常見的時候，最可能的說法通常就是對的，所以它很好用。' }
            ]
        },
        {
            html: `
                <h2>沒有資料的時候，它還是會選一個</h2>
                <p class="big">青嶼縣目前有 <span style="border-bottom:6px solid var(--red);padding:0 40px"><span class="red" data-in="1" data-fx="fade">128</span></span> 名個案</p>
                <div class="cols">
                    <div class="panel" data-in="2"><h3>考試時亂猜</h3>猜對得分，留白零分</div>
                    <div class="panel" data-in="3"><h3>它學到的事</h3>不確定，也先給個答案</div>
                </div>`,
            cues: [
                { say: '換一個它不可能知道的問題呢？' },
                { say: '它還是會填上一個數字，語氣和答對的時候一模一樣。' },
                { say: 'OpenAI 在 2025 年的研究指出，模型的評分方式很像考試：猜對有分，承認不知道，就是零分。' },
                { say: '所以它學會了：不確定的時候，也先給個答案。' }
            ]
        },
        {
            cls: 'top',
            html: `
                <h2>查核只問一件事：這句話在來源的哪一行？</h2>
                <div class="cols">
                    <div class="paper"><span class="tag">承辦人給的資料</span>
                        <p>衛教講座 9/12 舉行</p><p><span data-hl="2">報名 120 人，實到 86 人</span></p><p>滿意度問卷尚未回收</p></div>
                    <div class="paper"><span class="tag ai">AI 寫的成果報告</span>
                        <p>講座於 9 月 12 日舉行，</p><p><span class="bad" data-hl="2+0.5">共有 120 人參加，</span></p><p><span class="bad" data-hl="3">現場反應熱烈，滿意度高。</span></p></div>
                </div>
                <div class="cols">
                    <p data-in="2+0.8"><span class="chip red">說過頭</span>　報名不等於參加</p>
                    <p data-in="3+0.5"><span class="chip red">查無來源</span>　問卷還沒收回來</p>
                </div>`,
            cues: [
                { say: '拿一份講座成果報告來練習。左邊是承辦人給的資料，右邊是 AI 寫的。' },
                { say: '不要問這句通不通順。要問：這句話，在來源的哪一行？' },
                { say: '120 人是報名人數，實際到場只有 86 人。' },
                { say: '「滿意度高」更麻煩。問卷根本還沒收回來，這句話沒有任何來源。' }
            ]
        },
        {
            html: `
                <h2>只有十分鐘，先查會傷人的</h2>
                <p class="sub">依後果排序，不依段落順序</p>
                <ol class="steps two" style="gap:40px">
                    <li data-in="1"><span>指名道姓、歸責的句子<small>誰是來源、誰有責任</small></span></li>
                    <li data-in="2"><span>要民眾照做的指示<small>消毒方式、隔離天數、就醫時機</small></span></li>
                    <li data-in="3"><span>數字，和它的單位<small>分子、分母、截止時間</small></span></li>
                    <li data-in="4"><span>法條、文號、文獻<small>到原系統看過才算</small></span></li>
                </ol>`,
            cues: [
                { say: '時間不夠的時候，不要從第一個字讀到最後一個字。先查錯了會傷到人的。' },
                { say: '第一，說誰要負責的句子。' },
                { say: '第二，要民眾照著做的指示。' },
                { say: '第三，數字，還有它的單位和截止時間。' },
                { say: '第四，法條、文號和文獻。語氣和錯字，留到最後。' }
            ]
        },
        {
            html: `
                <h2>拿掉姓名，還是認得出來</h2>
                <div class="paper"><span class="tag">訪談紀錄　個案 23</span><p><span data-strike="1">陳怡安</span>，<span data-hl="2">某國中老師</span>，<span class="bad" data-hl="3">上週帶隊拿到冠軍</span>。10/18 凌晨開始嘔吐。</p></div>
                <div class="cols c3" style="align-items:end">
                    <div data-in="1"><p class="huge" style="font-size:150px">63</p><p>有症狀的人</p></div>
                    <div data-in="2"><p class="huge" style="font-size:150px">8</p><p>＋「某國中老師」</p></div>
                    <div data-in="3"><p class="huge red" style="font-size:150px">1</p><p>＋「上週帶隊拿到冠軍」</p></div>
                </div>
                <p class="big" data-in="4" style="font-size:64px">個資不是一個欄位，是<span class="red">組合</span></p>`,
            cues: [
                { say: '第二份東西，是一份訪談紀錄。你想請 AI 幫忙歸納，但裡面有個人資料。' },
                { say: '把姓名拿掉就好了嗎？有症狀的，總共 63 人。' },
                { say: '加上「某國中老師」，可能只剩八個。' },
                { say: '再加上「上週帶隊拿到冠軍」，同事一看就知道是誰。' },
                { say: '所以要看的不是單一欄位，是這些線索合在一起，還剩下幾個人。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>接下來換你</h2>
                <ol class="steps">
                    <li data-in="1"><span>攔下一份十分鐘後要發的新聞稿</span></li>
                    <li data-in="2"><span>把一份訪談紀錄處理到可以交給 AI</span></li>
                </ol>
                <p class="big" data-in="3">漏掉的，之後會有人打電話來問</p>
                <p class="end-note" data-in="3+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
            cues: [
                { say: '接下來換你動手。' },
                { say: '先攔下那份新聞稿。系統不會告訴你有幾處問題。' },
                { say: '再處理訪談紀錄。拿掉太少會認得出人，拿掉太多，AI 就派不上用場。' },
                { say: '你的判斷會留下來。漏掉的地方，之後會有人打電話來問。' }
            ],
            hold: 1.8
        }
    ]
};
