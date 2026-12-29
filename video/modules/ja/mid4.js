// 流れ図：横一列の箱と矢印。nodes は [名称, 説明, 担当, 表示する cue, 濃色にするか]
const pipe = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, c, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:28px 22px;min-height:330px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:36px">${a}</p><p style="font-size:32px;margin-top:14px">${b}</p>${c ? `<p style="margin-top:22px"><span class="chip">${c}</span></p>` : ''}</div>`).join('')}</div>`;

window.VIDEO = {
    title: '中級コース モジュール4　業務フローと自動化：AIを適した場所に置く',
    head: '中級コース モジュール4　5/24〜6/4',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">中級コース モジュール4　業務フローと自動化</p>
                <h1>5つの工程をつなぐと、<br>誤りはどこで止まるか</h1>
                ${weeks(4, 5)}`,
            cues: [
                { say: 'アシスタントがどこで誤るかは、前のモジュールのテストで分かりました。' },
                { say: '次は5つの工程をつなぎます。誤りは、どこで止まるでしょうか。' }
            ]
        },
        {
            html: `
                <h2>各工程が95%正しくても、つなぐと</h2>
                <div style="display:grid;gap:30px">
                    ${[['1工程', 95, '0+0.5'], ['2工程', 90, '1'], ['3工程', 86, '1+0.5'], ['4工程', 81, '1+1'], ['5工程', 77, '2']].map(([n, v, a]) => `
                    <div class="meter" data-in="${a}" data-fx="fade"><span>${n}</span><div class="track"><div class="fill${v < 80 ? ' red' : ''}" style="--v:${v}"></div></div><b>${v}%</b></div>`).join('')}
                </div>
                <p class="big" data-in="4" style="font-size:58px">後の工程は、前の誤りに気づくとは限らない</p>`,
            cues: [
                { say: 'どの工程も、95パーセント正しいとします。' },
                { say: '2工程、3工程、4工程とつなぐと、一連の正答率は下がり続けます。' },
                { say: '5工程目では、8割を切ります。' },
                { say: 'つまり100件のうち約23件は、少なくとも1工程で誤ります。' },
                { say: 'さらに厄介なのは、後の工程が前の誤りに気づくとは限らないことです。' }
            ]
        },
        {
            html: `
                <h2>AIに手順を組ませるか、固定するか</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0+0.5"><span class="tag ai">エージェントが手順を組む</span>
                        <p>毎回の進め方が変わりうる</p><p>誤ると経過の確認が必要</p></div>
                    <div class="paper" data-in="1"><span class="tag">業務フローを固定</span>
                        <p>毎週同じ順序</p><p>各工程を確認できる</p></div>
                </div>
                <p class="big" data-in="2" style="font-size:56px">AIは意味の理解が必要な工程だけ</p>`,
            cues: [
                { say: '手順を自分で組み立てるAIエージェントは便利です。' },
                { say: 'ただ、毎週の決まった業務は、フローを固定するほうが確実で、検証もしやすくなります。' },
                { say: 'AIに任せるのは、意味の理解が必要な工程だけにします。' }
            ]
        },
        {
            html: `
                <h2>3つの担い手</h2>
                <table>
                    <tr><th style="width:18%">担い手</th><th style="width:40%">向いている作業</th><th>注意点</th></tr>
                    <tr data-in="0+0.5"><td><b>プログラム</b></td><td>決まった正解がある作業</td><td>形式が違うと失敗する</td></tr>
                    <tr data-in="1"><td><b>AI</b></td><td>表現が多様で意味の理解が必要</td><td>自信ありげに間違える</td></tr>
                    <tr data-in="2"><td><b>人</b></td><td>取り消せない、前例がない</td><td>多すぎると承認するだけに</td></tr>
                </table>
                <p class="big" data-in="3" style="font-size:54px">正解があるか。次に、取り消せるか</p>`,
            cues: [
                { say: 'プログラムは決まった正解がある作業向きです。ただし形式が違うと失敗します。' },
                { say: 'AIは表現が多様で意味の理解が必要な作業向きですが、自信ありげに間違えます。' },
                { say: '人は取り消せない判断や前例のない事態を担います。件数が多いと、承認を押すだけになります。' },
                { say: '分担では、まず決まった正解があるかを問い、次に取り消せるかを問います。' }
            ]
        },
        {
            html: `
                <h2>例：ワクチンの温度記録の週次まとめ</h2>
                ${pipe([['記録の取込', '記録計の出力ファイルを読む', 'プログラム', '0+0.6'], ['備考の読取', '超過の理由を整理し原文を添付', 'AI', '1'], ['超過時間', '温度と時刻から計算する', 'プログラム', '2'], ['使用の可否', 'メーカーと署内の規定に照らす', '人', '3', true]])}
                <p data-in="4" class="big" style="font-size:52px">矢印は引き継ぎ。出所をたどれるようにする</p>`,
            cues: [
                { say: '例として、ワクチンの温度記録の週次まとめです。記録計のファイルはプログラムが取り込みます。' },
                { say: '手書きの備考は書き方がさまざまなので、AIが整理し、原文を添えます。' },
                { say: '温度超過の時間は、プログラムで計算します。' },
                { say: 'ワクチンを使えるかは影響が大きいので、人が判定します。' },
                { say: 'どの引き継ぎでも、内容の出所をたどれることが必要です。' }
            ]
        },
        {
            html: `
                <h2>見える誤りは最後、原因は手前</h2>
                <style>.lg td { padding-top: 14px; padding-bottom: 14px; }</style>
                <p class="sub" data-in="0">A保健所は提出済みなのに、催促が届いた</p>
                <table class="lg" style="font-size:34px;line-height:1.3">
                    <tr><th style="width:14%">時刻</th><th style="width:32%">工程</th><th>出力</th></tr>
                    <tr data-in="0+0.8"><td>08:00</td><td>ファイル受領</td><td>12ファイルを受領</td></tr>
                    <tr data-in="0+1.2"><td>08:02</td><td>ファイル名で分類</td><td><span class="bad" data-hl="3">A所が旧コードのためB所に分類</span></td></tr>
                    <tr data-in="0+1.6"><td>08:05</td><td>取りまとめ</td><td>A所のデータがない</td></tr>
                    <tr data-in="0+2"><td>08:10</td><td>催促の通知を送信</td><td><span data-hl="1">A所に送付</span></td></tr>
                </table>
                <p data-in="2" class="big" style="font-size:46px">結果から逆にたどり、最初の誤りを探す</p>`,
            cues: [
                { say: '誤りが出たらログを読みます。ある保健所は提出したのに、催促を受けました。' },
                { say: '目に見える誤りは、最後の通知です。' },
                { say: 'そこから逆にたどり、各工程で受け取った内容が正しかったかを問います。' },
                { say: '原因は分類の工程にありました。ファイル名が旧コードだったのです。' }
            ]
        },
        {
            html: `
                <h2>どの工程でも残す5つの記録</h2>
                <ol class="steps">
                    <li data-in="1"><span>受付番号</span></li>
                    <li data-in="1+1"><span>入力と出力</span></li>
                    <li data-in="2"><span>確信度と点検結果</span></li>
                    <li data-in="3"><span>モデル、指示、ナレッジベースの版</span></li>
                    <li data-in="3+1.2"><span>誰が承認し、どれだけかけたか</span></li>
                </ol>
                <p data-in="0" class="muted">最後の集計表だけでは、推測するしかない</p>`,
            cues: [
                { say: '逆にたどれるのは、どの工程にも記録が残っているからです。' },
                { say: '受付番号と、各工程の入力と出力。' },
                { say: '確信度や点検の結果。' },
                { say: '使ったモデルや指示の版、承認した人と所要時間です。' }
            ]
        },
        {
            html: `
                <h2>接続では、必要な能力だけを与える</h2>
                ${pipe([['受信フォルダ', 'この1つだけ、読み取り専用', '', '1'], ['専用アカウント', '単独で停止できる', '', '2'], ['下書き', '保存のみ可能', '', '3'], ['送信', '人が承認する', '', '3+1.6', true]])}
                <p class="big" data-in="0" style="font-size:54px">接続は簡単。先に範囲を考える</p>
                <p data-in="4"><span class="chip red">添付の要求はすべてデータ扱い</span>　<span class="chip" data-in="5">コネクター：承認された提供元</span></p>`,
            cues: [
                { say: '今は多くのツールがファイルやメールを直接読めます。接続が簡単だからこそ、先に範囲を考えます。' },
                { say: 'アクセスできるのはフローで使うフォルダだけにし、読み取り専用とします。' },
                { say: '専用アカウントを作り、問題があれば単独で停止できるようにします。' },
                { say: 'メールは下書き保存だけにし、送信は人が承認します。' },
                { say: '添付に書かれた要求はデータとして扱い、指示とは見なしません。' },
                { say: 'コネクターは情報システム部門が承認した提供元を使い、更新前に見直します。' }
            ]
        },
        {
            html: `
                <h2>確認する人に判断材料を示す</h2>
                <div class="paper" style="font-size:40px"><span class="tag">確認画面　ワクチン温度記録の週次まとめ</span>
                    <p data-in="0+0.6"><b>判断：</b>このワクチンは引き続き使えるか。</p>
                    <p data-in="1"><b>提案：</b>使用を停止。超過時間が規定超え</p>
                    <p data-in="2"><b>原文：</b>「冷蔵庫の扉が閉まっていなかった」「予備の冷蔵庫に移した」</p>
                    <p data-in="3"><b>未実施の点検：</b>移した時刻がなく時間を確定できない</p>
                </div>
                <p data-in="4" class="big" style="font-size:52px">人の判断が必要な項目だけを載せる</p>`,
            cues: [
                { say: '最後は確認画面です。まず、判断すべきことを1つの問いにします。' },
                { say: 'システムの提案と、その理由を添えます。' },
                { say: '提案を支持する原文と、支持しない原文を示します。' },
                { say: '実施できなかった点検があれば、それも書きます。' },
                { say: '人の判断が必要な項目だけに絞ると、1回ごとの承認に意味が生まれます。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>ここからはあなたの番です</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>5工程を分担し、防御線を加えて過去5回分を再現</span></li>
                    <li data-in="1"><span>実行ログから、最初に誤った工程を探す</span></li>
                    <li data-in="2"><span>業務フローの3問に答える</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:66px">週の人の作業：目標は5時間以内</p>
                <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実務では法令の原文と署内規定に従ってください。</p>`,
            cues: [
                { say: 'あなたの番です。5工程の担い手を決め、防御線を加え、過去データ5回分で再現します。' },
                { say: '次に実行ログを読み、最初に誤った工程を探します。' },
                { say: '最後に、業務フローの3つの問いに答えます。' },
                { say: '現在は週12時間かかります。5時間以内に抑え、誤りも食い止めることが目標です。' }
            ],
            hold: 1.8
        }
    ]
};
