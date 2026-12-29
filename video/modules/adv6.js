(() => {
    const cells = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
    const depth = (name, n, b, at) => `<div style="display:grid;grid-template-columns:260px 1fr;gap:30px;align-items:center" data-in="${at}"><h3>${name}</h3><div style="display:flex;gap:28px;align-items:center"><i style="display:block;height:76px;width:${n * 66}px;background:var(--teal)"></i><b>${n} 人天</b><span class="muted" style="font-size:34px">${b}</span></div></div>`;
    const col = (head, items, at) => `<div class="panel" data-in="${at}" style="padding:30px 36px"><h3>${head}</h3>${items.map(x => `<p style="border-top:2px solid var(--line);padding:16px 0;margin-top:14px">${x}</p>`).join('')}</div>`;

    window.VIDEO = {
        title: '進階班模組 6　全署治理與決策：把有限的注意力放對地方',
        head: '進階班模組 6　11/15 至 11/26',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">進階班模組 6　全署治理與決策</p>
                    <h1>有限的注意力，<br>要放在哪裡</h1>
                    ${terms(6)}`,
                cues: [{ say: '最後兩週。你處理好了一套系統，現在要面對十套。審查的人力有限，契約也要續約。' }]
            },
            {
                html: `
                    <h2>全署盤點：交回十項</h2>
                    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:26px">
                        ${cells(10, i => `<div class="panel" data-in="0+${(0.3 + i * 0.12).toFixed(2)}" style="height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;position:relative"><h3>第 ${i + 1} 項</h3>${[2, 5, 8].includes(i) ? '<span class="chip red" data-in="1" data-fx="fade">原本不知道</span>' : ''}</div>`)}
                    </div>
                    <p class="big" data-in="2" style="font-size:60px">先謝謝願意寫出來的同仁</p>`,
                cues: [
                    { say: '第一次盤點，各組交回十項正在用的工具。' },
                    { say: '其中三項，資訊單位原本不知道。' },
                    { say: '先謝謝願意寫出來的同仁，下一次才會有人願意寫。' }
                ]
            },
            {
                html: `
                    <h2>看多深，花的人力差很多</h2>
                    <div style="display:grid;gap:40px">
                        ${depth('登記備查', 1, '知道它在那裡', '1')}${depth('簡易審查', 3, '看文件，訂規則', '1+1.0')}${depth('完整審查', 10, '實際測試', '1+2.0')}
                    </div>
                    <p class="big" data-in="2" style="font-size:60px">十項全做完整審查要 100 人天，<span class="red">只有 50</span></p>`,
                cues: [
                    { say: '盤點之後，每一套都要決定看多深。' },
                    { say: '登記備查一個人天，簡易審查三個，完整審查十個。' },
                    { say: '十項全部完整審查要一百人天，你只有五十。' },
                    { say: '全部只做登記，又等於沒有看。' }
                ]
            },
            {
                html: `
                    <h2>決定深度之前，先問清楚</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:42%">盤點表的欄位</th><th>例子：依旅客資料建議隔離天數</th></tr>
                        <tr data-in="0+0.8"><td><b>使用的人</b></td><td>檢疫承辦人</td></tr>
                        <tr data-in="1"><td><b>受影響的人</b></td><td>旅客本人</td></tr>
                        <tr data-in="2"><td><b>影響什麼</b></td><td>能不能出門、能不能工作</td></tr>
                        <tr data-in="3"><td><b>出錯時能不能知道並提出異議</b></td><td>要看有沒有告知依據與申訴管道</td></tr>
                    </table>`,
                cues: [
                    { say: '決定深度之前，先把幾件事問清楚。第一，誰在用。' },
                    { say: '再問誰受影響。用的人和受影響的人，常常不是同一群。' },
                    { say: '它會不會影響某個人的權益、健康或補助。' },
                    { say: '出錯的時候，那個人有沒有機會知道，並提出異議。' }
                ]
            },
            {
                html: `
                    <h2>用的技術相近，深度可以不同</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:44%">用途（示範）</th><th>出錯時</th><th style="width:18%">審查深度</th></tr>
                        <tr data-in="0+0.6"><td>污水採樣排班表的初稿</td><td>承辦人看得出來，當場改</td><td><span class="chip">登記備查</span></td></tr>
                        <tr data-in="1"><td>檢疫旅館異常通報分類</td><td>可能晚處理，房客不知道原因</td><td><span class="chip">簡易審查</span></td></tr>
                        <tr data-in="2"><td>建議旅客的隔離天數</td><td>影響行動與工作</td><td><span class="chip red">完整審查</span></td></tr>
                    </table>
                    <p data-in="3">看的是<span data-hl="3+0.4">用在哪裡、影響誰</span></p>`,
                cues: [
                    { say: '舉三個例子。排班表的初稿，承辦人看得出錯，登記就可以。' },
                    { say: '通報分類會決定誰先被處理，需要看一下怎麼用。' },
                    { say: '建議隔離幾天，直接影響一個人的行動和工作，要完整審查。' },
                    { say: '判斷深度，看它用在哪裡、影響誰，不看技術新不新。' }
                ]
            },
            {
                html: `
                    <h2>法規與指引</h2>
                    <div style="display:grid;gap:20px">
                        <style>.scene .paper.law { padding: 20px 36px; font-size: 34px; line-height: 1.55; } .paper.law .tag { margin-bottom: 4px; }</style>
                        <div class="paper law" data-in="0"><span class="tag">人工智慧基本法第 19 條　2026 年 1 月 14 日施行</span><p>政府使用 AI，應進行<span data-hl="1">風險評估</span>，並訂定<span data-hl="1+1.2">使用規範或內控管理機制</span></p></div>
                        <div class="paper law" data-in="2"><span class="tag">人工智慧風險分類框架　數發部 2026 年 7 月公布 1.0 版</span><p>盤點、識別、評估、應對。沒有直接替應用貼上高低標籤</p></div>
                        <div class="paper law" data-in="3"><span class="tag">雇主運用人工智慧之勞動權益保障指引　2026 年 12 月</span><p>錄取、考核等重要決定，最終宜由人判斷</p></div>
                    </div>`,
                cues: [
                    { say: '人工智慧基本法在 2026 年一月施行。' },
                    { say: '政府使用 AI，要做風險評估，訂定使用規範或內控機制。' },
                    { say: '風險分類框架沒有直接貼標籤，要各機關依用途判斷。' },
                    { say: '勞動指引提到，錄取和考核這類決定，最終宜由人判斷。' }
                ]
            },
            {
                html: `
                    <h2>契約：出事那天幫得上忙嗎</h2>
                    <div class="paper"><span class="tag">檢疫旅館送餐契約（示範）</span><p>乙方<span data-hl="1">得</span><span data-hl="1+0.3">視情況</span>調整送餐時間，<span data-hl="2">必要時</span>通知甲方，相關費用<span data-hl="3">另議</span>。</p></div>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="4"><h3>誰</h3><p>由哪一方、哪個窗口</p></div>
                        <div class="panel" data-in="4+0.6"><h3>何時</h3><p>幾天前、幾小時內</p></div>
                        <div class="panel" data-in="4+1.2"><h3>怎麼驗證</h3><p>看什麼紀錄就知道有沒有做到</p></div>
                    </div>`,
                cues: [
                    { say: '契約寫的是平常沒有人看的事，直到需要的那一天。' },
                    { say: '看到「得」和「視情況」，就停下來。', tts: '看到「德」和「視情況」，就停下來。' },
                    { say: '「必要時」由誰認定？' },
                    { say: '「另議」就是還沒談。' },
                    { say: '要寫到看得出誰做、何時做、怎麼驗證。' }
                ]
            },
            {
                html: `
                    <h2>一套系統，一頁說明書</h2>
                    <p class="sub" data-in="0">主管和值班同仁都看得懂</p>
                    <div class="cols c3 stretch">
                        ${col('它是什麼', ['系統與用途', '出錯時影響誰', '具備哪些能力'], '1')}
                        ${col('做到哪裡、怎麼停', ['自主程度', '停止方式', '降級條件'], '2')}
                        ${col('之後誰照顧', ['停機備援', '更新方式', '負責人與代理人'], '3')}
                    </div>`,
                cues: [
                    { say: '留下來的系統，每一套寫成一頁說明書。主管和值班同仁都看得懂。' },
                    { say: '先寫它做什麼，出錯時影響誰。' },
                    { say: '再寫它能做到哪裡，怎麼停下來。' },
                    { say: '最後寫之後由誰照顧，休假時誰代理。' }
                ]
            },
            {
                html: `
                    <h2>十二週下來，手上有什麼</h2>
                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:28px;align-items:stretch">
                        ${[['架構與授權表', '哪些動作它可以自己做', '0+0.6'], ['脈絡與記憶清單', '它看得到、記得什麼', '0+1.2'], ['程式測試資料', '算得對不對', '0+1.8'], ['測試題與紅隊紀錄', '它在哪裡會錯', '1'], ['應變卡與警示設定', '怎麼停、何時叫人', '1+0.6'], ['盤點表與說明書', '全署有什麼、誰照顧', '1+1.2']].map(([a, b, at]) => `<div class="panel" data-in="${at}"><h3>${a}</h3><p>${b}</p></div>`).join('')}
                    </div>
                    <p class="big" data-in="2" style="font-size:60px">模型會換，這些文件留得下來</p>`,
                cues: [
                    { say: '前面十週，你已經累積了授權表、記憶清單和程式的測試資料。' },
                    { say: '還有測試題、應變卡，加上這次的盤點表和說明書。' },
                    { say: '模型和廠商以後會換，這些文件可以繼續用。被問到為什麼能啟用，就拿它們出來回答。' }
                ]
            },
            {
                html: `
                    <h2>啟用前的最後五天</h2>
                    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:22px">
                        ${['11/22', '11/23', '11/24', '11/25', '11/26'].map((d, i) => `<div class="panel" data-in="0+${(0.3 + i * 0.25).toFixed(2)}" style="text-align:center;padding:30px 10px;${i === 4 ? 'background:var(--mist)' : ''}"><h3>${d}</h3><p>${i === 4 ? '啟用審議' : '一個決定'}</p></div>`).join('')}
                    </div>
                    <div style="display:grid;gap:26px">
                        <div class="meter" data-in="1"><span>民眾與資料安全</span><div class="track"><div class="fill" style="--v:60"></div></div><b></b></div>
                        <div class="meter" data-in="1+0.5"><span>各方信任</span><div class="track"><div class="fill" style="--v:55"></div></div><b></b></div>
                        <div class="meter" data-in="1+1.0"><span>長期維持的能力</span><div class="track"><div class="fill" style="--v:50"></div></div><b></b></div>
                    </div>
                    <p data-in="2">十二月一日能不能全天候運作，週五要有建議</p>`,
                cues: [
                    { say: '啟用之前還有五天，每天都有事情找上門。' },
                    { say: '你的每個決定，會影響安全、信任，和長期維持的能力。' },
                    { say: '到了週五，你要向副署長提出建議：訊號台能不能在流感季全天候運作，手上的證據是什麼。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>接下來換你</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>分配 50 個人天，審閱六條契約</span></li>
                        <li data-in="1"><span>寫你自己系統的說明書</span></li>
                        <li data-in="2"><span>走完最後五天，提出建議</span></li>
                        <li data-in="3"><span>結業評量</span></li>
                    </ol>
                    <p class="end-note" data-in="3+0.8">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
                cues: [
                    { say: '接下來換你。先分配審查人力，再審閱契約。' },
                    { say: '再挑一套單位裡正在用或準備要用的系統，寫一頁說明書。' },
                    { say: '然後走完最後五天，提出你的建議。' },
                    { say: '最後是結業評量。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
