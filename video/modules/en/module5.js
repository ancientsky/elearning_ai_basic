(() => {
    // Three circles: the risk is where all of them overlap
    const ring = (cx, cy, color, attr) => `<circle cx="${cx}" cy="${cy}" r="172" fill="${color}" fill-opacity="0.17" stroke="${color}" stroke-width="4" ${attr}/>`;
    const label = (x, y, a, b, attr) => `<g ${attr}><text x="${x}" y="${y}" text-anchor="middle" font-size="32" font-weight="700" fill="#12252c">${a}</text><text x="${x}" y="${y + 44}" text-anchor="middle" font-size="32" font-weight="700" fill="#12252c">${b}</text></g>`;
    const fade = c => `data-in="${c}" data-fx="fade"`;
    // Staircase of five delegation levels
    const stair = (i, name, you, at) => `
        <div data-in="${at}" style="height:${170 + i * 58}px;background:var(--mist);padding:22px 26px">
            <h3>${name}</h3><p style="font-size:30px;line-height:1.45;color:var(--muted)">${you}</p></div>`;

    window.VIDEO = {
        title: 'Module 5   The age of agents: permissions, defenses and the final exercise',
        head: 'Module 5   10/23 (Fri)',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">Module 5   The age of agents</p>
                    <h1>It sent the email.<br>The sender is you.</h1>
                    ${days('10/23')}`,
                cues: [{ say: 'Your last day on duty. Today the AI reads mail, edits files, and can send messages in your name.' }]
            },
            {
                html: `
                    <div class="cols wide-right" style="align-items:center">
                        <p class="huge red">08:15</p>
                        <div style="display:grid;gap:28px">
                            <div class="say" data-in="1"><b>Division Chief</b>Let the agent handle the school report emails today.</div>
                            <div class="say" data-in="2"><b>Colleague</b>I set it up with default permissions. Press start and it runs.</div>
                            <p class="big" data-in="3" style="font-size:64px">Before you press it, what have you handed over?</p>
                        </div>
                    </div>`,
                cues: [
                    { say: 'It is a quarter past 8 in the morning. The inbox is full of report emails again.' },
                    { who: '組長', label: 'Division Chief', say: 'Let the agent handle the school report emails today.' },
                    { who: '同事', label: 'Colleague', say: 'I set it up with the default permissions. Press start and it runs.' },
                    { say: 'Wait a moment. Before you press it, do you know what you have handed over?' }
                ]
            },
            {
                html: `
                    <h2>From answering to acting</h2>
                    <div style="display:grid;grid-template-columns:185px 1fr 300px;gap:34px 24px;align-items:center;white-space:nowrap;font-size:30px">
                        <h3 class="muted">Chat tool</h3>
                        <div style="display:flex;gap:12px;align-items:center"><span class="panel" style="padding:22px 16px">You ask</span>→<span class="panel" style="padding:22px 16px">It gives text</span>→<span class="panel" style="padding:22px 16px;background:var(--ok-bg)"><b>You decide, you send</b></span></div>
                        <p data-in="0+1.5">Error: <b>wrong text</b></p>
                        <h3 data-in="1">Agent</h3>
                        <div style="display:flex;gap:12px;align-items:center" data-in="1"><span class="panel" style="padding:22px 16px">You set a goal</span>→
                            <span style="display:flex;gap:12px;align-items:center;border:4px solid var(--teal);padding:20px 12px"><span data-in="2">Plan steps</span><span data-in="2">→</span><span data-in="2+0.5">Use tools</span><span data-in="2+0.5">→</span><span data-in="2+1">Check, repeat</span></span></div>
                        <p data-in="3">Error: <b class="red">wrong action</b></p>
                    </div>
                    <p class="big" data-in="3+1.6" style="font-size:58px">No "you review, then send" step, unless you set one</p>`,
                cues: [
                    { say: 'Until now, AI only gave you text. You were the one who pressed send.' },
                    { say: 'An agent is different. You give it a goal.' },
                    { say: 'It picks the steps, uses tools, looks at the results and decides what comes next.' },
                    { say: 'So when it errs, the action is already done. Whether it pauses in between is your setting.' }
                ]
            },
            {
                html: `
                    <h2>How far to let go depends on two things</h2>
                    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:16px;align-items:end">
                        ${stair(0, 'Suggest', 'You decide and act', '0+0.3')}
                        ${stair(1, 'Prepare', 'You check and send', '0+0.6')}
                        ${stair(2, 'Approve each step', 'You agree to every step', '0+0.9')}
                        ${stair(3, 'Ask on exceptions', 'You set rules, handle anomalies', '0+1.2')}
                        ${stair(4, 'Fully automatic', 'You spot-check later', '0+1.5')}
                    </div>
                    <div class="cols">
                        <p class="big" data-in="1" style="font-size:52px">Can a mistake be undone?</p>
                        <p class="big" data-in="1+1.4" style="font-size:52px">Who would be affected?</p>
                    </div>
                    <div class="cols" style="margin-top:-26px">
                        <p data-in="2"><span class="chip ok">Fully automatic</span>   Sorting your own notes</p>
                        <p data-in="3"><span class="chip red">Prepare</span>   External mail in the agency name</p>
                    </div>`,
                cues: [
                    { say: 'There are five levels of delegation. Further right means less passes through you. It is not more advanced.' },
                    { say: 'Look at two things. Can a mistake be undone? And who would be affected?' },
                    { say: 'Sorting your own notes can be fully automatic. If it goes wrong, you just redo it.' },
                    { say: 'Mail in the agency name stops at Prepare. It writes the draft, and you send it.' }
                ]
            },
            {
                html: `
                    <h2>Keep these three out of a single agent</h2>
                    <div class="cols wide-left" style="align-items:center">
                        <svg viewBox="0 0 960 600" style="width:100%;height:600px;display:block" font-family="inherit">
                            ${ring(370, 190, '#17566b', fade('0+0.3'))}${ring(590, 190, '#17566b', fade('1'))}
                            <g data-dim="4">${ring(480, 385, '#c93f17', fade('2'))}</g>
                            ${label(316, 150, 'Read', 'sensitive data', fade('0+0.3'))}${label(644, 150, 'Read outside', 'content', fade('1'))}
                            <g data-dim="4">${label(480, 455, 'Send', 'externally', fade('2'))}</g>
                            <g data-in="3" data-fx="fade" data-out="4"><circle cx="480" cy="262" r="62" fill="#c93f17"/><text x="480" y="276" text-anchor="middle" font-size="38" font-weight="700" fill="#fff">Leak</text></g>
                        </svg>
                        <div style="display:grid;gap:30px">
                            <p class="big" data-in="3" style="font-size:52px">With all three,<br>data can get out</p>
                            <p class="big ok" data-in="4" style="font-size:52px">Remove one,<br>and it is hard</p>
                        </div>
                    </div>`,
                cues: [
                    { say: 'How should you grant access? Start with what it gets at once. Can it read sensitive data?' },
                    { say: 'Does it read content sent in from outside?' },
                    { say: 'Can it send things out on its own?' },
                    { say: 'When all three are true, data can be taken out.' },
                    { say: 'Remove one and the risk drops sharply. What it cannot read, it cannot leak.' }
                ]
            },
            {
                html: `
                    <h2>Is "ask me every time" on everything safe?</h2>
                    <div class="cols" style="align-items:center;grid-template-columns:1fr 1.25fr">
                        <div style="display:grid;gap:26px">
                            <div class="say"><b>Colleague</b>Set everything to ask me every time. Safest, right?</div>
                            <div class="paper" data-in="1" style="padding:28px 40px 34px"><span class="tag">Agent requests approval</span>
                                <p style="font-size:60px;line-height:1.3;font-weight:700">Request <span class="red" data-in="1" data-count="37" data-fx="none">0</span></p>
                                <p style="display:flex;gap:20px"><span class="chip">Approve</span><span class="chip" style="background:var(--panel);color:var(--muted)">Refuse</span></p></div>
                        </div>
                        <table style="font-size:38px">
                            <tr data-in="2"><td style="width:56%"><b>Unneeded data</b></td><td>Withhold</td></tr>
                            <tr data-in="2+1.8"><td><b>Actions you can undo</b></td><td>Run automatically</td></tr>
                            <tr data-in="3"><td><b>Actions you cannot undo</b></td><td class="red"><b>Stop and ask</b></td></tr>
                            <tr data-in="4"><td><b>Every step taken</b></td><td>Log it</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { who: '同事', label: 'Colleague', say: 'Set everything to ask me every time. Is that not the safest?' },
                    { say: 'By request number 37, will you still read it? People click approve. That is approval fatigue.' },
                    { say: 'Divide it this way. Withhold what is not needed. Let reversible actions run automatically.' },
                    { say: 'Stop and ask only for what cannot be undone, such as sending outside.' },
                    { say: 'Log every step, so that you can trace it when something goes wrong.' }
                ]
            },
            {
                html: `
                    <h2>Finally, put the rule on one page</h2>
                    <div class="paper" style="padding:30px 48px">
                        <span class="tag">Working rule for AI collaboration (example)</span>
                        <table style="font-size:38px">
                            <tr><td style="width:30%;padding:15px 0"><b>Task</b></td><td style="padding:15px 0">Monthly training sign-up summary</td></tr>
                            <tr data-in="1"><td style="padding:15px 0"><b>AI does</b></td><td style="padding:15px 0">Standardize formats, list duplicates</td></tr>
                            <tr data-in="1+1.6"><td style="padding:15px 0"><b>I decide</b></td><td style="padding:15px 0"><span data-hl="1+2.2">Whether to add a session</span></td></tr>
                            <tr data-in="2"><td style="padding:15px 0"><b>Check and record</b></td><td style="padding:15px 0">Spot-check 5 source emails; note who checked</td></tr>
                            <tr data-in="3"><td style="padding:15px 0;border:0"><b>When to stop</b></td><td style="padding:15px 0;border:0"><span class="bad" data-hl="3+0.8">Same error twice: go back to manual</span></td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: 'These principles only help once written down. One page is enough. Start with one recurring task.' },
                    { say: 'What goes to AI? What must you decide? Write down both.' },
                    { say: 'Add how it is checked and what records you keep.' },
                    { say: 'And the item most often left out: when to stop and go back to manual.' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>Now it is your turn</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>Set the agent\u2019s permissions, then start it</span></li>
                        <li data-in="1"><span>Day five on duty: six decisions, no hints</span></li>
                        <li data-in="2"><span>Write a one-page rule for your own work</span></li>
                    </ol>
                    <p class="big" data-in="3" style="font-size:50px">Where does the data go? Who is affected? Who can confirm?</p>
                    <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. In real work, follow the original regulations and agency rules.</p>`,
                cues: [
                    { say: 'Now it is your turn. Set the permissions, press start, and see what the agent does.' },
                    { say: 'Then comes day five on duty. Six decisions, and nobody tells you which lesson applies.' },
                    { say: 'Last, write a one-page rule for your own work and take it back with you.' },
                    { say: 'At each step, pause and ask. Where does the data go? Who is affected? Who can confirm it?' }
                ],
                hold: 1.8
            }
        ]
    };
})();
