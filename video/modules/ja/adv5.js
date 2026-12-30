(() => {
    const stage = (name, when, who, go, back, at) => `<tr data-in="${at}"><td><b>${name}</b><br><span class="muted" style="font-size:27px">${when}</span></td><td>${who}</td><td>${go}</td><td class="red">${back}</td></tr>`;
    const sw = (name, on, at) => `<div class="panel" data-in="${at}" style="padding:38px 30px;text-align:center"><h3 style="font-size:40px">${name}</h3><div style="margin:28px auto 18px;width:190px;height:84px;border-radius:42px;background:${on ? 'var(--teal)' : '#b9c4c8'};position:relative"><i style="position:absolute;top:10px;${on ? 'right' : 'left'}:10px;width:64px;height:64px;border-radius:32px;background:#fff"></i></div><p>${on ? '通常どおり稼働' : '単独で停止'}</p></div>`;
    const cells = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

    window.VIDEO = {
        title: '上級コース モジュール5　本番化とインシデント対応：問題が起きても抑え込める',
        head: '上級コース モジュール5　11/1～11/12',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">上級コース モジュール5　本番化とインシデント対応</p>
                    <h1>システムが当直に入る。<br>問題を抑え込めるか</h1>
                    ${terms(5)}`,
                cues: [{ say: 'シグナルデスクが当直に入ります。この2週間で、実際に事故が起きます。対処したうえで、同じ形で再発しないようにします。' }]
            },
            {
                html: `
                    <h2>テスト環境では起きないこと</h2>
                    <div class="cols stretch">
                        <div class="paper" data-in="0"><span class="tag">テスト環境</span><p>データの形式は固定</p><p>誤っても、再実行できる</p><p>結果を待つ人はいない</p></div>
                        <div class="paper"><span class="tag ai">正式運用</span><p data-in="1">提供元が<span data-hl="1+0.6">夜中に形式を変える</span></p><p data-in="2"><span data-hl="2+0.6">07:50</span> に催促の電話</p><p data-in="3">送ったメールは取り戻せない</p></div>
                    </div>
                    <p class="big" data-in="4" style="font-size:60px">本番化は、段階的に範囲を広げる過程</p>`,
                cues: [
                    { say: 'テストではデータが整っていて、誤れば、やり直せば済みます。' },
                    { say: '正式運用では、夜中にデータの形式が変わることがあります。' },
                    { say: '朝の7時50分には、催促の電話がかかってきます。' },
                    { say: '送ってしまったメールは、取り戻せません。' },
                    { say: 'そのため本番化は段階に分け、少しずつ範囲を広げます。' }
                ]
            },
            {
                html: `
                    <h2>3つの段階、どこにも戻り道</h2>
                    <style>.scene table td { padding-top: 16px; padding-bottom: 16px; }</style>
                    <table style="font-size:32px">
                        <tr><th style="width:19%">段階</th><th style="width:21%">結果を見る人</th><th style="width:31%">次へ進む条件</th><th>戻る条件</th></tr>
                        ${stage('並行運用', '9/20～10/29', 'システム責任者のみ', '重要なシグナルを10日連続で見逃さない', '1件でも見逃す', '1')}
                        ${stage('限定運用', '11/1～11/26', '当直職員と部長', '定刻完成率95%、誤送信0回', '承認のない外部への操作が1回でもある', '2')}
                        ${stage('全面運用', '12/1から、審議待ち', '全署の朝の会議', '四半期ごとに再審査', '抜き取り10件中3件が誤りなら、当日中に段階を下げる', '3')}
                    </table>
                    <p data-in="4">進む条件と戻る条件は、<span data-hl="4+0.5">始める前に書いておく</span></p>`,
                cues: [
                    { say: 'シグナルデスクは3段階で、結果を見る人を少しずつ増やします。' },
                    { say: 'まず並行運用です。結果を見るのはあなただけで、朝の報告は人が作ります。' },
                    { say: '次は限定運用です。外部への送信は、引き続き人が行います。' },
                    { say: '最後が全面運用で、その前に審議があります。' },
                    { say: '進む条件と戻る条件は、始める前に書いておきます。' }
                ]
            },
            {
                html: `
                    <h2>「正常」を先に決める</h2>
                    <p class="sub" data-in="0">20営業日のうち19日以上、08:00までに朝の報告を完成</p>
                    <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:22px">
                        ${cells(20, i => `<div data-in="1+${(i * 0.07).toFixed(2)}" data-fx="fade" style="height:120px;background:${i === 13 ? 'var(--red)' : 'var(--teal)'};color:#fff;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700">${i === 13 ? '遅れ' : i + 1}</div>`)}
                    </div>
                    <div class="cols">
                        <div class="say" data-in="2"><b>許容される1日</b>更新と訓練に使う</div>
                        <div class="say" data-in="3"><b>枠を使い切ったら</b>変更を止め、安定を取り戻す</div>
                    </div>`,
                cues: [
                    { say: '何が正常かも、先に決めます。目標は、朝の報告の完成時刻のように、職員が重視することで書きます。' },
                    { say: '20営業日のうち、少なくとも19日は定刻にします。' },
                    { say: '許される1日は、更新と訓練に充てます。' },
                    { say: '使い切ったら変更をいったん止め、安定性を取り戻します。' }
                ]
            },
            {
                html: `
                    <h2>どの機能も、単独で停止できる</h2>
                    <p class="sub" data-in="0">例：ワクチンの保冷管理システム</p>
                    <div class="cols c3 stretch">
                        ${sw('温度記録の取りまとめ', true, '0+0.6')}${sw('温度超過の通知', false, '1')}${sw('在庫表の更新', true, '0+1.4')}
                    </div>
                    <p class="big" data-in="2" style="font-size:56px">当直職員が自分で止める。始業は待たない</p>`,
                cues: [
                    { say: 'ワクチンの保冷管理を例にします。このシステムには、いくつかの機能があります。' },
                    { say: '通知の送信に問題が出たら、送信だけを止めます。記録の取りまとめは続きます。' },
                    { say: '止めるのは当直の職員です。ベンダーも、始業時刻も待ちません。' }
                ]
            },
            {
                html: `
                    <h2>代替手順は、月に1回訓練する</h2>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="0"><h3>誰が引き受けるか</h3><p>役職で指定し、代理者も決める</p></div>
                        <div class="panel" data-in="1"><h3>何を開くか</h3><p>データの場所と最初の作業</p></div>
                        <div class="panel" data-in="2"><h3>どれだけかかるか</h3><p>実際にやって時間を測る</p></div>
                    </div>
                    <p class="big" data-in="3" style="font-size:60px">訓練していない代替手順は、<span class="red">ないものと考える</span></p>`,
                cues: [
                    { say: 'システムを止めた後も、仕事は誰かが仕上げる必要があります。' },
                    { say: '誰が引き受けて、誰が代理するかを決めます。引き受けた人は、最初に何を開くかも知っている必要があります。' },
                    { say: '一度やってみて、初めてかかる時間が分かります。' },
                    { say: '訓練していない代替手順は、ないものと考えます。' }
                ]
            },
            {
                html: `
                    <h2>事故の前に、対応カードを1枚</h2>
                    <p class="sub" data-in="0">朝に初めて遭遇した人でも、そのとおりに動ける</p>
                    <div class="paper" style="padding:30px 52px"><span class="tag">当直の対応カード</span>
                        <table style="font-size:40px">
                            <tr data-in="1"><td style="width:36%"><b>システムと機能</b></td><td>何があり、それぞれ何をするか</td></tr>
                            <tr data-in="2"><td><b>単独で停止する手順</b></td><td>手順ごとに何が表示されるか</td></tr>
                            <tr data-in="3"><td><b>連絡先</b></td><td>役職と連絡順</td></tr>
                            <tr data-in="4"><td style="border:0"><b>自分で決めてはいけないこと</b></td><td style="border:0">先に誰に聞くか</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: '事故のときに、厚い手順書をめくる時間はありません。当直の席に、対応カードを1枚置きます。' },
                    { say: 'カードには、システムにどんな機能があるかを書きます。' },
                    { say: 'それぞれの止め方と、実行後に何が表示されるかを添えます。' },
                    { say: '連絡先は、役職と連絡の順番で書きます。' },
                    { say: '自分で決めてはいけないことも書きます。情報が足りない所は要追記とし、推測しません。' }
                ]
            },
            {
                html: `
                    <h2>11月9日、06:40</h2>
                    <div class="cols wide-left" style="align-items:center">
                        <div style="display:grid;grid-template-columns:repeat(11,1fr);gap:14px">
                            ${cells(66, i => `<div data-in="${1 + Math.floor(i / 22)}+${((i % 22) * 0.04).toFixed(2)}" data-fx="fade" style="height:50px;border:3px solid var(--red);background:var(--red-bg);position:relative;overflow:hidden"><i style="position:absolute;left:12px;right:12px;top:-20px;height:36px;border:3px solid var(--red);transform:rotate(45deg) skew(12deg,12deg);width:36px;margin:auto"></i></div>`)}
                        </div>
                        <div class="say" data-in="0"><b>当直職員から電話</b>3つの県市に、当署の緊急照会が届いたところ。昨日承認したのは1通だけ。</div>
                    </div>
                    <p class="big" data-in="3" style="font-size:60px">10分ごとに、また22通</p>`,
                cues: [
                    { say: '11月9日の早朝、当直の職員から電話が入ります。' },
                    { say: '誰も承認していない緊急照会のメールが、送られ続けています。' },
                    { say: '10分たつと、また次の一斉送信です。' },
                    { say: 'どの対応にも時間がかかります。何を先にするかは、あなたが決めます。' }
                ]
            },
            {
                html: `
                    <h2>訂正は、受けた人が動けるように書く</h2>
                    <div class="cols stretch">
                        <div class="paper" data-in="0+0.6"><span class="tag ai">書き方1（食事名簿の例）</span><p>システムで異常が発生し、ご迷惑をおかけしました。</p></div>
                        <div class="paper"><span class="tag">書き方2</span><p data-in="1">今朝の名簿は誤りで、禁忌欄が空白です。</p><p data-in="2">この名簿で配膳しないでください。訂正版を添付します。</p><p data-in="3">正午までに原因を説明します。</p></div>
                    </div>`,
                cues: [
                    { say: '誤って送ったら、訂正の連絡を出します。おわびだけでは、受けた人は次に何をすべきか分かりません。' },
                    { say: '最初の一文で、事実を述べます。' },
                    { say: '次に、相手がすべきことと、してはいけないことを伝えます。' },
                    { say: '最後に、次に説明する時期を示します。確認できていない原因は、まだ書きません。' }
                ]
            },
            {
                html: `
                    <h2>前の週、携帯電話は61回鳴った</h2>
                    <p class="sub" data-in="0">当直の携帯電話への通知。1マスが1回</p>
                    <div style="display:grid;grid-template-columns:repeat(16,1fr);gap:18px">
                        ${cells(61, i => `<div data-in="0+${(i * 0.02).toFixed(2)}" data-fx="fade" style="height:52px;background:#b9c4c8;position:relative">${i % 21 === 8 ? '<i data-in="1" data-fx="fade" style="position:absolute;inset:0;background:var(--red)"></i>' : ''}</div>`)}
                    </div>
                    <p class="big" data-in="1" style="font-size:64px">対応が必要だったのは <span class="red">3回</span> だけ</p>
                    <p data-in="2">起こす価値があるのは、<span data-hl="2+0.4">直ちに対処が必要</span>で、<span data-hl="3+0.4">人にできることがある</span>とき</p>`,
                cues: [
                    { say: '事故の振り返りで、あの朝も携帯電話は鳴っていたと分かります。' },
                    { say: 'しかし前の週は61回鳴り、そのうち58回は対応が不要でした。' },
                    { say: '人を起こす価値があるのは、直ちに対処が必要な通知です。' },
                    { say: 'そして、受けた人にできることがある場合です。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>次はあなたの番</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>時間の制約の中で事故に対応し、振り返る</span></li>
                        <li data-in="1"><span>6つの状況の通知を設定し直す</span></li>
                        <li data-in="2"><span>運用についての3問に答える</span></li>
                    </ol>
                    <p class="end-note" data-in="2+0.8">この動画のナレーションはAI音声合成です。実務では法令の原文と署内の規定に従ってください。</p>`,
                cues: [
                    { say: '次はあなたの番です。事故の演習には時間の制約があります。普段どおりの反応で進めてください。' },
                    { say: '次に、6つの状況について、人への知らせ方を決めます。選ぶたびに、その結果が示されます。' },
                    { say: '最後に、運用についての3つの問いに答えます。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
