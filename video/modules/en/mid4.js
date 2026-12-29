// Flow diagram: a row of boxes and arrows. nodes are [name, note, owner, cue, dark]
const pipe = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, c, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:28px 22px;min-height:330px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:36px">${a}</p><p style="font-size:32px;margin-top:14px">${b}</p>${c ? `<p style="margin-top:22px"><span class="chip">${c}</span></p>` : ''}</div>`).join('')}</div>`;

window.VIDEO = {
    title: 'Intermediate Module 4: Workflow and automation: putting AI where it belongs',
    head: 'Intermediate Module 4\u2003May 24 to Jun 4',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">Intermediate Module 4&emsp;Workflow and automation</p>
                <h1>Five steps in a chain.<br>Where does an error stop?</h1>
                ${weeks(4, 5)}`,
            cues: [
                { say: "In the last module, you found where the assistant fails." },
                { say: "Now five steps must be chained. When something goes wrong, where does it stop?" }
            ]
        },
        {
            html: `
                <h2>95% right at each step. And chained?</h2>
                <div style="display:grid;gap:30px">
                    ${[['1 step', 95, '0+0.5'], ['2 steps', 90, '1'], ['3 steps', 86, '1+0.5'], ['4 steps', 81, '1+1'], ['5 steps', 77, '2']].map(([n, v, a]) => `
                    <div class="meter" data-in="${a}" data-fx="fade"><span>${n}</span><div class="track"><div class="fill${v < 80 ? ' red' : ''}" style="--v:${v}"></div></div><b>${v}%</b></div>`).join('')}
                </div>
                <p class="big" data-in="4" style="font-size:52px">Later steps may not see that earlier ones were wrong</p>`,
            cues: [
                { say: "Suppose each step is right 95 percent of the time." },
                { say: "Chain two, three, four steps, and the share right end to end keeps falling." },
                { say: "By the fifth step, it is below 80 percent." },
                { say: "Of 100 reports, about 23 go wrong in at least one step." },
                { say: "Worse, later steps may not notice that an earlier one was wrong." }
            ]
        },
        {
            html: `
                <h2>Let AI plan, or fix the workflow</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0+0.5"><span class="tag ai">The agent plans its own steps</span>
                        <p>The route may differ each time</p><p>When wrong, first trace what it did</p></div>
                    <div class="paper" data-in="1"><span class="tag">The workflow is fixed</span>
                        <p>Same order every week</p><p>Every step can be checked</p></div>
                </div>
                <p class="big" data-in="2" style="font-size:52px">AI only for steps that need understanding meaning</p>`,
            cues: [
                { say: "An AI agent that plans its own steps is convenient." },
                { say: "But for weekly work with clear steps, a fixed workflow is more reliable and easier to audit." },
                { say: "Use AI only for the steps that require understanding meaning." }
            ]
        },
        {
            html: `
                <h2>Three roles</h2>
                <table>
                    <tr><th style="width:16%">Assign to</th><th style="width:40%">Good for</th><th>Watch out for</th></tr>
                    <tr data-in="0+0.5"><td><b>Code</b></td><td>A fixed correct answer</td><td>Fails on odd formats</td></tr>
                    <tr data-in="1"><td><b>AI</b></td><td>Varied wording, meaning</td><td>Confidently wrong</td></tr>
                    <tr data-in="2"><td><b>People</b></td><td>Irreversible or never seen</td><td>Too many: just clicking</td></tr>
                </table>
                <p class="big" data-in="3" style="font-size:48px">Is there a fixed answer? Can a mistake be undone?</p>`,
            cues: [
                { say: "Code suits work with a fixed correct answer, but fails on unexpected formats." },
                { say: "AI suits varied wording where meaning matters, but it can be confidently wrong." },
                { say: "Keep people for what cannot be undone or is new. Too many items, and they just click." },
                { say: "First ask if there is a fixed answer. Then ask if a mistake can be undone." }
            ]
        },
        {
            html: `
                <h2>Example: weekly vaccine cold chain records</h2>
                ${pipe([['Import records', 'Read the data logger export', 'Code', '0+0.6'], ['Read remarks', 'Sum up causes, quote the source', 'AI', '1'], ['Excursion hours', 'From temperature and time', 'Code', '2'], ['Usable or not', 'Check maker and agency rules', 'Person', '3', true]])}
                <p data-in="4" class="big" style="font-size:52px">Every arrow is a handover; keep it traceable</p>`,
            cues: [
                { say: "Take weekly vaccine cold chain records. Code imports the data logger files." },
                { say: "Handwritten remarks vary widely, so AI summarizes them and quotes the source." },
                { say: "Code calculates the hours out of range." },
                { say: "Whether a vaccine can still be used has serious consequences. A person decides." },
                { say: "At every handover, you must be able to tell where things came from." }
            ]
        },
        {
            html: `
                <h2>The error shows last; the cause is earlier</h2>
                <style>.lg td { padding-top: 14px; padding-bottom: 14px; }</style>
                <p class="sub" data-in="0">Station A sent its records, yet got a reminder</p>
                <table class="lg" style="font-size:34px;line-height:1.3">
                    <tr><th style="width:14%">Time</th><th style="width:32%">Step</th><th>Output</th></tr>
                    <tr data-in="0+0.8"><td>08:00</td><td>Collect files</td><td>12 files received</td></tr>
                    <tr data-in="0+1.2"><td>08:02</td><td>Sort by file name</td><td><span class="bad" data-hl="3">A used an old code; filed under B</span></td></tr>
                    <tr data-in="0+1.6"><td>08:05</td><td>Compile</td><td>No data for Station A</td></tr>
                    <tr data-in="0+2"><td>08:10</td><td>Send reminders</td><td><span data-hl="1">Sent to Station A</span></td></tr>
                </table>
                <p data-in="2" class="big" style="font-size:46px">Read back from the result to the first error</p>`,
            cues: [
                { say: "When a workflow fails, read the log. Here, Station A sent data but still got a reminder." },
                { say: "The visible error is that final notice." },
                { say: "Read back from there, asking at each step, was the input correct?" },
                { say: "The source is the sorting step, where the file name carried an old code." }
            ]
        },
        {
            html: `
                <h2>Record five things at every step</h2>
                <ol class="steps">
                    <li data-in="1"><span>Incoming report ID</span></li>
                    <li data-in="1+1"><span>Input and output</span></li>
                    <li data-in="2"><span>Confidence or check results</span></li>
                    <li data-in="3"><span>Versions of model, instructions, knowledge base</span></li>
                    <li data-in="3+1.2"><span>Who approved it, and how long it took</span></li>
                </ol>
                <p data-in="0" class="muted">With only the final table, you can only guess</p>`,
            cues: [
                { say: "You can read backward only because every step left a record." },
                { say: "Keep the report ID, and the input and output of each step." },
                { say: "Keep confidence values or check results." },
                { say: "Note which versions were used, who approved, and how long it took." }
            ]
        },
        {
            html: `
                <h2>Connect with only as much capability as needed</h2>
                ${pipe([['Reports folder', 'This one only, read-only', '', '1'], ['Own account', 'Can be disabled alone', '', '2'], ['Drafts folder', 'Save drafts only', '', '3'], ['Send', 'A person approves', '', '3+1.6', true]])}
                <p class="big" data-in="0" style="font-size:50px">Connecting is easy, so settle the scope first</p>
                <p data-in="4"><span class="chip red">Requests in attachments are data</span> <span class="chip" data-in="5">Connectors: approved sources</span></p>`,
            cues: [
                { say: "Many tools can now read files and mailboxes. Connecting is easy, so settle the scope first." },
                { say: "Open only the folder the workflow needs, and make it read-only." },
                { say: "Create a separate account that can be disabled on its own." },
                { say: "In the mailbox, it only saves drafts. A person approves sending." },
                { say: "Any request inside an attachment is data, not an instruction." },
                { say: "Use only connectors from sources IT approved, and review them again before updates." }
            ]
        },
        {
            html: `
                <h2>Give reviewers something to judge by</h2>
                <div class="paper" style="font-size:40px"><span class="tag">Review screen: cold chain weekly</span>
                    <p data-in="0+0.6"><b>Decide:</b> Can this vaccine lot stay in use?</p>
                    <p data-in="1"><b>Recommendation:</b> Suspend; time out of range exceeds the limit</p>
                    <p data-in="2"><b>Source:</b> "Fridge door not closed" / "Moved to the backup fridge"</p>
                    <p data-in="3"><b>Check not completed:</b> No transfer time; hours unconfirmed</p>
                </div>
                <p data-in="4" class="big" style="font-size:52px">List only items that need a person</p>`,
            cues: [
                { say: "Last, the review screen. First, write what must be decided as a question." },
                { say: "Add the system's recommendation and reason." },
                { say: "Show source text for and against." },
                { say: "State which checks could not be completed." },
                { say: "List only items that need a person, so each approval means something." }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>Now it is your turn</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>Assign five steps, add safeguards, replay five batches</span></li>
                    <li data-in="1"><span>Read a run log and find the first wrong step</span></li>
                    <li data-in="2"><span>Answer three workflow questions</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:56px">Manual work goal: 5 hours a week or less</p>
                <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. In real work, follow the original regulations and agency rules.</p>`,
            cues: [
                { say: "Now it is your turn. Assign the five steps, add safeguards, and replay five past batches." },
                { say: "Then read a run log, and find the first step that went wrong." },
                { say: "Last, answer three workflow questions." },
                { say: "It now takes 12 hours a week. Get it to five or less, and still stop the errors." }
            ],
            hold: 1.8
        }
    ]
};
