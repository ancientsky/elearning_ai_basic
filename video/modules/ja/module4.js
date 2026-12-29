// 追加前後の数を両方見せる：5日目時点の数を元の高さに出し、追加後に新しい合計に置き換える
const lateEpi = (() => {
    const before = [[12, 39], [5, 39], [2, 78]];
    return epi(['1日目', '2日目', '3日目', '4日目', '5日目'], [3, 14, 12, 5, 2], { at: 0, late: [0, 0, 1, 6, 7], lateAt: 2 })
        .replace(/<span class="n" data-in[^>]*>\d+<\/span>/g, now => {
            const [v, y] = before.shift();
            return `<span class="n" style="display:grid;justify-items:center"><span style="grid-area:1/1;transform:translateY(${y}px)" data-out="2">${v}</span>${now.replace('<span', '<span style="grid-area:1/1"')}</span>`;
        });
})();

window.VIDEO = {
    title: 'モジュール4　データとエビデンス：検算、読み解き、検証',
    head: 'モジュール4　10/22（木）',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">モジュール4　データとエビデンス</p>
                <h1>明日の報告、<br>保証できる数字はどれですか</h1>
                ${days('10/22')}`,
            cues: [
                { say: '明日は副署長への報告です。数式もグラフも文献も、AIがそろえてくれました。' },
                { say: 'どれも整って見えます。でも質問に答えるのは、あなたです。' }
            ]
        },
        {
            html: `
                <h2>エラーが出なくても、1回分が抜けることがあります</h2>
                <div class="cols" style="gap:90px;align-items:center">
                    <table>
                        <tr><th style="width:56%">健康教育講座</th><th>参加者数</th></tr>
                        <tr><td>第1回</td><td>40</td></tr>
                        <tr><td>第2回</td><td><span class="bad" data-hl="2">約30</span></td></tr>
                        <tr><td>第3回</td><td>25</td></tr>
                        <tr><td>第4回</td><td><span class="bad" data-hl="3" style="display:inline-block;width:150px;height:44px;vertical-align:middle"></span></td></tr>
                        <tr style="font-weight:700"><td>合計</td><td><span data-in="1" data-count="65">65</span></td></tr>
                    </table>
                    <div style="display:grid;gap:30px">
                        <div class="say" data-in="1"><b>同僚</b>貼ったら数字が出ました。65人、エラーなしです。</div>
                        <p data-in="2+0.8"><span class="chip red">文字</span>　1回分が丸ごと抜ける</p>
                        <p data-in="3+0.5"><span class="chip red">空欄</span>　未報告でも警告はない</p>
                        <p class="big" data-in="4" style="font-size:62px">動くことと正しいことは別</p>
                    </div>
                </div>`,
            cues: [
                { say: 'まず数式です。講座4回分の参加者数を、同僚がAIの式で合計しました。' },
                { who: '同事', label: '同僚', say: '貼ったら数字が出ました。65人、エラーなしです。' },
                { say: 'ところが第2回の欄は「約30」です。これは文字なので、合計は素通りします。' },
                { say: '第4回は空欄ですが、何の警告も出ません。' },
                { say: '数式が動いても、計算が正しいとは限りません。' }
            ]
        },
        {
            html: `
                <h2>壊れたデータでないと、問題は見つかりません</h2>
                <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:24px">
                    ${[['空欄', '&nbsp;', '1'], ['文字', '約30', '1+0.7'], ['ゼロ', '0', '1+1.4'], ['分子が分母超', '9 ÷ 7', '2'], ['重複行', '第3回<br>第3回', '2+1.2']].map(([n, v, a]) => `
                    <div data-in="${a}"><div style="border:3px solid var(--line);height:230px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${n === '重複行' ? 44 : 62}px;line-height:1.4;font-weight:700">${v}</div><p style="margin-top:16px;text-align:center">${n}</p></div>`).join('')}
                </div>
                <div class="cols stretch">
                    <div class="panel" data-in="3"><h3>貼る前に</h3>各行に出るべき結果を書いておく</div>
                    <div class="panel" data-in="4"><h3>貼った後に</h3>問題のある行だと分かるか</div>
                </div>
                <p class="small muted" data-in="0" data-out="1" style="position:absolute;left:120px;top:310px;font-size:52px">きれいなデータなら、どの式も合格します</p>`,
            cues: [
                { say: 'きれいなデータで試すと、どの数式も合格します。' },
                { say: 'そこで、わざと空欄、文字、ゼロを1つずつ入れます。' },
                { say: 'さらに、分子が分母より大きい行と、重複した行も入れます。' },
                { say: '各行に出るべき結果を先に書き、それから貼って比べます。' },
                { say: '答え合わせでは、問題のある行が見て分かるかを確かめます。' }
            ]
        },
        {
            html: `
                <h2>2つ目：発症日別の流行曲線</h2>
                <div class="cols" style="grid-template-columns:1.35fr 1fr;align-items:center;gap:60px">
                    ${epi(['10/17', '10/18', '10/19', '10/20', '10/21', '10/22'], [4, 31, 28, 12, 4, 2], { at: 0 })}
                    <div style="display:grid;gap:34px">
                        <p data-in="1">10/22時点で、計<b>81</b>例</p>
                        <div class="say" data-in="2"><b>部長</b>曲線が下がったね。明日の資料に「収まってきた」と書けるか。</div>
                        <p class="big" data-in="3" style="font-size:44px">まず問う：この数字は<br>どうやって図に載ったか</p>
                    </div>
                </div>`,
            cues: [
                { say: '2つ目は、青嶼県の今回の事案の流行曲線です。' },
                { say: '発症日別の集計で、今日までのデータは81例です。' },
                { who: '組長', label: '部長', say: '曲線が下がったね。明日の資料に、収まってきたと書けるか。' },
                { say: '答える前に確かめます。この数字は、どうやって図に載ったのでしょうか。' }
            ]
        },
        {
            html: `
                <h2>発症から図に載るまで、3日かかりました</h2>
                <p class="sub" data-in="0">松崗町の学童保育の下痢事案、ある先生の経過</p>
                <div style="position:relative;display:grid;grid-template-columns:repeat(4,1fr);margin-top:10px">
                    <div style="position:absolute;left:0;right:0;top:91px;height:6px;background:var(--line)"></div>
                    <div data-in="0+2.6" data-fx="none" style="position:absolute;left:0;top:91px;height:6px;width:75%;background:var(--red);transform:scaleX(var(--p,0));transform-origin:left"></div>
                    ${[['4日目', '夜に下痢が始まる', '0+2.6', 1], ['5日目', '自宅で休む', '1', 0], ['6日目', '診療所を受診', '1+1.6', 0], ['7日目', '届出、名簿に登録', '2', 1]].map(([d, t, a, r]) => `
                    <div data-in="${a}" data-fx="fade" style="position:relative"><p style="font-size:46px;font-weight:700;line-height:64px">${d}</p><div style="width:34px;height:34px;margin:13px 0 24px;background:var(--${r ? 'red' : 'teal'})"></div><p>${t}</p></div>`).join('')}
                </div>
                <div class="panel" data-in="3" style="margin-top:20px;display:grid;grid-template-columns:auto 1fr;gap:60px;align-items:center"><p class="big" style="font-size:64px">5日目の図に<span class="red">彼女はいない</span></p><p data-in="4">発症しているのに、まだ数えられていない</p></div>`,
            cues: [
                { say: '別の小さな事案を見ます。松崗町の学童保育で、先生が4日目の夜に下痢を始めました。' },
                { say: 'まず自宅で休み、受診したのは6日目でした。' },
                { say: '診療所が届け出て名簿に載ったのは、7日目です。' },
                { say: 'ですから5日目に描いた図に、彼女はいません。' },
                { say: 'とうに発症していたのに、まだ数えられていなかったのです。' }
            ]
        },
        {
            html: `
                <h2>同じ図を、5日目と1週間後に見ます</h2>
                <div class="cols" style="grid-template-columns:1.6fr 1fr;align-items:center;gap:70px">
                    <div style="zoom:1.3">${lateEpi}</div>
                    <div style="display:grid;gap:30px">
                        <p data-in="0+1"><span class="chip">5日目時点</span></p>
                        <p data-in="2"><span class="chip red">後から追加</span></p>
                        <p class="big" data-in="3">2例 <span class="muted">→</span> <span class="red">9例</span></p>
                        <p data-in="4">右端の棒は、<br>まだ集まりきらないデータ</p>
                    </div>
                </div>`,
            cues: [
                { say: '学童保育の5日目の図です。14例から2例まで下がっています。' },
                { say: 'もうすぐ終わりそうに見えます。' },
                { say: '1週間後、遅れて届いた報告が加わりました。赤い部分は後からの追加です。' },
                { say: '5日目の症例は、2例から9例になりました。' },
                { say: '図の右端は、データがまだ不完全です。AIには棒が短くなったことしか見えません。' }
            ]
        },
        {
            html: `
                <h2>図の説明を頼む前に、4つ伝えます</h2>
                <div class="paper" style="font-size:40px;line-height:1.7"><span class="tag">AIへの説明　学童保育の事案</span>
                    <p data-in="0">この図の説明を100字以内で書いてください。</p>
                    <p data-in="1"><b>【日付】</b>報告日でなく<span data-hl="1+0.6">発症日</span>で集計</p>
                    <p data-in="2"><b>【締め】</b>5日目18:00、発症から報告まで<span data-hl="2+0.8">約3日の遅れ</span></p>
                    <p data-in="3"><b>【ルール】</b>3日目から欠席児の症状を<span data-hl="3+0.8">積極的に聞き取り</span></p>
                    <p data-in="4"><b>【書かない】</b><span data-hl="4+0.6">原因、効果、予測</span></p>
                </div>`,
            cues: [
                { say: 'こうした背景は図から読み取れません。先にAIへ伝えます。' },
                { say: '1つ目は、どの日付で集計したかです。発症日と報告日では、別の図になります。' },
                { say: '2つ目は、データの締め時点と、報告の通常の遅れです。' },
                { say: '3つ目は、ルールの変更です。聞き取りを始めれば、症例は自然に増えます。' },
                { say: '4つ目は、原因や効果を推論せず、予測もしないよう頼むことです。' }
            ]
        },
        {
            cls: 'top',
            html: `
                <h2>3つ目：文献は見つかりました。その先は</h2>
                <div class="cols stretch">
                    <div class="paper" style="font-size:40px"><span class="tag ai">AIが書いた背景説明</span>
                        <p>手洗いポスターの掲示で、<br>児童の手洗い率は<span class="bad" data-hl="2">45%上がる</span>。</p><p class="muted" style="font-size:32px">沈育安ら（2022）「学校の手洗いポスターの短期効果」</p></div>
                    <div class="paper" data-in="1" style="font-size:40px"><span class="tag">原文の該当箇所</span>
                        <p>掲示の2週間後、<br>手洗い率は<span data-hl="1+1">40%から45%に上昇</span>した。</p><p><span data-hl="3">8週目には40%に戻った。</span></p></div>
                </div>
                <div class="cols">
                    <p data-in="2+0.6"><span class="chip red">数値の意味</span>　上昇は5ポイント</p>
                    <p data-in="3+0.6"><span class="chip red">適用条件</span>　効果は続かない</p>
                </div>
                <p class="small muted" style="margin-top:-20px">文献は教材用の架空のものです</p>`,
            cues: [
                { say: '3つ目は文献です。著者も発行年もあり、論文は実際に見つかります。' },
                { say: 'ところが原文を開くと、手洗い率は40%から45%への上昇です。' },
                { say: '増えたのは5ポイントだけなのに、草稿は45%上がると書いています。' },
                { say: 'しかも8週目には元の水準に戻りました。草稿はそれに触れていません。' }
            ]
        },
        {
            html: `
                <h2>引用1件につき、3段階の確認</h2>
                <div style="display:grid;grid-template-columns:1fr 60px 1fr 60px 1fr;align-items:center;gap:16px">
                    ${[['実在', '本当にあるか', '表題やDOIで<br>PubMedや誌の<br>サイトを検索', 0, '0+0.6'], ['裏づけ', '原文はそう言うか', '該当箇所で<br>対象、数値、<br>条件を照合', 1, '2'], ['有効性', '今も有効か', '撤回と訂正、<br>指針が最新版かを<br>調べる', 2, '3']].map(([a, b, c, i, at]) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 60 60" width="60" height="60"><path d="M6 30h42M32 12l18 18-18 18" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
                    <div class="panel" data-in="${at}" style="height:390px"><p class="big" style="color:var(--teal);font-size:76px">${a}</p><p style="font-weight:700">${b}</p><p style="font-size:34px;margin-top:22px" data-in="${i ? at + '+1' : '1'}">${c}</p></div>`).join('')}
                </div>
                <p data-in="4" class="big" style="font-size:52px">見つかっても、通ったのは<span class="red">1段階目だけ</span></p>`,
            cues: [
                { say: 'ですから引用1件は、3段階で確認します。' },
                { say: 'まず実在するか。表題で自分で検索し、リンクの文字だけで信じないようにします。' },
                { say: '次に裏づけるか。該当箇所を探し、原文がそう述べているか確かめます。' },
                { say: '最後は今も有効か。撤回や訂正の有無と、指針が最新版かを調べます。' },
                { say: '論文が見つかると安心しがちですが、通ったのは1段階目だけです。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>ここからはあなたの番です</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>壊れたデータで3つの数式を試す</span></li>
                    <li data-in="1"><span>流行曲線の説明文を確認する</span></li>
                    <li data-in="2"><span>5件の引用を調べ、使うかを決める</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:72px">確認には時間がかかります。何から調べますか</p>
                <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実務では法令の原文と署内の規定に従ってください。</p>`,
            cues: [
                { say: 'ここからはあなたの番です。まず壊れたデータで、AIの3つの数式を試します。' },
                { say: '次に、流行曲線の説明文を会議資料に載せられるか判断します。' },
                { say: '最後は5件の引用です。どれも本物らしく見えます。' },
                { say: '確認には毎回時間がかかります。何をどこまで調べるかは、あなたが決めます。' }
            ],
            hold: 1.8
        }
    ]
};
