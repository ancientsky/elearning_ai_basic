(() => {
    const step = (n, a, b, at) => `<div class="panel" data-in="${at}" style="padding:32px 30px"><p style="font-size:60px;font-weight:700;color:var(--red);line-height:1">${n}</p><h3 style="margin-top:12px">${a}</h3><p style="font-size:32px;line-height:1.55">${b}</p></div>`;
    const box = (a, b, at) => `<div class="panel" data-in="${at}" style="padding:36px 40px"><h3>${a}</h3><p>${b}</p></div>`;

    window.VIDEO = {
        title: 'Intermediate Module 6: Governance and decisions: monitor, respond, keep or drop',
        head: 'Intermediate Module 6\u2003Jun 14 to Jun 25',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">Intermediate Module 6&emsp;Governance and decisions</p>
                    <h1>Monitor, respond,<br>then keep or drop</h1>
                    ${weeks(7, 8)}`,
                cues: [{ say: 'The last two weeks of the pilot. On June 25, you give the Deputy Director-General your recommendation.' }]
            },
            {
                html: `
                    <h2>Quiet does not mean normal</h2>
                    <div class="cols" style="align-items:center">
                        <div class="paper"><span class="tag">System status</span><p><span class="chip ok">Today's run completed</span></p><p><span class="chip ok">No error messages</span></p><p><span class="chip ok">No complaints</span></p></div>
                        <div style="display:grid;gap:30px">
                            <p class="big" data-in="1" style="font-size:64px">Is all well?</p>
                            <p class="big" data-in="2" style="font-size:64px">Or is <span class="red">no one looking?</span></p>
                        </div>
                    </div>`,
                cues: [
                    { say: 'The system runs every day, and no one complains.' },
                    { say: 'That may be good news.' },
                    { say: 'Or it may just mean that no one is looking.' }
                ]
            },
            {
                html: `
                    <h2>Three things change after the tests</h2>
                    <p class="sub" data-in="0">Tested at launch and passed</p>
                    <div class="cols c3 stretch">
                        ${box('Model', 'The vendor updates it; behavior may differ', '1')}
                        ${box('Incoming reports', 'New formats, new senders, new wording', '2')}
                        ${box('Reviewers', 'They get used to it', '3')}
                    </div>
                    <p class="big" data-in="4" style="font-size:60px">Launch-day results speak only for that day</p>`,
                cues: [
                    { say: 'Passing tests on launch day does not mean things are the same today.' },
                    { say: 'The model gets updated.' },
                    { say: 'What people send in changes.' },
                    { say: 'And reviewers get used to it.' },
                    { say: 'So keep watching, and compare current results with those at launch.' }
                ]
            },
            {
                html: `
                    <h2>Four weekly indicators, read together</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:48%">Indicator</th><th>Read it together with</th></tr>
                        <tr data-in="1"><td><b>Share edited by hand</b></td><td>Errors in independent spot checks</td></tr>
                        <tr data-in="1+1.4"><td><b>Review time per report</b></td><td>Reports reviewed in one sitting</td></tr>
                        <tr data-in="2"><td><b>Share sent to a person for low confidence</b></td><td>Sources and formats of incoming reports</td></tr>
                        <tr data-in="2+1.4"><td><b>Errors in independent spot checks</b></td><td>Update times of model, instructions, documents</td></tr>
                    </table>`,
                cues: [
                    { say: 'Monitoring does not need many figures, but never read just one.' },
                    { say: 'Put edit rates and review times next to the results of separate spot checks.' },
                    { say: 'Compare handoffs and spot check errors with incoming reports and update times.' },
                    { say: 'Each week, the same person reads the same table. Name a deputy for times of leave.' }
                ]
            },
            {
                html: `
                    <h2>Keep spot checks apart from daily review</h2>
                    <div style="display:grid;grid-template-columns:1fr 90px 1fr 90px 1fr;gap:18px;align-items:center">
                        <div class="panel" data-in="0" style="min-height:250px"><h3>Sample</h3><p>Fixed number, fixed frequency</p></div><p data-in="1" data-fx="fade" style="font-size:60px">→</p>
                        <div class="panel" data-in="1" style="min-height:250px"><h3>Second person checks</h3><p>Against the original report, without seeing the earlier review</p></div><p data-in="2" data-fx="fade" style="font-size:60px">→</p>
                        <div class="panel" data-in="2" style="min-height:250px;background:var(--mist)"><h3>Record</h3><p>Date, what was wrong, version at the time</p></div>
                    </div>
                    <p class="big" data-in="3" style="font-size:54px">Measure a baseline before launch, or you cannot see change</p>`,
                cues: [
                    { say: 'A spot check is a separate job, with a fixed number of cases at a fixed frequency.' },
                    { say: 'Another colleague rechecks them against the original reports.' },
                    { say: 'Record the date, what was wrong, and the version in use.' },
                    { say: 'Measure the normal figures before launch. Then you can tell whether they have changed.' }
                ]
            },
            {
                html: `
                    <h2>The first hour of an incident</h2>
                    <p class="sub" data-in="0">Settle the order now, not during the incident</p>
                    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:28px;align-items:stretch">
                        ${step(1, 'Contain', 'Switch off the faulty function', '1')}${step(2, 'Report', 'Personal data or security: notify the contacts', '2')}${step(3, 'Preserve', 'Keep logs, versions and screenshots', '3')}${step(4, 'Explain', 'What happened, what is being done, next update', '4')}
                    </div>`,
                cues: [
                    { say: 'When something goes wrong, follow this order in the first hour.' },
                    { say: 'First, contain it. Switch off the faulty function, not necessarily everything.' },
                    { say: 'Then report it. The designated contacts decide under the law whether to inform those affected.' },
                    { say: 'Before fixing anything, save the logs and screenshots.' },
                    { say: 'Then tell the affected units what is being done.' }
                ]
            },
            {
                html: `
                    <h2>Post-incident review: write about the process</h2>
                    <div class="cols">
                        <div class="paper"><span class="tag ai">Version 1</span><p>The case officer <span class="bad" data-hl="1">did not check</span> the document version.</p><p>Action: staff to take more care.</p></div>
                        <div class="paper" data-in="2"><span class="tag">Version 2</span><p>Old and new versions shared a folder, with <span class="good" data-hl="2+1">no version check</span> before release.</p><p>Action: move old versions out; add a version column.</p></div>
                    </div>
                    <p data-in="3">Give every action <span data-hl="3+0.5">a responsible unit and a date</span></p>`,
                cues: [
                    { say: 'A review asks where the process let this happen.' },
                    { say: 'If you write that someone was careless, it will happen again.' },
                    { say: 'Write which step was missing, and you know what to change.' },
                    { say: 'For every action, write who is responsible and when it will be done.' },
                    { say: 'When colleagues are willing to report near misses, the next one can be stopped.' }
                ]
            },
            {
                html: `
                    <h2>Count the full cost</h2>
                    <table style="font-size:40px">
                        <tr><th>Monthly sign-up compilation (example)</th><th>Before</th><th>After</th><th>Who carries it</th></tr>
                        <tr data-in="1"><td>Compiling and review</td><td>6 hours</td><td>2 hours</td><td>Case officer</td></tr>
                        <tr data-in="2"><td>System maintenance</td><td>None</td><td>1 hour</td><td>IT unit</td></tr>
                        <tr data-in="2+1.4"><td>Spot checks, test set updates</td><td>None</td><td>0.5 hours</td><td>Case officer</td></tr>
                        <tr data-in="3"><td><b>Total</b></td><td><b>6 hours</b></td><td><b>3.5 hours</b></td><td><b>Net 2.5 hours saved</b></td></tr>
                    </table>`,
                cues: [
                    { say: 'Before deciding, count the full cost. Take a monthly compilation as an example.' },
                    { say: 'Time for compiling and review goes down.' },
                    { say: 'But system maintenance, spot checks and test set updates are added.' },
                    { say: 'Add them all in, and state who carries each item.' },
                    { say: 'Hours that fall to another unit count only once that unit has agreed.' }
                ]
            },
            {
                html: `
                    <h2>What the pilot leaves behind</h2>
                    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:28px;align-items:stretch">
                        ${box('Baseline', 'Time taken and errors before', '0+0.6')}${box('Test set', 'Where it goes wrong', '0+1.2')}${box('Permission table', 'Who may do what, and where a person checks', '0+1.8')}${box('Logs', 'What was done and changed', '0+2.4')}
                    </div>
                    <div class="paper" data-in="1"><span class="tag">Artificial Intelligence Basic Act, promulgated and in force January 14, 2026</span><p>Government use of AI requires <span data-hl="2">risk assessment</span> and <span data-hl="2+1.2">usage rules or internal controls</span></p></div>`,
                cues: [
                    { say: 'The baseline, test set, permission table and logs remain useful if the system is replaced.' },
                    { say: 'The Artificial Intelligence Basic Act took effect in January 2026.' },
                    { say: 'Government use of AI requires risk assessment, and usage rules or internal controls. These items give that substance.' }
                ]
            },
            {
                html: `
                    <h2>Put it on one page so a manager can decide</h2>
                    <div class="paper" style="padding:22px 48px"><span class="tag">AI pilot proposal</span>
                        <table style="font-size:34px">
                            <tr data-in="0+0.6"><td style="width:36%;padding:10px 0"><b>Task and frequency</b></td><td style="padding:10px 0">Which task, and how often</td></tr>
                            <tr data-in="1"><td style="padding:10px 0"><b>Baseline and success criteria</b></td><td style="padding:10px 0">Where it stands now, what counts as success</td></tr>
                            <tr data-in="2"><td style="padding:10px 0"><b>Stop conditions</b></td><td style="padding:10px 0">What makes you stop</td></tr>
                            <tr data-in="3"><td style="padding:10px 0"><b>Human decisions and updates</b></td><td style="padding:10px 0">What a person decides; what to do on a new version</td></tr>
                            <tr data-in="4"><td style="padding:10px 0;border:0"><b>Owner</b></td><td style="padding:10px 0;border:0">Who takes over after launch</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: 'Now take a task of your own. Write down what it is and how often it happens.' },
                    { say: 'Record the time and errors now. State the figure that would count as success.' },
                    { say: 'Write down in advance what would make you stop.' },
                    { say: 'Then say which step a person always decides, and what happens when models or documents change.' },
                    { say: 'Last, name the owner. Someone has to take over when the pilot ends.' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>Now it is your turn</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>Read daily indicators and decide when to step in</span></li>
                        <li data-in="1"><span>Write a one-page pilot proposal for your own task</span></li>
                        <li data-in="2"><span>Work through the last four days and recommend</span></li>
                        <li data-in="3"><span>Final assessment</span></li>
                    </ol>
                    <p class="end-note" data-in="3+0.8">Narration is AI-generated speech. In actual work, follow the legal texts and agency rules.</p>`,
                cues: [
                    { say: 'Now it is your turn. Read the daily indicators and decide whether to step in.' },
                    { say: 'Then write a one-page pilot proposal using a task from your unit.' },
                    { say: 'Next, work through the last four days and give your recommendation.' },
                    { say: 'Finally, take the final assessment.' }
                ],
                hold: 1.8
            }
        ]
    };
})();
