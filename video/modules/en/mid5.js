(() => {
    const fade = c => `data-in="${c}" data-fx="fade"`;
    // Unreadable text in a document is drawn as bars
    const bars = ws => ws.map(w => `<div style="height:24px;width:${w}%;background:var(--line);margin:24px 0"></div>`).join('');
    // One row of study figures
    const rate = (lang, m, p, at) => `
        <tr data-in="${at}"><td style="width:26%;padding:18px 24px 18px 0"><b>${lang}</b></td>
        <td style="width:48%;padding:18px 24px 18px 0"><div style="display:flex;gap:18px;align-items:center"><span style="display:inline-block;height:30px;width:${m * 6}px;background:var(--red)"></span><b class="red">${m}%</b></div></td>
        <td style="padding:18px 0"><div style="display:flex;gap:18px;align-items:center"><span style="display:inline-block;height:30px;width:${p * 6}px;background:var(--teal)"></span><b>${p}%</b></div></td></tr>`;
    const node = (a, b, at, extra = '') => `<div class="panel" data-in="${at}" style="padding:30px 28px;width:350px;min-height:220px;${extra}"><h3>${a}</h3><p style="font-size:32px;line-height:1.5">${b}</p></div>`;
    const arr = at => `<span ${fade(at)} style="font-size:56px;color:var(--muted);align-self:center">→</span>`;

    window.VIDEO = {
        title: 'Intermediate Module 5: Multilingual and public services: answering for text you cannot read',
        head: 'Intermediate Module 5\u2003Jun 7 to Jun 11',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">Intermediate Module 5&emsp;Multilingual and public services</p>
                    <h1>How do you answer for<br>text you cannot read?</h1>
                    ${weeks(6)}`,
                cues: [{ say: 'Week 6 of the pilot. Notices must go out in languages you cannot read. The website will soon answer the public.' }]
            },
            {
                html: `
                    <h2>Before it goes out, what can you check?</h2>
                    <div class="cols" style="align-items:center">
                        <div class="paper"><span class="tag">Your notice</span><p>From June 12, Water Tank 2 is shut off for cleaning. Until you are notified, do not drink the tap water.</p></div>
                        <div class="paper" data-in="0+1.2"><span class="tag ai">AI translation (a language you cannot read)</span>${bars([96, 88, 72, 90, 54])}</div>
                    </div>
                    <p class="big" data-in="2" style="font-size:56px">You cannot check every word. You are still responsible.</p>`,
                cues: [
                    { say: 'You wrote the original. You cannot read a single word of the translation.' },
                    { say: 'People will use it to decide whether to see a doctor, go to work, or drink the water.' },
                    { say: 'You cannot check it word by word. If it is wrong, it is still your responsibility.' }
                ]
            },
            {
                html: `
                    <h2>Fluency makes errors harder to spot</h2>
                    <table style="font-size:40px">
                        <tr><th>Target language</th><th>Machine translation</th><th>Professional</th></tr>
                        ${rate('Spanish', 7, 7, 1)}${rate('Simplified Chinese', 52, 20, '2')}${rate('Vietnamese', 41, 14, '2+0.4')}${rate('Somali', 92, 13, '2+0.8')}
                    </table>
                    <p class="small muted" data-in="0">Share of passages with errors that could affect care. Pediatric emergency discharge instructions, JAMA Network Open, 2025</p>`,
                cues: [
                    { say: 'A 2025 study compared machine and professional translation of emergency discharge instructions.' },
                    { say: 'For Spanish, the two were about the same.' },
                    { say: 'For other languages, the gap was large. Good results in one language do not carry over to another.' },
                    { say: 'The study used older translation services. You still need to check your own tool, language by language.' }
                ]
            },
            {
                html: `
                    <h2>It reads well but leads to other actions</h2>
                    <div class="cols">
                        <div class="paper"><span class="tag">Original</span><p><span data-hl="1">Until</span> you are notified, do not drink the tap water.</p><p>Floor 3 and below: please <span data-hl="2">collect bottled water at the office</span>.</p></div>
                        <div class="paper" data-in="0+0.8"><span class="tag ai">Back-translation</span><p><span class="bad" data-hl="1+0.6">After</span> you are notified, do not drink the tap water.</p><p>Floor 3 and below: <span class="bad" data-hl="2+0.6">the manager will bring you</span> bottled water.</p></div>
                    </div>
                    <div class="cols">
                        <p data-in="1+1"><span class="chip red">Condition changed</span></p>
                        <p data-in="2+1"><span class="chip red">Actor changed</span></p>
                    </div>`,
                cues: [
                    { say: 'Take a notice about a water shutoff. Both versions read smoothly.' },
                    { say: 'Until became after. Residents would drink the water exactly when they should not.' },
                    { say: 'Go and collect it became someone will bring it. Residents would wait at home.' }
                ]
            },
            {
                html: `
                    <h2>Have another conversation translate it back</h2>
                    <div style="display:flex;gap:18px;justify-content:center">
                        ${node('Original', 'Your notice', '0')}${arr('1')}${node('Translation', 'Made by the first conversation', '1')}${arr('2')}${node('Back-<br>translation', 'New conversation, no original, literal', '2')}${arr('3')}${node('Compare', 'Only differences that change actions', '3', 'background:var(--mist)')}
                    </div>
                    <p class="big" data-in="2+1.5" style="font-size:52px">A conversation that saw the original may repair the errors itself</p>`,
                cues: [
                    { say: 'If you cannot read a translation, you can translate it back.' },
                    { say: 'First, ask one conversation to translate the notice.' },
                    { say: 'Then open a new conversation. Paste only the translation and ask for a literal back-translation.' },
                    { say: 'Finally, compare it with the original. Look for differences that would change what people do.' }
                ]
            },
            {
                html: `
                    <h2>Three gates catch different things</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:28%">Gate</th><th style="width:36%">Catches</th><th>Misses</th></tr>
                        <tr data-in="0+0.8"><td><b>1. Automated matching</b></td><td>Numbers, dates, phone numbers, URLs</td><td class="muted">Whether the meaning is right</td></tr>
                        <tr data-in="1"><td><b>2. Back-translation</b></td><td>Changed negations, conditions, actors</td><td class="muted">Stiff, offensive or unclear wording</td></tr>
                        <tr data-in="2"><td><b>3. Native-speaker review</b></td><td>Tone, word choice, cultural differences</td><td class="muted">Unfamiliar technical content</td></tr>
                    </table>`,
                cues: [
                    { say: 'Back-translation is only one gate. The first is automated matching of numbers, phone numbers and web addresses.' },
                    { say: 'The second is back-translation. Check whether negations, conditions or actors have changed.' },
                    { say: 'The third is a native speaker, who checks tone and wording. Attach the original with explanations.' },
                    { say: 'What one gate misses is left to the next. No gate can replace the other two.' }
                ]
            },
            {
                html: `
                    <h2>Higher risk, more gates</h2>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="1"><h3 class="red">Affects health actions or rights</h3><p class="big" style="font-size:56px;margin-top:20px">All three gates</p></div>
                        <div class="panel" data-in="2"><h3>General health education</h3><p class="big" style="font-size:56px;margin-top:20px">First two, spot check the third</p></div>
                        <div class="panel" data-in="3"><h3>Foreign material for internal use</h3><p class="big" style="font-size:56px;margin-top:20px">First gate; cite from the original</p></div>
                    </div>`,
                cues: [
                    { say: 'It depends on the use.' },
                    { say: 'If it affects health actions or rights, use all three.' },
                    { say: 'For general health education, use the first two and spot check the third.' },
                    { say: 'For internal reference, use the first gate. Go back to the original when you cite it.' }
                ]
            },
            {
                html: `
                    <h2>A clear original gives a correct translation</h2>
                    <table style="font-size:34px">
                        <tr><th style="width:36%">Original wording</th><th style="width:27%">The problem</th><th>Rewrite</th></tr>
                        <tr data-in="1"><td><b>Return is not permitted unless no discomfort is present</b></td><td>Double negative, official phrasing</td><td>Return to school only when you feel well</td></tr>
                        <tr data-in="2"><td><b>Please return upon completion</b></td><td>Who has to act?</td><td>Parents: fill it in and give it to the teacher</td></tr>
                        <tr data-in="3"><td><b>Please act as soon as possible</b></td><td>How soon?</td><td>Write the actual date</td></tr>
                    </table>
                    <p class="big" data-in="4" style="font-size:48px">Shorten sentences, but keep every condition</p>`,
                cues: [
                    { say: 'Before translating, go back to the original.' },
                    { say: 'A sentence like, return is not permitted unless no discomfort is present, can trip up machines and people.' },
                    { say: 'When a sentence does not say who, readers cannot tell who has to act.' },
                    { say: 'Replace words like soon, recently or appropriate with something exact.' },
                    { say: 'When you shorten, keep the conditions. You can split them into two sentences.' }
                ]
            },
            {
                html: `
                    <h2>Public Q&amp;A: first, what will it not answer?</h2>
                    <div class="cols" style="align-items:center">
                        <div style="display:grid;gap:26px">
                            <div class="say" data-in="1"><b>Colleague</b>That answer looks odd. Let me check.</div>
                            <div class="say" data-in="2"><b>Member of the public</b>The website says so, so I will do it.</div>
                        </div>
                        <ul class="steps plain">
                            <li data-in="3"><span>Which topics may it answer?</span></li>
                            <li data-in="3+1.6"><span>Where must it not improvise?</span></li>
                            <li data-in="4"><span>If it cannot answer, whom to call?</span></li>
                        </ul>
                    </div>`,
                cues: [
                    { say: 'Next, public questions.' },
                    { say: 'A colleague who sees an odd answer usually gets suspicious.' },
                    { say: 'Most members of the public cannot tell, and may simply act on it.' },
                    { say: 'So start with limits. Decide which topics it may answer, and where it must not improvise.' },
                    { say: 'And when it cannot answer, who should the person contact next?' }
                ]
            },
            {
                html: `
                    <h2>Before launch, name the people</h2>
                    <div class="paper" style="padding:44px 56px"><span class="tag">Public Q&amp;A launch check (excerpt)</span>
                        <table style="font-size:44px">
                            <tr data-in="0+0.8"><td>Who approved the answers, and when</td></tr>
                            <tr data-in="1"><td>People can tell it is AI, and can reach a human</td></tr>
                            <tr data-in="2"><td style="border:0">Who can switch it off <span data-hl="2+1">within ten minutes</span></td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: 'Before launch, you must answer some questions. Who approved the content, and when?' },
                    { say: 'Do people know they are talking to AI? Can they reach a human when they need one?' },
                    { say: 'If something goes wrong, who can switch it off within ten minutes? That person must be reachable after hours.' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>Now it is your turn</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>Review a translation you cannot read</span></li>
                        <li data-in="1"><span>First week of public Q&amp;A: make four decisions</span></li>
                        <li data-in="2"><span>Module check: three public service questions</span></li>
                    </ol>
                    <p class="end-note" data-in="2+1">Narration is AI-generated speech. In actual work, follow the legal texts and agency rules.</p>`,
                cues: [
                    { say: 'Now it is your turn. Read a back-translation and click the sentences whose shifted meaning affects actions.' },
                    { say: 'Then make four decisions for the dormitory outbreak question and answer service.' },
                    { say: 'Finally, answer three questions on public services.' }
                ],
                hold: 1.8
            }
        ]
    };
})();
