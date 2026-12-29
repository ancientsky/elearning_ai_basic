(() => {
    /* 段落ごとの処理の行：原文、扱い、理由 */
    const row = (cue, tag, text, chip, cls, why) => `
        <div style="display:grid;grid-template-columns:130px 1fr 150px 470px;gap:26px;align-items:center;padding:19px 0;border-top:2px solid var(--line)">
            <b style="font-size:30px;color:var(--muted)">${tag}</b><span>${text}</span>
            <span data-in="${cue}" data-fx="fade"><span class="chip ${cls}">${chip}</span></span>
            <span data-in="${cue}+0.4" data-fx="fade" style="font-size:32px;color:var(--muted)">${why}</span>
        </div>`;
    /* 対外発信：3時点の人数 */
    const bar = (cue, n, t, red) => `
        <div data-in="${cue}" style="display:grid;gap:12px">
            <p style="font-size:110px;line-height:1;font-weight:700" class="${red ? 'red' : ''}">${n}</p>
            <div style="height:${n * 3}px;background:var(${red ? '--red' : '--teal'})"></div>
            <p class="small">${t}</p>
        </div>`;
    /* 期限の逆算：右から左へ表示 */
    const stop = (cue, date, what, cls) => `
        <div data-in="${cue}" data-fx="right" style="position:relative;padding-top:62px">
            <i style="position:absolute;top:0;left:0;width:36px;height:36px;background:var(${cls === 'red' ? '--red' : '--teal'})"></i>
            <p class="${cls}" style="font-size:58px;font-weight:700;line-height:1.3">${date}</p><p>${what}</p>
        </div>`;

    window.VIDEO = {
        title: 'モジュール3　文書業務：初稿から決裁に回すまで',
        head: 'モジュール3　10/20（火）～10/21（水）',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">モジュール3　文書業務</p>
                    <h1>AIが2分で作った原稿に、<br>署名できますか</h1>
                    ${days('10/20', '10/21')}`,
                cues: [{ say: '初稿にはほとんど時間がかかりません。時間がかかるのは、出してよいかの判断です。' }]
            },
            {
                html: `
                    <h2>この2日間、3つがあなたの了承を待ちます</h2>
                    <div class="cols c3 stretch">
                        <div class="paper" data-in="0+0.6"><span class="tag">10/20　17:10</span><h3>公文書1通</h3><p>青嶼県衛生局宛て</p></div>
                        <div class="paper" data-in="0+1.8"><span class="tag">10/21　11:20</span><h3>会議録1本</h3><p>関係機関のオンライン会議</p></div>
                        <div class="paper" data-in="0+3"><span class="tag">10/20～10/21</span><h3>一連の対外メッセージ</h3><p>記者、SNS、住民対応</p></div>
                    </div>
                    <div class="say" data-in="1"><b>部長</b>書式は見た。問題ない。中身をもう一度確認して。</div>
                    <p data-in="2+2" style="font-size:52px;font-weight:700">AIは書式が得意です。見るのは書式以外です</p>`,
                cues: [
                    { say: '公文書が1通、会議録が1本、そして一連の対外メッセージです。' },
                    { who: '組長', label: '部長', say: '書式は見た。問題ない。中身をもう一度確認して。' },
                    { say: '書式に問題がないのは、AIが書式を得意とするからです。本当に見るべき所は別にあります。' }
                ]
            },
            {
                html: `
                    <h2>段落ごとに見ると、扱いは4通りです</h2>
                    <div class="paper" style="padding:26px 40px 14px">
                        <span class="tag ai">例：AIが起案したワクチン保冷庫の棚卸し依頼</span>
                        ${row(1, '件名', 'ワクチン保冷庫の棚卸しについて（回答依頼）', '残す', 'ok', '案件と依頼が明確')}
                        ${row(2, '説明', '貴局で使用中の保冷庫は<span class="bad" data-hl="2">42台</span>です。', '修正', '', '登録42台、うち5台は停止')}
                        ${row(3, '措置1', '<span data-strike="3+0.3">10年超の保冷庫は併せて更新のこと。</span>', '削除', 'red', '今回は棚卸しだけで更新はない')}
                        ${row(4, '措置2', '記録は<span data-hl="4">管理要領第7項</span>により保存。', '検証', '', '原文を確認してから残すか判断')}
                    </div>`,
                cues: [
                    { say: 'まず例を見ます。別の案件で、AIが保冷庫の棚卸し依頼を起案しました。' },
                    { say: 'まず件名です。はっきり書けているので、残します。' },
                    { say: '説明は使用中が42台とあります。手元の資料では登録が42台で、5台は停止済みです。ここは直します。' },
                    { say: '措置1は古い保冷庫の更新を求めています。誰も指示していないので、削除します。' },
                    { say: '措置2は管理要領を引用しています。原文を確認してから、残すかを決めます。' }
                ]
            },
            {
                html: `
                    <div class="cols wide-right" style="align-items:center">
                        <div><p class="sub">削除しなかったら</p><p class="big" style="font-size:84px">翌朝、<br>電話が来ます</p></div>
                        <div style="display:grid;gap:30px">
                            <div class="say" data-in="1"><b>相手の担当者から電話</b>保冷庫を更新せよとのことですが、<br>予算はどこから？根拠は何ですか。</div>
                            <ul class="steps plain" style="gap:14px">
                                <li data-in="3"><span>それを求める権限はあるか</span></li>
                                <li data-in="3+1.8"><span>根拠の原文を誰か読んだか</span></li>
                                <li data-in="3+3.6"><span>数字は何を、いつまで数えたか</span></li>
                            </ul>
                        </div>
                    </div>`,
                cues: [
                    { say: '更新を求める段落がそのまま出たら、どうなるでしょうか。' },
                    { who: '來電', label: '相手の担当者', say: '保冷庫を更新せよとのことですが、予算はどこから出るんですか。根拠は何ですか。' },
                    { say: 'その文は文法に問題がないので、誰も立ち止まりませんでした。' },
                    { say: '段落ごとに3つ確認します。求める権限はあるか。根拠を読んだか。数字は何を数えたものか。' }
                ]
            },
            {
                html: `
                    <h2>期限は次の作業から逆算します</h2>
                    <p class="big"><span data-strike="2">11月末までに回答願います</span></p>
                    <div style="position:relative;margin-top:26px">
                        <div style="position:absolute;top:15px;left:0;right:0;height:6px;background:var(--line)"></div>
                        <div class="cols c3" style="grid-template-columns:repeat(4,1fr)">
                            ${stop('3+0.8', '11/16（月）', '17:00までに受領', 'red')}
                            ${stop('3', '11/17（火）', '各機関の回答を集約', '')}
                            ${stop('2+1.6', '11/19（木）', '会議資料を印刷', '')}
                            ${stop('2', '11/20（金）', '審査会議', '')}
                        </div>
                    </div>
                    <p data-in="4" style="font-size:46px;font-weight:700">会議の日は、伝えなければAIには分かりません</p>`,
                cues: [
                    { say: 'もう1つ、AIがなかなか正しく書けないのが期限です。' },
                    { say: 'たとえば11月末までのように、もっともらしい日を書きます。' },
                    { say: 'でも会議は20日です。後ろから数えると、19日には資料を印刷します。' },
                    { say: '17日に集約するので、16日の終業までに回答がそろう必要があります。' },
                    { say: 'この日程を知っているのはあなたです。依頼するときに伝えます。' }
                ]
            },
            {
                cls: 'top',
                html: `
                    <h2>会議録は発言の原文に戻ります</h2>
                    <div class="cols" style="align-items:start">
                        <div style="display:grid;gap:22px">
                            <p class="small muted">例：ボランティア研修の準備会、11/5（木）</p>
                            <div class="say" data-in="1" style="font-size:37px"><b>普及啓発班</b>研修は、いっそオンラインにしますか。</div>
                            <div class="say" data-in="2" style="font-size:37px"><b>議長</b><span data-hl="4+1.2">回によってはあり得る。次回また話そう。</span></div>
                        </div>
                        <div class="paper" data-in="3"><span class="tag ai">AIが整理した会議録</span>
                            <p style="font-size:42px;font-weight:700;line-height:1.5"><span class="bad" data-hl="4">決定：研修はオンラインで実施する。</span></p></div>
                    </div>
                    <p data-in="4+2.4" class="big" style="font-size:64px">原文に戻ると、<span class="red">誰も決めていません</span></p>`,
                cues: [
                    { say: '次は会議録です。まず準備会のやり取りを聞いてください。' },
                    { who: '同事', label: '普及啓発班', say: '研修は、いっそオンラインにしますか。' },
                    { who: '組長', label: '議長', say: '回によってはあり得るね。次回また話そう。' },
                    { say: '会議の10分後、AIの会議録ができました。決定、研修はオンラインで実施する。' },
                    { say: '正式な記録らしく読めるので、疑う人はわずかです。でも原文に戻ると、誰も決めていません。' }
                ]
            },
            {
                html: `
                    <h2>項目ごとに3つ問い、残すか決めます</h2>
                    <table style="font-size:38px">
                        <tr><th style="width:27%">問うこと</th><th style="width:35%">AIの記述</th><th>文字起こしの発言</th></tr>
                        <tr><td><b>誰の発言か</b></td><td data-in="1" data-fx="fade">配布資料は<span class="bad" data-hl="1+1">普及啓発班</span></td><td data-in="1+1" data-fx="fade"><b>研修班</b>：「資料はうちが書きます」</td></tr>
                        <tr><td><b>決定か提案か</b></td><td data-in="2" data-fx="fade"><span class="bad" data-hl="2+1">決定</span>：オンライン化</td><td data-in="2+1" data-fx="fade">「<b>あり得る</b>。次回また話そう」</td></tr>
                        <tr><td><b>期限はいつか</b></td><td data-in="3" data-fx="fade"><span class="bad" data-hl="3+1.6">11/13</span>までに最終版</td><td data-in="3+1.6" data-fx="fade">「<b>来週水曜</b>までに初稿」は11/11</td></tr>
                    </table>
                    <p data-in="4" style="font-size:46px;font-weight:700">AIには項目ごとに発言者と原文を付けさせます</p>`,
                cues: [
                    { say: '確認するときは、項目ごとに3つ問いかけます。' },
                    { say: '1つ目は、誰の発言かです。班を間違えると、仕事が別の人に回ります。' },
                    { say: '2つ目は、決定か、提案か、ただの質問かです。' },
                    { say: '3つ目は、期限はいつかです。来週の水曜を日付に直し、カレンダーで確かめます。' },
                    { say: 'AIに発言者と原文を付けさせると、確認がずっと速くなります。' }
                ]
            },
            {
                html: `
                    <h2>3つの数字はどれも正しく、違いは時点です</h2>
                    <div class="cols" style="grid-template-columns:1.35fr 1fr;align-items:end;gap:70px">
                        <div class="cols c3" style="align-items:end">
                            ${bar('0+0.5', 47, '10/19　08:00')}
                            ${bar('0+1.3', 63, '10/19　17:00')}
                            ${bar('0+2.1', 69, '10/20　17:00', true)}
                        </div>
                        <div style="display:grid;gap:30px">
                            <div class="say" data-in="1"><b>記者からの電話</b>結局、今は何人なんですか。</div>
                            <p style="font-size:50px;font-weight:700;line-height:1.5" data-in="3">この文は<br>今も正しいのか。<br>誰が確認できるか。</p>
                        </div>
                    </div>
                    <p class="small muted">青嶼県の連合運動会の集団発生、累計の有症状者数</p>`,
                cues: [
                    { say: '最後は対外発信です。通報から翌日の夕方まで、有症状者数は3回変わりました。' },
                    { who: '記者', label: '記者', say: '結局、今は何人なんですか。' },
                    { say: 'AIは渡された数字で、すぐに滑らかな文章を書きます。昨日の数字だとは教えてくれません。' },
                    { say: '発信の前に問いかけます。この文は今も正しいのか。誰が確認できるのか。' }
                ]
            },
            {
                html: `
                    <h2>不明な点があるときは、4つの文で伝えます</h2>
                    <p>例：ワクチン輸送の冷蔵車が故障　<span data-in="0+1.5" data-fx="fade"><span data-strike="1">「ご不便をおかけします。」</span></span></p>
                    <table style="margin-top:-14px">
                        <tr data-in="2"><td style="width:30%"><b>分かっていること</b></td><td>14:10に車両故障、接種会場3か所に影響</td></tr>
                        <tr data-in="3"><td><b class="red">未確認のこと</b></td><td>ワクチンの温度逸脱の有無を確認中</td></tr>
                        <tr data-in="4"><td><b>対応中のこと</b></td><td>代替車を手配、18:00にここで更新</td></tr>
                        <tr data-in="5"><td><b>できること</b></td><td>午後の予約の方は、SMSをお待ちください</td></tr>
                    </table>`,
                cues: [
                    { say: '情報がそろわなくても発信は必要です。ワクチン輸送車が故障したとします。' },
                    { say: '「ご不便をおかけします」では、今日接種できるかが分かりません。' },
                    { say: '4つの文にします。まず分かっていること。時刻を添えます。' },
                    { say: '次にまだ分かっていないこと。一番書きにくく、一番省けない文です。' },
                    { say: 'そして今していることと、次の更新時刻です。' },
                    { say: '最後に、読み手が今できることです。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>ここからはあなたの番です</h2>
                    <ol class="steps">
                        <li data-in="1"><span>AI起案の公文書を段落ごとに確認し、決裁に回すか決める</span></li>
                        <li data-in="2"><span>文字起こしと、AIの会議録を項目ごとに照合する</span></li>
                        <li data-in="3"><span>情報を出した後に起きることに対応する</span></li>
                    </ol>
                    <p class="big" data-in="4">署名するのはあなたです</p>
                    <p class="end-note" data-in="4+0.6">この動画のナレーションはAI音声合成です。実務では法令の原文と署内の規定に従ってください。</p>`,
                cues: [
                    { say: 'では、あなたの番です。' },
                    { say: 'まず公文書案を確認します。どの段落も公文書らしく読めます。' },
                    { say: '次に、文字起こしを使って会議録を照合します。' },
                    { say: '最後は対外発信です。判断の1つ1つが、後の状況を左右します。' },
                    { say: '原稿を書いたのはAIでも、署名するのはあなたです。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
