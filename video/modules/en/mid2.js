(() => {
    // Twelve passage blocks; hit marks the ones retrieved
    const chunks = (at, hit = [], hitAt) => `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:18px">${Array.from({ length: 12 }, (_, i) =>
        `<div data-in="${at}+${(i * 0.06).toFixed(2)}" data-fx="fade" style="position:relative;height:104px;background:var(--mist);display:flex;align-items:center;justify-content:center;font-size:32px">Part ${i + 1}${hit.includes(i) ? `<span data-in="${hitAt}" data-fx="fade" style="position:absolute;inset:0;background:var(--red);color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center">Part ${i + 1}</span>` : ''}</div>`).join('')}</div>`;

    window.VIDEO = {
        title: 'Intermediate Module 2: Context and knowledge base: give the system the right material',
        head: 'Intermediate Module 2\u2003Week 2',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">Intermediate Module 2&emsp;Context and knowledge base</p>
                    <h1>When it answers wrongly,<br>what did it read?</h1>
                    ${weeks(2)}`,
                cues: [
                    { say: 'The internal manual Q and A is live. Sometimes it gives a wrong answer with great confidence.' },
                    { say: 'The cause is often the material it read.' }
                ]
            },
            {
                html: `
                    <h2>It does not read everything each time</h2>
                    <div class="cols wide-right" style="align-items:center;gap:80px">
                        <div class="paper" data-in="0" style="height:430px"><span class="tag">Manuals and notices</span><p class="big" style="font-size:70px">140 files</p><p class="muted">With version dates, old ones too</p></div>
                        <div>${chunks('1')}<p data-in="2" style="margin-top:30px">Each passage is stored separately</p></div>
                    </div>`,
                cues: [
                    { say: 'The unit has a hundred and forty manuals and notices.' },
                    { say: 'Once they are in the knowledge base, the system first splits them into passages.' },
                    { say: 'Each passage is stored separately.' },
                    { say: 'How they are split changes what it can see later.' }
                ]
            },
            {
                html: `
                    <h2>Find passages first, then answer from them</h2>
                    <div class="say" data-in="0" style="justify-self:start"><b>Colleague</b>Overtime for epidemic support: how long to take compensatory leave?</div>
                    <div class="cols" style="align-items:center;gap:80px">
                        ${chunks('0', [4, 5], '1')}
                        <div style="display:grid;gap:36px">
                            <p data-in="1"><span class="chip red">Find the closest passages</span></p>
                            <p data-in="2" class="big" style="font-size:56px">Answer from those only</p>
                            <p data-in="3" class="muted">What the others say is not used here</p>
                        </div>
                    </div>`,
                cues: [
                    { who: '同事', label: 'Colleague', say: 'For overtime on epidemic support, how long do we have to take the compensatory leave?' },
                    { say: 'On receiving the question, the system finds the closest few passages.' },
                    { say: 'Then it asks the AI to answer from those passages.' },
                    { say: 'Whatever was not found, it cannot see this time.' }
                ]
            },
            {
                html: `
                    <h2>The answer follows a passage, but half is missing</h2>
                    <div class="cols stretch">
                        <div class="paper" data-in="0" style="font-size:44px"><span class="tag">Source text, made-up example</span>
                            <p>Compensatory leave shall be taken <span data-hl="0+1">within six months</span>.</p>
                            <p data-in="2"><span data-hl="2+0.5">However, epidemic support staff may extend this to one year.</span></p></div>
                        <div class="paper" data-in="1" style="font-size:44px"><span class="tag ai">Q&amp;A assistant's answer</span>
                            <p>Compensatory leave must be taken <span class="bad" data-hl="3">within six months</span>.</p><p class="muted" style="font-size:32px">Source: attendance rules</p></div>
                    </div>
                    <p data-in="3+0.6" class="big" style="font-size:52px">Confident, sourced, and misleading to epidemic support staff</p>`,
                cues: [
                    { say: 'Here is an example. The first sentence says compensatory leave must be taken within six months.' },
                    { say: 'The assistant answers the same way, and cites its source.' },
                    { say: 'But an exception follows: those who supported the epidemic response may extend it to one year.' },
                    { say: 'The exception sat in another passage, and was not found.' }
                ]
            },
            {
                html: `
                    <h2>Wrong answer? Check three things in order</h2>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="1" style="min-height:420px"><p class="big" style="font-size:56px;color:var(--teal)">1 Documents</p><p>Is the answer there at all?</p><p data-in="2" style="margin-top:30px"><span class="chip">No: fix documents first</span></p></div>
                        <div class="panel" data-in="3"><p class="big" style="font-size:56px;color:var(--teal)">2 Passages</p><p>Is the sentence in what was retrieved?</p><p data-in="4" style="margin-top:30px"><span class="chip">No: check storage and search</span></p></div>
                        <div class="panel" data-in="5"><p class="big" style="font-size:56px;color:var(--teal)">3 Answer</p><p>Right passage: was it read correctly?</p><p data-in="6" style="margin-top:30px"><span class="chip">Now check instructions, model</span></p></div>
                    </div>`,
                cues: [
                    { say: 'So check in a set order.' },
                    { say: 'First, is the answer in the documents at all?' },
                    { say: 'If it is not, even a better model cannot find it.' },
                    { say: 'Second, open the retrieved passages and see whether that sentence is there.' },
                    { say: 'If not, go back to how documents are stored and searched.' },
                    { say: 'Third, the passage is right, but the answer does not match it.' },
                    { say: 'Only then do you change the instructions or the model.' }
                ]
            },
            {
                html: `
                    <h2>Ask five things before loading documents</h2>
                    <ol class="steps">
                        <li data-in="0"><span>What happens to old versions?</span></li>
                        <li data-in="1"><span>Does each passage show its file and audience?</span></li>
                        <li data-in="2"><span>Are tables and exceptions still whole?</span></li>
                        <li data-in="3"><span>Do different permissions see the same content?</span></li>
                        <li data-in="4"><span>Who replaces a file when it is revised?</span></li>
                    </ol>`,
                cues: [
                    { say: 'Before loading documents, settle how old versions are handled.' },
                    { say: 'Reading one passage alone, can you tell which file it is from, and who it applies to?' },
                    { say: 'Have any tables or exceptions been cut apart?' },
                    { say: 'With restricted content loaded, who can now find it?' },
                    { say: 'And when a document is revised, who replaces it?' }
                ]
            },
            {
                html: `
                    <h2>Keep fixed questions; ask after every change</h2>
                    <table>
                        <tr><th style="width:56%">Fixed questions, made-up examples</th><th>Before change</th><th>After change</th></tr>
                        <tr data-in="0"><td>Is there an exception to the leave deadline?</td><td data-in="1">　</td><td data-in="2">　</td></tr>
                        <tr data-in="0+0.5"><td>How soon must domestic travel costs be claimed?</td><td data-in="1">　</td><td data-in="2">　</td></tr>
                        <tr data-in="0+1"><td>What does it say when the manual is silent?</td><td data-in="1">　</td><td data-in="2">　</td></tr>
                    </table>
                    <p class="big" data-in="3" style="font-size:52px">New settings, files or model: ask again</p>`,
                cues: [
                    { say: 'Also keep a fixed set of questions, including something the manual does not cover.' },
                    { say: 'Ask before a change, and record the passages found and the answers.' },
                    { say: 'Ask again afterwards, and see whether any right answer turned wrong.' },
                    { say: 'Do this for any change of settings, documents or model.' }
                ]
            },
            {
                html: `
                    <h2>Shared instructions: every item follows them</h2>
                    <div class="cols wide-right" style="align-items:center;gap:80px">
                        <div style="display:grid;gap:26px">
                            <div class="say" data-in="0"><b>Working alone</b>Not right. I will add a sentence.</div>
                            <p class="muted" data-in="1">A team workflow has no such step</p>
                        </div>
                        <div>
                            <div class="paper" data-in="2"><span class="tag">One set of instructions</span><p>Applied to 60 reports every week</p></div>
                            <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:12px;margin-top:30px">${Array.from({ length: 60 }, (_, i) => `<i data-in="2+${(0.4 + i * 0.02).toFixed(2)}" data-fx="fade" style="display:block;height:44px;background:var(--teal)"></i>`).join('')}</div>
                        </div>
                    </div>`,
                cues: [
                    { say: 'The second matter is instructions. Working alone, when a result is wrong, you add a sentence.' },
                    { say: 'A team workflow has no such chance.' },
                    { say: 'All sixty reports use the same instructions.' },
                    { say: 'Anything unclear will repeat across many of them.' }
                ]
            },
            {
                html: `
                    <h2>What is not written, it decides itself</h2>
                    <div class="paper" data-in="0" style="font-size:42px"><span class="tag">Incoming message, made-up example</span>
                        <p>Our May outreach session: <span data-hl="1">this corrects our last report</span>.</p>
                        <p>Attendance was <span data-hl="2">about twenty</span>.</p></div>
                    <div class="cols">
                        <p data-in="1+0.5"><span class="chip red">Replace the old one, or count another?</span></p>
                        <p data-in="2+0.5"><span class="chip red">Enter twenty, or mark to confirm?</span></p>
                    </div>
                    <p data-in="3" class="big" style="font-size:52px">Settle these when writing the instructions</p>`,
                cues: [
                    { say: 'Say a health center sends a correction.' },
                    { say: 'Should it replace the old entry, or count as another session?' },
                    { say: 'Attendance says about twenty. Enter twenty, or flag it for someone to confirm?' },
                    { say: 'If the instructions are silent, the AI decides on its own.' }
                ]
            },
            {
                html: `
                    <h2>Keep instructions, examples and knowledge apart</h2>
                    <table>
                        <tr><th style="width:40%">Content</th><th style="width:32%">Where it goes</th><th>How often it changes</th></tr>
                        <tr data-in="1"><td>Role, steps, conditions for stopping</td><td><b>Shared instructions</b></td><td>When rules change</td></tr>
                        <tr data-in="2"><td>Good and bad examples</td><td><b>Attachments</b></td><td>On new error types</td></tr>
                        <tr data-in="3"><td>Manuals, notices, forms</td><td><b>Knowledge base</b></td><td>The day of revision</td></tr>
                        <tr data-in="4"><td>This run's reports</td><td><b>Given at run time</b></td><td>Every time</td></tr>
                    </table>`,
                cues: [
                    { say: 'Keep things apart, because they change at different times.' },
                    { say: 'Role, steps and stop conditions go in the shared instructions.' },
                    { say: 'A few good and bad examples are attached to them.' },
                    { say: 'Manuals and notices go in the knowledge base, replaced on the day of revision.' },
                    { say: "This run's reports are supplied when it runs." },
                    { say: 'Copy one rule into two places, and a revision often updates only one.' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>Now it is your turn</h2>
                    <ol class="steps">
                        <li data-in="0+0.5"><span>Change knowledge base settings, rerun six questions</span></li>
                        <li data-in="1"><span>Add to the shared instructions, watch the output</span></li>
                        <li data-in="2"><span>Answer three knowledge base questions</span></li>
                    </ol>
                    <p class="big" data-in="3" style="font-size:66px">After each change, open the passages found</p>
                    <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. For real work, rely on the original regulations and agency rules.</p>`,
                cues: [
                    { say: 'Now it is your turn. First change the knowledge base settings and test with the same six questions.' },
                    { say: 'Then add the shared instructions part by part, and watch what changes.' },
                    { say: 'Last, answer three questions on knowledge bases.' },
                    { say: 'When a result is wrong, look first at what it found.' }
                ],
                hold: 1.8
            }
        ]
    };
})();
