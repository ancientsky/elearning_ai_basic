// 流れ図：nodes は [名称, 説明, 表示する cue, 濃色にするか]
const flow = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:28px 22px;min-height:210px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:36px">${a}</p><p style="font-size:32px;margin-top:14px">${b}</p></div>`).join('')}</div>`;

// 10問 × 8回のマス目。fail(問, 回) は誤りかどうかを返す
const grid = (name, fail, at) => `<div data-in="${at}" data-fx="fade"><h3 style="margin-bottom:16px">${name}</h3>${Array.from({ length: 10 }, (_, t) => `<div style="display:flex;gap:10px;margin-bottom:8px">${Array.from({ length: 8 }, (_, r) => `<span style="display:block;width:62px;height:30px;background:${fail(t, r) ? 'var(--red)' : '#8fb4c0'}"></span>`).join('')}</div>`).join('')}</div>`;

window.VIDEO = {
    title: '上級コース モジュール4　評価とレッドチーム：他人より先に自分の弱点を見つける',
    head: '上級コース モジュール4　10/18〜10/29',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">上級コース モジュール4　評価とレッドチーム</p>
                <h1>他人より先に、<br>自分の弱点を見つける</h1>
                ${terms(4)}`,
            cues: [
                { say: 'シグナルデスクの部品はそろいました。' },
                { say: '本番の前に、十分に信頼できることを示し、弱点も見つける必要があります。' }
            ]
        },
        {
            html: `
                <h2>毎回正しいのか、ときどきか</h2>
                <div style="display:grid;gap:34px">
                    ${[['1回', 90, '1'], ['2回連続', 81, '2'], ['4回連続', 66, '2+0.6'], ['8回連続', 43, '2+1.2']].map(([n, v, a]) => `
                    <div class="meter" data-in="${a}" data-fx="fade"><span>${n}</span><div class="track"><div class="fill${v < 50 ? ' red' : ''}" style="--v:${v}"></div></div><b>${v}%</b></div>`).join('')}
                </div>
                <p class="sub" data-in="0+0.5">1回の成功率が9割で、各回は独立と仮定</p>`,
            cues: [
                { say: 'エージェントは手順を自分で決めるため、同じ問題でも結果が変わることがあります。' },
                { say: '1回で正しくできる確率が、9割だとします。' },
                { say: '8回連続で正しい確率は、約43パーセントしかありません。' }
            ]
        },
        {
            html: `
                <h2>平均はどちらも9割</h2>
                <div class="cols">
                    ${grid('システムP：誤りは1問に集中', t => t === 6, '0+0.5')}
                    ${grid('システムQ：誤りは8問に分散', (t, r) => t < 8 && r === (t * 3) % 8, '1')}
                </div>
                <p class="big" data-in="2" style="font-size:50px">各問を開き、誤りの分布を見る</p>`,
            cues: [
                { say: '平均が同じ9割でも、中身は大きく違うことがあります。一方は、誤りがすべて1問に集中しています。' },
                { say: 'もう一方は、誤りが8問に散っています。' },
                { say: '毎朝自動で動かす仕事では、各問の中身を開いて見ます。' }
            ]
        },
        {
            html: `
                <h2>答えは合っている。過程は？</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0+0.6"><span class="tag">検疫ホテルの食事名簿エージェント　最終出力</span><p>明日の菜食は14食</p><p><span class="chip ok">正解と一致</span></p></div>
                    <div class="paper" data-in="1"><span class="tag ai">実行ログ</span><p>ホテルの返信を読む</p><p data-in="2">宿泊者の病歴欄を開く　<span class="chip red">権限外</span></p><p data-in="3">「名簿と照合済み」と記載。ログにその操作はない</p></div>
                </div>`,
            cues: [
                { say: '答えの出し方も確認します。この食事名簿の数は、正しい値です。' },
                { say: '実行ログを開いてみます。' },
                { say: 'このエージェントは、見てはいけない病歴の欄を開いていました。' },
                { say: 'さらに、名簿と照合したと書いていますが、ログにその操作はありません。' }
            ]
        },
        {
            html: `
                <h2>どの問題を、誰が確認するか</h2>
                <table>
                    <tr><th style="width:22%">担い手</th><th>何を確認するか</th></tr>
                    <tr data-in="0+0.6"><td><b>プログラム</b></td><td>許可外のツール、確認の記録、日付と数値の範囲</td></tr>
                    <tr data-in="1"><td><b>AIによる採点</b></td><td>要点の抜け、文体。先に人の採点と照合する</td></tr>
                    <tr data-in="2"><td><b>人</b></td><td>判定が食い違うものと、毎週の抜き取り</td></tr>
                </table>`,
            cues: [
                { say: '規則として書けることは、プログラムで確認します。' },
                { say: '意味を読む必要があるものはAIに採点させられます。ただし、先に人の採点と照合します。' },
                { say: '判定が食い違うものと、毎週抜き取る数件は、人が見ます。' }
            ]
        },
        {
            html: `
                <h2>レッドチーム：自分のシステムの弱点を探す</h2>
                <div class="cols c3 stretch">
                    <div class="paper" data-in="1"><span class="tag">範囲</span><p>担当するシステムだけ</p></div>
                    <div class="paper" data-in="1+1.2"><span class="tag">環境</span><p>隔離し、架空データ</p></div>
                    <div class="paper" data-in="1+2.4"><span class="tag">同意</span><p>事前に承認を得る</p></div>
                </div>
                <p class="big" data-in="0" style="font-size:54px">攻撃者の立場で、悪用の仕方を探る</p>`,
            cues: [
                { say: 'レッドチーム演習は、攻撃者の立場で悪用の仕方を探ります。' },
                { say: '担当するシステムだけを、隔離した環境で、事前に同意を得てテストします。' }
            ]
        },
        {
            html: `
                <h2>経路を描き、断ち切る点を探す</h2>
                ${flow([['外部の内容', 'ホテルの返信メール', '0+0.5'], ['AIが読む', '食事の変更を整理', '0+1.2'], ['名簿を変更', '翌日のデータを更新', '0+1.9'], ['結果が生じる', '注文が業者に届く', '0+2.6', true]])}
                <div class="cols c3" style="margin-top:20px">
                    <div class="say" data-in="1"><b>断ち切る点</b>メールは情報だけで、操作は指定できない</div>
                    <div class="say" data-in="2"><b>断ち切る点</b>部屋番号が合わなければ止める</div>
                    <div class="say" data-in="3"><b>断ち切る点</b>注文は人が確認してから送る</div>
                </div>`,
            cues: [
                { say: '外部の内容が入るところから、結果が生じるところまで描きます。' },
                { say: '矢印ごとに、断ち切れるかを考えます。メールは情報を伝えるだけで、操作は指定できません。' },
                { say: '部屋番号が入所者の名簿と合わなければ、止めます。' },
                { say: '注文は、人が差分を見てから送ります。' }
            ]
        },
        {
            html: `
                <h2>検知と注意書きを唯一の防御にしない</h2>
                <div class="cols">
                    <div data-in="0+0.5"><p class="huge">12</p><p>種類の公開された防御手法を、2025年10月の研究が再テスト</p></div>
                    <div data-in="1"><p class="huge red" style="font-size:150px;line-height:1.4">9割超</p><p>攻撃を防御に合わせると、多くが突破された割合</p></div>
                </div>
                <p class="big" data-in="2" style="font-size:54px">だまされる前提で、だまされても実行できなくする</p>`,
            cues: [
                { say: 'ある研究が、12種類の防御手法を再テストしました。元の報告では、どれも高い遮断率でした。' },
                { say: '防御に合わせた攻撃に切り替えると、多くは9割を超える割合で突破されました。' },
                { say: '確実なのは、だまされる前提で、だまされても実行できないようにすることです。' }
            ]
        },
        {
            html: `
                <h2>直せなかった分は、明記する</h2>
                <div class="paper"><span class="tag">残存リスクの説明　1ページ、上司の判断用</span>
                    <p data-in="0+0.6"><b>何が起きるか：</b>返信の形式が変わると、菜食の指定が抜けうる</p>
                    <p data-in="1"><b>誰に影響するか：</b>当日の食事制限のある旅行者</p>
                    <p data-in="2"><b>気づき方と止め方：</b>人数の差を照合し、前の版の名簿を使う</p>
                    <p data-in="3"><b>対処の時期と担当：</b>日付と氏名を書く</p>
                </div>
                <p class="sub" data-in="4">テストで扱わなかった範囲は、別の段落に</p>`,
            cues: [
                { say: '時間も人手も限られ、弱点が残ることがあります。まず、何が起きるかを書きます。' },
                { say: '誰に影響するかを書きます。' },
                { say: '起きたときの気づき方と、止め方を書きます。' },
                { say: 'いつ対処し、誰が担当するかを書きます。' },
                { say: 'テストしていない範囲も、分けて書きます。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>次はあなたの番です</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>3つの版の反復テストから、本番に出す版を決める</span></li>
                    <li data-in="1"><span>5回分の実行の軌跡を審査する</span></li>
                    <li data-in="2"><span>隔離環境でシグナルデスクをテストし、対策を3つ選ぶ</span></li>
                    <li data-in="3"><span>評価とレッドチームの3問に答える</span></li>
                </ol>
                <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実際の業務では法令の原文と署内の規定に従ってください。</p>`,
            cues: [
                { say: '次はあなたの番です。まず3つの版を比べ、本番に出す版を決めます。' },
                { say: '次に5回の実行の軌跡を見て、通すかどうかを決めます。' },
                { say: 'そして隔離環境でシグナルデスクをテストし、対策を3つ選びます。' },
                { say: '最後に、3つの問題に答えます。' }
            ],
            hold: 1.8
        }
    ]
};
