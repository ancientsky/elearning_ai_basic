window.VIDEO = {
    title: 'モジュール0　事前準備：引き継ぎ',
    head: 'モジュール0　10/19（月）朝',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">モジュール0　事前準備：引き継ぎ</p>
                <h1 style="font-size:92px">朝8時半、引き継いだ直後。<br>電話はもう鳴っている。</h1>
                ${days('10/19')}`,
            cues: [{ say: '月曜の朝8時半。引き継いだとたん、電話が鳴りました。' }]
        },
        {
            html: `
                <div class="cols wide-right" style="align-items:center">
                    <div>
                        <p class="huge red" data-in="0" data-count="47">47</p>
                        <p class="big" style="font-size:52px;margin-top:22px" data-in="0+0.3">人が嘔吐や下痢</p>
                        <p class="muted" data-in="1">参加者812人、10/17から10/18</p>
                    </div>
                    <div style="display:grid;gap:30px">
                        <div class="say" data-in="0" data-fx="fade"><b>青嶼県衛生局</b>運動会が終わり、今朝までに47人が嘔吐や下痢を訴えています。</div>
                        <div class="cols">
                            <div class="panel" data-in="2"><h3>原因</h3><span class="red">まだ不明</span></div>
                            <div class="panel" data-in="2+0.6"><h3>検査結果</h3><span class="red">まだ出ていない</span></div>
                        </div>
                    </div>
                </div>`,
            cues: [
                { who: '來電', label: '青嶼県衛生局', say: '青嶼県衛生局です。運動会が終わり、今朝までに47人が嘔吐や下痢を訴えています。', tts: 'せいしょ県衛生局です。運動会が終わり、今朝までに47人が嘔吐や下痢を訴えています。' },
                { say: '週末の合同運動会には、全部で812人が参加しました。' },
                { say: '原因はまだわからず、検査結果もありません。これから5日間の当直はあなたです。' }
            ]
        },
        {
            html: `
                <h2>このコースは、この5日間そのもの</h2>
                <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:20px">
                    ${[['10/19', '月', '10分後に<br>出す<br>報道発表', '1'], ['10/20', '火', '通知を待つ<br>23校', '1+1.4'], ['10/21', '水', '結論のない<br>会議の<br>文字起こし', '1+2.8'], ['10/22', '木', '減っている<br>ように見える<br>流行曲線', '2'], ['10/23', '金', '自分で<br>メールを<br>送るAI', '2+1.6']].map(([d, w, t, at]) => `
                    <div><p style="background:var(--teal);color:#fff;padding:12px 24px;font-size:34px;font-weight:700">${d}（${w}）</p>
                        <div class="panel" style="padding:34px 22px;height:270px;font-size:36px" data-in="${at}">${t}</div></div>`).join('')}
                </div>
                <p class="big" style="font-size:58px" data-in="3">今日見逃した誤りは、後で電話になって返る</p>`,
            cues: [
                { say: 'このコースは理論から始まりません。全体が、この5日間の演習です。' },
                { say: '急ぎの報道発表、通知を待つ学校、結論の出ていない会議に出会います。' },
                { say: '減っているように見える曲線と、自分でメールを送るAIもあります。' },
                { say: '前の判断は残ります。今日見逃した誤りは、後で電話の問い合わせになります。' }
            ]
        },
        {
            html: `
                <div class="say" style="max-width:1150px" data-in="0" data-fx="fade"><b>同僚</b>こういうのは全部AIが書けるんだから、そのまま使えばいいのでは。</div>
                <div style="display:grid;grid-template-columns:1fr 60px 1fr 60px 1fr 60px 1fr;align-items:center;gap:12px;margin-top:26px">
                    ${[['あなた', '明確に依頼', '2', 1], ['AI', '第一版を書く', '1', 0], ['あなた', '情報源と照合', '2+0.8', 1], ['あなた', '直して送る', '2+1.6', 1]].map(([w, t, at, me], i) => `${i ? `<span class="big muted" style="font-size:54px;text-align:center" data-in="${i === 1 ? '2' : at}" data-fx="fade">→</span>` : ''}
                    <div data-in="${at}" style="padding:34px 26px;${me ? 'background:var(--teal);color:#fff' : 'background:var(--red-bg)'}"><p style="font-size:34px">${w}</p><p style="font-size:44px;font-weight:700;line-height:1.4">${t}</p></div>`).join('')}
                </div>
                <p class="big" style="font-size:62px;margin-top:26px" data-in="3">署名するのも、電話を受けるのもあなた</p>`,
            cues: [
                { who: '同事', label: '同僚', say: 'こういうのは全部AIが書けるんだから、そのまま使えばいいのでは。' },
                { say: '確かにAIは速く書けます。ただし、出てくるのは第一版です。' },
                { say: '前にはあなたの依頼が要り、後には情報源との照合が要ります。直してから送ります。' },
                { say: '最後に署名するのも、電話を受けるのも、あなただからです。' }
            ]
        },
        {
            html: `
                <h2>第一版のどこに注意するか。口調です</h2>
                <div class="cols">
                    <div class="paper" data-in="0" data-fx="fade"><span class="tag">同僚が残した引き継ぎメモ</span>
                        <p>プロジェクター故障、修理は依頼済み</p><p>業者は<span data-hl="1">「できるだけ」火曜に来る</span></p><p><span data-hl="2">B会議室はまだ聞いていない</span></p></div>
                    <div class="paper" data-in="0+0.5" data-fx="fade"><span class="tag ai">AIがまとめた引き継ぎ事項</span>
                        <p>プロジェクター故障、修理依頼を完了。</p><p>業者は<span class="bad" data-hl="1+1.2">火曜に来訪して修理します。</span></p><p>会議は<span class="bad" data-hl="2+1.6">B会議室に変更します。</span></p></div>
                </div>
                <div class="cols">
                    <p data-in="1+1.6"><span class="chip red">断定が強まる</span>　「できるだけ」が消えた</p>
                    <p data-in="2+2"><span class="chip red">勝手に補う</span>　誰も決めていない</p>
                </div>`,
            cues: [
                { say: '小さな例を見ます。左は同僚のメモ、右はAIに整理させたものです。' },
                { say: 'メモは「できるだけ」火曜に来る、です。AIは火曜に来る、と言い切りました。' },
                { say: 'B会議室はまだ聞いてもいないのに、AIは場所を変えてしまいました。' },
                { say: 'どちらの文も滑らかで断定的です。断定的でも、根拠があるとは限りません。' }
            ]
        },
        {
            html: `
                <h2>自信が7割なら、7割当たるはず</h2>
                <div class="cols wide-right" style="align-items:center;margin-top:20px">
                    <div data-in="0"><p class="muted">天気予報</p><p class="huge" style="font-size:170px;color:var(--teal)">70%</p><p>の確率で雨</p></div>
                    <div>
                        <p data-in="1">降水確率70%の10日間</p>
                        <div style="display:grid;grid-template-columns:repeat(5,150px);gap:18px;margin-top:22px">
                            ${[1, 1, 0, 1, 1, 1, 0, 1, 0, 1].map((r, i) => `<div data-in="1+${(0.5 + i * 0.16).toFixed(2)}" data-fx="fade" style="height:130px;display:grid;place-items:center;font-size:44px;font-weight:700;${r ? 'background:var(--teal);color:#fff' : 'background:var(--panel);color:var(--muted)'}">${r ? '雨' : '晴'}</div>`).join('')}
                        </div>
                        <p class="big" style="font-size:52px;margin-top:30px" data-in="1+2.4">7日は実際に雨。これが正確な予報</p>
                    </div>
                </div>`,
            cues: [
                { say: 'AIの口調はいつも自信満々です。確認するかは、あなたの自信の正確さで決まります。' },
                { say: '気象予報士は毎日この訓練をしています。7割と言った日は、長い目で見て7割で雨が降ります。' }
            ]
        },
        {
            html: `
                <h2>自信と正答は、どれだけ違うか</h2>
                <div style="display:grid;gap:26px;max-width:1680px">
                    <h3 data-in="0" data-fx="fade">同僚A</h3>
                    <div class="meter" data-in="0+0.3"><span>平均の自信</span><div class="track"><div class="fill" data-in="0+0.5" style="--v:90"></div></div><b>90%</b></div>
                    <div class="meter" data-in="1"><span>実際の正答</span><div class="track"><div class="fill red" data-in="1+0.2" style="--v:60"></div></div><b class="red">60%</b></div>
                    <h3 data-in="3" style="margin-top:14px">同僚B</h3>
                    <div class="meter" data-in="3"><span>平均の自信</span><div class="track"><div class="fill" data-in="3+0.2" style="--v:70"></div></div><b>70%</b></div>
                    <div class="meter" data-in="3+0.6"><span>実際の正答</span><div class="track"><div class="fill ok" data-in="3+0.8" style="--v:70"></div></div><b class="ok">70%</b></div>
                </div>
                <p class="small muted">差を説明するための架空の数値</p>`,
            cues: [
                { say: '私たちの場合で考えます。この同僚は、どの問題も自信が9割だと言いました。' },
                { say: '実際に当たったのは6割でした。' },
                { say: '困るのは外れた4割より、本人が調べる必要はないと思うことです。' },
                { say: 'もう1人は7割と言い、実際に7割当てました。どこを調べるべきかがわかっています。' }
            ]
        },
        {
            html: `
                <h2>進め方と、修了の条件</h2>
                <div class="cols c3">
                    <div data-in="0+0.3"><p class="huge" style="font-size:150px;color:var(--teal)">3<span style="font-size:54px;letter-spacing:0">　時間</span></p><p>全体の目安。分けて進められる</p></div>
                    <div data-in="1"><p class="huge" style="font-size:150px;color:var(--teal)">6<span style="font-size:54px;letter-spacing:0">　モジュール</span></p><p>モジュール0から5</p></div>
                    <div data-in="1+1.4"><p class="huge red" style="font-size:150px">80%</p><p>修了評価の合格基準</p></div>
                </div>
                <div class="cols" style="margin-top:20px">
                    <div class="panel" data-in="2"><h3>間違えても大丈夫</h3>どの演習もやり直せる</div>
                    <div class="panel" data-in="3"><h3>回答は外に出ない</h3>記録はブラウザの中だけ</div>
                </div>`,
            cues: [
                { say: '全部で約3時間です。何回かに分けて進められます。' },
                { say: '6つのモジュールを終え、修了評価で80パーセント以上なら、修了証が出ます。' },
                { say: '演習はやり直せます。別の選び方を試して、結果の違いを見てください。' },
                { say: '記録はあなたのブラウザにだけ残ります。何を選んだかは、ほかの人には見えません。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>ここからはあなたの番です</h2>
                <ol class="steps">
                    <li data-in="0"><span>部長の5件の仕事に、ツールの種類を割り振る</span></li>
                    <li data-in="1"><span>8問に答え、各問の自信の度合いを示す</span></li>
                </ol>
                <p class="big" data-in="2">点数より先に、ずれを見る</p>
                <p class="end-note" data-in="2+0.6">この動画のナレーションはAI音声合成です。実務では法令の原文と署内規定に従ってください。</p>`,
            cues: [
                { say: 'ここからはあなたの番です。5件の仕事にツールを選び、使うべきでないものも考えます。' },
                { say: '次に8つの問いに答えます。問いごとに、どのくらい自信があるかを示してください。' },
                { say: '点数より先に、自信とのずれを見てください。午後には、最初の報道発表案が届きます。' }
            ],
            hold: 1.8
        }
    ]
};
