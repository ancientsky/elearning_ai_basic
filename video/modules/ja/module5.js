(() => {
    // 3つの円：そろったとき、重なる部分に危険がある
    const ring = (cx, cy, color, attr) => `<circle cx="${cx}" cy="${cy}" r="172" fill="${color}" fill-opacity="0.17" stroke="${color}" stroke-width="4" ${attr}/>`;
    const label = (x, y, a, b, attr) => `<g ${attr}><text x="${x}" y="${y}" text-anchor="middle" font-size="36" font-weight="700" fill="#12252c">${a}</text><text x="${x}" y="${y + 44}" text-anchor="middle" font-size="36" font-weight="700" fill="#12252c">${b}</text></g>`;
    const fade = c => `data-in="${c}" data-fx="fade"`;
    // 権限の5段階の階段
    const stair = (i, name, you, at) => `
        <div data-in="${at}" style="height:${170 + i * 58}px;background:var(--mist);padding:22px 26px">
            <h3>${name}</h3><p style="font-size:30px;line-height:1.45;color:var(--muted)">${you}</p></div>`;

    window.VIDEO = {
        title: 'モジュール5　エージェントの時代：権限、防御線、総合演習',
        head: 'モジュール5　10/23（金）',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">モジュール5　エージェントの時代</p>
                    <h1>送ったのはAI、<br>差出人はあなたです</h1>
                    ${days('10/23')}`,
                cues: [{ say: '当直最終日です。今日のAIはメールを読み、ファイルを直し、あなたの名義で送れます。' }]
            },
            {
                html: `
                    <div class="cols wide-right" style="align-items:center">
                        <p class="huge red">08:15</p>
                        <div style="display:grid;gap:28px">
                            <div class="say" data-in="1"><b>部長</b>今日の学校の報告メールは、エージェントに任せて。</div>
                            <div class="say" data-in="2"><b>同僚</b>設定は済みました。権限は初期値で、起動を押せば動きます。</div>
                            <p class="big" data-in="3" style="font-size:72px">押す前に、何を渡しましたか</p>
                        </div>
                    </div>`,
                cues: [
                    { say: '朝8時15分。受信トレイには、今日も報告メールが並んでいます。' },
                    { who: '組長', label: '部長', say: '今日の学校の報告メールは、エージェントに任せて。' },
                    { who: '同事', label: '同僚', say: '設定は済みました。権限は初期値で、起動を押せば動きます。' },
                    { say: '少し待ってください。押す前に、何を渡したか分かっていますか。' }
                ]
            },
            {
                html: `
                    <h2>回答から実行へ</h2>
                    <div style="display:grid;grid-template-columns:220px 1fr 220px;gap:34px 20px;font-size:31px;white-space:nowrap;align-items:center">
                        <h3 class="muted" style="font-size:34px">対話ツール</h3>
                        <div style="display:flex;gap:10px;align-items:center"><span class="panel" style="padding:24px 18px">質問する</span>→<span class="panel" style="padding:24px 18px">文章が返る</span>→<span class="panel" style="padding:24px 18px;background:var(--ok-bg)"><b>決めて送るのはあなた</b></span></div>
                        <p data-in="0+1.5">誤りは<b>文章</b></p>
                        <h3 data-in="1" style="font-size:34px">エージェント</h3>
                        <div style="display:flex;gap:10px;align-items:center" data-in="1"><span class="panel" style="padding:24px 14px">目標を示す</span>→
                            <span style="display:flex;gap:10px;align-items:center;border:4px solid var(--teal);padding:22px 14px;font-size:29px"><span data-in="2">手順を選ぶ</span><span data-in="2">→</span><span data-in="2+0.5">ツール実行</span><span data-in="2+0.5">→</span><span data-in="2+1">結果を見て繰り返す</span></span></div>
                        <p data-in="3">誤りは<b class="red">実行済み</b></p>
                    </div>
                    <p class="big" data-in="3+1.6" style="font-size:60px">「確認してから送る」段階は、設定しないとありません</p>`,
                cues: [
                    { say: '昨日までのAIが返すのは文章だけでした。最後に送るのは、あなたでした。' },
                    { say: 'エージェントは違います。あなたは目標を与えます。' },
                    { say: '手順を自分で選び、ツールを使い、結果を見て次を決めます。' },
                    { say: 'ですから誤りに気づくときは、もう実行した後です。途中で止まるかは、あなたが設定します。' }
                ]
            },
            {
                html: `
                    <h2>どこまで任せるかは、2点で決まります</h2>
                    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:16px;align-items:end">
                        ${stair(0, '提案', '決めて実行する', '0+0.3')}
                        ${stair(1, '下書き作成', '確認して送る', '0+0.6')}
                        ${stair(2, '逐次承認', '1件ずつ同意する', '0+0.9')}
                        ${stair(3, '例外時確認', 'ルールを定め、<br>異常に対応する', '0+1.2')}
                        ${stair(4, '全自動', '事後に抜き取り<br>確認する', '0+1.5')}
                    </div>
                    <div class="cols">
                        <p class="big" data-in="1" style="font-size:60px">間違えたら、元に戻せるか</p>
                        <p class="big" data-in="1+1.4" style="font-size:60px">間違えたら、誰に影響するか</p>
                    </div>
                    <div class="cols" style="margin-top:-26px">
                        <p data-in="2"><span class="chip ok">全自動</span>　自分のメモの整理</p>
                        <p data-in="3"><span class="chip red">下書き作成</span>　機関名義の外部メール</p>
                    </div>`,
                cues: [
                    { say: '任せ方は5段階で、右ほどあなたを通りません。進んでいるという意味ではありません。' },
                    { say: '見るのは2点です。間違えたら元に戻せるか。そして誰に影響するか。' },
                    { say: '自分のメモの整理は全自動でかまいません。間違えても、やり直せます。' },
                    { say: '機関名義のメールは下書きで止めます。AIが書き、あなたが送ります。' }
                ]
            },
            {
                html: `
                    <h2>3つの能力を、1つのエージェントに持たせない</h2>
                    <div class="cols wide-left" style="align-items:center">
                        <svg viewBox="0 0 960 600" style="width:100%;height:600px;display:block" font-family="inherit">
                            ${ring(370, 190, '#17566b', fade('0+0.3'))}${ring(590, 190, '#17566b', fade('1'))}
                            <g data-dim="4">${ring(480, 385, '#c93f17', fade('2'))}</g>
                            ${label(300, 150, '機密データ', 'の閲覧', fade('0+0.3'))}${label(660, 150, '外部の内容', 'の読込', fade('1'))}
                            <g data-dim="4">${label(480, 455, '外部への', '送信', fade('2'))}</g>
                            <g data-in="3" data-fx="fade" data-out="4"><circle cx="480" cy="262" r="62" fill="#c93f17"/><text x="480" y="276" text-anchor="middle" font-size="38" font-weight="700" fill="#fff">漏洩</text></g>
                        </svg>
                        <div style="display:grid;gap:30px">
                            <p class="big" data-in="3" style="font-size:60px">3つがそろうと、<br>データは持ち出せる</p>
                            <p class="big ok" data-in="4" style="font-size:60px">1つ欠ければ、<br>持ち出しにくい</p>
                        </div>
                    </div>`,
                cues: [
                    { say: '権限はどう与えるでしょうか。持つ能力を見ます。機密データを読めますか。' },
                    { say: '外部から届いた内容を読みますか。' },
                    { say: '自分で外へ送ることができますか。' },
                    { say: '3つがそろうと、データが持ち出される恐れがあります。' },
                    { say: '1つ外せば、危険はかなり下がります。読めないものは漏れません。' }
                ]
            },
            {
                html: `
                    <h2>すべて「毎回確認」にすれば安全でしょうか</h2>
                    <div class="cols" style="align-items:center;grid-template-columns:1fr 1.25fr">
                        <div style="display:grid;gap:26px">
                            <div class="say"><b>同僚</b>全部「毎回確認」にすれば一番安全では？</div>
                            <div class="paper" data-in="1" style="padding:28px 40px 34px"><span class="tag">エージェントが承認を求めています</span>
                                <p style="font-size:60px;line-height:1.3;font-weight:700"><span class="red" data-in="1" data-count="37" data-fx="none">0</span> 回目</p>
                                <p style="display:flex;gap:20px"><span class="chip">承認</span><span class="chip" style="background:var(--panel);color:var(--muted)">拒否</span></p></div>
                        </div>
                        <table style="font-size:38px">
                            <tr data-in="2"><td style="width:46%"><b>使わないデータ</b></td><td>渡さない</td></tr>
                            <tr data-in="2+1.8"><td><b>元に戻せる操作</b></td><td>自動実行</td></tr>
                            <tr data-in="3"><td><b>取り消せない操作</b></td><td class="red"><b>止まって確認</b></td></tr>
                            <tr data-in="4"><td><b>実行した全操作</b></td><td>記録を残す</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { who: '同事', label: '同僚', say: '全部、毎回確認にすれば一番安全ではありませんか。' },
                    { say: '37回目にもよく読むでしょうか。承認を押し続けがちになります。これが承認疲れです。' },
                    { say: '分け方はこうです。使わないものは渡さない。元に戻せる操作は自動にします。' },
                    { say: '外部送信のような取り消せない操作だけ、止めて確認させます。' },
                    { say: 'すべての操作を記録すれば、問題が起きたとき追えます。' }
                ]
            },
            {
                html: `
                    <h2>最後に、ルールを1ページに書きます</h2>
                    <div class="paper" style="padding:30px 48px">
                        <span class="tag">AI協働の業務ルール（例）</span>
                        <table style="font-size:38px">
                            <tr><td style="width:27%;padding:15px 0"><b>業務内容</b></td><td style="padding:15px 0">毎月の研修申込の集計</td></tr>
                            <tr data-in="1"><td style="padding:15px 0"><b>AIに任せる</b></td><td style="padding:15px 0">書式の統一、重複申込の抽出</td></tr>
                            <tr data-in="1+1.6"><td style="padding:15px 0"><b>自分で決める</b></td><td style="padding:15px 0"><span data-hl="1+2.2">開催回を増やすかどうか</span></td></tr>
                            <tr data-in="2"><td style="padding:15px 0"><b>確認と記録</b></td><td style="padding:15px 0">元メール5通を抜き取り確認し、確認者を記録</td></tr>
                            <tr data-in="3"><td style="padding:15px 0;border:0"><b>中止条件</b></td><td style="padding:15px 0;border:0"><span class="bad" data-hl="3+0.8">同じ種類の誤りが2回出たら手作業に戻す</span></td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: '原則は書いてこそ役立ちます。1ページで十分です。定期的な業務を1つ選びます。' },
                    { say: 'AIに任せることと、必ず自分で決めること。両方をはっきり書きます。' },
                    { say: '確認の方法と、残す記録も書きます。' },
                    { say: 'そして抜けやすい項目があります。どうなったら中止して手作業に戻すかです。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>ここからはあなたの番です</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>エージェントの権限を設定して起動する</span></li>
                        <li data-in="1"><span>当直5日目：6つの判断、ヒントなし</span></li>
                        <li data-in="2"><span>自分の業務のルールを1ページ書く</span></li>
                    </ol>
                    <p class="big" data-in="3" style="font-size:64px">データの行き先は。影響は誰に。誰が確認できるか</p>
                    <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実務では法令の原文と署内の規定に従ってください。</p>`,
                cues: [
                    { say: 'ここからはあなたの番です。権限を設定して起動し、何をしたか確かめます。' },
                    { say: '次は当直5日目です。6つの判断があり、どの方法を使うかは示されません。' },
                    { say: '最後に、自分の業務のルールを1ページ書いて持ち帰ります。' },
                    { say: '各場面で3秒止まって問いかけます。データはどこへ行くか。誤れば誰に影響するか。誰が確認できるか。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
