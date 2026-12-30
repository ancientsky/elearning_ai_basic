window.VIDEO = {
    title: '上級コース モジュール2　ツール、コンテキスト、記憶：見えるものが、考えられることを決める',
    head: '上級コース モジュール2　9/20〜10/1',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">上級コース モジュール2　ツール、コンテキスト、記憶</p>
                <h1>見えるものが、<br>考えられることを決める</h1>
                ${terms(2)}`,
            cues: [
                { say: '構成と権限は決まりました。次は、エージェントが毎朝受け取るものを見ます。' },
                { say: '判断を誤る原因は、受け取ったものにあることがよくあります。' }
            ]
        },
        {
            html: `
                <h2>毎朝、エージェントの手元にある3つ</h2>
                <div class="cols c3 stretch">
                    <div class="panel" data-in="0+0.5" style="min-height:360px"><h3>コンテキスト</h3><p style="margin-top:24px">今回読ませるために入れた内容</p></div>
                    <div class="panel" data-in="1" style="min-height:360px"><h3>ツール</h3><p style="margin-top:24px">調べる、操作するための手段</p></div>
                    <div class="panel" data-in="2" style="min-height:360px"><h3>記憶</h3><p style="margin-top:24px">前の日までに残したメモ</p></div>
                </div>
                <p class="big" data-in="3" style="font-size:54px">どれか1つに問題があれば、判断も偏る</p>`,
            cues: [
                { say: 'この2週間は3つを扱います。1つ目はコンテキスト、つまり読ませる内容です。' },
                { say: '2つ目はツールです。エージェントはツールで調べ、操作します。' },
                { say: '3つ目は記憶、前の日までに残したメモです。' },
                { say: 'どれか1つに問題があれば、判断も偏ります。' }
            ]
        },
        {
            html: `
                <h2>入ることと、目に留まることは別</h2>
                <div style="display:grid;gap:44px">
                    <div class="meter" data-in="1"><span>処理できる量</span><div class="track"><div class="fill" style="--v:45"></div></div><b>100枠</b></div>
                    <div class="meter" data-in="2"><span>6種類すべて</span><div class="track"><div class="fill red" style="--v:100"></div></div><b>222枠</b></div>
                </div>
                <p class="big" data-in="3" style="font-size:58px">詰め込むほど、要点は見落とされる</p>
                <p class="muted" data-in="0">コンテキスト：モデルが今回読めるすべての内容</p>`,
            cues: [
                { say: 'コンテキストとは、モデルが今回読めるすべての内容です。' },
                { say: 'シグナルデスクの調整役が一度に処理できるのは、100枠です。' },
                { say: 'ところが6種類の資料を全部入れると、222枠になります。' },
                { say: '入りきる場合でも、多いほど要点は見落とされやすくなります。' }
            ]
        },
        {
            html: `
                <h2>毎朝の机だと考える</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="0+0.5" style="min-height:430px"><h3>机の上：今日使うもの</h3>
                        <p class="paper" style="margin-top:26px;padding:16px 30px">処理する資料</p><p class="paper" style="margin-top:18px;padding:16px 30px">照らし合わせる規定</p><p class="paper" style="margin-top:18px;padding:16px 30px">原文を参照する番号</p></div>
                    <div class="panel" data-in="1" style="background:var(--teal);color:#fff"><h3>棚：ラベルを付ける</h3>
                        <p style="margin-top:26px">過去の記録</p><p>手引きの全文</p><p>ほかのツール</p><p>検索の過程</p></div>
                </div>
                <p data-in="2" style="font-size:44px">すべてに日付を付け、新旧が分かるようにする</p>`,
            cues: [
                { say: 'コンテキストは机だと考えてください。机には今日使うものだけを置きます。' },
                { say: 'ほかはラベルを付けて棚にしまい、必要なときに取り出します。' },
                { say: '基準、記録、過去の報告は、新旧が分かるようにします。' }
            ]
        },
        {
            html: `
                <h2>例：ワクチン温度管理の週次まとめ</h2>
                <table>
                    <tr><th style="width:22%">資料</th><th style="width:40%">机に置く</th><th>棚に残す</th></tr>
                    <tr data-in="0+0.6"><td><b>温度記録</b></td><td>今週の逸脱の時間帯</td><td>1年分の分単位の値</td></tr>
                    <tr data-in="1"><td><b>作業規定</b></td><td>対応の条文と版の日付</td><td>手順書の全体</td></tr>
                    <tr data-in="2"><td><b>過去の週報</b></td><td>同じ冷蔵庫の前回の対応</td><td>1年分の週報全文</td></tr>
                </table>
                <p class="big" data-in="3" style="font-size:54px">一覧と番号を残せば、後で取り出せる</p>`,
            cues: [
                { say: '例えばワクチン温度管理の週次まとめです。記録は今週の逸脱の時間帯だけ置きます。' },
                { say: '規定は関係する条文だけを、版の日付を付けて置きます。' },
                { say: '過去の週報は、同じ冷蔵庫の前回の対応だけを置きます。' },
                { say: 'ほかは一覧と番号を残します。そうすれば後で取り出せます。' }
            ]
        },
        {
            html: `
                <h2>ツールはエージェントが読む説明書</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0"><span class="tag">人が妙な結果を見ると</span><p>立ち止まって考える</p><p>電話して確かめる</p></div>
                    <div class="paper" data-in="1"><span class="tag ai">エージェントが見ると</span><p>たいていそのまま進む</p><p>知るのはツールが伝えたことだけ</p></div>
                </div>
                <p class="big" data-in="2" style="font-size:56px">ツール側がはっきり伝える</p>`,
            cues: [
                { say: '次はツールです。人は妙な結果を見ると、立ち止まって考えます。' },
                { say: 'エージェントはたいてい先へ進みます。知るのはツールが伝えたことだけです。' },
                { say: 'ですから名前も説明も返り値も、ツール自身がはっきり伝える必要があります。' }
            ]
        },
        {
            html: `
                <h2>例：日程ツールの説明を書き直す</h2>
                <div class="cols wide-right stretch">
                    <div class="paper" data-in="0+0.4"><span class="tag">元の説明</span><p><b>set_date</b></p><p>採水日を更新します。</p></div>
                    <div class="paper" data-in="1"><span class="tag ai">書き直し後</span><p><b>reschedule_sampling</b></p>
                        <p data-in="1+0.6">1処理場の1回分の採水日を変更</p><p data-in="2">予定の確認は get_schedule を使う</p><p data-in="3">日付は2027-10-04形式。旧日付と新日付を返す</p></div>
                </div>
                <p data-in="4" style="font-size:44px">着任初日の同僚に分かるかが基準</p>`,
            cues: [
                { say: 'これは採水日を変えるツールです。元の説明は1行しかありません。' },
                { say: '書き直すと、名前でデータを変えると分かり、変更の範囲も明確になります。' },
                { say: '似た照会ツールとの違いも書きます。' },
                { say: '日付の形式と返り値も、先に決めておきます。' },
                { say: '基準は単純です。着任初日の同僚が読んで分かるかどうかです。' }
            ]
        },
        {
            html: `
                <h2>接続するときは権限を分けて考える</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0+0.5"><span class="tag">照会ツール</span><p>データを読むだけ</p><p>比較的広く使わせてよい</p></div>
                    <div class="paper" data-in="1"><span class="tag ai">変更ツール</span><p>変更、送信、削除</p><p>権限は別に与える</p></div>
                </div>
                <p data-in="2" style="font-size:44px">ツール接続のMCP仕様は、2026年7月に大改訂</p>
                <p data-in="3" class="big" style="font-size:52px">古いコネクタは情報システム担当にバージョンを確認</p>`,
            cues: [
                { say: '接続するときは、照会と変更を別のツールに分けます。' },
                { say: '変更、送信、削除ができるツールには、権限を別に与えます。' },
                { say: 'よく使われる接続仕様のMCPは、2026年7月に大きく改訂されました。' },
                { say: '古いコネクタは互換性がない場合があります。情報システム担当にバージョンを確認します。' }
            ]
        },
        {
            html: `
                <h2>記憶：1つの誤りがその後の毎日に響く</h2>
                <div class="paper" style="font-size:40px"><span class="tag">記憶カード</span>
                    <p data-in="0+0.6">甲保健所の冷蔵庫記録計は週末に通信が切れ、月曜に再送</p>
                    <p data-in="1"><b>情報源：</b>同所の担当、9/15の電話</p>
                    <p data-in="2"><b>期限：</b>10/15まで。その後は再確認</p>
                    <p data-in="3"><b>範囲：</b>2号冷蔵庫の週末の欠測のみ</p>
                    <p data-in="4"><b>承認：</b>システム責任者</p>
                </div>`,
            cues: [
                { say: '記憶があれば毎日学び直さずに済みますが、誤りも残り続けます。' },
                { say: '1件ごとに、誰がいつ言ったことかを書きます。' },
                { say: 'いつまで有効かを決め、期限が来たら再確認します。' },
                { say: '適用範囲は、具体的であるほどよいです。' },
                { say: 'そして、人が承認してから有効にします。' },
                { say: 'こう書いておけば、いつ外すべきかが後で分かります。' }
            ]
        },
        {
            html: `
                <h2>記憶は定期的に棚卸しする</h2>
                <table>
                    <tr><th style="width:46%">1件ごとの確認</th><th>問題があれば</th></tr>
                    <tr data-in="0+0.6"><td>情報源はあるか</td><td>補うか、停止する</td></tr>
                    <tr data-in="1"><td>期限切れではないか</td><td>再確認する</td></tr>
                    <tr data-in="2"><td>2件が矛盾していないか</td><td>並べて人が判断</td></tr>
                    <tr data-in="3"><td>特定の情報を無視させないか</td><td>必ず人が確認</td></tr>
                </table>`,
            cues: [
                { say: '書いた後も定期的に棚卸しします。まず情報源があるかを見ます。' },
                { say: '期限切れのものは、再確認します。' },
                { say: '2件が矛盾する場合は並べて示し、エージェントには選ばせません。' },
                { say: '特定の情報を無視させる記憶は、必ず人が確認します。' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>ここからはあなたの番です</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>100枠に6種類を配分し、6日分の朝を再現</span></li>
                    <li data-in="1"><span>実行ログから最初に誤った工程を探す</span></li>
                    <li data-in="2"><span>ツールと記憶の3問に答える</span></li>
                </ol>
                <p class="end-note" data-in="2+0.6">この動画のナレーションはAI音声合成です。実務では法令の原文と署内規定に従ってください。</p>`,
            cues: [
                { say: 'ここからはあなたの番です。100枠に6種類を配分し、6日分の朝を再現します。' },
                { say: '次に、ツールが成功と返したのに結果が誤っていたログを調べます。' },
                { say: '最後に、ツールと記憶の3つの問いに答えます。' },
                { say: '設定を変えて再現し直すと、どの日の結果が変わるかを確かめられます。' }
            ],
            hold: 1.8
        }
    ]
};
