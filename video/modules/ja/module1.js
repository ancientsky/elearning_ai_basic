window.VIDEO = {
    title: 'モジュール1　生成AIを知る：能力、誤り、限界',
    head: 'モジュール1　10/19（月）午後',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">モジュール1　生成AIを知る</p>
                <h1>すらすら読める原稿の、<br>どこが誤るのか</h1>
                ${days('10/19')}`,
            cues: [{ say: '当直初日の午後です。AIに関わるものが2つ届きます。どちらも、うのみにはできません。' }]
        },
        {
            html: `
                <div class="cols wide-right" style="align-items:center">
                    <p class="huge red">17:20</p>
                    <div style="display:grid;gap:28px">
                        <div class="say" data-in="1"><b>部長</b>報道発表は5時半に出す。AIが下書きしたから、目を通したら送って。</div>
                        <p class="big" data-in="2" style="font-size:72px">「目を通す」とは何か</p>
                    </div>
                </div>`,
            cues: [
                { say: '午後5時20分、部長が廊下から顔を出しました。' },
                { who: '組長', label: '部長', say: '報道発表は5時半に出す。AIが下書きしたから、目を通したら送って。' },
                { say: 'ここで問題です。「目を通す」とは、何を見ることでしょうか。' }
            ]
        },
        {
            html: `
                <h2>まず、AIの印象を更新します</h2>
                <table>
                    <tr><th style="width:44%">2023年の言い方</th><th>現在</th></tr>
                    <tr data-in="1"><td><span data-strike="1+0.6">最近のことは知らない</span></td><td>多くは自分で検索する。今回調べたかを確認</td></tr>
                    <tr data-in="2"><td><span data-strike="2+0.6">計算ができない</span></td><td>コードを書いて計算する。コードで検算できる</td></tr>
                    <tr data-in="3"><td><span data-strike="3+0.6">間違いがわかりやすい</span></td><td>誤りは減り、より本物らしくなった</td></tr>
                </table>`,
            cues: [
                { say: 'AIの印象が2023年のままなら、いくつか変わった点があります。' },
                { say: '多くは自分でウェブを調べます。確かめるのは、今回本当に調べたかです。' },
                { say: '計算はプログラムを書いて行います。コードを出させれば、検算できます。' },
                { say: '誤りも減りました。ただ、残った誤りは感覚では気づきにくくなっています。' }
            ]
        },
        {
            html: `
                <h2>調べているのではなく、次の語を選んでいる</h2>
                <p class="big" style="font-size:66px">ノロウイルスの潜伏期間はおよそ <span style="border-bottom:6px solid var(--red);padding:0 40px"><span data-in="2" data-fx="fade">24～48時間</span></span></p>
                <div style="display:grid;gap:20px;max-width:1450px">
                    <div class="meter" data-in="1"><span>24～48時間</span><div class="track"><div class="fill" data-in="1" style="--v:57"></div></div><b>57%</b></div>
                    <div class="meter" data-in="1+0.2"><span>12～48時間</span><div class="track"><div class="fill" data-in="1+0.2" style="--v:32"></div></div><b>32%</b></div>
                    <div class="meter" data-in="1+0.4"><span>その他</span><div class="track"><div class="fill" data-in="1+0.4" style="--v:11"></div></div><b>11%</b></div>
                </div>
                <p class="small muted">確率は説明用の例です</p>`,
            cues: [
                { say: 'どこを見るべきかを知るには、まず文章の作られ方を知る必要があります。' },
                { say: 'AIは「次に来そうなもの」を基準に、少しずつ書いていきます。' },
                { say: 'よくある問いなら、最も来そうな言い方はたいてい正しいので、とても役に立ちます。' }
            ]
        },
        {
            html: `
                <h2>資料がなくても、何かを選んでしまう</h2>
                <p class="big" style="font-size:72px">青嶼県の現在の患者は <span style="border-bottom:6px solid var(--red);padding:0 40px"><span class="red" data-in="1" data-fx="fade">128</span></span> 人</p>
                <div class="cols">
                    <div class="panel" data-in="2"><h3>試験の当て推量</h3>当たれば得点、空欄は0点</div>
                    <div class="panel" data-in="3"><h3>AIが学んだこと</h3>不確かでも、まず答える</div>
                </div>`,
            cues: [
                { say: 'では、AIが知るはずのないことを聞くとどうなるでしょう。' },
                { say: 'それでも数字を入れてきます。口調は正しく答えたときと同じです。' },
                { say: 'OpenAIの2025年の研究によると、採点は試験に似ています。推測が当たれば点が入り、知らないと認めれば0点です。' },
                { say: 'そのためAIは、不確かでもまず答えることを学びました。' }
            ]
        },
        {
            cls: 'top',
            html: `
                <h2>問うのは1つ。情報源のどの行か</h2>
                <div class="cols">
                    <div class="paper"><span class="tag">担当者が渡した資料</span>
                        <p>衛生教育の講座は9/12開催</p><p><span data-hl="2">申込120人、出席86人</span></p><p>満足度アンケートは未回収</p></div>
                    <div class="paper"><span class="tag ai">AIが書いた成果報告</span>
                        <p>講座は9月12日に開催され、</p><p><span class="bad" data-hl="2+0.5">120人が参加しました。</span></p><p><span class="bad" data-hl="3">会場は盛況で、満足度も高いものでした。</span></p></div>
                </div>
                <div class="cols">
                    <p data-in="2+0.8"><span class="chip red">言い過ぎ</span>　申込は参加ではない</p>
                    <p data-in="3+0.5"><span class="chip red">出典なし</span>　アンケートは未回収</p>
                </div>`,
            cues: [
                { say: '講座の成果報告で練習します。左は担当者の資料、右はAIが書いたものです。' },
                { say: '読みやすいかではなく、この文は情報源のどの行にあるのか、と問います。', tts: '読みやすいかではなく、この文は情報源のどのぎょうにあるのか、と問います。' },
                { say: '120人は申込の人数で、実際に来たのは86人です。' },
                { say: '「満足度が高い」はさらに問題です。アンケートは未回収で、この文には出典がありません。' }
            ]
        },
        {
            html: `
                <h2>10分しかなければ、人を傷つける誤りから</h2>
                <p class="sub">段落の順ではなく、影響の大きい順に</p>
                <ol class="steps two" style="gap:40px">
                    <li data-in="1"><span>名指しや責任を述べる文<small>何が感染源か、誰の責任か</small></span></li>
                    <li data-in="2"><span>住民に求める指示<small>消毒方法、自宅待機、受診の目安</small></span></li>
                    <li data-in="3"><span>数字とその単位<small>分子、分母、集計時点</small></span></li>
                    <li data-in="4"><span>条文、文書番号、文献<small>原本で確かめる</small></span></li>
                </ol>`,
            cues: [
                { say: '時間がないときは、初めから順に読まず、誤ると人を傷つけるところから調べます。' },
                { say: '第1に、誰の責任かを述べる文です。' },
                { say: '第2に、住民に行動を求める指示です。' },
                { say: '第3に、数字と、その単位や集計時点です。' },
                { say: '第4に、条文、文書番号、文献です。言い回しと誤字は最後にします。' }
            ]
        },
        {
            html: `
                <h2>氏名を消しても、誰かわかる</h2>
                <div class="paper"><span class="tag">聞き取り記録　症例23</span><p><span data-strike="1">陳怡安</span>、<span data-hl="2">ある中学校の教員</span>、<span class="bad" data-hl="3">先週、引率して優勝した</span>。10/18未明から嘔吐。</p></div>
                <div class="cols c3" style="align-items:end">
                    <div data-in="1"><p class="huge" style="font-size:150px">63</p><p>有症状の人</p></div>
                    <div data-in="2"><p class="huge" style="font-size:150px">8</p><p>＋「ある中学校の教員」</p></div>
                    <div data-in="3"><p class="huge red" style="font-size:150px">1</p><p>＋「先週、引率して優勝した」</p></div>
                </div>
                <p class="big" data-in="4" style="font-size:58px">個人情報は1項目ではなく<span class="red">組み合わせ</span></p>`,
            cues: [
                { say: '2つ目は聞き取り記録です。AIに整理を手伝わせたいのですが、個人情報が含まれています。' },
                { say: '氏名を消せば十分でしょうか。有症状者は全部で63人います。' },
                { say: '「ある中学校の教員」を加えると、残るのは8人ほどかもしれません。' },
                { say: 'さらに「先週、引率して優勝した」を加えると、同僚には誰だかわかります。' },
                { say: '見るのは項目1つではなく、手がかりを合わせると何人に絞られるかです。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>ここからはあなたの番です</h2>
                <ol class="steps">
                    <li data-in="1"><span>10分後に出る報道発表案を食い止める</span></li>
                    <li data-in="2"><span>聞き取り記録をAIに渡せる状態にする</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:66px">見逃した点は、後で電話になって返る</p>
                <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実務では法令の原文と署内規定に従ってください。</p>`,
            cues: [
                { say: 'あなたの番です。' },
                { say: 'まず報道発表案を食い止めます。問題が何か所あるかは表示されません。' },
                { say: '次に聞き取り記録です。削り足りないと本人がわかり、削りすぎるとAIが役に立ちません。' },
                { say: 'あなたの判断は残ります。見逃した点は、後で電話の問い合わせになります。' }
            ],
            hold: 1.8
        }
    ]
};
