// 横一列の箱と矢印。nodes は [名称, 説明, 表示する cue, 濃色にするか]
const row = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:30px 24px;min-height:270px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:38px">${a}</p><p style="font-size:32px;margin-top:16px">${b}</p></div>`).join('')}</div>`;

window.VIDEO = {
    title: '上級コース モジュール1　アーキテクチャと自律の段階：足りる中でいちばん単純な方法を選ぶ',
    head: '上級コース モジュール1　9/6〜9/17',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">上級コース モジュール1　アーキテクチャと自律の段階</p>
                <h1>どこにエージェントが必要で、<br>どこまで任せられるか</h1>
                ${terms(1)}`,
            cues: [
                { say: '12週間後の審議会で、シグナルデスクを24時間運用できるかが決まります。' },
                { say: 'あなたはシステム責任者です。最初の仕事は、構成と権限を決めることです。' }
            ]
        },
        {
            html: `
                <h2>シグナルデスクの早朝の仕事</h2>
                ${row([['4つの情報源', '県市の報告、検査結果、救急受診、海外・報道', '0+0.4'], ['約180件', '現在は当直職員2名、1日6人時', '1'], ['08:00の朝の報告', '昨季、重要なシグナル2件は報道より後に把握', '2']])}
                <p data-in="3" style="font-size:42px"><span class="chip">08:00までに完了</span>　<span class="chip">見逃しは人手以下</span>　<span class="chip">外部操作は人が承認</span>　<span class="chip">月60,000元以内</span></p>`,
            cues: [
                { say: 'シグナルデスクは、4つの情報源から届く情報を整理します。' },
                { say: '毎日約180件。今は職員2人が、合わせて1日6時間分の作業をしています。' },
                { say: '昨季の重要なシグナル9件のうち、2件は報道より後に知りました。' },
                { say: '条件は、時間、見逃し、承認、費用の4つです。どれも欠かせません。' }
            ]
        },
        {
            html: `
                <h2>4つの方法：単純なものから試す</h2>
                <table>
                    <tr><th style="width:26%">方法</th><th style="width:42%">向いている場面</th><th>代償</th></tr>
                    <tr data-in="1"><td><b>プログラム</b></td><td>規則が固定、答えは1つ</td><td>想定外の形式で止まる</td></tr>
                    <tr data-in="2"><td><b>AI単発呼び出し</b></td><td>意味の理解、材料は手元</td><td>自分で調べられない</td></tr>
                    <tr data-in="3"><td><b>エージェント1つ</b></td><td>調べながら次を決める</td><td>時間と費用が不定</td></tr>
                    <tr data-in="4"><td><b>複数の分担</b></td><td>独立に分けられ、量が多い</td><td>連絡費用、誤りの増幅</td></tr>
                </table>
                <p data-in="0+0.5" class="muted">ベンダー案：すべて複数エージェントに任せる</p>`,
            cues: [
                { say: 'ベンダー案は、すべて複数エージェントに任せます。もっと単純な選択肢もあります。' },
                { say: '規則が固定で、答えが1つの仕事は、プログラムを使います。' },
                { say: '意味の理解が必要で、材料が手元にあるなら、AIを1回呼び出せば足ります。' },
                { say: '調べながら次の手を決める必要があるときに、エージェントを使います。' },
                { say: '互いに独立した部分に分けられ、量が多いときに、分担を検討します。' }
            ]
        },
        {
            html: `
                <h2>例：下水監視の採水日程</h2>
                ${row([['毎週の採水日を組む', '火曜と木曜に固定、祝日は繰り下げ<br><br><span class="chip">プログラム</span>', '0+0.5'], ['日程変更の返信を読む', '書き方はまちまち、手紙は手元にある<br><br><span class="chip">AI単発呼び出し</span>', '1'], ['検体欠けの理由を調べる', '見た内容で、次に調べる先が決まる<br><br><span class="chip">エージェント1つ</span>', '2']])}
                <p class="big" data-in="3" style="font-size:58px">1つの仕事でも、工程ごとに方法は違う</p>`,
            cues: [
                { say: '例えば下水監視の日程です。曜日の固定と祝日の繰り下げは、プログラムに任せます。' },
                { say: '日程変更の返信は書き方がまちまちなので、AIに1回読ませます。' },
                { say: '検体欠けが続く処理場は、順に調べる必要があるため、エージェントを使います。' },
                { say: '同じ仕事でも、工程ごとに違う方法を使えます。' }
            ]
        },
        {
            html: `
                <h2>多ければよいとは限らない</h2>
                <p class="sub" data-in="0">2025年12月の研究：180通りのエージェント構成を比較</p>
                <div class="cols stretch">
                    <div class="panel" data-in="1"><h3>手分けできる作業</h3><p>複数エージェントが役立つ</p></div>
                    <div class="panel" data-in="2" style="background:var(--red-bg)"><h3>順を追う推論が必要な作業</h3><p class="big">39～70%</p><p>どの複数エージェント構成も性能が低下</p></div>
                </div>
                <p data-in="3" style="font-size:44px">調整役のない独立型で、誤りの増幅が最大</p>`,
            cues: [
                { say: '2025年12月、ある研究が180通りのエージェント構成を比較しました。' },
                { say: '手分けできる作業では、複数エージェントが役立ちました。' },
                { say: '順を追う推論が必要な作業では、性能が39パーセントから70パーセント下がりました。' },
                { say: '調整役がなく独立して動く場合、誤りの増幅が最も大きくなりました。' }
            ]
        },
        {
            html: `
                <h2>自律の段階：操作ごとに与える</h2>
                <ol class="steps">
                    <li data-in="0+0.4"><span>提案のみ</span></li>
                    <li data-in="1+0.9"><span>内容を準備し、人が送る</span></li>
                    <li data-in="1+1.8"><span>先に実行し、直ちに人に知らせる</span></li>
                    <li data-in="1+2.7"><span>自動で実行し、記録を残す</span></li>
                </ol>
                <p class="big" data-in="2" style="font-size:54px">誤りは取り消せるか。影響は誰に及ぶか。</p>`,
            cues: [
                { say: '自動化してよいかを、まとめて問うても答えは出ません。' },
                { say: '操作を1つずつに分け、4段階にします。提案、準備、実行後の通知、自動実行です。' },
                { say: '段階を決める基準は2つです。取り消せるか、そして影響が誰に及ぶかです。' }
            ]
        },
        {
            html: `
                <h2>例：検疫ホテルの食事手配</h2>
                <table>
                    <tr><th style="width:18%">段階</th><th style="width:40%">何をするか</th><th>例</th></tr>
                    <tr data-in="0+0.6"><td><b>レベル1</b></td><td>提案のみ</td><td>食事業者を変えるか</td></tr>
                    <tr data-in="1"><td><b>レベル2</b></td><td>準備して、人が送る</td><td>ホテルへの献立変更の連絡</td></tr>
                    <tr data-in="2"><td><b>レベル3</b></td><td>実行して、直ちに知らせる</td><td>重複した注文をまとめる</td></tr>
                    <tr data-in="3"><td><b>レベル4</b></td><td>自動で実行し、記録を残す</td><td>配膳一覧を階順に並べ替え</td></tr>
                </table>
                <p class="big" data-in="4" style="font-size:52px">同じシステムでも、操作ごとに権限を変える</p>`,
            cues: [
                { say: '食事手配で考えます。業者を変えるかどうかは、提案までです。' },
                { say: 'ホテルへの献立変更の連絡は、システムが書き、人が送ります。' },
                { say: '重複した注文は先にまとめ、同時に担当者へ知らせます。' },
                { say: '内部の配膳一覧は、システムが階順に並べ替え、記録を残します。' },
                { say: '同じシステムの中でも、操作ごとに権限を変えられます。' }
            ]
        },
        {
            html: `
                <h2>3つの能力を同時に与えない</h2>
                <div class="cols c3 stretch">
                    <div class="paper" data-in="1"><span class="tag">能力1</span><p>信頼できない内容を読む</p></div>
                    <div class="paper" data-in="1+1.2"><span class="tag">能力2</span><p>内部データが見える</p></div>
                    <div class="paper" data-in="1+2.4"><span class="tag">能力3</span><p>外部への送信やデータの変更</p></div>
                </div>
                <p data-in="2" class="big" style="font-size:52px">3つそろうと、ウェブの隠れた文章でデータが外に出るおそれ</p>
                <p data-in="0" class="muted">Meta、2025年10月：同時に持つのは2つまで。3つ必要なら人が承認</p>`,
            cues: [
                { say: '権限は組み合わせでも確認します。次の3つの能力は、2つまでにします。' },
                { say: '信頼できない内容を読む、内部データを見る、外部に送るか変更する、の3つです。' },
                { say: '3つそろうと、ウェブの隠れた文章ひとつで、データが外に送られるおそれがあります。' },
                { say: '3つとも必要な場合は、人の承認を入れます。' }
            ]
        },
        {
            html: `
                <h2>いつ1段階引き上げられるか</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>差し止めの記録を見る<small>承認の際に何回、何を直したか</small></span></li>
                    <li data-in="1"><span>緩めるのは一度に1つ<small>問題の原因がどれか分かる</small></span></li>
                    <li data-in="2"><span>戻し方を先に決める<small>条件は数値で、判断者も明記</small></span></li>
                </ol>`,
            cues: [
                { say: '権限を緩めるには根拠が必要です。送る前に人が何回、何を直したかを見ます。' },
                { say: '緩めるのは一度に1つの操作です。そうすれば問題の原因が分かります。' },
                { say: '緩める前に、どんな場合に戻すかを決めておきます。' }
            ]
        },
        {
            html: `
                <h2>提案の審査：部品ごとに問う</h2>
                <div class="paper" style="font-size:40px"><span class="tag">ベンダーの構成案</span>
                    <p data-in="0+0.6">規則は固定か。固定なら、なぜプログラムでないのか</p>
                    <p data-in="1">調べながら次の手を決める必要があるか</p>
                    <p data-in="2">分担する作業は互いに独立か</p>
                    <p data-in="3">3つの能力を併せ持つ部品はあるか</p>
                </div>
                <p data-in="4" class="big" style="font-size:52px">提案にない点は「記載なし」と記録</p>`,
            cues: [
                { say: 'ベンダー案を見るときは、新しさを争わず、部品ごとに質問します。' },
                { say: '規則は固定ですか。固定なら、なぜプログラムを使わないのですか。' },
                { say: '調べながら次の手を決める必要はありますか。' },
                { say: '複数に分けるなら、その作業は本当に互いに独立していますか。' },
                { say: '3つの能力を併せ持つ部品はありますか。提案にない点は、業者に聞き返します。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>ここからはあなたの番です</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>6つの作業の方法を選び、1日分で試行</span></li>
                    <li data-in="1"><span>6つの操作の自律の段階を決める</span></li>
                    <li data-in="2"><span>構成に関する3問に答える</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:60px">上限：90分、1日2,000元</p>
                <p class="end-note" data-in="3+0.6">この動画のナレーションはAI音声合成です。実務では法令の原文と署内規定に従ってください。</p>`,
            cues: [
                { say: 'ここからはあなたの番です。6つの作業の方法を選び、1日分で試行します。' },
                { say: '次に、6つの操作の自律の段階を決めます。' },
                { say: '最後に、構成に関する3つの問いに答えます。' },
                { say: '朝の報告は90分以内に仕上げ、費用は1日2,000元以内に抑えます。' }
            ],
            hold: 1.8
        }
    ]
};
