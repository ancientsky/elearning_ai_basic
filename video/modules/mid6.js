(() => {
    const step = (n, a, b, at) => `<div class="panel" data-in="${at}" style="padding:32px 30px"><p style="font-size:60px;font-weight:700;color:var(--red);line-height:1">${n}</p><h3 style="margin-top:12px">${a}</h3><p style="font-size:32px;line-height:1.55">${b}</p></div>`;
    const box = (a, b, at) => `<div class="panel" data-in="${at}" style="padding:36px 40px"><h3>${a}</h3><p>${b}</p></div>`;

    window.VIDEO = {
        title: '中階班模組 6　治理與決策：監測、應變與去留',
        head: '中階班模組 6　6/14 至 6/25',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">中階班模組 6　治理與決策</p>
                    <h1>監測、應變，<br>然後決定去留</h1>
                    ${weeks(7, 8)}`,
                cues: [{ say: '試辦最後兩週。六月二十五日，你要向副署長提出建議。' }]
            },
            {
                html: `
                    <h2>安靜，不代表正常</h2>
                    <div class="cols" style="align-items:center">
                        <div class="paper"><span class="tag">系統狀態</span><p><span class="chip ok">今天執行完成</span></p><p><span class="chip ok">沒有錯誤訊息</span></p><p><span class="chip ok">沒有人抱怨</span></p></div>
                        <div style="display:grid;gap:30px">
                            <p class="big" data-in="1" style="font-size:64px">一切都很好？</p>
                            <p class="big" data-in="2" style="font-size:64px">還是<span class="red">沒有人在看？</span></p>
                        </div>
                    </div>`,
                cues: [
                    { say: '系統每天都在跑，也沒有人抱怨。' },
                    { say: '這可能是好消息。' },
                    { say: '也可能只是沒有人在看。' }
                ]
            },
            {
                html: `
                    <h2>通過測試之後，三樣東西會變</h2>
                    <p class="sub" data-in="0">上線時做過測試，結果合格</p>
                    <div class="cols c3 stretch">
                        ${box('模型', '供應商更新版本，行為可能不同', '1')}
                        ${box('來件', '新的格式、新的單位、新的寫法', '2')}
                        ${box('看的人', '看久了會習慣', '3')}
                    </div>
                    <p class="big" data-in="4" style="font-size:64px">上線那天的結果，只代表那一天</p>`,
                cues: [
                    { say: '上線那天通過測試，不代表今天還是一樣。' },
                    { say: '模型會更新。' },
                    { say: '寄來的東西會改變。' },
                    { say: '看的人也會習慣。' },
                    { say: '所以要持續看著，拿現在的結果和當初比。' }
                ]
            },
            {
                html: `
                    <h2>每週看四個指標，搭配著看</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:42%">指標</th><th>搭配什麼一起看</th></tr>
                        <tr data-in="1"><td><b>人工改動的比例</b></td><td>獨立抽查的錯誤數</td></tr>
                        <tr data-in="1+1.4"><td><b>每件覆核的時間</b></td><td>一次要看幾件</td></tr>
                        <tr data-in="2"><td><b>低信心轉人工的比例</b></td><td>來件的來源與格式</td></tr>
                        <tr data-in="2+1.4"><td><b>獨立抽查的錯誤</b></td><td>模型、指示、文件的更新時間</td></tr>
                    </table>`,
                cues: [
                    { say: '監測不需要很多數字，但不能只看其中一個。' },
                    { say: '人改了多少、看了多久，要和另外抽查的結果放在一起。' },
                    { say: '轉人工的比例和抽查的錯誤，要對照來件和更新時間。' },
                    { say: '每個禮拜固定看同一張表，由固定的人看。請假的時候，也要有人代理。' }
                ]
            },
            {
                html: `
                    <h2>抽查，要和日常覆核分開</h2>
                    <div style="display:grid;grid-template-columns:1fr 90px 1fr 90px 1fr;gap:18px;align-items:center">
                        <div class="panel" data-in="0" style="min-height:250px"><h3>抽件</h3><p>固定件數、固定頻率</p></div><p data-in="1" data-fx="fade" style="font-size:60px">→</p>
                        <div class="panel" data-in="1" style="min-height:250px"><h3>另一人核對</h3><p>對照原始來件，不看先前的覆核結果</p></div><p data-in="2" data-fx="fade" style="font-size:60px">→</p>
                        <div class="panel" data-in="2" style="min-height:250px;background:var(--mist)"><h3>記下來</h3><p>日期、錯在哪裡、當時的版本</p></div>
                    </div>
                    <p class="big" data-in="3" style="font-size:60px">上線前先量好基準，才看得出變化</p>`,
                cues: [
                    { say: '抽查是另外做的一件事。固定件數，固定頻率。' },
                    { say: '請另一位同仁對照原始來件，重新核對一次。' },
                    { say: '結果記下來，包含日期、錯在哪裡，還有當時的版本。' },
                    { say: '上線之前先量好平常的數字，之後才看得出有沒有變。' }
                ]
            },
            {
                html: `
                    <h2>出事的第一個小時</h2>
                    <p class="sub" data-in="0">先想好順序，不要到時候才討論</p>
                    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:28px;align-items:stretch">
                        ${step(1, '止住', '關掉出問題的功能', '1')}${step(2, '通報', '涉及個資或資安，通知窗口', '2')}${step(3, '保存', '紀錄、版本、畫面先留下', '3')}${step(4, '說明', '發生什麼、怎麼處理、何時更新', '4')}
                    </div>`,
                cues: [
                    { say: '出事的時候，第一個小時照這個順序。' },
                    { say: '先止住。關掉出問題的功能，不一定要全部關掉。' },
                    { say: '再通報。要不要告知當事人，由窗口依法判斷。' },
                    { say: '修正之前，先把紀錄和畫面留下來。' },
                    { say: '然後告訴受影響的單位，現在怎麼處理。' }
                ]
            },
            {
                html: `
                    <h2>事後檢討：寫流程</h2>
                    <div class="cols">
                        <div class="paper"><span class="tag ai">寫法一</span><p>承辦人<span class="bad" data-hl="1">未注意</span>文件版本。</p><p>改善：請同仁加強注意。</p></div>
                        <div class="paper" data-in="2"><span class="tag">寫法二</span><p>新舊版同一個資料夾，發布前<span class="good" data-hl="2+1">沒有版本核對</span>這一步。</p><p>改善：舊版移出，清單加版本欄。</p></div>
                    </div>
                    <p data-in="3">改善事項寫上<span data-hl="3+0.5">負責單位與日期</span></p>`,
                cues: [
                    { say: '事後檢討要問，流程哪裡讓這件事發生。' },
                    { say: '寫成某人沒注意，下一次還是會發生。' },
                    { say: '寫出缺了哪一步，才知道要改什麼。' },
                    { say: '每一項改善，都寫上誰負責、什麼時候完成。' },
                    { say: '同仁願意說出差一點出錯的事，下一次才攔得住。' }
                ]
            },
            {
                html: `
                    <h2>帳目要寫完整</h2>
                    <table style="font-size:40px">
                        <tr><th>每月研習報名彙整（示範）</th><th>試辦前</th><th>試辦後</th><th>由誰負擔</th></tr>
                        <tr data-in="1"><td>整理與覆核</td><td>6 小時</td><td>2 小時</td><td>承辦同仁</td></tr>
                        <tr data-in="2"><td>系統維護</td><td>無</td><td>1 小時</td><td>資訊單位</td></tr>
                        <tr data-in="2+1.4"><td>抽查與更新測試集</td><td>無</td><td>0.5 小時</td><td>承辦同仁</td></tr>
                        <tr data-in="3"><td><b>合計</b></td><td><b>6 小時</b></td><td><b>3.5 小時</b></td><td><b>淨省 2.5 小時</b></td></tr>
                    </table>`,
                cues: [
                    { say: '決定去留之前，成本要算完整。舉一個每月彙整的例子。' },
                    { say: '整理和覆核的時間變少了。' },
                    { say: '但多了系統維護，還有抽查和更新測試集。' },
                    { say: '全部加進去，再寫清楚每一項由誰負擔。' },
                    { say: '落在別的單位的時數，要先問過對方，才算數。' }
                ]
            },
            {
                html: `
                    <h2>試辦留下的東西</h2>
                    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:28px;align-items:stretch">
                        ${box('基準', '原本花多少時間、錯多少', '0+0.6')}${box('測試集', '它在哪裡會錯', '0+1.2')}${box('權限表', '誰能做什麼，哪一步要人看', '0+1.8')}${box('紀錄', '做過什麼、改過什麼', '0+2.4')}
                    </div>
                    <div class="paper" data-in="1"><span class="tag">人工智慧基本法，2026 年 1 月 14 日公布施行</span><p>政府使用 AI，要<span data-hl="2">評估風險</span>，並訂定<span data-hl="2+1.2">使用規範或內控機制</span></p></div>`,
                cues: [
                    { say: '基準、測試集、權限表和紀錄，系統換了也用得上。' },
                    { say: '人工智慧基本法在 2026 年 1 月公布施行。' },
                    { say: '政府使用 AI，要評估風險，訂定使用規範或內控機制。這幾樣就是具體內容。' }
                ]
            },
            {
                html: `
                    <h2>寫成一頁，主管才能決定</h2>
                    <div class="paper" style="padding:30px 52px"><span class="tag">AI 試辦提案</span>
                        <table style="font-size:40px">
                            <tr data-in="0+0.6"><td style="width:30%;padding:16px 0"><b>工作與頻率</b></td><td style="padding:16px 0">做哪一件事，多久做一次</td></tr>
                            <tr data-in="1"><td style="padding:16px 0"><b>基準與成功條件</b></td><td style="padding:16px 0">現在的狀況，做到什麼程度算成功</td></tr>
                            <tr data-in="2"><td style="padding:16px 0"><b>停止條件</b></td><td style="padding:16px 0">看到什麼就停下來</td></tr>
                            <tr data-in="3"><td style="padding:16px 0"><b>人的決定與更新</b></td><td style="padding:16px 0">哪一步由人決定，版本變了怎麼辦</td></tr>
                            <tr data-in="4"><td style="padding:16px 0;border:0"><b>負責人</b></td><td style="padding:16px 0;border:0">上線後誰接手</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: '下一個題目換成你自己的。先寫清楚做哪一件事，多久做一次。' },
                    { say: '現在花多少時間、錯多少？做到什麼數字算成功？' },
                    { say: '什麼情況要停下來，也要事先寫好。' },
                    { say: '再寫哪一步一定由人決定，模型或文件更新時怎麼處理。' },
                    { say: '最後是負責人。試辦結束以後，要有人接手。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>接下來換你</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>看每天的指標，決定哪一天介入</span></li>
                        <li data-in="1"><span>用自己的工作，寫一頁試辦提案</span></li>
                        <li data-in="2"><span>走完最後四天，向副署長提出建議</span></li>
                        <li data-in="3"><span>結業評量</span></li>
                    </ol>
                    <p class="end-note" data-in="3+0.8">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
                cues: [
                    { say: '接下來換你。先看每天的指標，決定要不要介入。' },
                    { say: '再用自己單位的工作，寫一頁試辦提案。' },
                    { say: '然後走完最後四天，給出你的建議。' },
                    { say: '最後是結業評量。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
