window.VIDEO = {
    title: '中級コース モジュール1　題材選びと基準値：まず、やる価値のある業務を決める',
    head: '中級コース モジュール1　第1週',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">中級コース モジュール1　題材選びと基準値</p>
                <h1>8週間の試行、<br>第1週に何を決めるか</h1>
                ${weeks(1)}`,
            cues: [
                { say: 'AIツールを使って1年。部長から、その経験をチームの業務フローにするよう求められました。' },
                { say: '使えるのは、情報システム担当1人、担当者2人、そして8週間です。' },
                { say: '第1週は、何をするか、何をもって成功とするかを決めます。' }
            ]
        },
        {
            html: `
                <h2>1つの出力から、毎週60件へ</h2>
                <div class="cols wide-right" style="align-items:center;gap:90px">
                    <div class="paper" data-in="0" style="height:430px"><span class="tag">基礎コース</span><p class="big" style="font-size:54px">この出力は<br>使えるか</p></div>
                    <div>
                        <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:14px">
                            ${Array.from({ length: 60 }, (_, i) => `<i data-in="1+${(i * 0.02).toFixed(2)}" data-fx="fade" style="display:block;height:58px;background:var(--teal)"></i>`).join('')}
                        </div>
                        <p class="big" data-in="2" style="font-size:54px;margin-top:40px">複数の人が扱っても、<span class="red">信頼性</span>を保てるか</p>
                    </div>
                </div>`,
            cues: [
                { say: '基礎コースの問いは、手元の出力が使えるかどうかでした。' },
                { say: '中級コースで扱うのは毎週60件で、しかも複数の人が扱います。' },
                { say: '問いは、このやり方が信頼性を保ち続けられるかに変わります。' }
            ]
        },
        {
            html: `
                <h2>8週間の進め方</h2>
                <table>
                    <tr><th style="width:30%">時期</th><th>すること</th></tr>
                    <tr data-in="0"><td><b class="red">第1週</b></td><td><b>題材選びと基準値</b></td></tr>
                    <tr data-in="1"><td>第2〜3週</td><td>資料と指示を整え、テストする</td></tr>
                    <tr data-in="2"><td>第4〜6週</td><td>業務フローに組み込み、対外サービスを扱う</td></tr>
                    <tr data-in="3"><td>第7〜8週</td><td>監視し、続けるかを決める</td></tr>
                </table>`,
            cues: [
                { say: '8週間のうち、第1週にするのは2つ。題材選びと、現状の計測です。' },
                { say: '続く2週間で資料と指示を整え、テストで確かめます。' },
                { say: '次に業務フローに組み込み、対外サービスの問題も扱います。' },
                { say: '最後の2週間は監視を続け、この取り組みを続けるかを決めます。' }
            ]
        },
        {
            html: `
                <h2>最初の決定：題材</h2>
                <table>
                    <tr><th style="width:42%">まず問う</th><th>見ること</th></tr>
                    <tr data-in="0+1.5"><td><b>どのくらいの頻度か</b></td><td>試行期間に何回あるか</td></tr>
                    <tr data-in="1"><td><b>比べる正解があるか</b></td><td>過去データと人の結果が残っているか</td></tr>
                    <tr data-in="2"><td><b>誤りに誰が気づくか</b></td><td>次の担当者が原本と照合できるか</td></tr>
                    <tr data-in="3"><td><b>直す時間はあるか</b></td><td>気づいた時点で、送付済みかどうか</td></tr>
                </table>`,
            cues: [
                { say: '題材を誤ると、後をうまく進めても成果を示せません。まず回数を見ます。' },
                { say: '次に、比べる正解があるか。残っている過去データなどです。' },
                { say: '誤ったときに、誰かが気づけるか。' },
                { say: '最後に、気づいた後で直す時間があるかです。' }
            ]
        },
        {
            html: `
                <h2>業務を1つ当てはめてみる</h2>
                <div class="cols wide-right" style="gap:70px">
                    <div class="paper" data-in="0"><span class="tag">自作の例</span><p class="big" style="font-size:48px">健康教育の<br>実施報告の<br>取りまとめ</p><p class="muted" style="font-size:30px">各保健所から届き、書式はばらばら</p></div>
                    <div style="display:grid;gap:30px">
                        <p data-in="1"><span class="chip">頻度</span>　毎週、新しい報告が届く</p>
                        <p data-in="2"><span class="chip">正解</span>　昨年の受信分とまとめ表が残る</p>
                        <p data-in="3"><span class="chip">気づける</span>　担当者が原本と照合できる</p>
                        <p data-in="4"><span class="chip">直せる</span>　内部の表で、提出は月末</p>
                    </div>
                </div>`,
            cues: [
                { say: '例として、各保健所から届く健康教育の実施報告を考えます。' },
                { say: '報告は毎週あります。' },
                { say: '昨年の受信分と、まとめた表も残っています。' },
                { say: '入力を誤っても、原本を開けば照合できます。' },
                { say: 'しかも提出は月末なので、直す時間があります。' },
                { say: '4つの問いで答えられないものがあれば、補い方を考えるか、題材を替えます。' }
            ]
        },
        {
            html: `
                <h2>基準値：今、実際にどれだけかかるか</h2>
                <div class="cols" style="gap:80px;align-items:center">
                    <div style="display:grid;gap:30px">
                        <div class="say" data-in="0"><b>同僚</b>3時間くらいかな。毎週だいたい同じ。</div>
                        <p class="big" data-in="1" style="font-size:58px">これは印象です。<br>記録は別に取ります。</p>
                    </div>
                    <table>
                        <tr><th style="width:66%">手順ごとに1週間記録</th><th>分</th></tr>
                        <tr data-in="2"><td>受信と開封</td><td class="muted">　</td></tr>
                        <tr data-in="2+0.5"><td>読んで入力</td><td class="muted">　</td></tr>
                        <tr data-in="2+1"><td>電話で追加確認</td><td class="muted">　</td></tr>
                        <tr data-in="2+1.5"><td>照合</td><td class="muted">　</td></tr>
                    </table>
                </div>`,
            cues: [
                { who: '同事', label: '同僚', say: '3時間くらいかな。毎週だいたい同じだよ。' },
                { say: 'これは周りがそう言っている数字です。実際の時間は、測るまで分かりません。' },
                { say: '担当者に、受信から照合まで、手順ごとに1週間記録してもらいます。' }
            ]
        },
        {
            html: `
                <h2>記録表は書きやすく</h2>
                <div class="cols c3 stretch">
                    <div class="panel" data-in="0" style="min-height:360px"><p class="big" style="color:var(--teal)">15秒</p><p>1件あたりの記入にかかる時間</p></div>
                    <div class="panel" data-in="1"><p class="big" style="color:var(--teal);font-size:52px">待ち｜作業</p><p>2つの時間は分けて記録</p></div>
                    <div class="panel" data-in="2"><p class="big" style="color:var(--teal);font-size:52px">長引いた理由</p><p>時間がかかった理由の欄を設ける</p></div>
                </div>
                <p data-in="3" class="big" style="font-size:52px">データは業務の流れの評価にだけ使う、と明記</p>`,
            cues: [
                { say: '表は簡単にして、1件15秒ほどで書けるようにします。' },
                { say: '待ち時間と、実際の作業時間は分けて記録します。' },
                { say: 'さらに、この件に特に時間がかかった理由の欄を設けます。' },
                { say: 'データは業務の流れの評価にだけ使い、人事評価ではないと説明します。' }
            ]
        },
        {
            html: `
                <h2>1週間後、各段階の長さを見る</h2>
                <p class="sub" data-in="0">健康教育の実施報告の取りまとめ　自作の例、単位は分</p>
                <div style="display:grid;gap:34px">
                    <div class="meter" data-in="0+0.5"><span>受信と開封</span><div class="track"><div class="fill" style="--v:25"></div></div><b>40</b></div>
                    <div class="meter" data-in="1"><span>読んで入力</span><div class="track"><div class="fill" style="--v:88"></div></div><b>140</b></div>
                    <div class="meter" data-in="2"><span>電話で確認</span><div class="track"><div class="fill red" style="--v:56"></div></div><b>90</b></div>
                    <div class="meter" data-in="0+1"><span>照合</span><div class="track"><div class="fill" style="--v:38"></div></div><b>60</b></div>
                </div>
                <p class="big" data-in="3" style="font-size:52px">各段階を確かめてから、AIの置き場所を決める</p>`,
            cues: [
                { say: '1週間記録したら、手順ごとに時間を合計します。' },
                { say: 'この例では、内容を読んで入力する作業が140分でした。' },
                { say: '電話での追加確認は90分。ツールを替えても、電話は人がかけます。' },
                { say: '段階ごとに見て初めて、AIがどこで役立つかが分かります。' }
            ]
        },
        {
            html: `
                <h2>停止条件の書き方</h2>
                <div class="paper" style="font-size:42px;line-height:1.8"><span class="tag">健康教育の実施報告の取りまとめ　停止条件</span>
                    <p data-in="1"><b>【どの誤り】</b>ある回の報告が<span data-hl="1+0.6">総括表に入っていない</span></p>
                    <p data-in="2"><b>【どの程度】</b>1回分でも該当。確認でも気づかなかった場合</p>
                    <p data-in="3"><b>【誰が見る】</b>確認担当が<span data-hl="3+0.6">毎週件数を照合</span></p>
                    <p data-in="4"><b>【何をする】</b>その週は一時停止し、手作業に戻す</p>
                </div>`,
            cues: [
                { say: '試行では、どんなときに止めるかも書きます。書き出してから始めます。' },
                { say: 'どの誤りかを書きます。たとえば、ある回の報告が総括表に入っていない。' },
                { say: 'どの程度から該当するかを書きます。' },
                { say: '誰が、どのくらいの頻度で見るかを決めます。' },
                { say: '最後に、起きたときに何をするかを書きます。' },
                { say: 'この数行があれば、担当者が替わっても、いつ止めるかが分かります。' }
            ]
        },
        {
            html: `
                <h2>成功条件も、結果を判定できる文にする</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="0" style="min-height:330px"><h3>目標を掲げた一文</h3><p class="big" style="font-size:44px;margin-top:30px">「取りまとめを効率化」</p><p class="muted" data-in="1">8週間後、解釈が人によって違う</p></div>
                    <div class="paper" data-in="2"><span class="tag">確かめられる書き方</span><p>指標：週の作業時間</p><p>しきい値：＿＿時間以下</p><p>確認：試行責任者、毎週金曜</p></div>
                </div>`,
            cues: [
                { say: '成功条件も同じです。「効率化する」とだけ書くと、' },
                { say: '8週間後には、解釈が人によって分かれます。' },
                { say: 'どの指標が、どこまでで、誰がいつ確認するかを書きます。' },
                { say: '記録を見れば、誰でも達成したかを判断できるようにします。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>ここからはあなたの番です</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>8件の提案と20人日から、試行する項目を選ぶ</span></li>
                    <li data-in="1"><span>基準値と条件に関する5つの文を判定する</span></li>
                    <li data-in="2"><span>題材選びの3問に答える</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:60px">選んだら、8週間後に何が起きるかを確かめる</p>
                <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実際の業務は法令の原文と署内の規定に従ってください。</p>`,
            cues: [
                { say: 'ここからはあなたの番です。8件の提案と20人日から、試行する項目を選びます。', tts: 'ここからはあなたの番です。8件の提案と20にんにちから、試行する項目を選びます。' },
                { say: '次に、基準値と条件についての文を判定し、自信の度合いを示します。' },
                { say: '最後は、題材選びの3問です。' },
                { say: 'それぞれの選択が何をもたらすかが分かります。' }
            ],
            hold: 1.8
        }
    ]
};
