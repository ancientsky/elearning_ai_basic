// A row of boxes and arrows. nodes are [name, note, cue, dark]
const row = nodes => `<div style="display:grid;grid-template-columns:${nodes.map(() => '1fr').join(' 56px ')};align-items:stretch;gap:12px">${nodes.map(([a, b, at, dark], i) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 56 56" width="56" height="56" style="align-self:center"><path d="M4 28h42M30 12l16 16-16 16" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
    <div class="panel" data-in="${at}" style="padding:30px 24px;min-height:270px${dark ? ';background:var(--teal);color:#fff' : ''}"><p style="font-weight:700;font-size:38px">${a}</p><p style="font-size:32px;margin-top:16px">${b}</p></div>`).join('')}</div>`;

window.VIDEO = {
    title: 'Advanced Module 1: Architecture and autonomy: choose the simplest design that works',
    head: 'Advanced Module 1\u2003Sep 6 to Sep 17',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">Advanced Module 1&emsp;Architecture and autonomy</p>
                <h1>Where are agents needed,<br>and how far may they go?</h1>
                ${terms(1)}`,
            cues: [
                { say: "In twelve weeks, the review board decides whether Signal Desk may run around the clock." },
                { say: "You are the system owner. Your first task is to settle the architecture and permissions." }
            ]
        },
        {
            html: `
                <h2>Signal Desk: the early morning job</h2>
                ${row([['Four sources', 'County reports, lab results, ED visits, international and media', '0+0.4'], ['About 180 items', 'Two duty officers today, 6 person-hours a day', '1'], ['08:00 brief', 'Last year, 2 important signals were learned later than the media', '2']])}
                <p data-in="3" style="font-size:38px"><span class="chip">Done by 08:00</span> <span class="chip">No more misses than by hand</span> <span class="chip">A person approves outgoing actions</span> <span class="chip">NT$60,000 a month</span></p>`,
            cues: [
                { say: "Signal Desk sorts messages from four sources." },
                { say: "About 180 arrive each day. Two duty officers now spend six person-hours on them." },
                { say: "Last flu season had nine important signals. Two were learned later than the media." },
                { say: "Launch has four conditions: time, missed signals, approval and cost. All four must be met." }
            ]
        },
        {
            html: `
                <h2>Four approaches: try the simple ones first</h2>
                <table>
                    <tr><th style="width:24%">Approach</th><th style="width:44%">Suits</th><th>Cost</th></tr>
                    <tr data-in="1"><td><b>Code</b></td><td>Fixed rules, one right answer</td><td>Stops on odd formats</td></tr>
                    <tr data-in="2"><td><b>Single AI call</b></td><td>Meaning, material in hand</td><td>Cannot look things up</td></tr>
                    <tr data-in="3"><td><b>One agent</b></td><td>Next step depends on findings</td><td>Time and cost vary</td></tr>
                    <tr data-in="4"><td><b>Several agents</b></td><td>Independent parts, high volume</td><td>Overhead, errors amplify</td></tr>
                </table>
                <p data-in="0+0.5" class="muted">Vendor proposal: give everything to several agents</p>`,
            cues: [
                { say: "The vendor proposes giving all the work to several agents. There are simpler options." },
                { say: "Use code where the rules are fixed and there is one right answer." },
                { say: "Where meaning must be understood and the material is in hand, one AI call is enough." },
                { say: "Use an agent only when it must decide the next step while looking things up." },
                { say: "Divide the work only if the parts are independent and there is a lot of it." }
            ]
        },
        {
            html: `
                <h2>Example: a wastewater sampling schedule</h2>
                ${row([['Set weekly sampling days', 'Fixed Tuesdays and Thursdays, later after holidays<br><br><span class="chip">Code</span>', '0+0.5'], ['Read reschedule replies', 'Each worded differently, the letter is in hand<br><br><span class="chip">Single AI call</span>', '1'], ['Trace missing samples', 'What you find decides what to check next<br><br><span class="chip">One agent</span>', '2']])}
                <p class="big" data-in="3" style="font-size:52px">One job, different approaches for different steps</p>`,
            cues: [
                { say: "Take a wastewater sampling schedule. Fixed days, shifted after holidays, go to code." },
                { say: "Plants write to reschedule in different ways. Let AI read each letter once." },
                { say: "A plant keeps missing samples. Tracing why calls for an agent." },
                { say: "Within one job, different steps can use different approaches." }
            ]
        },
        {
            html: `
                <h2>More agents are not always better</h2>
                <p class="sub" data-in="0">A December 2025 study compared 180 agent configurations</p>
                <div class="cols stretch">
                    <div class="panel" data-in="1"><h3>Work done in parallel</h3><p>Several agents helped</p></div>
                    <div class="panel" data-in="2" style="background:var(--red-bg)"><h3>Sequential reasoning</h3><p class="big">39–70%</p><p>Every multi-agent architecture performed worse</p></div>
                </div>
                <p data-in="3" style="font-size:40px">Independent agents with no coordinator amplified errors most</p>`,
            cues: [
                { say: "A December 2025 study compared 180 agent configurations." },
                { say: "Where work could be done in parallel, several agents helped." },
                { say: "On work needing sequential reasoning, multi-agent designs performed 39 to 70 percent worse." },
                { say: "Independent agents with no coordinator amplified errors the most." }
            ]
        },
        {
            html: `
                <h2>Autonomy: granted action by action</h2>
                <ol class="steps">
                    <li data-in="0+0.4"><span>Suggest only</span></li>
                    <li data-in="1+0.9"><span>Prepare; a person sends</span></li>
                    <li data-in="1+1.8"><span>Act first, notify a person at once</span></li>
                    <li data-in="1+2.7"><span>Act automatically, keep a log</span></li>
                </ol>
                <p class="big" data-in="2" style="font-size:50px">Can a mistake be undone? Whom does it affect?</p>`,
            cues: [
                { say: "Asking whether to automate the whole system gets no clear answer." },
                { say: "Break it into actions, with four levels: suggest, prepare, act then notify, and act automatically." },
                { say: "Set the level by two questions. Can a mistake be undone, and whom does it affect?" }
            ]
        },
        {
            html: `
                <h2>Example: meals at a quarantine hotel</h2>
                <table>
                    <tr><th style="width:14%">Level</th><th style="width:40%">What it does</th><th>Example</th></tr>
                    <tr data-in="0+0.6"><td><b>1</b></td><td>Suggests only</td><td>Change caterer?</td></tr>
                    <tr data-in="1"><td><b>2</b></td><td>Prepares; a person sends</td><td>Meal change notice</td></tr>
                    <tr data-in="2"><td><b>3</b></td><td>Acts, then notifies at once</td><td>Merge duplicate orders</td></tr>
                    <tr data-in="3"><td><b>4</b></td><td>Acts automatically, logs</td><td>Re-sort delivery list by floor</td></tr>
                </table>
                <p class="big" data-in="4" style="font-size:48px">One system, different permissions per action</p>`,
            cues: [
                { say: "Take a meal service. On changing caterers, it may only suggest." },
                { say: "It writes the meal change notice to the hotel, and a person sends it." },
                { say: "It merges duplicate meal orders first, and tells the case officer at once." },
                { say: "It re-sorts the internal delivery list by floor on its own, and keeps a log." },
                { say: "So one system can hold different permissions for different actions." }
            ]
        },
        {
            html: `
                <h2>Never grant all three capabilities</h2>
                <div class="cols c3 stretch">
                    <div class="paper" data-in="1"><span class="tag">Capability 1</span><p>Reads untrusted content</p></div>
                    <div class="paper" data-in="1+1.2"><span class="tag">Capability 2</span><p>Sees internal data</p></div>
                    <div class="paper" data-in="1+2.4"><span class="tag">Capability 3</span><p>Sends outside or changes data</p></div>
                </div>
                <p data-in="2" class="big" style="font-size:46px">With all three, text hidden in a web page could send data out</p>
                <p data-in="0" class="muted">Meta, October 2025: at most two at once; all three need human approval</p>`,
            cues: [
                { say: "Permissions also combine. One agent should have at most two of these three capabilities." },
                { say: "Reading untrusted content, seeing internal data, and sending outside or changing data." },
                { say: "With all three, a passage hidden in a web page could make it send data out." },
                { say: "If all three are needed, a person must approve." }
            ]
        },
        {
            html: `
                <h2>When can an action move up a level?</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>Check the record of catches<small>How often people changed something, and what</small></span></li>
                    <li data-in="1"><span>Relax one action at a time<small>You know which change caused a problem</small></span></li>
                    <li data-in="2"><span>Write how to step back first<small>A number as trigger, and who decides</small></span></li>
                </ol>`,
            cues: [
                { say: "Relaxing a permission needs grounds. Check how often people changed something before sending, and what." },
                { say: "Relax one action at a time, so you know the cause if something goes wrong." },
                { say: "Before relaxing, write down when to step back." }
            ]
        },
        {
            html: `
                <h2>Review a proposal component by component</h2>
                <div class="paper" style="font-size:40px"><span class="tag">Vendor architecture proposal</span>
                    <p data-in="0+0.6">Are the rules fixed? If so, why not code?</p>
                    <p data-in="1">Does the next step depend on what it finds?</p>
                    <p data-in="2">Are the parts given to several agents independent?</p>
                    <p data-in="3">Does any component have all three capabilities?</p>
                </div>
                <p data-in="4" class="big" style="font-size:46px">Whatever the proposal omits, mark it "not stated"</p>`,
            cues: [
                { say: "With a vendor proposal, skip the debate about how advanced it is. Ask about each component." },
                { say: "Are the rules fixed? If so, why not use code?" },
                { say: "Must it decide the next step while looking things up?" },
                { say: "If several agents share the work, are those parts really independent?" },
                { say: "Does any component have all three capabilities? Take whatever is not stated back to the vendor." }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>Now it is your turn</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>Choose an approach for six tasks, then trial run one day</span></li>
                    <li data-in="1"><span>Set a level of autonomy for six actions</span></li>
                    <li data-in="2"><span>Answer three architecture questions</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:54px">Limits: 90 minutes, NT$2,000 a day</p>
                <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. For actual work, follow the original regulations and agency rules.</p>`,
            cues: [
                { say: "Now it is your turn. Choose an approach for six tasks, and trial run one day of data." },
                { say: "Then set a level of autonomy for six actions." },
                { say: "Finally, answer three questions on architecture." },
                { say: "The brief has a 90-minute limit, and daily cost must stay within 2,000 NT dollars." }
            ],
            hold: 1.8
        }
    ]
};
