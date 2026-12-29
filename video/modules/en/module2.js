(() => {
    // Two texts in one slot: the old fades out, the new fades in
    const later = at => { const [c, s] = at.split('+'); return `${c}+${(Number(s) || 0) + 0.45}`; };
    const swap = (at, was, now) => `<p style="display:grid;margin:0"><span style="grid-area:1/1" class="muted" data-out="${at}">${was}</span><span style="grid-area:1/1" data-in="${later(at)}" data-fx="fade">${now}</span></p>`;
    const cell = (at, name, sub, hot) => `<div class="panel" data-in="${at}" style="padding:26px 34px${hot ? ';background:var(--red-bg)' : ''}"><h3${hot ? ' class="red"' : ''}>${name}</h3><p style="font-size:34px">${sub}</p></div>`;

    window.VIDEO = {
        title: 'Module 2: The craft of briefing: from four elements to context engineering',
        head: 'Module 2\u2003Oct 20 (Tue)',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">Module 2&emsp;The craft of briefing</p>
                    <h1>Same tool: one gets a draft,<br>another gets empty talk</h1>
                    ${days('10/20')}`,
                cues: [{ say: "Yesterday you checked a press release. Today you brief the AI yourself." }]
            },
            {
                html: `
                    <div class="cols wide-right" style="align-items:center">
                        <p class="huge red">08:40</p>
                        <div style="display:grid;gap:28px">
                            <div class="say" data-in="1"><b>Division Chief</b>All 23 schools must get the notice today. Have AI draft a version first.</div>
                            <div class="say" data-in="2"><b>Colleague</b>When training moved last time, I had it write the notice. Very polite, and lots of people went to the wrong room.</div>
                        </div>
                    </div>`,
                cues: [
                    { say: "At 8:40 a.m., your chief comes to your desk." },
                    { who: '組長', label: 'Division Chief', say: 'All 23 schools must get the notice today. Have AI draft a version first.' },
                    { who: '同事', label: 'Colleague', say: 'Last time training moved, I had it write the notice. Very polite, and people went to the wrong room.' },
                    { say: "Before you start, look at how she briefed it that time." }
                ]
            },
            {
                html: `
                    <h2>A one-line brief gets polite, empty text</h2>
                    <div class="cols wide-right">
                        <div class="prompt" data-in="0"><b>What she briefed</b>
Please write a notice about rescheduling a training session.</div>
                        <div class="paper" data-in="0+1.6"><span class="tag ai">What AI wrote</span>
                            <p>Dear colleagues,</p>
                            <p>The scheduled training has been <span class="bad" data-hl="1">rescheduled for certain reasons</span>. We apologize for any inconvenience. For details, <span class="bad" data-hl="1+0.6">please contact the organizer</span>.</p></div>
                    </div>
                    <div class="cols c3 big" style="font-size:54px">
                        <p data-in="1+1.2">Moved to when?</p><p data-in="1+2.2">Where?</p><p data-in="1+3">Register again?</p>
                    </div>`,
                cues: [
                    { say: "She gave it one sentence. The AI wrote quickly, in a proper tone." },
                    { say: "But readers will ask: moved to when? Where? Do I need to register again?" },
                    { say: "It cannot answer, because nobody told it." }
                ]
            },
            {
                html: `
                    <h2>The four elements, with new weights</h2>
                    <table>
                        <tr><th style="width:20%">Element</th><th style="width:21%">Weight now</th><th>Adjustment</th></tr>
                        <tr data-in="0+0.4"><td><b>Role</b></td><td class="muted"><span data-in="1">↓ Lower</span></td><td><span data-in="1+0.4">One sentence; it mainly affects tone</span></td></tr>
                        <tr data-in="0+0.7"><td><b>Task</b></td><td class="red"><span data-in="2">↑ Higher</span></td><td><span data-in="2+0.4">Who reads it and what they must decide</span></td></tr>
                        <tr data-in="0+1"><td><b>Format</b></td><td><span data-in="3">→ Unchanged</span></td><td><span data-in="3+0.4">An example beats a description</span></td></tr>
                        <tr data-in="0+1.3"><td><b>Constraints</b></td><td class="red"><span data-in="4">↑ Higher</span></td><td><span data-in="4+0.4">Explain why not</span></td></tr>
                    </table>`,
                cues: [
                    { say: "You may know the four elements: role, task, format and constraints. They still work, with new weights." },
                    { say: "One sentence is enough for the role. It affects tone and does not make content correct." },
                    { say: "Describe the task more fully: who reads it, and what they must decide." },
                    { say: "Format matters as before. An example you approve of works better than a description." },
                    { say: "Give reasons with your constraints. You will see the difference shortly." }
                ]
            },
            {
                html: `
                    <h2>The same job, briefed again</h2>
                    <div class="cols stretch">
                        <div class="panel" style="display:grid;gap:22px;align-content:start;font-size:32px">
                            <p style="font-size:27px;font-weight:700" class="muted">What you brief</p>
                            <p data-in="0+1.6"><b style="color:var(--teal)">Reader</b>　40 registered colleagues deciding whether to come</p>
                            <p data-in="2"><b style="color:var(--teal)">Material</b>　Only this: moved to 11/12 14:00, Training Room, 2F; no need to register again; if unable, reply by 11/9</p>
                            <p data-in="3"><b style="color:var(--teal)">Form</b>　A title and three lines</p>
                        </div>
                        <div class="paper" style="display:grid;gap:24px;align-content:start"><span class="tag ai" style="margin:0">What AI wrote</span>
                            <div style="font-size:40px;font-weight:700;line-height:1.4">${swap('1', 'Notice of training adjustment', '[Moved] Registered staff,<br>confirm you can attend')}</div>
                            ${swap('2+1.6', 'Training has been rescheduled.', '11/12 14:00, Training Room, 2F')}
                            ${swap('2+2.2', 'Contact the organizer.', 'No need to register again')}
                            ${swap('3+1.2', 'We apologize for this.', 'Cannot come? Reply by 11/9')}
                        </div>
                    </div>`,
                cues: [
                    { say: "The same notice, briefed differently. First say who reads it and what they must decide." },
                    { say: "The title changes at once. Readers can see it concerns them." },
                    { say: "Then give the material, and say to use only that. Now the date and place are there." },
                    { say: "Last, give the form: a title and three lines. The pleasantries go, and the actions stay." }
                ]
            },
            {
                html: `
                    <h2>When you say "don\'t", give the reason</h2>
                    <div class="cols">
                        <div style="display:grid;gap:26px">
                            <div class="prompt" data-in="0+2"><b>A ban only</b>
Do not name the speaker.</div>
                            <div class="paper" data-in="1"><span class="tag ai">What AI wrote</span><p>Taught by <span class="bad" data-hl="1+2.4">the director of infectious diseases at a certain hospital</span>.</p></div>
                        </div>
                        <div style="display:grid;gap:26px">
                            <div class="prompt" data-in="2"><b>With the reason</b>
Do not name the speaker, <span class="good" data-hl="2+1.2">because they have not accepted yet.</span></div>
                            <div class="paper" data-in="3"><span class="tag ai">What AI wrote</span><p><span class="good" data-hl="3+0.8">The speaker will be announced once confirmed.</span></p></div>
                        </div>
                    </div>
                    <p class="big" data-in="4" style="font-size:48px">A reason covers cases you did not think of</p>`,
                cues: [
                    { say: "Next, constraints. The speaker has not confirmed, so you say: do not name the speaker." },
                    { say: "It obeys and drops the name. But it writes, the director of infectious diseases at a certain hospital." },
                    { say: "Now give the reason: the speaker has not accepted yet." },
                    { say: "This time it leaves out the job title too, and says the speaker will be announced." },
                    { say: "A ban stops only what you thought of. A reason also stops what you did not." }
                ]
            },
            {
                html: `
                    <h2>When data is missing, let it say so</h2>
                    <p class="big" style="display:flex;align-items:baseline;gap:36px"><span data-in="0+0.6">Own laptop:</span>
                        <span style="display:grid"><span class="red" style="grid-area:1/1" data-in="1+1" data-out="2+1.6" data-fx="fade">40 provided on site</span>
                        <span style="grid-area:1/1" data-in="2+2.1" data-fx="fade"><span data-hl="3">[TBD]</span></span></span></p>
                    <div class="cols stretch" style="margin-top:36px;font-size:44px">
                        <div class="panel" data-in="1+1.4"><h3>Not briefed</h3>It fills in a plausible answer,<br>and you may not notice</div>
                        <div class="panel" data-in="2"><h3 style="color:var(--teal)">One more sentence</h3>Mark anything I have not provided<br>with [TBD]. Do not fill it in.</div>
                    </div>`,
                cues: [
                    { say: "You also forgot to say something: do people need to bring a laptop?" },
                    { say: "If you do not say, it may decide for you, and sound sure about it." },
                    { say: "So add one sentence: mark anything I have not provided as to be determined." },
                    { say: "The gap is still there, but you can see it. One question fills it." }
                ]
            },
            {
                html: `
                    <h2>When you are unsure, let it ask first</h2>
                    <div style="display:grid;gap:20px;margin-top:-10px">
                        <div class="say" data-in="0+1.8" style="padding:20px 36px"><b>You</b>Before writing, ask me at most 5 questions. Only ones that would change the content, with your current assumption.</div>
                        <div class="paper" data-in="1+2" style="width:1240px;margin-left:auto;padding:20px 40px"><span class="tag ai" style="margin:0">AI</span>
                            <p>1. <span data-hl="2">Do registered people need to register again?</span> (Assumed: no)</p>
                            <p>2. By when must absences be reported? (Assumed: the day before)</p></div>
                        <div class="say" data-in="2" style="width:1520px;padding:20px 36px"><b>Colleague</b>Oh. I really did forget to say anything about registering again.</div>
                    </div>`,
                cues: [
                    { say: "If you cannot say quite what you want, ask it to question you first." },
                    { say: "Limit the number, keep to questions that change the content, and have it state its assumptions." },
                    { who: '同事', label: 'Colleague', say: 'Oh. I really did forget to say anything about registering again.' },
                    { say: "What it asks is often what you thought did not need saying." }
                ]
            },
            {
                html: `
                    <h2>Together, they make a brief sheet</h2>
                    <div class="cols c3 stretch">
                        ${cell('0+0.5', 'Purpose and reader', 'Who reads it and what they decide')}
                        ${cell('0+0.8', 'Material', 'Which sources, and only those?')}
                        ${cell('0+1.1', 'Output form', 'Length and structure, with an example')}
                        ${cell('0+1.4', 'Boundaries', 'What not to do, and why')}
                        ${cell('0+1.7', 'When unsure', 'Flag, leave blank, or ask first')}
                        ${cell('1', 'How you will check', 'Ask it to include what you need', true)}
                    </div>
                    <p class="big" data-in="3" style="font-size:48px">The least information that leaves nothing to guess</p>`,
                cues: [
                    { say: "Put these together and you have a brief sheet. You have seen the first five items." },
                    { say: "The sixth is the easiest to miss: how you will check the result." },
                    { say: "For example, ask it to list every date used at the end, so you can check them at once." },
                    { say: "Give just enough information and it need not guess. This is context engineering." }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>Now it is your turn</h2>
                    <ol class="steps">
                        <li data-in="1"><span>Take apart a notice to schools and watch the draft change</span></li>
                        <li data-in="2"><span>Write a brief: turn 14 report letters into one table</span></li>
                    </ol>
                    <p class="big" data-in="3" style="font-size:62px">The second task has no options, only your words</p>
                    <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. For actual work, legal texts and agency rules govern.</p>`,
                cues: [
                    { say: "Now it is your turn." },
                    { say: "First, the teardown experiment. Add pieces one by one, remove them, and watch the draft change." },
                    { say: "Then write a brief. There are 14 report letters in different formats, and the chief wants one table by 3 p.m." },
                    { say: "This task has no options. Finish your own version before you open the comparison." }
                ],
                hold: 1.8
            }
        ]
    };
})();
