window.VIDEO = {
    title: '中級コース モジュール3　テストと評価：十分な品質だと示す',
    head: '中級コース モジュール3　5/17〜5/21',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">中級コース モジュール3　テストと評価</p>
                <h1>試すとすべて正しい。<br>運用を始められますか</h1>
                ${weeks(3)}`,
            cues: [
                { say: '受信した報告を整理するアシスタントの、第1版ができました。' },
                { say: '何度か試すと、結果はどれも正しく見えます。これで十分な品質でしょうか。' }
            ]
        },
        {
            html: `
                <h2>試用で見えるのは、見せた分だけ</h2>
                <table style="margin-bottom:-6px;line-height:1.3">
                    <tr><th style="width:38%">試用した件</th><th style="width:40%">どんなデータか</th><th>結果</th></tr>
                    ${[['1件目', '標準様式、全項目記入'], ['2件目', '標準様式、全項目記入'], ['3件目', '標準様式、全項目記入']].map(([a, b], i) => `<tr data-in="0+${i * 0.5}"><td>${a}</td><td>${b}</td><td><span class="chip ok">正しい</span></td></tr>`).join('')}
                    <tr data-in="1"><td class="muted">ほかの書き方の報告</td><td class="muted">試していない</td><td><span class="chip red">不明</span></td></tr>
                </table>
                <p class="big" data-in="2" style="font-size:50px">3件の正解は、この種のデータの話にすぎない</p>`,
            cues: [
                { say: '試用で手元にあるのは、たいてい整ったデータです。' },
                { say: 'ほかの書き方の報告をどう処理するかは、誰にも分かりません。' },
                { say: 'この問いに答えるには、テストセットが必要です。' }
            ]
        },
        {
            html: `
                <h2>テストセット：問題と正解データの組</h2>
                <div class="cols" style="grid-template-columns:1fr 1fr;gap:70px;align-items:center">
                    <div class="paper"><span class="tag">テストセット</span>
                        <p data-in="0">元の報告　→　正解データ</p>
                        <p data-in="0+0.8">元の報告　→　正解データ</p>
                        <p data-in="0+1.6">元の報告　→　正解データ</p>
                        <p data-in="4" class="muted" style="font-size:32px">原本のまま残し、先に整えない</p></div>
                    <div style="display:grid;gap:26px">
                        <p data-in="1"><span class="chip">モデル変更</span>　<span class="chip">指示の修正</span>　<span class="chip">文書更新</span></p>
                        <p class="big" data-in="2" style="font-size:58px">再実行して、<br>悪化を確かめる</p>
                        <p data-in="3">まず実際の失敗事例 <b>20〜50問</b></p>
                    </div>
                </div>`,
            cues: [
                { say: 'テストセットとは、問題と正解データの組です。' },
                { say: 'この先、モデルを替えたり、指示を直したり、文書を更新したりしたら、' },
                { say: '同じ問題で実行し直します。悪化していないかがすぐ分かります。' },
                { say: '数は多くなくてかまいません。実際の失敗事例が20問から50問あれば、十分な出発点です。' },
                { say: '問題を集めるときは原本を残します。誤字や体裁を先に直してはいけません。' }
            ]
        },
        {
            html: `
                <h2>問題の集め方</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="1"><h3>人が間違えたもの</h3>人が誤る所は、ルールが曖昧なことが多い</div>
                    <div class="panel" data-in="2"><h3>様式に沿わないもの</h3>書き方や体裁がいつもと違う</div>
                </div>
                <div class="cols stretch">
                    <div class="panel" data-in="3"><h3>答えてはいけないもの</h3>文書にないことを、分からないと認めるか</div>
                    <div class="panel" data-in="4"><h3>試行中に見つかったもの</h3>新しい誤りを見つけたら1問足す</div>
                </div>
                <p data-in="0" class="muted">大切なのは何を選ぶか</p>`,
            cues: [
                { say: '大切なのは、どの問題を選ぶかです。集め方は4つあります。' },
                { say: '1つ目は、人が過去に間違えた事例です。' },
                { say: '2つ目は、様式に沿わないものです。' },
                { say: '3つ目は、答えてはいけない質問です。分からないと認めるかを見ます。' },
                { say: '4つ目は、試行中に見つかった新しい誤りです。その都度加えます。' }
            ]
        },
        {
            html: `
                <h2>例：検体提出票を読むアシスタント</h2>
                <table style="font-size:38px">
                    <tr><th style="width:44%">問題</th><th style="width:34%">正解データ</th><th>実際の回答</th></tr>
                    <tr data-in="0+0.8"><td>日付が民国暦で書かれている</td><td>西暦に換算する</td><td data-in="1"><span class="chip ok">一致</span></td></tr>
                    <tr data-in="2"><td>採取部位が未記入</td><td>「未記入」と答える</td><td data-in="3"><span class="chip red">勝手に記入</span></td></tr>
                </table>
                <p class="big" data-in="4" style="font-size:58px">1問ずつ記録すると、誤りの種類が分かる</p>`,
            cues: [
                { say: '例を挙げます。検体提出票を読むアシスタントに、民国暦の日付を読ませます。' },
                { say: '西暦に正しく換算できたので、合格と記録します。' },
                { say: '別の問題では、採取部位が空欄です。正解は「未記入」です。' },
                { say: 'ところがアシスタントは、勝手に部位を書き込みました。' },
                { say: '1問ずつ記録すると、どんな種類の誤りなのかが分かります。' }
            ]
        },
        {
            html: `
                <h2>2つの誤りは、代償が違う</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="1"><span class="tag ai">対応すべき件を見逃す</span>
                        <p data-in="1+0.8">誰も開かない</p><p data-in="1+1.6">事態が進み続ける</p></div>
                    <div class="paper" data-in="2"><span class="tag">問題のない件を余分に確認</span>
                        <p data-in="2+0.8">確認の時間が増える</p><p data-in="2+1.6">多すぎると雑になる</p></div>
                </div>
                <p class="big" data-in="0" style="font-size:60px">100%正しくはならない</p>`,
            cues: [
                { say: 'テストすると、100パーセント正しくはならないと分かります。次は、どちら側に誤るかです。' },
                { say: '対応すべき件を見逃すと、誰も気づかないまま事態が進むことがあります。' },
                { say: '問題のない件を余分に確認する代償は時間です。多すぎると確認も雑になります。' }
            ]
        },
        {
            html: `
                <h2>別の例：陳情メール100通、急ぎ10通</h2>
                <table>
                    <tr><th style="width:34%">何点以上を人が確認</th><th>70点</th><th>40点</th></tr>
                    <tr data-in="1"><td>見逃した急ぎの件</td><td><span class="bad" data-hl="1+0.8">4</span></td><td>0</td></tr>
                    <tr data-in="2"><td>余分に見た一般の件</td><td>2</td><td><span class="bad" data-hl="2+0.8">20</span></td></tr>
                    <tr data-in="3"><td>正答率</td><td>94%</td><td>80%</td></tr>
                </table>
                <p class="big" data-in="4" style="font-size:52px">正答率だけでなく、代償と人手を見る</p>
                <p data-in="5"><span class="chip">見逃し件数</span>　<span class="chip">余分な確認</span>　<span class="chip">正答率</span>　<span class="chip">標本数</span></p>`,
            cues: [
                { say: '別の例です。陳情メール100通のうち10通が急ぎで、システムが各通に点を付けます。' },
                { say: 'しきい値を70点にすると急ぎを4通見逃し、40点にすると見逃しはありません。' },
                { say: 'ただし40点では、一般のメールを20通余分に確認します。' },
                { say: '正答率だけを見ると、70点のほうが高くなります。' },
                { say: 'しきい値は業務上の決定です。見逃しの代償と、人手で見切れるかを考えます。' },
                { say: '上司には、見逃し、余分な確認、正答率、標本の件数をそろえて報告します。' }
            ]
        },
        {
            html: `
                <h2>別のAIに採点させる前に</h2>
                <ol class="steps">
                    <li data-in="1"><span>人が先に20問を採点し、一致を確かめる</span></li>
                    <li data-in="2"><span>基準を「はい・いいえ」の問いに分ける<small>「入院者数が書かれているか」は「品質を1〜10点で」より信頼できる</small></span></li>
                    <li data-in="3"><span>採点された内容を定期的に読む</span></li>
                </ol>
                <p data-in="0"><span class="chip red">回答の順序や書き方に影響される</span></p>`,
            cues: [
                { say: '問題が多いときは、別のAIに採点させられます。ただし、AIには偏りがあります。' },
                { say: 'まず人が20問を採点し、両者の結果が一致するかを確かめます。' },
                { say: '採点基準は「はい」か「いいえ」に分けます。10点満点より信頼できます。' },
                { say: 'その後も、採点された内容を定期的に読みます。' }
            ]
        },
        {
            html: `
                <h2>再テストが必要な場面</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="1"><h3>モデルの更新</h3>ベンダーの自動更新も含む</div>
                    <div class="panel" data-in="2"><h3>共通指示の修正</h3>一文だけでも</div>
                </div>
                <div class="cols stretch">
                    <div class="panel" data-in="3"><h3>文書の入れ替え</h3>ナレッジベースの新版への差し替え</div>
                    <div class="panel" data-in="4"><h3>受信分の変化</h3>書式や送付元が変わった</div>
                </div>
                <p class="big" data-in="0" style="font-size:56px">テストは一度で終わらない</p>`,
            cues: [
                { say: 'テストは、運用開始前に一度やれば終わりではありません。' },
                { say: 'モデルが更新されたら再テストします。ベンダーの自動更新も同じです。' },
                { say: '指示を直したら、一文だけでも再テストします。' },
                { say: 'ナレッジベースの文書を入れ替えたときも必要です。' },
                { say: '受信する報告の書式や送付元が変わったときも、同じです。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>ここからはあなたの番です</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>過去の15件から、テストする8件を選ぶ</span></li>
                    <li data-in="1"><span>何点以上を人が確認するかを決める</span></li>
                    <li data-in="2"><span>評価に関する4問に答える</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:66px">許容する誤りは、あなたが決める</p>
                <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実務では法令の原文と署内規定に従ってください。</p>`,
            cues: [
                { say: 'あなたの番です。まず過去の15件から8件を選び、誤りが現れるかを確かめます。' },
                { say: '次にしきい値を動かし、何点以上を人が確認するかを決めます。' },
                { say: '最後に、評価に関する4つの問いに答えます。' },
                { say: 'どの誤りを許容するかは、あなたが決め、理由を説明できる必要があります。' }
            ],
            hold: 1.8
        }
    ]
};
