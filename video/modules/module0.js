window.VIDEO = {
    title: '模組 0　學前準備：接班',
    head: '模組 0　10/19（一）早上',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">模組 0　學前準備：接班</p>
                <h1>早上八點半，你剛接班。<br>電話已經在響。</h1>
                ${days('10/19')}`,
            cues: [{ say: '星期一早上八點半，你剛接班，電話就響了。' }]
        },
        {
            html: `
                <div class="cols wide-right" style="align-items:center">
                    <div>
                        <p class="huge red" data-in="0" data-count="47">47</p>
                        <p class="big" style="font-size:54px;margin-top:22px" data-in="0+0.3">人嘔吐或腹瀉</p>
                        <p class="muted" data-in="1">812 人參加，10/17 至 10/18</p>
                    </div>
                    <div style="display:grid;gap:30px">
                        <div class="say" data-in="0" data-fx="fade"><b>青嶼縣衛生局</b>運動會辦完，今天早上已經有 47 個人嘔吐或腹瀉。</div>
                        <div class="cols">
                            <div class="panel" data-in="2"><h3>原因</h3><span class="red">還不知道</span></div>
                            <div class="panel" data-in="2+0.6"><h3>檢驗結果</h3><span class="red">還沒有</span></div>
                        </div>
                    </div>
                </div>`,
            cues: [
                { who: '來電', say: '青嶼縣衛生局。運動會辦完，今天早上已經有 47 個人嘔吐或腹瀉。', tts: '青嶼縣衛生局。運動會辦完，今天早上已經有四十七個人嘔吐或腹瀉。' },
                { say: '週末的聯合運動會，總共有 812 人參加。' },
                { say: '原因還不知道，檢驗也沒有結果。接下來五天，由你值勤。' }
            ]
        },
        {
            html: `
                <h2>這門課，就是這五天</h2>
                <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:20px">
                    ${[['10/19', '一', '十分鐘後<br>要發的<br>新聞稿', '1'], ['10/20', '二', '23 所學校<br>等著收通知', '1+1.4'], ['10/21', '三', '沒有結論的<br>會議逐字稿', '1+2.8'], ['10/22', '四', '看起來在<br>下降的<br>流行曲線', '2'], ['10/23', '五', '會自己寄信<br>的 AI', '2+1.6']].map(([d, w, t, at]) => `
                    <div><p style="background:var(--teal);color:#fff;padding:12px 24px;font-size:34px;font-weight:700">${d}（${w}）</p>
                        <div class="panel" style="padding:34px 24px;height:270px;font-size:38px" data-in="${at}">${t}</div></div>`).join('')}
                </div>
                <p class="big" style="font-size:60px" data-in="3">今天漏掉的錯，後面會有人打電話來問</p>`,
            cues: [
                { say: '這門課沒有從理論開始。整門課，就是這五天的演習。' },
                { say: '你會遇到急著要發的新聞稿、等通知的學校、沒有結論的會議。' },
                { say: '還有一條看起來在下降的曲線，和一個會自己寄信的 AI。' },
                { say: '前面的決定會留下來。今天漏掉的錯，後面會有人打電話來問。' }
            ]
        },
        {
            html: `
                <div class="say" style="max-width:1150px" data-in="0" data-fx="fade"><b>同事</b>這些 AI 都寫得出來啊，直接用不就好了？</div>
                <div style="display:grid;grid-template-columns:1fr 60px 1fr 60px 1fr 60px 1fr;align-items:center;gap:12px;margin-top:26px">
                    ${[['你', '交代清楚', '2', 1], ['AI', '寫第一版', '1', 0], ['你', '對照來源', '2+0.8', 1], ['你', '改好送出', '2+1.6', 1]].map(([w, t, at, me], i) => `${i ? `<span class="big muted" style="font-size:54px;text-align:center" data-in="${i === 1 ? '2' : at}" data-fx="fade">→</span>` : ''}
                    <div data-in="${at}" style="padding:34px 32px;${me ? 'background:var(--teal);color:#fff' : 'background:var(--red-bg)'}"><p style="font-size:34px">${w}</p><p style="font-size:52px;font-weight:700;line-height:1.4">${t}</p></div>`).join('')}
                </div>
                <p class="big" style="font-size:68px;margin-top:26px" data-in="3">署名的是你，接電話的也是你</p>`,
            cues: [
                { who: '同事', say: '這些 AI 都寫得出來啊，直接用不就好了？' },
                { say: '它寫得出來，也寫得很快。但它給你的，是第一版。' },
                { say: '前面要由你交代清楚，後面要由你對照來源，改好才送出。' },
                { say: '因為最後署名的人是你，接電話的也是你。' }
            ]
        },
        {
            html: `
                <h2>第一版哪裡要小心？看語氣</h2>
                <div class="cols">
                    <div class="paper" data-in="0" data-fx="fade"><span class="tag">同事留的交接便條</span>
                        <p>投影機故障，已報修</p><p>廠商說<span data-hl="1">「盡量」週二來看</span></p><p><span data-hl="2">B 會議室還沒問</span></p></div>
                    <div class="paper" data-in="0+0.5" data-fx="fade"><span class="tag ai">AI 整理的交接事項</span>
                        <p>投影機故障，已完成報修。</p><p>廠商<span class="bad" data-hl="1+1.2">將於週二到場維修。</span></p><p>會議<span class="bad" data-hl="2+1.6">改至 B 會議室進行。</span></p></div>
                </div>
                <div class="cols">
                    <p data-in="1+1.6"><span class="chip red">語氣變硬</span>　「盡量」不見了</p>
                    <p data-in="2+2"><span class="chip red">自行補上</span>　沒有人這樣決定</p>
                </div>`,
            cues: [
                { say: '看一個小例子。左邊是同事的便條，右邊請 AI 整理過。' },
                { say: '便條寫「盡量」週二來看，AI 寫成「將於」週二到場。', tts: '便條寫「近量」週二來看，AI 寫成「將於」週二到場。' },
                { say: 'B 會議室根本還沒問，它卻幫你換好地方了。' },
                { say: '兩句都很通順，也都很肯定。語氣肯定，不代表有根據。' }
            ]
        },
        {
            html: `
                <h2>說有七成把握，就該對七成</h2>
                <div class="cols wide-right" style="align-items:center;margin-top:20px">
                    <div data-in="0"><p class="muted">氣象預報</p><p class="huge" style="font-size:170px;color:var(--teal)">70%</p><p>會下雨</p></div>
                    <div>
                        <p data-in="1">預報 70% 的十個日子</p>
                        <div style="display:grid;grid-template-columns:repeat(5,150px);gap:18px;margin-top:22px">
                            ${[1, 1, 0, 1, 1, 1, 0, 1, 0, 1].map((r, i) => `<div data-in="1+${(0.5 + i * 0.16).toFixed(2)}" data-fx="fade" style="height:130px;display:grid;place-items:center;font-size:44px;font-weight:700;${r ? 'background:var(--teal);color:#fff' : 'background:var(--panel);color:var(--muted)'}">${r ? '雨' : '晴'}</div>`).join('')}
                        </div>
                        <p class="big" style="font-size:56px;margin-top:30px" data-in="1+2.4">7 天真的下雨，這就叫準</p>
                    </div>
                </div>`,
            cues: [
                { say: 'AI 的語氣永遠很有把握，所以要不要查，就看你自己的把握準不準。' },
                { say: '氣象預報員天天在練這件事。說七成會下雨的日子，長期下來，真的有七成下雨。' }
            ]
        },
        {
            html: `
                <h2>有把握和答對，差多少？</h2>
                <div style="display:grid;gap:26px;max-width:1680px">
                    <h3 data-in="0" data-fx="fade">同事甲</h3>
                    <div class="meter" data-in="0+0.3"><span>平均把握</span><div class="track"><div class="fill" data-in="0+0.5" style="--v:90"></div></div><b>90%</b></div>
                    <div class="meter" data-in="1"><span>實際答對</span><div class="track"><div class="fill red" data-in="1+0.2" style="--v:60"></div></div><b class="red">60%</b></div>
                    <h3 data-in="3" style="margin-top:14px">同事乙</h3>
                    <div class="meter" data-in="3"><span>平均把握</span><div class="track"><div class="fill" data-in="3+0.2" style="--v:70"></div></div><b>70%</b></div>
                    <div class="meter" data-in="3+0.6"><span>實際答對</span><div class="track"><div class="fill ok" data-in="3+0.8" style="--v:70"></div></div><b class="ok">70%</b></div>
                </div>
                <p class="small muted">虛構數字，用來說明落差</p>`,
            cues: [
                { say: '換成我們自己。這位同事，每一題都說有九成把握。' },
                { say: '結果只答對六成。' },
                { say: '麻煩的不是那四成答錯，是他覺得不用查。' },
                { say: '另一位說七成，就真的對七成。他知道哪些地方該去查。' }
            ]
        },
        {
            html: `
                <h2>怎麼進行，怎麼結業</h2>
                <div class="cols c3">
                    <div data-in="0+0.3"><p class="huge" style="font-size:150px;color:var(--teal)">3<span style="font-size:54px;letter-spacing:0">　小時</span></p><p>大約的全程時間，可分次完成</p></div>
                    <div data-in="1"><p class="huge" style="font-size:150px;color:var(--teal)">6<span style="font-size:54px;letter-spacing:0">　個模組</span></p><p>模組 0 到模組 5</p></div>
                    <div data-in="1+1.4"><p class="huge red" style="font-size:150px">80%</p><p>結業評量及格標準</p></div>
                </div>
                <div class="cols" style="margin-top:20px">
                    <div class="panel" data-in="2"><h3>選錯沒關係</h3>每個演練都能重跑</div>
                    <div class="panel" data-in="3"><h3>作答不會外傳</h3>紀錄只存在你的瀏覽器</div>
                </div>`,
            cues: [
                { say: '全部大約三小時，可以分次做完。' },
                { say: '六個模組都完成，結業評量達到 80%，就能領證書。', tts: '六個模組都完成，結業評量達到百分之八十，就能領證書。' },
                { say: '演練選錯了可以再做一次，換一種做法，看看後果有什麼不同。' },
                { say: '紀錄只留在你的瀏覽器，別人不會看到你怎麼選。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>接下來換你</h2>
                <ol class="steps">
                    <li data-in="0"><span>組長丟來五件事，決定各用哪一類工具</span></li>
                    <li data-in="1"><span>回答八題，每一題都寫下你有多少把握</span></li>
                </ol>
                <p class="big" data-in="2">先別看分數，看落差</p>
                <p class="end-note" data-in="2+0.6">本片旁白為 AI 語音合成。實際作業請以法規原文與署內規定為準。</p>`,
            cues: [
                { say: '接下來換你。先幫五件工作選工具，也想想有沒有不該用的。' },
                { say: '再回答八個問題。每一題，都要說出你有多少把握。' },
                { say: '先別看分數，看落差。下午，第一份新聞稿就會送到你桌上。', tts: '先別看分數，看落插。下午，第一份新聞稿就會送到你桌上。' }
            ],
            hold: 1.8
        }
    ]
};
