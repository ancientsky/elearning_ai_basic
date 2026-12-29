(() => {
    /* One paragraph row: text, action, reason */
    const row = (cue, tag, text, chip, cls, why) => `
        <div style="display:grid;grid-template-columns:200px 1fr 150px 420px;gap:26px;align-items:center;padding:19px 0;border-top:2px solid var(--line)">
            <b style="font-size:30px;color:var(--muted)">${tag}</b><span>${text}</span>
            <span data-in="${cue}" data-fx="fade"><span class="chip ${cls}">${chip}</span></span>
            <span data-in="${cue}+0.4" data-fx="fade" style="font-size:32px;color:var(--muted)">${why}</span>
        </div>`;
    /* Public communication: counts at three times */
    const bar = (cue, n, t, red) => `
        <div data-in="${cue}" style="display:grid;gap:12px">
            <p style="font-size:110px;line-height:1;font-weight:700" class="${red ? 'red' : ''}">${n}</p>
            <div style="height:${n * 3}px;background:var(${red ? '--red' : '--teal'})"></div>
            <p class="small">${t}</p>
        </div>`;
    /* Deadline worked back: appears from right to left */
    const stop = (cue, date, what, cls) => `
        <div data-in="${cue}" data-fx="right" style="position:relative;padding-top:62px">
            <i style="position:absolute;top:0;left:0;width:36px;height:36px;background:var(${cls === 'red' ? '--red' : '--teal'})"></i>
            <p class="${cls}" style="font-size:52px;font-weight:700;line-height:1.3">${date}</p><p>${what}</p>
        </div>`;

    window.VIDEO = {
        title: 'Module 3   Documents: from first draft to sign-off',
        head: 'Module 3   10/20 (Tue) to 10/21 (Wed)',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">Module 3   Documents</p>
                    <h1>AI drafted it in two minutes.<br>Would you sign it?</h1>
                    ${days('10/20', '10/21')}`,
                cues: [{ say: 'First drafts now take almost no time. The time goes into deciding whether one can leave your desk.' }]
            },
            {
                html: `
                    <h2>Over two days, three things need your approval</h2>
                    <div class="cols c3 stretch">
                        <div class="paper" style="padding:24px 32px;line-height:1.5" data-in="0+0.6"><span class="tag">10/20　17:10</span><h3>An official letter</h3><p>To the Qingyu County Public Health Bureau</p></div>
                        <div class="paper" style="padding:24px 32px;line-height:1.5" data-in="0+1.8"><span class="tag">10/21　11:20</span><h3>A set of minutes</h3><p>Online interagency meeting</p></div>
                        <div class="paper" style="padding:24px 32px;line-height:1.5" data-in="0+3"><span class="tag">10/20 to 10/21</span><h3>Public messages</h3><p>Reporters, social media, private messages</p></div>
                    </div>
                    <div class="say" style="padding:16px 36px;margin-top:-8px" data-in="1"><b>Division Chief</b>I've checked the format, it's all fine. You confirm the content.</div>
                    <p data-in="2+2" style="font-size:50px;font-weight:700">Format is what AI does best. Look beyond it.</p>`,
                cues: [
                    { say: 'An official letter, a set of minutes, and a series of public messages.' },
                    { who: '組長', label: 'Division Chief', say: 'I have checked the format, and it is all fine. You confirm the content.' },
                    { say: 'The format is fine because format is what AI does best. What needs your eyes is elsewhere.' }
                ]
            },
            {
                html: `
                    <h2>Go paragraph by paragraph, with four choices for each</h2>
                    <div class="paper" style="padding:26px 40px 14px">
                        <span class="tag ai">Example: an AI-drafted letter on a vaccine fridge inventory</span>
                        ${row(1, 'Subject', 'Vaccine fridge inventory, for your reply.', 'Keep', 'ok', 'Matter and request are clear')}
                        ${row(2, 'Background', 'Your Bureau has <span class="bad" data-hl="2">42 fridges</span> in use.', 'Revise', '', '42 registered, 5 out of service')}
                        ${row(3, 'Action 1', '<span data-strike="3+0.3">Please replace fridges over 10 years old.</span>', 'Delete', 'red', 'Inventory only, no replacement')}
                        ${row(4, 'Action 2', 'Keep records under <span data-hl="4">Guideline 7</span>.', 'Verify', '', 'Find the text, then decide')}
                    </div>`,
                cues: [
                    { say: 'First, an example from a different case. AI drafted a letter about a fridge inventory.' },
                    { say: 'Start with the subject. It is clear, so keep it.' },
                    { say: 'The background says 42 fridges are in use. Your records show 42 registered, with 5 out of service. Revise it.' },
                    { say: 'Action one asks the bureau to replace old fridges. Nobody asked for that. Delete it.' },
                    { say: 'Action two cites a management guideline. Find the original text first, then decide whether it stays.' }
                ]
            },
            {
                html: `
                    <div class="cols wide-right" style="align-items:center">
                        <div><p class="sub">If it had stayed in</p><p class="big" style="font-size:72px">The next morning,<br>the phone rings</p></div>
                        <div style="display:grid;gap:30px">
                            <div class="say" data-in="1"><b>A call from the officer at the other end</b>You want us to replace fridges.<br>Where does the money come from? On what basis?</div>
                            <ul class="steps plain" style="gap:14px">
                                <li data-in="3"><span>Do we have the authority to require this?</span></li>
                                <li data-in="3+1.8"><span>Has anyone read the original basis?</span></li>
                                <li data-in="3+3.6"><span>What does the number count, as of when?</span></li>
                            </ul>
                        </div>
                    </div>`,
                cues: [
                    { say: 'What if the paragraph about replacing fridges went out as it was?' },
                    { who: '來電', label: 'Caller', say: 'You want us to replace fridges. Where does the money come from, and on what basis?' },
                    { say: 'The grammar of that sentence was perfect, so nobody stopped to look.' },
                    { say: 'Ask three things of every paragraph. Do we have the authority? Has anyone seen the basis? What does the number count?' }
                ]
            },
            {
                html: `
                    <h2>Work the deadline back from your next step</h2>
                    <p class="big"><span data-strike="2">Please reply by the end of November</span></p>
                    <div style="position:relative;margin-top:26px">
                        <div style="position:absolute;top:15px;left:0;right:0;height:6px;background:var(--line)"></div>
                        <div class="cols c3" style="grid-template-columns:repeat(4,1fr)">
                            ${stop('3+0.8', '11/16 (Mon)', 'All in by 17:00', 'red')}
                            ${stop('3', '11/17 (Tue)', 'Compile replies', '')}
                            ${stop('2+1.6', '11/19 (Thu)', 'Print materials', '')}
                            ${stop('2', '11/20 (Fri)', 'Review meeting', '')}
                        </div>
                    </div>
                    <p data-in="4" style="font-size:46px;font-weight:700">AI does not know your meeting date unless you tell it</p>`,
                cues: [
                    { say: 'There is one more thing AI rarely gets right: the deadline.' },
                    { say: 'It gives you a date that looks reasonable, such as the end of November.' },
                    { say: 'But the meeting is on November 20. Working backward, materials are printed on the 19th.' },
                    { say: 'Replies are compiled on the 17th, so all must be in by close of business on the 16th.' },
                    { say: 'Only you know these dates. Put them in your brief.' }
                ]
            },
            {
                cls: 'top',
                html: `
                    <h2>Minutes: go back to the exact words</h2>
                    <div class="cols" style="align-items:start">
                        <div style="display:grid;gap:22px">
                            <p class="small muted">Example: volunteer training planning meeting, 11/5 (Thu)</p>
                            <div class="say" data-in="1"><b>Outreach</b>Should we just move the training online?</div>
                            <div class="say" data-in="2"><b>Chair</b><span data-hl="4+1.2">Some sessions could be considered. Talk next time.</span></div>
                        </div>
                        <div class="paper" data-in="3"><span class="tag ai">Minutes produced by AI</span>
                            <p style="font-size:48px;font-weight:700;line-height:1.5"><span class="bad" data-hl="4">Decision: training moves online.</span></p></div>
                    </div>
                    <p data-in="4+2.4" class="big" style="font-size:64px">Go back to the words: <span class="red">nobody decided</span></p>`,
                cues: [
                    { say: 'Next, the minutes. First, a short exchange from a planning meeting.' },
                    { who: '同事', label: 'Outreach', say: 'Should we just move the training online?' },
                    { who: '組長', label: 'Chair', say: 'Some sessions could be considered. Let us talk next time.' },
                    { say: 'Ten minutes after the meeting, AI had it written up. Decision: training moves online.' },
                    { say: 'It reads like an official record, so few people doubt it. In the exact words, nobody decided anything.' }
                ]
            },
            {
                html: `
                    <h2>Ask three questions of each item</h2>
                    <table style="font-size:36px;margin-top:-16px">
                        <tr><th style="width:30%">Question</th><th style="width:34%">What AI wrote</th><th>Words in the transcript</th></tr>
                        <tr><td><b>Who said it?</b></td><td data-in="1" data-fx="fade"><span class="bad" data-hl="1+1">Outreach</span> provides handouts</td><td data-in="1+1" data-fx="fade"><b>Training</b>: "We'll write the handouts"</td></tr>
                        <tr><td><b>Decided or suggested?</b></td><td data-in="2" data-fx="fade"><span class="bad" data-hl="2+1">Decision</span>: go online</td><td data-in="2+1" data-fx="fade">"Could be <b>considered</b>. Talk next time."</td></tr>
                        <tr><td><b>Which day is it due?</b></td><td data-in="3" data-fx="fade">Final version by <span class="bad" data-hl="3+1.6">11/13</span></td><td data-in="3+1.6" data-fx="fade">"First draft by <b>next Wednesday</b>": 11/11</td></tr>
                    </table>
                    <p data-in="4" style="font-size:46px;font-weight:700">Have AI attach the speaker and exact words to each item</p>`,
                cues: [
                    { say: 'When you check, ask three questions of every item.' },
                    { say: 'First, who said it? Name the wrong unit, and the task goes to the wrong people.' },
                    { say: 'Second, was it a decision, a suggestion, or just someone asking?' },
                    { say: 'Third, which day is it due? Turn next Wednesday into a date and check the calendar.' },
                    { say: 'Ask AI to attach the speaker and exact words to each item. Checking becomes much faster.' }
                ]
            },
            {
                html: `
                    <h2>Three counts, all correct, at different times</h2>
                    <div class="cols" style="grid-template-columns:1.35fr 1fr;align-items:end;gap:70px">
                        <div class="cols c3" style="align-items:end">
                            ${bar('0+0.5', 47, '10/19　08:00')}
                            ${bar('0+1.3', 63, '10/19　17:00')}
                            ${bar('0+2.1', 69, '10/20　17:00', true)}
                        </div>
                        <div style="display:grid;gap:30px">
                            <div class="say" data-in="1"><b>A reporter calls</b>So how many people is it now?</div>
                            <p style="font-size:50px;font-weight:700;line-height:1.5" data-in="3">Is this still<br>true now?<br>Who can confirm it?</p>
                        </div>
                    </div>
                    <p class="small muted">Qingyu County games cluster, cumulative number symptomatic</p>`,
                cues: [
                    { say: 'Last, public communication. From the report to the next evening, the symptomatic count had three values.' },
                    { who: '記者', label: 'Reporter', say: 'So how many people is it now?' },
                    { say: 'AI writes fast and smoothly with the number you give it. It will not tell you it is from yesterday.' },
                    { say: 'Before you speak, ask two things. Is this still true now? Who can confirm it?' }
                ]
            },
            {
                html: `
                    <h2>When things are unclear, speak in four sentences</h2>
                    <p>Example: a vaccine truck breaks down   <span data-in="0+1.5" data-fx="fade"><span data-strike="1">"We apologize for the inconvenience."</span></span></p>
                    <table style="margin-top:-14px">
                        <tr data-in="2"><td style="width:30%"><b>What we know</b></td><td>Truck failed at 14:10; 3 sites affected</td></tr>
                        <tr data-in="3"><td><b class="red">What we don't yet know</b></td><td>Vaccine temperature still being checked</td></tr>
                        <tr data-in="4"><td><b>What we are doing</b></td><td>Backup truck sent; update here at 18:00</td></tr>
                        <tr data-in="5"><td><b>What you can do</b></td><td>Booked this afternoon? Wait for a text</td></tr>
                    </table>`,
                cues: [
                    { say: 'Information is incomplete, but you still have to speak. Say a vaccine truck has broken down.' },
                    { say: 'After reading an apology, people still do not know if they can get vaccinated today.' },
                    { say: 'Use four sentences instead. First, what we know, with the time.' },
                    { say: 'What we do not yet know. It is the hardest to write, and you cannot skip it.' },
                    { say: 'What we are doing, and when the next update comes.' },
                    { say: 'Finally, what you can do now.' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>Now it is your turn</h2>
                    <ol class="steps">
                        <li data-in="1"><span>Review an AI-drafted letter paragraph by paragraph</span></li>
                        <li data-in="2"><span>Check AI's minutes against the transcript, item by item</span></li>
                        <li data-in="3"><span>After the message goes out, handle what follows</span></li>
                    </ol>
                    <p class="big" data-in="4">The signature is yours</p>
                    <p class="end-note" data-in="4+0.6">Narration is AI-generated speech. In real work, follow the original regulations and agency rules.</p>`,
                cues: [
                    { say: 'Now it is your turn.' },
                    { say: 'Start by reviewing the letter. Every paragraph reads like an official document.' },
                    { say: 'Then check the minutes against the transcript.' },
                    { say: 'Last come the public messages. Each decision shapes what you face next.' },
                    { say: 'AI wrote the draft. You are the one who signs it.' }
                ],
                hold: 1.8
            }
        ]
    };
})();
