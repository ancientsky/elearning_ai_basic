window.VIDEO = {
    title: 'Intermediate Module 1: Scoping and baselines: first decide what is worth doing',
    head: 'Intermediate Module 1\u2003Week 1',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">Intermediate Module 1&emsp;Scoping and baselines</p>
                <h1>An eight-week pilot.<br>What do you decide first?</h1>
                ${weeks(1)}`,
            cues: [
                { say: 'You have used AI tools for a year. The chief wants that experience turned into a team workflow.' },
                { say: 'You have one IT contact, two case officers, and eight weeks.' },
                { say: 'Week one decides which topic to take on, and what counts as success.' }
            ]
        },
        {
            html: `
                <h2>From one output to sixty a week</h2>
                <div class="cols wide-right" style="align-items:center;gap:90px">
                    <div class="paper" data-in="0" style="height:430px"><span class="tag">Foundation course</span><p class="big" style="font-size:58px">Can this one<br>be used?</p></div>
                    <div>
                        <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:14px">
                            ${Array.from({ length: 60 }, (_, i) => `<i data-in="1+${(i * 0.02).toFixed(2)}" data-fx="fade" style="display:block;height:58px;background:var(--teal)"></i>`).join('')}
                        </div>
                        <p class="big" data-in="2" style="font-size:54px;margin-top:40px">Handled by different people, does it <span class="red">stay reliable</span>?</p>
                    </div>
                </div>`,
            cues: [
                { say: 'The Foundation course asked whether one piece of output can be used.' },
                { say: 'Now there are sixty a week, handled by different people.' },
                { say: 'The question becomes whether the method stays reliable.' }
            ]
        },
        {
            html: `
                <h2>The eight weeks</h2>
                <table>
                    <tr><th style="width:30%">When</th><th>What you do</th></tr>
                    <tr data-in="0"><td><b class="red">Week 1</b></td><td><b>Scoping and baselines</b></td></tr>
                    <tr data-in="1"><td>Weeks 2 to 3</td><td>Prepare data and instructions, run tests</td></tr>
                    <tr data-in="2"><td>Weeks 4 to 6</td><td>Connect the workflow, handle public services</td></tr>
                    <tr data-in="3"><td>Weeks 7 to 8</td><td>Monitor, decide whether to continue</td></tr>
                </table>`,
            cues: [
                { say: 'Of the eight weeks, week one does only two things: choose the topic and measure current work.' },
                { say: 'The next two weeks prepare data and instructions, then test them.' },
                { say: 'Then you connect it to the workflow, and deal with public services.' },
                { say: 'The last two weeks keep monitoring and decide whether to go on.' }
            ]
        },
        {
            html: `
                <h2>First decision: the topic</h2>
                <table>
                    <tr><th style="width:44%">Ask first</th><th>What to look at</th></tr>
                    <tr data-in="0+1.5"><td><b>How often is it done?</b></td><td>How many times the pilot will see it</td></tr>
                    <tr data-in="1"><td><b>Is there an answer to compare?</b></td><td>Whether old data and hand results survive</td></tr>
                    <tr data-in="2"><td><b>Who sees an error?</b></td><td>Whether the next person can check the original</td></tr>
                    <tr data-in="3"><td><b>Is there time to fix it?</b></td><td>Whether it has gone out when you find it</td></tr>
                </table>`,
            cues: [
                { say: 'With the wrong topic, later good work shows no benefit. First, look at how often it is done.' },
                { say: 'Then ask whether there is an answer to compare with, such as old data.' },
                { say: 'Ask whether anyone can tell when it is wrong.' },
                { say: 'Finally, ask whether there is still time to fix it.' }
            ]
        },
        {
            html: `
                <h2>Walking through one task</h2>
                <div class="cols wide-right" style="gap:70px">
                    <div class="paper" data-in="0"><span class="tag">Made-up example</span><p class="big" style="font-size:54px">Outreach session<br>returns</p><p class="muted" style="font-size:32px">From health centers, in varying formats</p></div>
                    <div style="display:grid;gap:30px">
                        <p data-in="1"><span class="chip">Frequency</span>　New returns every week</p>
                        <p data-in="2"><span class="chip">Answer</span>　Last year's returns and tables are kept</p>
                        <p data-in="3"><span class="chip">Visible</span>　An officer can check the original</p>
                        <p data-in="4"><span class="chip">In time</span>　Internal table, sent at month end</p>
                    </div>
                </div>`,
            cues: [
                { say: 'Take one example: outreach session returns sent in by health centers.' },
                { say: 'They arrive every week.' },
                { say: "Last year's returns and summary tables are still on file." },
                { say: 'If an entry is wrong, you can check it against the original.' },
                { say: 'And it goes out at month end, so there is time to correct it.' },
                { say: 'If any question has no answer, make up for it, or choose another topic.' }
            ]
        },
        {
            html: `
                <h2>Baseline: how long does it take now?</h2>
                <div class="cols" style="gap:80px;align-items:center">
                    <div style="display:grid;gap:30px">
                        <div class="say" data-in="0"><b>Colleague</b>About three hours, pretty much the same every week.</div>
                        <p class="big" data-in="1" style="font-size:58px">That is an impression.<br>A record must be made.</p>
                    </div>
                    <table>
                        <tr><th style="width:62%">One week, step by step</th><th>Minutes</th></tr>
                        <tr data-in="2"><td>Receive and open</td><td class="muted">　</td></tr>
                        <tr data-in="2+0.5"><td>Read and fill in</td><td class="muted">　</td></tr>
                        <tr data-in="2+1"><td>Phone for missing data</td><td class="muted">　</td></tr>
                        <tr data-in="2+1.5"><td>Check</td><td class="muted">　</td></tr>
                    </table>
                </div>`,
            cues: [
                { who: '同事', label: 'Colleague', say: 'About three hours, pretty much the same every week.' },
                { say: 'That is what people say. To know the real figure, you have to measure.' },
                { say: 'Ask those doing the work to log one week, from receiving to checking.' }
            ]
        },
        {
            html: `
                <h2>Make the log easy to fill in</h2>
                <div class="cols c3 stretch">
                    <div class="panel" data-in="0" style="min-height:360px"><p class="big" style="color:var(--teal)">15 sec</p><p>All it takes to log one item</p></div>
                    <div class="panel" data-in="1"><p class="big" style="color:var(--teal);font-size:48px">Waiting | Working</p><p>Record the two times separately</p></div>
                    <div class="panel" data-in="2"><p class="big" style="color:var(--teal);font-size:64px">Why so long</p><p>A column for what made it take longer</p></div>
                </div>
                <p data-in="3" class="big" style="font-size:52px">State on the form: data is only for assessing the workflow</p>`,
            cues: [
                { say: 'Keep the form simple, about fifteen seconds per item.' },
                { say: 'Record waiting time and hands-on time separately.' },
                { say: 'Add a column for why this one took unusually long.' },
                { say: 'And say the data is only for assessing the workflow, not for appraisal.' }
            ]
        },
        {
            html: `
                <h2>After one week, see how long each step is</h2>
                <p class="sub" data-in="0">Outreach session returns, made-up example, in minutes</p>
                <div style="display:grid;gap:34px">
                    <div class="meter" data-in="0+0.5"><span>Receive and open</span><div class="track"><div class="fill" style="--v:25"></div></div><b>40</b></div>
                    <div class="meter" data-in="1"><span>Read and fill in</span><div class="track"><div class="fill" style="--v:88"></div></div><b>140</b></div>
                    <div class="meter" data-in="2"><span>Phone for data</span><div class="track"><div class="fill red" style="--v:56"></div></div><b>90</b></div>
                    <div class="meter" data-in="0+1"><span>Check</span><div class="track"><div class="fill" style="--v:38"></div></div><b>60</b></div>
                </div>
                <p class="big" data-in="3" style="font-size:52px">Look at each step, then decide where AI goes</p>`,
            cues: [
                { say: 'After a week, add up the time for each step.' },
                { say: 'Here, reading and filling in took a hundred and forty minutes.' },
                { say: 'Phoning for missing information took ninety. A new tool still leaves someone to make those calls.' },
                { say: 'Only with each step clear can you see where AI helps.' }
            ]
        },
        {
            html: `
                <h2>How to write a stop condition</h2>
                <div class="paper" style="font-size:44px;line-height:1.8"><span class="tag">Outreach session returns: stop condition</span>
                    <p data-in="1"><b>Which error:</b> a session's return is <span data-hl="1+0.6">missing from the master table</span></p>
                    <p data-in="2"><b>How serious:</b> one is enough, if review also missed it</p>
                    <p data-in="3"><b>Who checks:</b> the reviewer, <span data-hl="3+0.6">counting items weekly</span></p>
                    <p data-in="4"><b>What to do:</b> pause that week, go back to manual</p>
                </div>`,
            cues: [
                { say: 'A pilot also needs a written condition for stopping. Write it before you start.' },
                { say: 'Say which error, such as a return missing from the master table.' },
                { say: 'Say how serious it has to be.' },
                { say: 'Name who checks, and how often.' },
                { say: 'Finally, say what to do when it happens.' },
                { say: 'With these lines, a colleague taking over also knows when to stop.' }
            ]
        },
        {
            html: `
                <h2>Success conditions need a checkable result too</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="0" style="min-height:330px"><h3>An aspiration</h3><p class="big" style="font-size:58px;margin-top:30px">"Improve compilation efficiency"</p><p class="muted" data-in="1">Read differently after eight weeks</p></div>
                    <div class="paper" data-in="2"><span class="tag">A checkable wording</span><p>Indicator: weekly manual time</p><p>Threshold: ＿＿ hours or less</p><p>Checked by: pilot lead, every Friday</p></div>
                </div>`,
            cues: [
                { say: 'Success conditions work the same way. If you only write improve efficiency,' },
                { say: 'everyone will read it differently after eight weeks.' },
                { say: 'Say which indicator, what level, who checks it, and when.' },
                { say: 'Then anyone with the records can tell whether it was met.' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>Now it is your turn</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>Eight proposals, twenty person-days: pick what to pilot</span></li>
                    <li data-in="1"><span>Judge five statements on baselines and conditions</span></li>
                    <li data-in="2"><span>Answer three scoping questions</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:66px">Then see what happens eight weeks later</p>
                <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. For real work, rely on the original regulations and agency rules.</p>`,
            cues: [
                { say: 'Now it is your turn. From eight proposals and twenty person-days, pick what to pilot.' },
                { say: 'Then judge some statements about baselines and conditions, and say how sure you are.' },
                { say: 'Last come three questions on scoping.' },
                { say: 'For each choice, you will see what follows from it.' }
            ],
            hold: 1.8
        }
    ]
};
