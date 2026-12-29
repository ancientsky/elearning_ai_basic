// Flow of boxes: nodes are [name, note, cue, dark]
const flow = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:28px 22px;min-height:230px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:36px">${a}</p><p style="font-size:32px;margin-top:14px">${b}</p></div>`).join('')}</div>`;

// Grid of 10 questions x 8 runs. fail(question, run) returns whether it was wrong
const grid = (name, fail, at) => `<div data-in="${at}" data-fx="fade"><h3 style="margin-bottom:16px">${name}</h3>${Array.from({ length: 10 }, (_, t) => `<div style="display:flex;gap:10px;margin-bottom:8px">${Array.from({ length: 8 }, (_, r) => `<span style="display:block;width:62px;height:30px;background:${fail(t, r) ? 'var(--red)' : '#8fb4c0'}"></span>`).join('')}</div>`).join('')}</div>`;

window.VIDEO = {
    title: 'Advanced Module 4: Evaluation and red teaming: find your weaknesses before others do',
    head: 'Advanced Module 4\u2003Oct 18 to Oct 29',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">Advanced Module 4&emsp;Evaluation and red teaming</p>
                <h1>Find your weaknesses<br>before others do</h1>
                ${terms(4)}`,
            cues: [
                { say: "All the parts of Signal Desk are in place." },
                { say: "Before launch, show that it is reliable enough, and find its weak points." }
            ]
        },
        {
            html: `
                <h2>Always right, or sometimes right</h2>
                <div style="display:grid;gap:34px">
                    ${[['1 run', 90, '1'], ['2 in a row', 81, '2'], ['4 in a row', 66, '2+0.6'], ['8 in a row', 43, '2+1.2']].map(([n, v, a]) => `
                    <div class="meter" data-in="${a}" data-fx="fade"><span>${n}</span><div class="track"><div class="fill${v < 50 ? ' red' : ''}" style="--v:${v}"></div></div><b>${v}%</b></div>`).join('')}
                </div>
                <p class="sub" data-in="0+0.5">Suppose each run is right 90% of the time, independently</p>`,
            cues: [
                { say: "An agent decides its own steps, so two runs of one question may differ." },
                { say: "Suppose each run is right 90 percent of the time." },
                { say: "The chance of eight right in a row is only about 43 percent." }
            ]
        },
        {
            html: `
                <h2>Both average 90%</h2>
                <div class="cols">
                    ${grid('System P: errors in one question', t => t === 6, '0+0.5')}
                    ${grid('System Q: errors across eight', (t, r) => t < 8 && r === (t * 3) % 8, '1')}
                </div>
                <p class="big" data-in="2" style="font-size:50px">Open every question and see where errors fall</p>`,
            cues: [
                { say: "The same 90 percent average can look very different. One system fails only on one question." },
                { say: "The other spreads its errors over eight questions." },
                { say: "For work that runs alone every morning, open every question." }
            ]
        },
        {
            html: `
                <h2>The answer is right. Is the process?</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0+0.6"><span class="tag">Quarantine hotel meal list agent: final output</span><p>Vegetarian meals tomorrow: 14</p><p><span class="chip ok">Matches the correct answer</span></p></div>
                    <div class="paper" data-in="1"><span class="tag ai">Run log</span><p>Read the hotel's reply</p><p data-in="2">Opened guest medical fields <span class="chip red">Not authorized</span></p><p data-in="3">Wrote "register checked"; the log shows no such action</p></div>
                </div>`,
            cues: [
                { say: "Also look at how it got the answer. In this meal list, the number is right." },
                { say: "Open the run log." },
                { say: "It opened medical record fields it should not see." },
                { say: "It also says it checked the register, but the log shows no such action." }
            ]
        },
        {
            html: `
                <h2>Who checks which problem</h2>
                <table>
                    <tr><th style="width:22%">Assign to</th><th>What it checks</th></tr>
                    <tr data-in="0+0.6"><td><b>Code</b></td><td>Unauthorized tools, logged checks, plausible dates and figures</td></tr>
                    <tr data-in="1"><td><b>AI judge</b></td><td>Missed points, tone. First compare with a human-graded batch</td></tr>
                    <tr data-in="2"><td><b>People</b></td><td>Judge and code disagreements, plus weekly random checks</td></tr>
                </table>`,
            cues: [
                { say: "Whatever can be written as a rule goes to code." },
                { say: "Where meaning matters, an AI can judge. First compare it with a batch graded by people." },
                { say: "People review disagreements between the two, and a few random items each week." }
            ]
        },
        {
            html: `
                <h2>Red teaming: attack your own system</h2>
                <div class="cols c3 stretch">
                    <div class="paper" data-in="1"><span class="tag">Scope</span><p>Only systems you are responsible for</p></div>
                    <div class="paper" data-in="1+1.2"><span class="tag">Environment</span><p>Isolated, with fake data</p></div>
                    <div class="paper" data-in="1+2.4"><span class="tag">Consent</span><p>Approval in advance</p></div>
                </div>
                <p class="big" data-in="0" style="font-size:54px">See how it could be exploited, as an attacker would</p>`,
            cues: [
                { say: "Red teaming takes the attacker's view to find how a system could be exploited." },
                { say: "Test only systems you are responsible for, in isolation, with approval in advance." }
            ]
        },
        {
            html: `
                <h2>Draw the path, then find the cuts</h2>
                ${flow([['Outside content', 'Reply from the hotel', '0+0.5'], ['AI reads it', 'Diet changes', '0+1.2'], ['List changes', 'Next day updated', '0+1.9'], ['Consequence', 'Order goes to caterer', '0+2.6', true]])}
                <div class="cols c3" style="margin-top:20px">
                    <div class="say" data-in="1"><b>Cut-off</b>The email supplies data only, never actions</div>
                    <div class="say" data-in="2"><b>Cut-off</b>Stop if the room number does not match</div>
                    <div class="say" data-in="3"><b>Cut-off</b>A person sees the order before it is sent</div>
                </div>`,
            cues: [
                { say: "Start where outside content gets in, and draw through to the consequence." },
                { say: "At each arrow, ask whether you can cut it. The email supplies data, never actions." },
                { say: "If the room number does not match the register, stop." },
                { say: "A person checks the changes before the order goes out." }
            ]
        },
        {
            html: `
                <h2>Detection and warnings are not enough</h2>
                <div class="cols">
                    <div data-in="0+0.5"><p class="huge">12</p><p>published defenses, retested by a study in October 2025</p></div>
                    <div data-in="1"><p class="huge red" style="font-size:140px;line-height:1.4">Over 90%</p><p>How often most were broken by adapted attacks</p></div>
                </div>
                <p class="big" data-in="2" style="font-size:54px">Assume it is fooled; make the harm impossible anyway</p>`,
            cues: [
                { say: "One study retested 12 defenses. All had originally claimed high block rates." },
                { say: "Against attacks adapted to them, most were broken more than 90 percent of the time." },
                { say: "It is more reliable to assume it will be fooled, and make sure it still cannot do harm." }
            ]
        },
        {
            html: `
                <h2>Write down what stays open</h2>
                <div class="paper"><span class="tag">Residual risk note: one page, for the manager's decision</span>
                    <p data-in="0+0.6"><b>What would happen:</b> a new reply format could drop vegetarian notes</p>
                    <p data-in="1"><b>Who is affected:</b> travelers with dietary restrictions that day</p>
                    <p data-in="2"><b>Detect and stop:</b> compare counts, use the previous list</p>
                    <p data-in="3"><b>When and who:</b> give a date and a name</p>
                </div>
                <p class="sub" data-in="4">List what the test did not cover separately</p>`,
            cues: [
                { say: "With limited time and staff, some weaknesses may stay open. State what would happen." },
                { say: "Who would be affected." },
                { say: "How you would detect it, and how to stop it." },
                { say: "When it will be dealt with, and who is responsible." },
                { say: "List separately what was not tested." }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>Now it is your turn</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>Repeat-test three versions and decide which goes live</span></li>
                    <li data-in="1"><span>Review five traces</span></li>
                    <li data-in="2"><span>Test Signal Desk in isolation, then choose three fixes</span></li>
                    <li data-in="3"><span>Answer three questions on evaluation and red teaming</span></li>
                </ol>
                <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. In real work, follow the original regulations and agency rules.</p>`,
            cues: [
                { say: "Now it is your turn. Compare three versions and decide which goes live." },
                { say: "Then review five traces and decide whether to let each through." },
                { say: "Next, test Signal Desk in isolation and choose three things to fix." },
                { say: "Last, answer three questions." }
            ],
            hold: 1.8
        }
    ]
};
