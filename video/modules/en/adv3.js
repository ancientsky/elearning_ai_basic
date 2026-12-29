// Flow of boxes: nodes are [name, note, cue, dark]
const flow = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:28px 22px;min-height:300px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:36px">${a}</p><p style="font-size:32px;margin-top:14px">${b}</p></div>`).join('')}</div>`;

// Bars by collection date: got = received, add = estimated not yet in
const bars = (days, got, add, atGot, atAdd) => `<div style="display:flex;gap:70px;align-items:flex-end;height:400px">${days.map((d, i) => `<div style="width:150px;text-align:center;font-size:32px">
    ${add[i] ? `<div data-in="${atAdd}" data-fx="fade" style="height:${add[i] * 15}px;border:4px dashed var(--red);border-bottom:0;background:var(--red-bg);line-height:${add[i] * 15}px">+${add[i]}</div>` : ''}
    <div data-in="${atGot}+${(i * 0.15).toFixed(2)}" data-fx="fade" style="height:${got[i] * 15}px;background:var(--teal);color:#fff;font-weight:700;line-height:${got[i] * 15}px">${got[i]}</div>
    <div class="muted" style="margin-top:8px">${d}</div></div>`).join('')}</div>`;

window.VIDEO = {
    title: 'Advanced Module 3: Analysis code written by AI: running is not the same as correct',
    head: 'Advanced Module 3\u2003Oct 4 to Oct 15',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">Advanced Module 3&emsp;Analysis code written by AI</p>
                <h1>Running is not<br>the same as correct</h1>
                ${terms(3)}`,
            cues: [
                { say: "AI has started writing the analysis code for Signal Desk." },
                { say: "It writes fast, and most of what it writes runs." },
                { say: "The problem is that it does not know the exceptions in your data." }
            ]
        },
        {
            html: `
                <h2>No error message can still be wrong</h2>
                <table style="font-size:40px">
                    <tr><th style="width:36%">Position after sorting</th><th>Sorted as text</th><th>Sorted as dates</th></tr>
                    <tr data-in="1"><td>First</td><td>9/10</td><td>9/3</td></tr>
                    <tr data-in="1+0.3"><td>Second</td><td>9/17</td><td>9/8</td></tr>
                    <tr data-in="1+0.6"><td>Third</td><td>9/3</td><td>9/10</td></tr>
                    <tr data-in="1+0.9"><td>Last (taken as latest)</td><td><span class="bad" data-hl="2">9/8</span></td><td><span class="good" data-hl="2">9/17</span></td></tr>
                </table>
                <p class="sub" data-in="0">Wastewater sampling schedule: when was the latest sample?</p>`,
            cues: [
                { say: "For example, you want the latest sample in a wastewater sampling record." },
                { say: "If dates are sorted as text, September 10 comes before September 3." },
                { say: "The program takes the last row and gets September 8. No error message ever appears." }
            ]
        },
        {
            html: `
                <h2>The basis for review is yours</h2>
                <div class="cols c3 stretch">
                    <div class="paper" data-in="1"><span class="tag">Fields</span><p>Which are often blank</p></div>
                    <div class="paper" data-in="1+1.2"><span class="tag">Names</span><p>Which hospital was renamed</p></div>
                    <div class="paper" data-in="1+2.4"><span class="tag">Weeks</span><p>What day a week starts</p></div>
                </div>
                <p class="big" data-in="0" style="font-size:60px">You can review without writing code</p>`,
            cues: [
                { say: "You can review without writing code, because you know this data better than the AI." },
                { say: "Which fields are often blank, which hospital was renamed, what day the week starts." },
                { say: "Take these one by one to the program and ask: where is this handled?" }
            ]
        },
        {
            html: `
                <h2>Five tests that need no coding</h2>
                <table>
                    <tr><th style="width:34%">Test</th><th>What to look at</th></tr>
                    <tr data-in="0+0.5"><td><b>Reconcile counts</b></td><td>Every gain or loss needs a reason</td></tr>
                    <tr data-in="1"><td><b>Work it by hand</b></td><td>A few records; answer first, then run</td></tr>
                    <tr data-in="2"><td><b>Add awkward data</b></td><td>Blank, duplicate, negation, week boundary</td></tr>
                    <tr data-in="3"><td><b>Remove one county</b></td><td>Does it show "not received" or 0?</td></tr>
                    <tr data-in="4"><td><b>Compare old reports</b></td><td>Recalculate published figures</td></tr>
                </table>`,
            cues: [
                { say: "Five tests need no look at the code. First, count records before and after each step." },
                { say: "Second, prepare a few records, work out the answer, then run the program." },
                { say: "Third, add a blank, a duplicate, a negation and a date across a week boundary." },
                { say: "Fourth, remove one county. Does it show not received, or zero?" },
                { say: "Fifth, recalculate figures published last year." }
            ]
        },
        {
            html: `
                <h2>Hand test: write the answer first</h2>
                ${flow([['Small data', '6 cold chain records, one resent, one past midnight', '0+0.6'], ['By hand', 'Excursion total 2.5 hours', '1'], ['Run it', 'The same file', '2'], ['Compare', 'If different, find the record', '2+1.4', true]])}
                <p class="big" data-in="3" style="font-size:52px">After every change, run the same file again</p>`,
            cues: [
                { say: "Take vaccine cold chain records. Make six, with one resent upload and one excursion past midnight." },
                { say: "First work out the excursion hours by hand and write them down." },
                { say: "Then run the program and compare the two numbers." },
                { say: "Keep this small data set, and rerun it after every change." }
            ]
        },
        {
            html: `
                <h2>The latest days look like a decline</h2>
                <p class="sub" data-in="0+0.5">Positive tests by collection date, as seen on Friday night</p>
                ${bars(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], [20, 20, 20, 15, 8], [0, 0, 0, 5, 12], '0+0.8', '3')}
                <p class="big" data-in="4" style="font-size:52px">Filling in what has not arrived: nowcasting</p>`,
            cues: [
                { say: "Correct code is not enough; you must also read the numbers. These are tests received by Friday night." },
                { say: "The last two days look like a clear drop." },
                { say: "But not everything that happens today arrives today." },
                { say: "Fill in the missing part using past records, and the week is actually flat." },
                { say: "This method is called nowcasting." }
            ]
        },
        {
            html: `
                <h2>Three checks before using an estimate</h2>
                <table>
                    <tr><th style="width:32%">To check</th><th>What exactly to ask</th></tr>
                    <tr data-in="0+0.6"><td><b>Back-tested?</b></td><td>Did actual figures fall within past ranges?</td></tr>
                    <tr data-in="1"><td><b>Delay unchanged?</b></td><td>Reporting method, send times, holidays</td></tr>
                    <tr data-in="2"><td><b>Difference visible?</b></td><td>Can readers tell received from estimated?</td></tr>
                </table>`,
            cues: [
                { say: "Back-test first. On past data, do actual figures fall in the range as often as claimed?" },
                { say: "A new reporting method or a long holiday can break past delay patterns." },
                { say: "On the chart, received and estimated figures must be told apart at a glance." }
            ]
        },
        {
            html: `
                <h2>So the next person can take over</h2>
                <div class="cols">
                    <ol class="steps">
                        <li data-in="1"><span>Definitions, denominator, exclusions</span></li>
                        <li data-in="1+0.8"><span>Code and versions</span></li>
                        <li data-in="1+1.6"><span>Hand-worked test data</span></li>
                        <li data-in="2"><span>When data were extracted</span></li>
                        <li data-in="2+0.8"><span>Reviewer and comments</span></li>
                    </ol>
                    <div class="paper" data-in="3"><span class="tag">Specification first, code second</span>
                        <p>Do not write any code yet.</p><p>First list definitions, excluded data and records affected.</p><p>Write it after I confirm.</p></div>
                </div>
                <p class="sub" data-in="0">A weekly analysis may change hands in three months</p>`,
            cues: [
                { say: "An analysis run every week may change hands in three months." },
                { say: "Keep the definitions, exclusions, code versions and hand-worked test data." },
                { say: "Also record when the data were pulled, and who reviewed it." },
                { say: "Before starting, have the AI list the specification. It writes code after you confirm." }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>Now it is your turn</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>Review twelve lines of code and flag those that should not pass</span></li>
                    <li data-in="1"><span>Judge whether Nanwan County visits are falling</span></li>
                    <li data-in="2"><span>Answer three analysis questions</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:58px">First decide what you will check against</p>
                <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. In real work, follow the original regulations and agency rules.</p>`,
            cues: [
                { say: "Now it is your turn. First review twelve lines of code, each with a plain explanation." },
                { say: "Then judge whether visits in Nanwan County are really falling." },
                { say: "Last, answer three analysis questions." },
                { say: "Before you start, decide what you will check the answer against." }
            ],
            hold: 1.8
        }
    ]
};
