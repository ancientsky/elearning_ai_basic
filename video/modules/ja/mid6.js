(() => {
    const step = (n, a, b, at) => `<div class="panel" data-in="${at}" style="padding:32px 30px"><p style="font-size:60px;font-weight:700;color:var(--red);line-height:1">${n}</p><h3 style="margin-top:12px">${a}</h3><p style="font-size:32px;line-height:1.55">${b}</p></div>`;
    const box = (a, b, at) => `<div class="panel" data-in="${at}" style="padding:36px 40px"><h3>${a}</h3><p>${b}</p></div>`;

    window.VIDEO = {
        title: '中級コース モジュール6　ガバナンスと意思決定：監視、対応、継続の判断',
        head: '中級コース モジュール6　6/14～6/25',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">中級コース モジュール6　ガバナンスと意思決定</p>
                    <h1>監視し、対応し、<br>継続を判断する</h1>
                    ${weeks(7, 8)}`,
                cues: [{ say: '試行は最後の2週間です。6月25日に、副署長へ提言を出します。' }]
            },
            {
                html: `
                    <h2>静かでも、正常とは限らない</h2>
                    <div class="cols" style="align-items:center">
                        <div class="paper"><span class="tag">システムの状態</span><p><span class="chip ok">本日の実行は完了</span></p><p><span class="chip ok">エラー表示なし</span></p><p><span class="chip ok">苦情なし</span></p></div>
                        <div style="display:grid;gap:30px">
                            <p class="big" data-in="1" style="font-size:64px">すべて順調？</p>
                            <p class="big" data-in="2" style="font-size:64px">それとも<span class="red">誰も見ていない？</span></p>
                        </div>
                    </div>`,
                cues: [
                    { say: 'システムは毎日動いていて、苦情もありません。' },
                    { say: 'よい知らせかもしれません。' },
                    { say: 'ただ誰も見ていないだけ、という可能性もあります。' }
                ]
            },
            {
                html: `
                    <h2>テストに合格した後、3つが変わる</h2>
                    <p class="sub" data-in="0">公開時にテストして、合格した</p>
                    <div class="cols c3 stretch">
                        ${box('モデル', 'ベンダーが版を更新し、動きが変わりうる', '1')}
                        ${box('受信分', '新しい形式、部署、書き方が届く', '2')}
                        ${box('確認する人', '見るうちに慣れてくる', '3')}
                    </div>
                    <p class="big" data-in="4" style="font-size:58px">公開日の結果が示すのは、その日だけ</p>`,
                cues: [
                    { say: '公開日にテストに合格しても、今も同じとは限りません。' },
                    { say: 'モデルは更新されます。' },
                    { say: '届く報告は変わっていきます。' },
                    { say: '確認する人も慣れていきます。' },
                    { say: 'ですから監視を続け、今の結果を当初と比べます。' }
                ]
            },
            {
                html: `
                    <h2>毎週4つの指標を、組み合わせて見る</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:46%">指標</th><th>併せて見るもの</th></tr>
                        <tr data-in="1"><td><b>人が修正した割合</b></td><td>独立した抜き取り確認の誤りの数</td></tr>
                        <tr data-in="1+1.4"><td><b>1件あたりの確認時間</b></td><td>一度に確認する件数</td></tr>
                        <tr data-in="2"><td><b>確信度が低く人に回った割合</b></td><td>報告の送り元と形式</td></tr>
                        <tr data-in="2+1.4"><td><b>独立した抜き取り確認の誤り</b></td><td>モデル、指示、文書の更新日時</td></tr>
                    </table>`,
                cues: [
                    { say: '監視に多くの数値は要りません。ただし、1つだけを見て判断してはいけません。' },
                    { say: '人の修正の量と確認時間は、別に行う抜き取り確認の結果と並べて見ます。' },
                    { say: '人に回った割合と抜き取りの誤りは、受信分や更新日時と照らし合わせます。' },
                    { say: '毎週、決まった人が同じ表を見ます。休むときの代理も決めておきます。' }
                ]
            },
            {
                html: `
                    <h2>抜き取り確認は、日々の確認と分ける</h2>
                    <div style="display:grid;grid-template-columns:1fr 90px 1fr 90px 1fr;gap:18px;align-items:center">
                        <div class="panel" data-in="0" style="min-height:250px"><h3>抜き取る</h3><p>件数と頻度を固定する</p></div><p data-in="1" data-fx="fade" style="font-size:60px">→</p>
                        <div class="panel" data-in="1" style="min-height:250px"><h3>別の人が照合</h3><p>元の報告と照らす。先の確認結果は見ない</p></div><p data-in="2" data-fx="fade" style="font-size:60px">→</p>
                        <div class="panel" data-in="2" style="min-height:250px;background:var(--mist)"><h3>記録する</h3><p>日付、誤りの箇所、当時の版</p></div>
                    </div>
                    <p class="big" data-in="3" style="font-size:56px">公開前に基準値を測ると、変化が分かる</p>`,
                cues: [
                    { say: '抜き取り確認は別の作業です。件数と頻度を固定します。' },
                    { say: '別の職員が、元の報告と照らして確認し直します。' },
                    { say: '結果は、日付、誤りの箇所、当時の版とともに記録します。' },
                    { say: '公開前にふだんの数値を測っておくと、後で変化が分かります。' }
                ]
            },
            {
                html: `
                    <h2>事故発生から最初の1時間</h2>
                    <p class="sub" data-in="0">順番は先に決める。起きてから議論しない</p>
                    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:28px;align-items:stretch">
                        ${step(1, '止める', '問題の起きた機能を停止', '1')}${step(2, '報告する', '個人情報やセキュリティは窓口へ', '2')}${step(3, '保全する', 'ログ、版、画面を先に残す', '3')}${step(4, '説明する', '状況、対処、次の報告時期', '4')}
                    </div>`,
                cues: [
                    { say: '事故が起きたら、最初の1時間はこの順で動きます。' },
                    { say: 'まず止めます。問題の機能を停止します。全体を止めるとは限りません。' },
                    { say: '次に報告します。本人に知らせるかは、担当窓口が法令に基づいて判断します。' },
                    { say: '修正する前に、ログと画面を残します。' },
                    { say: 'そして影響を受けた部署に、今の対処を伝えます。' }
                ]
            },
            {
                html: `
                    <h2>事後の振り返り：業務フローを書く</h2>
                    <div class="cols">
                        <div class="paper"><span class="tag ai">書き方1</span><p>担当者が文書の版に<span class="bad" data-hl="1">注意しなかった</span>。</p><p>改善：職員に注意を徹底する。</p></div>
                        <div class="paper" data-in="2"><span class="tag">書き方2</span><p>新旧の版が同じフォルダーにあり、公開前に<span class="good" data-hl="2+1">版を照合する工程がない</span>。</p><p>改善：旧版を移し、チェック表に版の欄を追加。</p></div>
                    </div>
                    <p data-in="3">改善事項には<span data-hl="3+0.5">担当部署と期日</span>を書く</p>`,
                cues: [
                    { say: '事後の振り返りでは、業務フローのどこがこの事態を許したかを問います。' },
                    { say: '誰かの不注意と書けば、また同じことが起きます。' },
                    { say: '欠けていた工程を書けば、直すべき点が分かります。' },
                    { say: '改善ごとに、誰が担当し、いつまでに終えるかを書きます。' },
                    { say: '職員がヒヤリとした出来事を話せれば、次は食い止められます。' }
                ]
            },
            {
                html: `
                    <h2>収支は漏れなく書く</h2>
                    <table style="font-size:40px">
                        <tr><th>月次の研修申込の取りまとめ（例）</th><th>試行前</th><th>試行後</th><th>負担者</th></tr>
                        <tr data-in="1"><td>整理と確認</td><td>6時間</td><td>2時間</td><td>担当者</td></tr>
                        <tr data-in="2"><td>システム保守</td><td>なし</td><td>1時間</td><td>情報システム部門</td></tr>
                        <tr data-in="2+1.4"><td>抜き取り確認とテストセット更新</td><td>なし</td><td>0.5時間</td><td>担当者</td></tr>
                        <tr data-in="3"><td><b>合計</b></td><td><b>6時間</b></td><td><b>3.5時間</b></td><td><b>正味削減2.5時間</b></td></tr>
                    </table>`,
                cues: [
                    { say: '継続を決める前に、コストを漏れなく数えます。月次の取りまとめを例にします。' },
                    { say: '整理と確認の時間は減りました。' },
                    { say: '一方で、システム保守、抜き取り確認、テストセット更新が増えました。' },
                    { say: 'すべて足して、項目ごとの負担者をはっきり書きます。' },
                    { say: 'ほかの部署が負担する時間は、先に相手に確認してから数えます。' }
                ]
            },
            {
                html: `
                    <h2>試行で残るもの</h2>
                    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:28px;align-items:stretch">
                        ${box('基準値', 'もとの所要時間と誤りの数', '0+0.6')}${box('テストセット', 'どこで誤るか', '0+1.2')}${box('権限表', '誰が何をでき、どこを人が見るか', '0+1.8')}${box('ログ', '何をして、何を変えたか', '0+2.4')}
                    </div>
                    <div class="paper" data-in="1"><span class="tag">人工智慧基本法（AI基本法）、2026年1月14日公布・施行</span><p>政府がAIを使うには、<span data-hl="2">リスクを評価し</span>、<span data-hl="2+1.2">使用規範か内部統制の仕組み</span>を定める</p></div>`,
                cues: [
                    { say: '基準値、テストセット、権限表、ログは、システムが替わっても使えます。' },
                    { say: 'AI基本法は、2026年1月に公布、施行されました。' },
                    { say: '政府のAI利用には、リスク評価と、使用規範か内部統制が求められます。先の4つがその中身になります。' }
                ]
            },
            {
                html: `
                    <h2>1ページにまとめて、上司の判断材料に</h2>
                    <div class="paper" style="padding:30px 52px"><span class="tag">AI試行の提案</span>
                        <table style="font-size:40px">
                            <tr data-in="0+0.6"><td style="width:30%;padding:16px 0"><b>業務と頻度</b></td><td style="padding:16px 0">どの業務を、どのくらいの頻度で行うか</td></tr>
                            <tr data-in="1"><td style="padding:16px 0"><b>基準値と成功条件</b></td><td style="padding:16px 0">現状と、何をもって成功とするか</td></tr>
                            <tr data-in="2"><td style="padding:16px 0"><b>中止の条件</b></td><td style="padding:16px 0">何を見たら止めるか</td></tr>
                            <tr data-in="3"><td style="padding:16px 0"><b>人の判断と更新</b></td><td style="padding:16px 0">どの工程を人が決め、版の変更にどう対応するか</td></tr>
                            <tr data-in="4"><td style="padding:16px 0;border:0"><b>責任者</b></td><td style="padding:16px 0;border:0">運用開始後に誰が引き継ぐか</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: '次の題材は、あなた自身の業務です。まず、何をどのくらいの頻度で行うかを書きます。' },
                    { say: '今の所要時間と誤りの数はいくつで、どの数値なら成功といえるでしょうか。' },
                    { say: 'どんな場合に止めるかも、先に書いておきます。' },
                    { say: '次に、必ず人が決める工程と、モデルや文書の更新時の対応を書きます。' },
                    { say: '最後は責任者です。試行が終わった後、引き継ぐ人が必要です。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>ここからはあなたの番です</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>毎日の指標を見て、介入する日を決める</span></li>
                        <li data-in="1"><span>自分の業務で、1ページの試行提案を書く</span></li>
                        <li data-in="2"><span>最後の4日間を進め、副署長に提言する</span></li>
                        <li data-in="3"><span>修了評価</span></li>
                    </ol>
                    <p class="end-note" data-in="3+0.8">ナレーションはAI音声合成です。実務では法令の原文と署内の規定に従ってください。</p>`,
                cues: [
                    { say: 'ここからはあなたの番です。まず毎日の指標を見て、介入するかを決めてください。' },
                    { say: '続いて部署の業務を題材に、1ページの試行提案を書きます。' },
                    { say: 'そして最後の4日間を進め、提言を出してください。' },
                    { say: '最後は修了評価です。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
