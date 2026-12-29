(() => {
    // 12個の箇所ブロック。hit は検索で見つかった箇所
    const chunks = (at, hit = [], hitAt) => `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:18px">${Array.from({ length: 12 }, (_, i) =>
        `<div data-in="${at}+${(i * 0.06).toFixed(2)}" data-fx="fade" style="position:relative;height:104px;background:var(--mist);display:flex;align-items:center;justify-content:center;font-size:32px">箇所 ${i + 1}${hit.includes(i) ? `<span data-in="${hitAt}" data-fx="fade" style="position:absolute;inset:0;background:var(--red);color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center">箇所 ${i + 1}</span>` : ''}</div>`).join('')}</div>`;

    window.VIDEO = {
        title: '中級コース モジュール2　コンテキストとナレッジベース：正しい資料を渡す',
        head: '中級コース モジュール2　第2週',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">中級コース モジュール2　コンテキストとナレッジベース</p>
                    <h1>誤答したとき、<br>何を読んでいたのか</h1>
                    ${weeks(2)}`,
                cues: [
                    { say: '内部の手引Q&Aが動き始めました。ときどき、断定的に誤った答えを返します。' },
                    { say: '原因の多くは、読んだ資料にあります。' }
                ]
            },
            {
                html: `
                    <h2>毎回すべてを読むわけではない</h2>
                    <div class="cols wide-right" style="align-items:center;gap:80px">
                        <div class="paper" data-in="0" style="height:430px"><span class="tag">内部の手引と通知</span><p class="big" style="font-size:70px">140件</p><p class="muted">版の日付があり、旧版も残る</p></div>
                        <div>${chunks('1')}<p data-in="2" style="margin-top:30px">箇所ごとに分けて保存</p></div>
                    </div>`,
                cues: [
                    { say: '部署の手引と通知は、140件あります。' },
                    { say: 'ナレッジベースに入れると、システムはまず文書を分割します。' },
                    { say: '分けた箇所は、それぞれ別に保存します。' },
                    { say: '分け方が変われば、後で読める内容も変わります。' }
                ]
            },
            {
                html: `
                    <h2>箇所を探し、それをもとに答える</h2>
                    <div class="say" data-in="0" style="justify-self:start"><b>同僚</b>感染症対応の応援に出た分の代休は、いつまで取れますか。</div>
                    <div class="cols" style="align-items:center;gap:80px">
                        ${chunks('0', [4, 5], '1')}
                        <div style="display:grid;gap:36px">
                            <p data-in="1"><span class="chip red">最も近い箇所を探す</span></p>
                            <p data-in="2" class="big" style="font-size:48px">その箇所だけをもとに回答</p>
                            <p data-in="3" class="muted">ほかの箇所の内容は、この質問では使わない</p>
                        </div>
                    </div>`,
                cues: [
                    { who: '同事', label: '同僚', say: '感染症対応の応援に出た分の代休は、いつまで取れますか。' },
                    { say: 'システムは質問を受けると、まず最も近い箇所をいくつか探します。' },
                    { say: 'そしてAIに、その箇所をもとに回答させます。' },
                    { say: '見つからなかった内容は、今回は目に入りません。' }
                ]
            },
            {
                html: `
                    <h2>回答は箇所どおりでも、半分欠けている</h2>
                    <div class="cols stretch">
                        <div class="paper" data-in="0" style="font-size:44px"><span class="tag">文書の原文　自作の例</span>
                            <p>代休は<span data-hl="0+1">6か月以内</span>に取得する。</p>
                            <p data-in="2"><span data-hl="2+0.5">ただし、感染症対応を支援した者は、1年まで延長できる。</span></p></div>
                        <div class="paper" data-in="1" style="font-size:41px"><span class="tag ai">Q&Aアシスタントの回答</span>
                            <p>代休は<span class="bad" data-hl="3">6か月以内</span>に取得してください。</p><p class="muted" style="font-size:32px">出典：服務規定</p></div>
                    </div>
                    <p data-in="3+0.6" class="big" style="font-size:46px">断定的で出典も正しいのに、支援した職員は誤解する</p>`,
                cues: [
                    { say: '例を見ます。原文の最初の文には、代休は6か月以内とあります。' },
                    { say: 'Q&Aアシスタントもそう答え、出典も付けました。' },
                    { say: 'しかし後にただし書きがあり、感染症対応を支援した人は1年まで延長できます。' },
                    { say: 'ただし書きは別の箇所に分かれていて、見つかりませんでした。' }
                ]
            },
            {
                html: `
                    <h2>誤答のときは、3つを順に調べる</h2>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="0+1.5" style="min-height:420px"><p class="big" style="font-size:60px;color:var(--teal)">1　文書</p><p>文書に答えはあるか</p><p data-in="2" style="margin-top:30px"><span class="chip">なければ文書を直す</span></p></div>
                        <div class="panel" data-in="3"><p class="big" style="font-size:60px;color:var(--teal)">2　箇所</p><p>取り出した箇所に、その一文があるか</p><p data-in="4" style="margin-top:30px"><span class="chip">なければ分け方と探し方</span></p></div>
                        <div class="panel" data-in="5"><p class="big" style="font-size:60px;color:var(--teal)">3　回答</p><p>箇所は正しいとして、読み方は正しいか</p><p data-in="6" style="margin-top:30px"><span class="chip">ここで指示とモデル</span></p></div>
                    </div>`,
                cues: [
                    { say: 'そこで、誤答のときは決まった順で調べます。' },
                    { say: '第1に、文書に答えがあるかどうか。' },
                    { say: 'なければ、どんなに良いモデルに替えても見つかりません。' },
                    { say: '第2に、取り出した箇所を開き、その一文があるかを見ます。' },
                    { say: 'なければ、文書の分け方と探し方に戻ります。' },
                    { say: '第3に、箇所は正しいのに、回答がそれと食い違う場合です。' },
                    { say: 'ここで初めて、指示の修正やモデルの変更を考えます。' }
                ]
            },
            {
                html: `
                    <h2>ナレッジベースに入れる前の5つの問い</h2>
                    <ol class="steps">
                        <li data-in="0"><span>旧版の文書はどうするか</span></li>
                        <li data-in="1"><span>どの文書の誰向けか、箇所から分かるか</span></li>
                        <li data-in="2"><span>表とただし書きは分断されていないか</span></li>
                        <li data-in="3"><span>権限が違う人は、何を検索できるか</span></li>
                        <li data-in="4"><span>改訂時、誰が差し替えるか</span></li>
                    </ol>`,
                cues: [
                    { say: '文書を入れる前に、旧版の扱いを決めます。' },
                    { say: '箇所を1つだけ見て、どの文書の誰向けか分かりますか。' },
                    { say: '表やただし書きが分断されていませんか。' },
                    { say: '閲覧制限のある内容は、入れた後、誰が検索できますか。' },
                    { say: '文書が改訂されたら、誰が差し替えますか。' }
                ]
            },
            {
                html: `
                    <h2>固定の質問を残し、変更のたびに聞く</h2>
                    <table>
                        <tr><th style="width:52%">固定の質問　自作の例</th><th>変更前</th><th>変更後</th></tr>
                        <tr data-in="0"><td>代休の期限に例外はあるか</td><td data-in="1">　</td><td data-in="2">　</td></tr>
                        <tr data-in="0+0.5"><td>国内出張の旅費はいつまでに精算するか</td><td data-in="1">　</td><td data-in="2">　</td></tr>
                        <tr data-in="0+1"><td>手引にないことに、どう答えるか</td><td data-in="1">　</td><td data-in="2">　</td></tr>
                    </table>
                    <p class="big" data-in="3" style="font-size:48px">設定、文書、モデルを変えたら、聞き直す</p>`,
                cues: [
                    { say: 'さらに固定の質問を用意します。手引にないことも含めます。' },
                    { say: '変更の前に一度聞き、見つかった箇所と回答を記録します。' },
                    { say: '変更後にもう一度聞き、正しかった回答が誤りになっていないかを見ます。' },
                    { say: '設定、文書、モデルのどれを変えても同じです。' }
                ]
            },
            {
                html: `
                    <h2>共通指示：どの件もこれに従う</h2>
                    <div class="cols wide-right" style="align-items:center;gap:80px">
                        <div style="display:grid;gap:26px">
                            <div class="say" data-in="0"><b>個人で使う</b>違うので、一言足そう。</div>
                            <p class="muted" data-in="1">チームの業務フローには<br>この機会がない</p>
                        </div>
                        <div>
                            <div class="paper" data-in="2"><span class="tag">同じ指示</span><p>毎週の60件の報告に適用</p></div>
                            <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:12px;margin-top:30px">${Array.from({ length: 60 }, (_, i) => `<i data-in="2+${(0.4 + i * 0.02).toFixed(2)}" data-fx="fade" style="display:block;height:44px;background:var(--teal)"></i>`).join('')}</div>
                        </div>
                    </div>`,
                cues: [
                    { say: '2つ目は指示です。自分で使うなら、結果がおかしいときは一言足します。' },
                    { say: 'チームの業務フローには、その機会がありません。' },
                    { say: '60件の報告には、すべて同じ指示が使われます。' },
                    { say: 'あいまいな部分の影響は、多くの件で繰り返されます。' }
                ]
            },
            {
                html: `
                    <h2>書いていない状況は、AIが判断する</h2>
                    <div class="paper" data-in="0" style="font-size:42px"><span class="tag">受信した報告　自作の例</span>
                        <p>当所の5月の健康教育について、<span data-hl="1">前回の報告を訂正します</span>。</p>
                        <p>出席者は<span data-hl="2">約20人</span>です。</p></div>
                    <div class="cols">
                        <p data-in="1+0.5"><span class="chip red">前の分と置き換えるか、別の回か</span></p>
                        <p data-in="2+0.5"><span class="chip red">20と書くか、要確認とするか</span></p>
                    </div>
                    <p data-in="3" class="big" style="font-size:52px">指示を書く段階で決めておく</p>`,
                cues: [
                    { say: 'たとえば、保健所から訂正の連絡が届きます。' },
                    { say: '前の報告と置き換えるのか、別の回として数えるのか。' },
                    { say: '人数が約20人なら、20と書くのか、確認待ちの印を付けるのか。' },
                    { say: '指示にない事柄は、AIが自分で判断します。' }
                ]
            },
            {
                html: `
                    <h2>指示、例、知識は分けて置く</h2>
                    <table>
                        <tr><th style="width:40%">内容</th><th style="width:30%">置き場所</th><th>改める時期</th></tr>
                        <tr data-in="1"><td>役割、手順、止める条件</td><td><b>共通指示</b></td><td>ルールが変わったとき</td></tr>
                        <tr data-in="2"><td>良い例と悪い例</td><td><b>指示の添付</b></td><td>新種の誤りが出たとき</td></tr>
                        <tr data-in="3"><td>手引、通知、様式</td><td><b>ナレッジベース</b></td><td>文書の改訂当日</td></tr>
                        <tr data-in="4"><td>今回受信した報告</td><td><b>実行時に渡す</b></td><td>毎回</td></tr>
                    </table>`,
                cues: [
                    { say: '分けて置くのは、更新する時期が違うからです。' },
                    { say: '役割、手順、作業を止める条件は、共通指示に書きます。' },
                    { say: '良い例と悪い例は、指示に数件添付します。' },
                    { say: '手引と通知はナレッジベースに置き、改訂の当日に差し替えます。' },
                    { say: '今回受信した報告は、実行するときに渡します。' },
                    { say: '同じ規定を2か所に写すと、改訂で片方だけ直しがちです。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>ここからはあなたの番です</h2>
                    <ol class="steps">
                        <li data-in="0+0.5"><span>ナレッジベースの設定を変え、6つの質問を再実行</span></li>
                        <li data-in="1"><span>共通指示の要素を増減し、出力の変化を見る</span></li>
                        <li data-in="2"><span>ナレッジベースの3問に答える</span></li>
                    </ol>
                    <p class="big" data-in="3" style="font-size:56px">変更のたびに、見つかった箇所を開いて確かめる</p>
                    <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実際の業務は法令の原文と署内の規定に従ってください。</p>`,
                cues: [
                    { say: 'ここからはあなたの番です。まず設定を変え、同じ6つの質問で試します。' },
                    { say: '次に、共通指示の要素を1つずつ足し、出力の変化を見ます。' },
                    { say: '最後に、ナレッジベースの3問に答えます。' },
                    { say: '結果がおかしいときは、まず何を見つけたのかを確かめます。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
