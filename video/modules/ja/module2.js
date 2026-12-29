(() => {
    // 同一個位置先後出現兩段文字：舊的淡出、新的淡入
    const later = at => { const [c, s] = at.split('+'); return `${c}+${(Number(s) || 0) + 0.45}`; };
    const swap = (at, was, now) => `<p style="display:grid;margin:0"><span style="grid-area:1/1" class="muted" data-out="${at}">${was}</span><span style="grid-area:1/1" data-in="${later(at)}" data-fx="fade">${now}</span></p>`;
    const cell = (at, name, sub, hot) => `<div class="panel" data-in="${at}" style="padding:26px 34px${hot ? ';background:var(--red-bg)' : ''}"><h3${hot ? ' class="red"' : ''}>${name}</h3><p style="font-size:32px">${sub}</p></div>`;

    window.VIDEO = {
        title: 'モジュール2　依頼の技術：4要素からコンテキスト設計へ',
        head: 'モジュール2　10/20（火）',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">モジュール2　依頼の技術</p>
                    <h1 style="font-size:92px">同じツールで、使える初稿も、<br>中身のない文章も出る</h1>
                    ${days('10/20')}`,
                cues: [{ say: '昨日は報道発表を止めました。今日はあなたが、AIに仕事を頼みます。' }]
            },
            {
                html: `
                    <div class="cols wide-right" style="align-items:center">
                        <p class="huge red">08:40</p>
                        <div style="display:grid;gap:28px">
                            <div class="say" data-in="1"><b>部長</b>今日中に23校すべてに通知を届けたい。まずAIに案を作らせて。</div>
                            <div class="say" data-in="2"><b>同僚</b>前に研修の日程が変わったときもAIに書かせました。丁寧な文章でしたが、部屋を間違える人が続出しました。</div>
                        </div>
                    </div>`,
                cues: [
                    { say: '朝8時40分、部長があなたの席に来ました。' },
                    { who: '組長', label: '部長', say: '今日中に23校すべてに通知を届けたい。まずAIに案を作らせて。' },
                    { who: '同事', label: '同僚', say: '前に研修の日程が変わったときもAIに書かせました。丁寧な文章でしたが、部屋を間違える人が続出しました。' },
                    { say: '手を動かす前に、そのとき何と頼んだのかを見てみます。' }
                ]
            },
            {
                html: `
                    <h2>一言の依頼で返る、丁寧で中身のない文章</h2>
                    <div class="cols wide-right">
                        <div class="prompt" data-in="0"><b>同僚の依頼</b>
研修の日程変更のお知らせを書いてください。</div>
                        <div class="paper" data-in="0+1.6"><span class="tag ai">AIが書いた文章</span>
                            <p>職員の皆様</p>
                            <p>予定していた研修は<span class="bad" data-hl="1">都合により日程を変更します</span>。ご迷惑をおかけします。詳しくは<span class="bad" data-hl="1+0.6">担当部署にお問い合わせください</span>。</p></div>
                    </div>
                    <div class="cols c3 big" style="font-size:52px">
                        <p data-in="1+1.2">いつに変わる？</p><p data-in="1+2.2">場所はどこ？</p><p data-in="1+3">申し込み直し？</p>
                    </div>`,
                cues: [
                    { say: '頼んだのは一言だけです。AIはすぐに、体裁の整った文章を書きました。' },
                    { say: 'でも受け取った人は聞くでしょう。いつに変わるのか。場所はどこか。申し込み直しは必要か。' },
                    { say: '誰も伝えていないので、AIは答えられません。' }
                ]
            },
            {
                html: `
                    <h2>4要素は今も使える。比重が変わった</h2>
                    <table>
                        <tr><th style="width:17%">4要素</th><th style="width:20%">現在の比重</th><th>調整のしかた</th></tr>
                        <tr data-in="0+0.4"><td><b>役割</b></td><td class="muted"><span data-in="1">↓ 低下</span></td><td><span data-in="1+0.4">一言で十分。主に口調に影響する</span></td></tr>
                        <tr data-in="0+0.7"><td><b>タスク</b></td><td class="red"><span data-in="2">↑ 上昇</span></td><td><span data-in="2+0.4">誰が読み、何を決めるのか</span></td></tr>
                        <tr data-in="0+1"><td><b>形式</b></td><td><span data-in="3">→ 横ばい</span></td><td><span data-in="3+0.4">見本は説明より効果がある</span></td></tr>
                        <tr data-in="0+1.3"><td><b>制約</b></td><td class="red"><span data-in="4">↑ 上昇</span></td><td><span data-in="4+0.4">なぜいけないかを説明する</span></td></tr>
                    </table>`,
                cues: [
                    { say: '役割、タスク、形式、制約の4要素は、今も役に立ちます。変わったのは比重です。' },
                    { say: '役割は一言で十分です。主に口調が変わるだけで、内容が正しくなるわけではありません。' },
                    { say: 'タスクは詳しく伝えます。誰が読み、読んだ後に何を決めるのかです。' },
                    { say: '形式は今も重要です。認めた見本を添えると、言葉で説明するより伝わります。' },
                    { say: '制約には理由を添えます。違いは、このあと見ます。' }
                ]
            },
            {
                html: `
                    <h2>同じ件を、もう一度依頼する</h2>
                    <div class="cols stretch">
                        <div class="panel" style="display:grid;gap:22px;align-content:start;font-size:35px">
                            <p style="font-size:27px;font-weight:700" class="muted">あなたの依頼</p>
                            <p data-in="0+1.6"><b style="color:var(--teal)">読者</b>　申込済みの40人。参加の可否を決める</p>
                            <p data-in="2"><b style="color:var(--teal)">素材</b>　これだけを使う：11/12 14:00、2階研修室に変更。再申込は不要。欠席は11/9までに返信</p>
                            <p data-in="3"><b style="color:var(--teal)">形式</b>　見出しと3行</p>
                        </div>
                        <div class="paper" style="display:grid;gap:24px;align-content:start"><span class="tag ai" style="margin:0">AIが書いた文章</span>
                            <div style="font-size:42px;font-weight:700;line-height:1.45">${swap('1', '研修の日程調整について', '【日程変更】申込済みの方は<br>参加の可否をご確認ください')}</div>
                            ${swap('2+1.6', '研修は都合により変更します。', '11/12 14:00、2階研修室')}
                            ${swap('2+2.2', '詳しくは担当部署へ。', '申込済みの方は再申込不要')}
                            ${swap('3+1.2', 'ご迷惑をおかけします。', '欠席の方は11/9までに返信を')}
                        </div>
                    </div>`,
                cues: [
                    { say: '同じ日程変更の通知を、頼み方を変えて作ります。まず、読者と、読んで決めることを伝えます。' },
                    { say: '見出しがすぐに変わりました。受け取った人は、自分に関係があるとわかります。' },
                    { say: '次に素材を渡し、これだけを使うように伝えます。日付と場所が入りました。' },
                    { say: '最後に形式です。見出しと3行にします。決まり文句が消え、してほしいことが残ります。' }
                ]
            },
            {
                html: `
                    <h2>「しないで」と言うときは、理由も添える</h2>
                    <div class="cols">
                        <div style="display:grid;gap:26px">
                            <div class="prompt" data-in="0+2"><b>禁止だけ</b>
講師の氏名は書かないで。</div>
                            <div class="paper" data-in="1"><span class="tag ai">AIが書いた文章</span><p>今回は<span class="bad" data-hl="1+2.4">ある病院の感染科部長</span>が講義します。</p></div>
                        </div>
                        <div style="display:grid;gap:26px">
                            <div class="prompt" data-in="2"><b>理由を加える</b>
講師の氏名は書かないで。<span class="good" data-hl="2+1.2">まだ承諾がないためです。</span></div>
                            <div class="paper" data-in="3"><span class="tag ai">AIが書いた文章</span><p><span class="good" data-hl="3+0.8">講師は決まり次第お知らせします。</span></p></div>
                        </div>
                    </div>
                    <p class="big" data-in="4" style="font-size:54px">理由は、思いつかなかった状況も塞ぐ</p>`,
                cues: [
                    { say: '次は制約です。講師はまだ依頼中なので、氏名は書かないで、と伝えます。' },
                    { say: 'AIは従いました。氏名はありません。ところが、ある病院の感染科部長、と書きました。' },
                    { say: '今度は理由も伝えます。相手の承諾がまだないからです。' },
                    { say: '今度は肩書も避け、決まり次第知らせる、とだけ書きました。' },
                    { say: '禁止は思いついた範囲しか塞げません。理由は、思いつかなかった範囲も塞ぎます。' }
                ]
            },
            {
                html: `
                    <h2>情報がなければ、わからないと言えるように</h2>
                    <p class="big" style="display:flex;align-items:baseline;gap:36px;font-size:66px"><span data-in="0+0.6">パソコン持参：</span>
                        <span style="display:grid"><span class="red" style="grid-area:1/1" data-in="1+1" data-out="2+1.6" data-fx="fade">40台を用意、持参不要</span>
                        <span style="grid-area:1/1" data-in="2+2.1" data-fx="fade"><span data-hl="3">【要記入】</span></span></span></p>
                    <div class="cols stretch" style="margin-top:36px;font-size:42px">
                        <div class="panel" data-in="1+1.4"><h3>指示がない場合</h3>もっともらしい答えが入り、<br>気づかないかもしれない</div>
                        <div class="panel" data-in="2"><h3 style="color:var(--teal)">一文を足す</h3>提供していない情報は【要記入】と<br>示し、自分で埋めないこと</div>
                    </div>`,
                cues: [
                    { say: 'もう1つ、伝え忘れたことがあります。受講者はパソコンを持参する必要があるでしょうか。' },
                    { say: '指示がなければ、AIが勝手に決め、しかも言い切るかもしれません。' },
                    { say: 'そこで一文を足します。提供していない情報は要記入と示し、自分で埋めないでください。' },
                    { say: '穴は残りますが、目に見えます。確認すれば埋められます。' }
                ]
            },
            {
                html: `
                    <h2>自分でも曖昧なら、先に質問させる</h2>
                    <div style="display:grid;gap:20px;margin-top:-10px">
                        <div class="say" data-in="0+1.8" style="padding:20px 36px"><b>あなた</b>書く前に最大5つ質問して。内容が大きく変わる点に絞り、想定する前提も示して。</div>
                        <div class="paper" data-in="1+2" style="width:1240px;margin-left:auto;padding:20px 40px"><span class="tag ai" style="margin:0">AI</span>
                            <p>1. <span data-hl="2">申込済みの人は、再申込が必要ですか。</span>（前提：不要）</p>
                            <p>2. 欠席の人は、いつまでに連絡しますか。（前提：前日）</p></div>
                        <div class="say" data-in="2" style="width:900px;padding:20px 36px"><b>同僚</b>あ、再申込のことは本当に伝え忘れていました。</div>
                    </div>`,
                cues: [
                    { say: '自分でも何がほしいのか曖昧なときは、先に質問させます。' },
                    { say: '質問の数を絞り、内容が変わる点だけを聞かせ、想定する前提も示させます。' },
                    { who: '同事', label: '同僚', say: 'あ、再申込のことは本当に伝え忘れていました。' },
                    { say: 'AIが聞いてくるのは、言うまでもないと思っていたことが多いのです。' }
                ]
            },
            {
                html: `
                    <h2>まとめると、1枚の依頼書になる</h2>
                    <div class="cols c3 stretch">
                        ${cell('0+0.5', '目的と読者', '誰が読み、何を決めるか')}
                        ${cell('0+0.8', '素材', 'どの資料に基づくか。それだけか')}
                        ${cell('0+1.1', '成果物の形', '長さと構成。できれば見本')}
                        ${cell('0+1.4', '禁止事項と理由', '何を避けるか、なぜか')}
                        ${cell('0+1.7', '不確かなとき', '印、空欄、それとも先に質問')}
                        ${cell('1', '確認の方法', 'どう点検するか。必要な材料を付けてもらう', true)}
                    </div>
                    <p class="big" data-in="3" style="font-size:54px">必要最小限の情報で、推測させない</p>`,
                cues: [
                    { say: 'ここまでをまとめると、1枚の依頼書になります。5つ目までは、すでに見ました。' },
                    { say: '6つ目は抜けやすい項目です。出てきたものをどう確認するかです。' },
                    { say: 'たとえば、使った日付を最後に一覧にさせれば、一度の照合で済みます。' },
                    { say: '情報が過不足なければ、AIは推測せずに済みます。これがコンテキスト設計です。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>ここからはあなたの番です</h2>
                    <ol class="steps">
                        <li data-in="1"><span>学校あての通知を分解し、初稿の変化を見る</span></li>
                        <li data-in="2"><span>依頼を書く：14通の報告メールを1枚の表に</span></li>
                    </ol>
                    <p class="big" data-in="3" style="font-size:62px">2つ目に選択肢はなく、自分の言葉だけ</p>
                    <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実務では法令の原文と署内規定に従ってください。</p>`,
                cues: [
                    { say: 'あなたの番です。' },
                    { say: 'まず分解実験です。要素を足したり外したりして、初稿の変化を見ます。' },
                    { say: '次に依頼を書きます。書式の違う14通のメールから、部長は午後3時に1枚の表を見ます。' },
                    { say: 'ここには選択肢がありません。自分の版を書き終えてから、対照版を開いてください。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
