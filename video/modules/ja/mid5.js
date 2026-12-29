(() => {
    const fade = c => `data-in="${c}" data-fx="fade"`;
    // 文件裡看不懂的字，用長條表示
    const bars = ws => ws.map(w => `<div style="height:24px;width:${w}%;background:var(--line);margin:24px 0"></div>`).join('');
    // 研究數字的一列
    const rate = (lang, m, p, at) => `
        <tr data-in="${at}"><td style="width:20%;padding:18px 24px 18px 0"><b>${lang}</b></td>
        <td style="width:52%;padding:18px 24px 18px 0"><div style="display:flex;gap:18px;align-items:center"><span style="display:inline-block;height:30px;width:${m * 7}px;background:var(--red)"></span><b class="red">${m}%</b></div></td>
        <td style="padding:18px 0"><div style="display:flex;gap:18px;align-items:center"><span style="display:inline-block;height:30px;width:${p * 7}px;background:var(--teal)"></span><b>${p}%</b></div></td></tr>`;
    const node = (a, b, at, extra = '') => `<div class="panel" data-in="${at}" style="padding:30px 28px;width:350px;min-height:220px;${extra}"><h3>${a}</h3><p style="font-size:32px;line-height:1.5">${b}</p></div>`;
    const arr = at => `<span ${fade(at)} style="font-size:56px;color:var(--muted);align-self:center">→</span>`;

    window.VIDEO = {
        title: '中級コース モジュール5　多言語と対外サービス：読めない内容にどう責任を持つか',
        head: '中級コース モジュール5　6/7～6/11',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">中級コース モジュール5　多言語と対外サービス</p>
                    <h1>読めない内容に、<br>どう責任を持つか</h1>
                    ${weeks(6)}`,
                cues: [{ say: '試行の第6週です。読めない言語でお知らせを出し、ウェブサイトは住民の質問に答え始めます。' }]
            },
            {
                html: `
                    <h2>出す前に、何を確かめられますか</h2>
                    <div class="cols" style="align-items:center">
                        <div class="paper"><span class="tag">日本語のお知らせ</span><p>6月12日から、第2給水塔の清掃のため断水します。お知らせがあるまで、水道の水を飲まないでください。</p></div>
                        <div class="paper" data-in="0+1.2"><span class="tag ai">AIの訳文（読めない言語）</span>${bars([96, 88, 72, 90, 54])}</div>
                    </div>
                    <p class="big" data-in="2" style="font-size:60px">一語ずつは確かめられず、責任は残る</p>`,
                cues: [
                    { say: '日本語はあなたが書きました。でも訳文は、一語も読めません。' },
                    { say: '受け取った人はそれを見て、受診するか、出勤するか、水を飲めるかを判断します。' },
                    { say: '一語ずつ確かめる手段はありません。それでも内容が誤っていれば、あなたの責任です。' }
                ]
            },
            {
                html: `
                    <h2>流暢だと、誤りに気づきにくい</h2>
                    <table style="font-size:40px">
                        <tr><th>訳先の言語</th><th>機械翻訳</th><th>専門の翻訳者</th></tr>
                        ${rate('スペイン語', 7, 7, 1)}${rate('中国語（簡体字）', 52, 20, '2')}${rate('ベトナム語', 41, 14, '2+0.4')}${rate('ソマリ語', 92, 13, '2+0.8')}
                    </table>
                    <p class="small muted" data-in="0">ケアに影響しうる誤りがある段落の割合。小児救急の帰宅時指示、JAMA Network Open、2025年</p>`,
                cues: [
                    { say: '2025年の研究は、救急の帰宅時指示で、機械翻訳と専門の翻訳者を比べました。' },
                    { say: 'スペイン語では、ほぼ同じでした。' },
                    { say: 'ほかの言語では大きな差が出ました。1つの言語でよくても、別の言語もよいとは限りません。' },
                    { say: '研究で使われたのは以前の翻訳サービスです。今のツールも、言語ごとに確認してください。' }
                ]
            },
            {
                html: `
                    <h2>自然に読めても、行動は変わる</h2>
                    <div class="cols">
                        <div class="paper"><span class="tag">原文</span><p>お知らせが<span data-hl="1">あるまで</span>、水道の水を飲まないでください。</p><p>3階以下の方は、<span data-hl="2">管理室で</span>ペットボトルの水を<span data-hl="2">受け取って</span>ください。</p></div>
                        <div class="paper" data-in="0+0.8"><span class="tag ai">訳文の逆翻訳</span><p>お知らせが<span class="bad" data-hl="1+0.6">あった後は</span>、水道の水を飲まないでください。</p><p>3階以下の方には、<span class="bad" data-hl="2+0.6">管理人が</span>ペットボトルの水を<span class="bad" data-hl="2+0.6">届けます</span>。</p></div>
                    </div>
                    <div class="cols">
                        <p data-in="1+1"><span class="chip red">条件が変わった</span></p>
                        <p data-in="2+1"><span class="chip red">する人が変わった</span></p>
                    </div>`,
                cues: [
                    { say: '断水のお知らせを例にします。どちらの文も、自然に読めます。' },
                    { say: '「あるまで」が「あった後は」になると、住民は飲んではいけない時に飲んでしまいます。' },
                    { say: '自分で受け取るはずが届けてもらえる話になると、住民は家で待ち続けます。' }
                ]
            },
            {
                html: `
                    <h2>別の会話で訳し戻す</h2>
                    <div style="display:flex;gap:18px;justify-content:center">
                        ${node('原文', '日本語のお知らせ', '0')}${arr('1')}${node('訳文', '1つ目の会話で翻訳', '1')}${arr('2')}${node('逆翻訳', '新しい会話で、原文なし、字面どおり', '2')}${arr('3')}${node('照合', '行動が変わる違いだけ見る', '3', 'background:var(--mist)')}
                    </div>
                    <p class="big" data-in="2+1.5" style="font-size:52px">原文を見た会話は、誤りを自分で補うことがある</p>`,
                cues: [
                    { say: '訳文が読めないときは、逆翻訳が使えます。' },
                    { say: 'まず1つの会話で、お知らせを外国語に翻訳します。' },
                    { say: '次に新しい会話を開き、訳文だけを貼って、字面どおり日本語に戻します。' },
                    { say: '最後に原文と逆翻訳を比べ、人の行動が変わる箇所を探します。' }
                ]
            },
            {
                html: `
                    <h2>3段階は、見つかるものが違う</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:26%">段階</th><th style="width:33%">見つけられる</th><th>見つけられない</th></tr>
                        <tr data-in="0+0.8"><td><b>1. プログラム照合</b></td><td>数値、日付、電話番号、URL</td><td class="muted">意味が正しいか</td></tr>
                        <tr data-in="1"><td><b>2. 逆翻訳の点検</b></td><td>否定、条件、主語の変化</td><td class="muted">ぎこちなさ、失礼さ、通じにくさ</td></tr>
                        <tr data-in="2"><td><b>3. 母語話者の校閲</b></td><td>口調、言葉遣い、文化の違い</td><td class="muted">なじみのない専門内容</td></tr>
                    </table>`,
                cues: [
                    { say: '逆翻訳は関門の1つです。1段階目はプログラムで、数値、電話番号、URLの欠落を確認します。' },
                    { say: '2段階目が逆翻訳です。否定、条件、主語が変わっていないかを見ます。' },
                    { say: '3段階目は母語話者が口調と言葉遣いを見ます。原文の意図の説明も添えます。' },
                    { say: '前の段階で拾えないものは次で拾います。どれか1つで、ほかの2つは代われません。' }
                ]
            },
            {
                html: `
                    <h2>リスクが高いほど、段階を増やす</h2>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="0+1.5"><h3 class="red">健康行動や権利に影響</h3><p class="big" style="font-size:52px;margin-top:20px">3段階すべて</p></div>
                        <div class="panel" data-in="2"><h3>一般的な健康教育</h3><p class="big" style="font-size:52px;margin-top:20px">前の2段階<br>3段階目は抜き取り</p></div>
                        <div class="panel" data-in="3"><h3>内部参照の外国語資料</h3><p class="big" style="font-size:52px;margin-top:20px">1段階目<br>引用時は原文へ</p></div>
                    </div>`,
                cues: [
                    { say: '何段階通すかは、読む人がそれで何をするかで決めます。' },
                    { say: '健康に関わる行動や権利に影響するものは、3段階すべてです。' },
                    { say: '一般的な健康教育は前の2段階を通し、3段階目は抜き取りにします。' },
                    { say: '内部の参考資料は1段階目を行い、引用するときは原文に当たります。' }
                ]
            },
            {
                html: `
                    <h2>原文が明快なら、訳文も正確になる</h2>
                    <table style="font-size:36px">
                        <tr><th style="width:36%">元の書き方</th><th style="width:28%">つまずく点</th><th>書き直し</th></tr>
                        <tr data-in="1"><td><b>症状がない場合を除き、登校は認められない</b></td><td>二重否定、公文書の言い回し</td><td>体調が悪くなければ、登校できます</td></tr>
                        <tr data-in="2"><td><b>記入後は返送のこと</b></td><td>誰がするのか不明</td><td>保護者の方は記入して担任に返してください</td></tr>
                        <tr data-in="3"><td><b>速やかに手続きのこと</b></td><td>いつまでか不明</td><td>実際の日付を書く</td></tr>
                    </table>
                    <p class="big" data-in="4" style="font-size:50px">短くしても、条件は削らない</p>`,
                cues: [
                    { say: '翻訳する前に、日本語の原文を見直します。' },
                    { say: '「症状がない場合を除き」のような文は、機械も人も訳し間違えることがあります。' },
                    { say: '主語のない文では、誰がするのかが読み手に伝わりません。' },
                    { say: '「速やかに」「近日中」「適切に」といった語も、具体的な表現に替えます。' },
                    { say: '短い文に直すときも条件は残します。2文に分けてもかまいません。' }
                ]
            },
            {
                html: `
                    <h2>対外Q&amp;A：まず、何に答えないかを決める</h2>
                    <div class="cols" style="align-items:center">
                        <div style="display:grid;gap:26px">
                            <div class="say" data-in="0+1.5"><b>内部の職員</b>この答えは変だ。確認しよう。</div>
                            <div class="say" data-in="2"><b>住民</b>サイトにこうあるから、そうしよう。</div>
                        </div>
                        <ul class="steps plain">
                            <li data-in="3"><span>どのテーマに答えるか</span></li>
                            <li data-in="3+1.6"><span>どの場面で即興させないか</span></li>
                            <li data-in="4"><span>答えられないとき、誰を頼るか</span></li>
                        </ul>
                    </div>`,
                cues: [
                    { say: 'もう1つは、対外向けのQ&Aです。' },
                    { say: '内部の職員はおかしな答えを見れば、たいてい疑います。' },
                    { say: '住民は多くの場合見分けられず、そのまま行動するかもしれません。' },
                    { say: 'そこで境界線から始めます。どのテーマに答えるか。どの場面では自由に答えさせないか。' },
                    { say: '答えられないとき、住民は次に誰を頼ればよいでしょうか。' }
                ]
            },
            {
                html: `
                    <h2>公開の前に、担当者を決める</h2>
                    <div class="paper" style="padding:44px 56px"><span class="tag">対外Q&amp;A公開前の確認（抜粋）</span>
                        <table style="font-size:44px">
                            <tr data-in="0+0.8"><td>回答の内容を、誰がいつ確定したか</td></tr>
                            <tr data-in="1"><td>AIとの対話だと分かり、人の窓口にもつながるか</td></tr>
                            <tr data-in="2"><td style="border:0">誰が<span data-hl="2+1">10分以内</span>に停止できるか</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: '公開の前に、いくつかの問いに答えられる必要があります。内容は誰がいつ確定しましたか。' },
                    { say: '住民はAIとの対話だと分かりますか。必要なときに、人につながりますか。' },
                    { say: '問題が起きたとき、誰が10分以内に停止できますか。時間外でも連絡がつく必要があります。' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>ここからはあなたの番です</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>読めない言語の訳文を審査する</span></li>
                        <li data-in="1"><span>対外Q&amp;A公開の第1週：4つの判断</span></li>
                        <li data-in="2"><span>モジュール確認：対外サービスの3問</span></li>
                    </ol>
                    <p class="end-note" data-in="2+1">ナレーションはAI音声合成です。実務では法令の原文と署内の規定に従ってください。</p>`,
                cues: [
                    { say: 'ここからはあなたの番です。逆翻訳を読み、意味がずれて行動に影響する文を選んでください。' },
                    { say: '続いて、寮の事例を受けたQ&Aサービスについて、4つの判断をします。' },
                    { say: '最後に、対外サービスに関する3つの問いに答えます。' }
                ],
                hold: 1.8
            }
        ]
    };
})();
