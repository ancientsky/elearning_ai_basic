window.VIDEO = {
    title: 'Intermediate Module 3: Testing and evaluation: show that it is good enough',
    head: 'Intermediate Module 3\u2003May 17 to May 21',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">Intermediate Module 3&emsp;Testing and evaluation</p>
                <h1>It looked right in trials.<br>Can it go live?</h1>
                ${weeks(3)}`,
            cues: [
                { say: "The first version of the assistant for incoming reports is ready." },
                { say: "You tried it a few times, and it all looked right. Is that good enough?" }
            ]
        },
        {
            html: `
                <h2>A trial shows only what you gave it</h2>
                <table style="margin-bottom:-6px;line-height:1.3">
                    <tr><th style="width:30%">Trial case</th><th style="width:46%">What it looked like</th><th>Result</th></tr>
                    ${[['First', 'Standard form, complete'], ['Second', 'Standard form, complete'], ['Third', 'Standard form, complete']].map(([a, b], i) => `<tr data-in="0+${i * 0.5}"><td>${a}</td><td>${b}</td><td><span class="chip ok">Correct</span></td></tr>`).join('')}
                    <tr data-in="1"><td class="muted">Other formats</td><td class="muted">Not tried</td><td><span class="chip red">Unknown</span></td></tr>
                </table>
                <p class="big" data-in="2" style="font-size:50px">Three correct only covers this one kind of report</p>`,
            cues: [
                { say: "In a trial, what you have at hand is mostly tidy data." },
                { say: "Nobody knows how it handles reports written other ways." },
                { say: "To answer that, you need a test set." }
            ]
        },
        {
            html: `
                <h2>A test set: questions plus reference answers</h2>
                <div class="cols" style="grid-template-columns:1fr 1fr;gap:70px;align-items:center">
                    <div class="paper"><span class="tag">Test set</span>
                        <p data-in="0">Original report → reference answer</p>
                        <p data-in="0+0.8">Original report → reference answer</p>
                        <p data-in="0+1.6">Original report → reference answer</p>
                        <p data-in="4" class="muted" style="font-size:32px">Keep originals as received; do not tidy</p></div>
                    <div style="display:grid;gap:26px">
                        <p data-in="1"><span class="chip">New model</span> <span class="chip">New instructions</span> <span class="chip">New documents</span></p>
                        <p class="big" data-in="2" style="font-size:58px">Rerun it and see<br>if it got worse</p>
                        <p data-in="3">Start with <b>20 to 50</b> real failure cases</p>
                    </div>
                </div>`,
            cues: [
                { say: "A test set is a group of questions with reference answers." },
                { say: "Later, if you change the model, the instructions or the documents," },
                { say: "rerun the same items, and you soon know whether it got worse." },
                { say: "It need not be large. Twenty to fifty real failure cases make a good start." },
                { say: "Keep the originals. Do not tidy up typos or layout first." }
            ]
        },
        {
            html: `
                <h2>Where items come from</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="1"><h3>Cases people got wrong</h3>Where people slip, the rule is often unclear</div>
                    <div class="panel" data-in="2"><h3>Cases that ignore the format</h3>Unusual wording or layout</div>
                </div>
                <div class="cols stretch">
                    <div class="panel" data-in="3"><h3>Questions it should not answer</h3>Not in the documents: does it say it does not know?</div>
                    <div class="panel" data-in="4"><h3>Errors found in the pilot</h3>Each new one becomes an item</div>
                </div>
                <p data-in="0" class="muted">What matters is which items you pick</p>`,
            cues: [
                { say: "What matters is which items you pick. There are four places to look." },
                { say: "First, cases that people once got wrong." },
                { say: "Second, cases that ignore the usual format." },
                { say: "Third, questions it should not answer. Does it admit it does not know?" },
                { say: "Fourth, new errors caught during the pilot. Add them as you go." }
            ]
        },
        {
            html: `
                <h2>Example: an assistant reading specimen forms</h2>
                <table style="font-size:38px">
                    <tr><th style="width:38%">Item</th><th style="width:36%">Reference answer</th><th>Its answer</th></tr>
                    <tr data-in="0+0.8"><td>Date in ROC years</td><td>Convert to Western year</td><td data-in="1"><span class="chip ok">Matches</span></td></tr>
                    <tr data-in="2"><td>No collection site given</td><td>Answer "not filled in"</td><td data-in="3"><span class="chip red">Made one up</span></td></tr>
                </table>
                <p class="big" data-in="4" style="font-size:52px">Record every item to see what kind of error it is</p>`,
            cues: [
                { say: "Take an assistant that reads specimen forms. One item has a date in Republic of China years." },
                { say: "It converts the date correctly, so that item passes." },
                { say: "In another, the collection site is blank. The reference answer is, not filled in." },
                { say: "Instead, it filled one in itself." },
                { say: "Record each item, and you learn what kind of error it makes." }
            ]
        },
        {
            html: `
                <h2>Two kinds of error, two different costs</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="1"><span class="tag ai">Missing one that needs action</span>
                        <p data-in="1+0.8">No one opens it</p><p data-in="1+1.6">The event keeps developing</p></div>
                    <div class="paper" data-in="2"><span class="tag">Checking a harmless one</span>
                        <p data-in="2+0.8">Extra review time</p><p data-in="2+1.6">Too many, and review gets careless</p></div>
                </div>
                <p class="big" data-in="0" style="font-size:60px">It will not be 100% correct</p>`,
            cues: [
                { say: "Testing shows it will not be fully correct. Next, decide which way it should err." },
                { say: "Miss a case that needs action, and nobody may know while it develops." },
                { say: "Checking a harmless one costs time. With too many, review gets careless." }
            ]
        },
        {
            html: `
                <h2>Another example: 100 complaint letters, 10 urgent</h2>
                <table>
                    <tr><th style="width:40%">A person reads from</th><th>70 points</th><th>40 points</th></tr>
                    <tr data-in="1"><td>Urgent letters missed</td><td><span class="bad" data-hl="1+0.8">4</span></td><td>0</td></tr>
                    <tr data-in="2"><td>Extra routine reviews</td><td>2</td><td><span class="bad" data-hl="2+0.8">20</span></td></tr>
                    <tr data-in="3"><td>Accuracy</td><td>94%</td><td>80%</td></tr>
                </table>
                <p class="big" data-in="4" style="font-size:52px">Weigh cost and workload, not accuracy alone</p>
                <p data-in="5"><span class="chip">Missed</span> <span class="chip">Extra reviews</span> <span class="chip">Accuracy</span> <span class="chip">Sample size</span></p>`,
            cues: [
                { say: "Another example. Of 100 complaint letters, 10 are urgent. The system scores each one." },
                { say: "With a threshold of 70, four urgent letters are missed. At 40, none are." },
                { say: "But at 40, people read 20 extra routine letters." },
                { say: "Judged by accuracy, 70 actually scores higher." },
                { say: "The threshold is a program decision. Weigh the cost of a miss against staff time." },
                { say: "Report misses, extra reviews, accuracy and sample size together." }
            ]
        },
        {
            html: `
                <h2>Before another AI does the grading</h2>
                <ol class="steps">
                    <li data-in="1"><span>People grade 20 items; check that the two agree</span></li>
                    <li data-in="2"><span>Break criteria into yes/no questions<small>"Is the number hospitalized stated?" beats "quality 1 to 10"</small></span></li>
                    <li data-in="3"><span>Read what it has graded at regular intervals</span></li>
                </ol>
                <p data-in="0"><span class="chip red">Swayed by answer order and wording</span></p>`,
            cues: [
                { say: "With many items, another AI can grade. But it has biases." },
                { say: "So have people grade 20 items first, and see whether the results agree." },
                { say: "Yes or no questions are more reliable than a score from one to ten." },
                { say: "After that, keep reading what it has graded." }
            ]
        },
        {
            html: `
                <h2>When to retest</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="1"><h3>Model update</h3>Including automatic vendor updates</div>
                    <div class="panel" data-in="2"><h3>Shared instructions</h3>Even a one-sentence change</div>
                </div>
                <div class="cols stretch">
                    <div class="panel" data-in="3"><h3>Knowledge base</h3>A new guideline replaces the old</div>
                    <div class="panel" data-in="4"><h3>Incoming reports</h3>A new format or source</div>
                </div>
                <p class="big" data-in="0" style="font-size:56px">Testing is not a one-time step</p>`,
            cues: [
                { say: "Testing is not done once before launch." },
                { say: "Retest when the model is updated, including automatic vendor updates." },
                { say: "Retest when instructions change, even by one sentence." },
                { say: "Retest when documents in the knowledge base change." },
                { say: "The same applies when report formats or sources change." }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>Now it is your turn</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>Pick 8 of 15 past cases to test</span></li>
                    <li data-in="1"><span>Decide from what score a person looks</span></li>
                    <li data-in="2"><span>Answer four evaluation questions</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:60px">You decide which errors you can accept</p>
                <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. In real work, follow the original regulations and agency rules.</p>`,
            cues: [
                { say: "Now it is your turn. Pick 8 of 15 past cases, and try to expose its errors." },
                { say: "Then move the threshold, and decide from what score a person looks." },
                { say: "Last, answer four questions on evaluation." },
                { say: "Which errors are acceptable is your call, and you must be able to say why." }
            ],
            hold: 1.8
        }
    ]
};
