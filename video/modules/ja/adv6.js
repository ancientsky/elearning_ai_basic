(() => {
    const cells = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
    const depth = (name, n, b, at) => `<div style="display:grid;grid-template-columns:260px 1fr;gap:30px;align-items:center" data-in="${at}"><h3>${name}</h3><div style="display:flex;gap:28px;align-items:center"><i style="display:block;height:76px;width:${n * 66}px;background:var(--teal)"></i><b style="white-space:nowrap">${n}人日</b><span class="muted" style="font-size:34px">${b}</span></div></div>`;
    const col = (head, items, at) => `<div class="panel" data-in="${at}" style="padding:30px 36px"><h3 style="font-size:40px">${head}</h3>${items.map(x => `<p style="border-top:2px solid var(--line);padding:16px 0;margin-top:14px">${x}</p>`).join('')}</div>`;

    window.VIDEO = {
        title: '上級コース モジュール6　全署のガバナンスと意思決定：限られた注意を必要な所に向ける',
        head: '上級コース モジュール6　11/15～11/26',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">上級コース モジュール6　全署のガバナンスと意思決定</p>
                    <h1>限られた注意を、<br>どこに向けるか</h1>
                    ${terms(6)}`,
                cues: [{ say: '最後の2週間です。1つのシステムは対処できました。次は10件が相手です。審査の人手は限られ、契約も更新の時期です。' }]
            },
            {
                html: `
                    <h2>全署の棚卸し：回答は10件</h2>
                    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:26px">
                        ${cells(10, i => `<div class="panel" data-in="0+${(0.3 + i * 0.12).toFixed(2)}" style="height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;position:relative"><h3>${i + 1}件目</h3>${[2, 5, 8].includes(i) ? '<span class="chip red" data-in="1" data-fx="fade">未把握</span>' : ''}</div>`)}
                    </div>
                    <p class="big" data-in="2" style="font-size:60px">書き出してくれた職員に、まず感謝する</p>`,
                cues: [
                    { say: '最初の棚卸しで、各部から使用中の道具が10件挙がりました。' },
                    { say: 'うち3件は、情報システム部門が把握していませんでした。' },
                    { say: 'まず、書き出してくれた職員に感謝します。そうすれば、次も書いてもらえます。' }
                ]
            },
            {
                html: `
                    <h2>深さで、かかる人手は大きく違う</h2>
                    <div style="display:grid;gap:40px">
                        ${depth('登録のみ', 1, '存在を把握', '0+1.5')}${depth('簡易審査', 3, '書類を見て規則を定める', '1+1.0')}${depth('完全審査', 10, '実地テスト', '1+2.0')}
                    </div>
                    <p class="big" data-in="2" style="font-size:56px">10件すべて完全審査なら100人日。<span class="red">使えるのは50</span></p>`,
                cues: [
                    { say: '棚卸しの後は、1件ごとに、どこまで見るかを決めます。' },
                    { say: '登録のみは1人日、簡易審査は3人日、完全審査は10人日かかります。' },
                    { say: '10件すべてを完全審査すると100人日です。使えるのは50人日だけです。' },
                    { say: 'かといって全部を登録だけにすると、何も見ていないのと同じです。' }
                ]
            },
            {
                html: `
                    <h2>深さを決める前に、確かめる</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:42%">棚卸し表の項目</th><th>例：旅客の情報から隔離日数を提案</th></tr>
                        <tr data-in="0+0.8"><td><b>使う人</b></td><td>検疫の担当者</td></tr>
                        <tr data-in="1"><td><b>影響を受ける人</b></td><td>旅客本人</td></tr>
                        <tr data-in="2"><td><b>何に影響するか</b></td><td>外出できるか、働けるか</td></tr>
                        <tr data-in="3"><td><b>気づいて異議を申し立てられるか</b></td><td>根拠と申立て先を知らせているかによる</td></tr>
                    </table>`,
                cues: [
                    { say: '深さを決める前に、いくつか確かめます。まず、誰が使うかです。' },
                    { say: '次に、誰が影響を受けるかです。使う人と同じとは限りません。' },
                    { say: '個人の権利利益や健康、補助金に影響するかも問います。' },
                    { say: '誤りがあったとき、その人が気づいて、異議を申し立てる機会があるでしょうか。' }
                ]
            },
            {
                html: `
                    <h2>技術が近くても、深さは変わる</h2>
                    <table style="font-size:38px">
                        <tr><th style="width:42%">用途（例）</th><th>誤ったとき</th><th style="width:19%">審査の深さ</th></tr>
                        <tr data-in="0+0.6"><td>下水採水の当番表の下書き</td><td>担当者が気づき、その場で直す</td><td><span class="chip">登録のみ</span></td></tr>
                        <tr data-in="1"><td>検疫ホテルの異常連絡の分類</td><td>対応が遅れても、理由が分からない</td><td><span class="chip">簡易審査</span></td></tr>
                        <tr data-in="2"><td>旅客の隔離日数の提案</td><td>行動と仕事に影響する</td><td><span class="chip red">完全審査</span></td></tr>
                    </table>
                    <p data-in="3">見るのは、<span data-hl="3+0.4">どこで使い、誰に影響するか</span></p>`,
                cues: [
                    { say: '3つの例を見ます。当番表の下書きは、担当者が誤りに気づけるので、登録で足ります。' },
                    { say: '連絡の分類は、誰が先に対応されるかを決めるので、使い方を確認します。' },
                    { say: '隔離日数の提案は、人の行動と仕事に直接影響するため、完全審査にします。' },
                    { say: '深さは、どこで使い、誰に影響するかで決めます。技術の新しさではありません。' }
                ]
            },
            {
                html: `
                    <h2>法令と指針</h2>
                    <div style="display:grid;gap:20px">
                        <style>.scene .paper.law { padding: 20px 36px; font-size: 34px; line-height: 1.55; } .paper.law .tag { margin-bottom: 4px; }</style>
                        <div class="paper law" data-in="0"><span class="tag">人工智慧基本法（AI基本法）第19条　2026年1月14日施行</span><p>政府がAIを使う業務では<span data-hl="1">リスク評価</span>を行い、<span data-hl="1+1.2">利用規範か内部統制の仕組み</span>を定める</p></div>
                        <div class="paper law" data-in="2"><span class="tag">人工知能リスク分類の枠組み　デジタル発展部、2026年7月に1.0版</span><p>棚卸し、特定、評価、対応。用途に高低のラベルは直接付けない</p></div>
                        <div class="paper law" data-in="3"><span class="tag">雇用主がAIを利用する際の労働者の権利保護に関する指針　2026年12月</span><p>採用や人事評価などの重要な決定は、最終的に人が判断することが望ましい</p></div>
                    </div>`,
                cues: [
                    { say: '人工智慧基本法は、2026年1月に施行されました。', tts: '人工知能基本法は、2026年1月に施行されました。' },
                    { say: '政府がAIを使う業務では、リスクを評価し、利用の規範か内部統制の仕組みを定めます。' },
                    { say: '人工知能リスク分類の枠組みは、高低のラベルを直接は付けません。各機関が用途に応じて判断します。' },
                    { say: '雇用主がAIを利用する際の労働者の権利保護に関する指針です。採用や人事評価の決定は、人の最終判断が望ましいとしています。' }
                ]
            },
            {
                html: `
                    <h2>契約：事故の日に役立つか</h2>
                    <div class="paper"><span class="tag">検疫ホテルの配膳契約（例）</span><p>乙は<span data-hl="1">状況に応じて</span>配膳時刻を調整<span data-hl="1+0.3">できる</span>。<span data-hl="2">必要に応じて</span>甲に通知し、関連する費用は<span data-hl="3">別途協議</span>する。</p></div>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="4"><h3>誰が</h3><p>どちら側の、どの窓口か</p></div>
                        <div class="panel" data-in="4+0.6"><h3>いつ</h3><p>何日前、何時間以内</p></div>
                        <div class="panel" data-in="4+1.2"><h3>どう確かめる</h3><p>どの記録で守ったと分かるか</p></div>
                    </div>`,
                cues: [
                    { say: '契約書は、必要になる日まで、誰も読み返しません。' },
                    { say: '「状況に応じて」や「できる」を見たら、立ち止まります。' },
                    { say: '「必要に応じて」は、誰が必要だと判断するのでしょうか。' },
                    { say: '「別途協議」は、まだ話し合っていないという意味です。' },
                    { say: '誰が、いつまでに行い、どう確かめるかが分かるまで書きます。' }
                ]
            },
            {
                html: `
                    <h2>1つのシステムに、1ページの説明書</h2>
                    <p class="sub" data-in="0">管理職にも当直の職員にも分かる</p>
                    <div class="cols c3 stretch">
                        ${col('何をするものか', ['システムと用途', '誤りの影響を受ける人', '持っている能力'], '1')}
                        ${col('どこまで、どう止める', ['自律の段階', '停止の方法', '段階を下げる条件'], '2')}
                        ${col('その後の担当', ['停止中の代替手順', '更新のしかた', '責任者と代理者'], '3')}
                    </div>`,
                cues: [
                    { say: '使い続けるシステムは、1件ずつ1ページの説明書にまとめます。管理職にも当直の職員にも分かる内容にします。' },
                    { say: 'まず、何をするものか、誤りは誰に影響するかを書きます。' },
                    { say: '次に、どこまで実行できるか、どう止めるかを書きます。' },
                    { say: '最後に、その後誰が面倒を見るか、休暇中は誰が代理するかを書きます。' }
                ]
            },
            {
                html: `
                    <h2>12週間で、手元に残ったもの</h2>
                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-items:stretch">
                        ${[['構成と権限の表', 'どの操作を自分でしてよいか', '0+0.6'], ['コンテキストと記憶の一覧', '何を見て、何を覚えるか', '0+1.2'], ['コードのテストデータ', '計算が合っているか', '0+1.8'], ['テスト問題と演習の記録', 'どこで誤るか', '1'], ['対応カードと通知設定', 'どう止め、いつ人を呼ぶか', '1+0.6'], ['棚卸し表と説明書', '全署に何があり、誰が担当か', '1+1.2']].map(([a, b, at]) => `<div class="panel" data-in="${at}" style="padding:22px 24px"><h3 style="font-size:36px">${a}</h3><p style="font-size:30px">${b}</p></div>`).join('')}
                    </div>
                    <p class="big" data-in="2" style="font-size:54px">モデルが替わっても、文書は残る</p>`,
                cues: [
                    { say: '前の10週間で、権限の表、記憶の一覧、コードのテストデータがそろいました。' },
                    { say: 'テスト問題と対応カードもあります。今回の棚卸し表と説明書が加わります。' },
                    { say: 'モデルやベンダーは、今後替わります。これらの文書は使い続けられます。稼働できる理由を問われたら、これを示して答えます。' }
                ]
            },
            {
                html: `
                    <h2>稼働前の最後の5日間</h2>
                    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:22px">
                        ${['11/22', '11/23', '11/24', '11/25', '11/26'].map((d, i) => `<div class="panel" data-in="0+${(0.3 + i * 0.25).toFixed(2)}" style="text-align:center;padding:30px 10px;${i === 4 ? 'background:var(--mist)' : ''}"><h3>${d}</h3><p>${i === 4 ? '稼働の審議' : '1つの判断'}</p></div>`).join('')}
                    </div>
                    <div style="display:grid;gap:26px">
                        <div class="meter" data-in="1"><span>住民とデータの安全</span><div class="track"><div class="fill" style="--v:60"></div></div><b></b></div>
                        <div class="meter" data-in="1+0.5"><span>関係者の信頼</span><div class="track"><div class="fill" style="--v:55"></div></div><b></b></div>
                        <div class="meter" data-in="1+1.0"><span>長く維持する力</span><div class="track"><div class="fill" style="--v:50"></div></div><b></b></div>
                    </div>
                    <p data-in="2">12月1日から24時間稼働できるか、金曜に提言する</p>`,
                cues: [
                    { say: '稼働の前に、まだ5日あります。毎日、対処すべきことが持ち込まれます。' },
                    { say: 'あなたの判断は、安全、信頼、そして長く維持する力を左右します。' },
                    { say: '金曜には、副署長に提言します。流行期にシグナルデスクを24時間稼働できるのか。根拠は何か。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>次はあなたの番</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>50人日を配分し、契約の6条を確認する</span></li>
                        <li data-in="1"><span>自分のシステムの説明書を書く</span></li>
                        <li data-in="2"><span>最後の5日間を進め、提言する</span></li>
                        <li data-in="3"><span>修了評価</span></li>
                    </ol>
                    <p class="end-note" data-in="3+0.8">この動画のナレーションはAI音声合成です。実務では法令の原文と署内の規定に従ってください。</p>`,
                cues: [
                    { say: '次はあなたの番です。まず審査の人手を配分し、続いて契約書を確認します。' },
                    { say: '次に、部署で使っている、または使う予定のシステムを1つ選び、説明書を書きます。' },
                    { say: 'それから最後の5日間を進み、提言をまとめます。' },
                    { say: '最後は修了評価です。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
