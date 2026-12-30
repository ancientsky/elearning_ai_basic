// 流れ図：nodes は [名称, 説明, 表示する cue, 濃色にするか]
const flow = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:28px 22px;min-height:270px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:36px">${a}</p><p style="font-size:32px;margin-top:14px">${b}</p></div>`).join('')}</div>`;

// 採取日ごとの棒：got は受信済み、add は未着の推定分
const bars = (days, got, add, atGot, atAdd) => `<div style="display:flex;gap:70px;align-items:flex-end;height:400px">${days.map((d, i) => `<div style="width:150px;text-align:center;font-size:32px">
    ${add[i] ? `<div data-in="${atAdd}" data-fx="fade" style="height:${add[i] * 15}px;border:4px dashed var(--red);border-bottom:0;background:var(--red-bg);line-height:${add[i] * 15}px">+${add[i]}</div>` : ''}
    <div data-in="${atGot}+${(i * 0.15).toFixed(2)}" data-fx="fade" style="height:${got[i] * 15}px;background:var(--teal);color:#fff;font-weight:700;line-height:${got[i] * 15}px">${got[i]}</div>
    <div class="muted" style="margin-top:8px">${d}</div></div>`).join('')}</div>`;

window.VIDEO = {
    title: '上級コース モジュール3　AIに書かせる分析コード：動くことと、正しいことは別',
    head: '上級コース モジュール3　10/4〜10/15',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">上級コース モジュール3　AIに書かせる分析コード</p>
                <h1>動くことと、<br>正しいことは別</h1>
                ${terms(3)}`,
            cues: [
                { say: 'シグナルデスクの分析で、AIにコードを書いてもらい始めました。' },
                { say: 'AIは速く書きます。できたコードは、たいてい動きます。' },
                { say: '問題は、あなたのデータの例外をAIが知らないことです。' }
            ]
        },
        {
            html: `
                <h2>エラーが出なくても、誤りはある</h2>
                <table style="font-size:40px">
                    <tr><th style="width:34%">並べ替え後の順位</th><th>文字として並べる</th><th>日付として並べる</th></tr>
                    <tr data-in="1"><td>1番目</td><td>9/10</td><td>9/3</td></tr>
                    <tr data-in="1+0.3"><td>2番目</td><td>9/17</td><td>9/8</td></tr>
                    <tr data-in="1+0.6"><td>3番目</td><td>9/3</td><td>9/10</td></tr>
                    <tr data-in="1+0.9"><td>末尾（最新とする）</td><td><span class="bad" data-hl="2">9/8</span></td><td><span class="good" data-hl="2">9/17</span></td></tr>
                </table>
                <p class="sub" data-in="0">下水の採水日程：最新の採水はいつか</p>`,
            cues: [
                { say: '例を挙げます。下水の採水記録から、最新の採水を探します。' },
                { say: '日付が文字として並べられると、9月10日が9月3日より前に来ます。' },
                { say: 'コードは末尾を取るので、9月8日になります。エラーは一度も出ません。' }
            ]
        },
        {
            html: `
                <h2>審査の根拠は、あなたの側にある</h2>
                <div class="cols c3 stretch">
                    <div class="paper" data-in="1"><span class="tag">列</span><p>どれがよく空欄か</p></div>
                    <div class="paper" data-in="1+1.2"><span class="tag">名称</span><p>どの病院が改称したか</p></div>
                    <div class="paper" data-in="1+2.4"><span class="tag">週</span><p>週は何曜日始まりか</p></div>
                </div>
                <p class="big" data-in="0" style="font-size:60px">書けなくても、審査はできる</p>`,
            cues: [
                { say: 'コードが書けなくても審査はできます。データを一番よく知るのはあなたです。' },
                { say: 'どの列がよく空欄か。どの病院が改称したか。週は何曜日に始まるか。' },
                { say: 'こうした点を1つずつ挙げ、コードのどこで処理しているかを尋ねます。' }
            ]
        },
        {
            html: `
                <h2>コードが分からなくてもできる5つのテスト</h2>
                <table>
                    <tr><th style="width:30%">テスト</th><th>何を見るか</th></tr>
                    <tr data-in="0+0.5"><td><b>件数の照合</b></td><td>工程ごとの増減には理由が要る</td></tr>
                    <tr data-in="1"><td><b>手計算</b></td><td>数件で先に答えを書いてから実行</td></tr>
                    <tr data-in="2"><td><b>変則データ</b></td><td>空欄、重複、否定文、週またぎの日付</td></tr>
                    <tr data-in="3"><td><b>県市を1つ抜く</b></td><td>「未受信」と出るか、0と出るか</td></tr>
                    <tr data-in="4"><td><b>過去の報告と比較</b></td><td>公表した数値を再計算</td></tr>
                </table>`,
            cues: [
                { say: 'コードを開かずにできるテストが5つあります。1つ目は、工程ごとの件数の照合です。' },
                { say: '2つ目は、数件のデータを用意し、先に答えを出してから実行することです。' },
                { say: '3つ目は、空欄、重複、否定文、週をまたぐ日付を混ぜることです。' },
                { say: '4つ目は、県市を1つ抜き、未受信と出るか、ゼロと出るかを見ることです。' },
                { say: '5つ目は、昨年公表した数値を使って計算し直すことです。' }
            ]
        },
        {
            html: `
                <h2>手計算テスト：答えを先に書く</h2>
                ${flow([['小さなデータ', '低温管理の記録6件。再送と日またぎを含む', '0+0.6'], ['手計算', '超過は合計2.5時間', '1'], ['コードを実行', '同じファイルを使う', '2'], ['比較', '違えば原因の記録を特定', '2+1.4', true]])}
                <p class="big" data-in="3" style="font-size:52px">直すたびに、同じデータで再実行</p>`,
            cues: [
                { say: '例えば、ワクチンの低温管理の記録を6件用意します。再送1件と、午前0時をまたぐ温度超過を入れます。' },
                { say: 'まず超過時間を手で計算して、書き留めます。' },
                { say: '次にコードを実行し、2つの数値を比べます。' },
                { say: 'このデータは残し、コードを直すたびに実行します。' }
            ]
        },
        {
            html: `
                <h2>直近の数日は、減って見える</h2>
                <p class="sub" data-in="0+0.5">検査陽性の件数（採取日別）。金曜の夜に見たグラフ</p>
                ${bars(['月', '火', '水', '木', '金'], [20, 20, 20, 15, 8], [0, 0, 0, 5, 12], '0+0.8', '3')}
                <p class="big" data-in="4" style="font-size:52px">未着の分を補う：ナウキャスティング</p>`,
            cues: [
                { say: '正しく計算できたら、次は数値の読み方です。これは金曜の夜までに届いた検査の件数です。' },
                { say: '最後の2日は、大きく減って見えます。' },
                { say: 'しかし、今日起きたことが今日中にすべて届くわけではありません。' },
                { say: '過去の記録をもとに未着の分を補うと、この週は実は横ばいです。' },
                { say: 'この方法を、ナウキャスティングと呼びます。' }
            ]
        },
        {
            html: `
                <h2>推定を使う前に確認する3点</h2>
                <table>
                    <tr><th style="width:30%">確認すること</th><th>具体的な問い方</th></tr>
                    <tr data-in="0+0.6"><td><b>バックテストしたか</b></td><td>過去の範囲に実数が収まったか</td></tr>
                    <tr data-in="1"><td><b>遅れ方は同じか</b></td><td>報告方法、送信時刻、連休の変化</td></tr>
                    <tr data-in="2"><td><b>違いが分かるか</b></td><td>受信分と推定分を区別できるか</td></tr>
                </table>`,
            cues: [
                { say: '使う前にバックテストをします。過去のデータで、実数が範囲に入る割合が公称どおりかを確かめます。' },
                { say: '報告方法の変更や連休があると、過去の遅れ方は当てはまらないことがあります。' },
                { say: 'グラフでは、受信分と推定分がひと目で区別できるようにします。' }
            ]
        },
        {
            html: `
                <h2>次の担当者が引き継げるように</h2>
                <div class="cols">
                    <ol class="steps">
                        <li data-in="1"><span>定義、分母、除外条件</span></li>
                        <li data-in="1+0.8"><span>コードとバージョン</span></li>
                        <li data-in="1+1.6"><span>手計算済みのテストデータ</span></li>
                        <li data-in="2"><span>データの取得時刻</span></li>
                        <li data-in="2+0.8"><span>審査者と審査意見</span></li>
                    </ol>
                    <div class="paper" data-in="3"><span class="tag">仕様を書いてからコード</span>
                        <p>まだコードは書かないでください。</p><p>先に定義、除外するデータ、影響する件数を示してください。</p><p>確認してから書いてください。</p></div>
                </div>
                <p class="sub" data-in="0">毎週の分析は、3か月後に担当が替わりうる</p>`,
            cues: [
                { say: '毎週の分析は、3か月後には別の人が担当するかもしれません。' },
                { say: '定義と除外条件、コードの版、手計算済みのテストデータを残します。' },
                { say: 'データを取得した時刻と、審査した人も残します。' },
                { say: '着手の前にAIに仕様を示してもらい、確認してからコードを書かせます。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>次はあなたの番です</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>12行のコードを審査し、通せない行に印を付ける</span></li>
                    <li data-in="1"><span>南湾県の受診数が減っているかを判断する</span></li>
                    <li data-in="2"><span>分析に関する3問に答える</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:58px">何と答え合わせするかを先に決める</p>
                <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実際の業務では法令の原文と署内の規定に従ってください。</p>`,
            cues: [
                { say: '次はあなたの番です。まず、平易な説明の付いた12行のコードを審査します。' },
                { say: '次に、南湾県の受診数が本当に減っているのかを判断します。' },
                { say: '最後に、分析に関する3問に答えます。' },
                { say: '始める前に、何と答え合わせするかを決めてください。' }
            ],
            hold: 1.8
        }
    ]
};
