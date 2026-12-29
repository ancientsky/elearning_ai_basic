// Show counts before and after late reports: day 5 counts sit at their original height, then change to the new totals
const lateEpi = (() => {
    const before = [[12, 39], [5, 39], [2, 78]];
    return epi(['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'], [3, 14, 12, 5, 2], { at: 0, late: [0, 0, 1, 6, 7], lateAt: 2 })
        .replace(/<span class="n" data-in[^>]*>\d+<\/span>/g, now => {
            const [v, y] = before.shift();
            return `<span class="n" style="display:grid;justify-items:center"><span style="grid-area:1/1;transform:translateY(${y}px)" data-out="2">${v}</span>${now.replace('<span', '<span style="grid-area:1/1"')}</span>`;
        });
})();

window.VIDEO = {
    title: 'Module 4   Data and evidence: recalculate, interpret, verify',
    head: 'Module 4   10/22 (Thu)',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">Module 4   Data and evidence</p>
                <h1>You report tomorrow.<br>Which figure will you vouch for?</h1>
                ${days('10/22')}`,
            cues: [
                { say: 'Tomorrow you brief the Deputy Director-General. AI has prepared the formulas, the chart and the references.' },
                { say: 'They all look complete. But when someone asks, you are the one who answers.' }
            ]
        },
        {
            html: `
                <h2>No error message, yet a session can go missing</h2>
                <div class="cols" style="gap:90px;align-items:center">
                    <table>
                        <tr><th style="width:56%">Health talk</th><th>Attendance</th></tr>
                        <tr><td>Session 1</td><td>40</td></tr>
                        <tr><td>Session 2</td><td><span class="bad" data-hl="2">about 30</span></td></tr>
                        <tr><td>Session 3</td><td>25</td></tr>
                        <tr><td>Session 4</td><td><span class="bad" data-hl="3" style="display:inline-block;width:150px;height:44px;vertical-align:middle"></span></td></tr>
                        <tr style="font-weight:700"><td>Total</td><td><span data-in="1" data-count="65">65</span></td></tr>
                    </table>
                    <div style="display:grid;gap:30px">
                        <div class="say" data-in="1"><b>Colleague</b>Pasted it in and got a number: 65. No errors.</div>
                        <p data-in="2+0.8"><span class="chip red">Text</span>   The session is skipped</p>
                        <p data-in="3+0.5"><span class="chip red">Blank</span>   Not reported, no warning</p>
                        <p class="big" data-in="4" style="font-size:58px">Running is not being right</p>
                    </div>
                </div>`,
            cues: [
                { say: 'First, formulas. A colleague asked AI to total the attendance at four health talks.' },
                { who: '同事', label: 'Colleague', say: 'I pasted it in and got a number, 65. No errors.' },
                { say: 'But session two says about 30. That is text, and the sum simply skips it.' },
                { say: 'Session four is blank, and there is no warning either.' },
                { say: 'A formula that runs is not necessarily right.' }
            ]
        },
        {
            html: `
                <h2>Clean data hides problems, so test with bad data</h2>
                <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:24px">
                    ${[['Blank', '&nbsp;', '1'], ['Text', 'about 30', '1+0.7'], ['Zero', '0', '1+1.4'], ['Too many cases', '9 ÷ 7', '2'], ['Duplicate row', 'Session 3<br>Session 3', '2+1.2']].map(([n, v, a]) => `
                    <div data-in="${a}"><div style="border:3px solid var(--line);height:230px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${n === 'Duplicate row' || n === 'Text' ? 44 : 62}px;line-height:1.4;font-weight:700">${v}</div><p style="margin-top:16px;text-align:center">${n}</p></div>`).join('')}
                </div>
                <div class="cols stretch">
                    <div class="panel" data-in="3"><h3>Before you paste</h3>Write down what each row should show</div>
                    <div class="panel" data-in="4"><h3>After you paste</h3>Can you spot the problem row?</div>
                </div>
                <p class="small muted" data-in="0" data-out="1" style="position:absolute;left:120px;top:310px;font-size:52px">On clean data, every formula passes</p>`,
            cues: [
                { say: 'Test with clean data, and every formula passes.' },
                { say: 'So plant a blank cell, a text cell and a zero on purpose.' },
                { say: 'Add a row with more cases than people, and a duplicate row.' },
                { say: 'Write down what each row should show first. Then paste it in and compare.' },
                { say: 'When you compare, ask yourself: can I spot the problem row?' }
            ]
        },
        {
            html: `
                <h2>Second: an epidemic curve by onset date</h2>
                <div class="cols" style="grid-template-columns:1.35fr 1fr;align-items:center;gap:60px">
                    ${epi(['10/17', '10/18', '10/19', '10/20', '10/21', '10/22'], [4, 31, 28, 12, 4, 2], { at: 0 })}
                    <div style="display:grid;gap:34px">
                        <p data-in="1">Data to 10/22: <b>81</b> cases</p>
                        <div class="say" data-in="2"><b>Division Chief</b>The curve has dropped. Can the slides say the outbreak is subsiding?</div>
                        <p class="big" data-in="3" style="font-size:52px">First ask: how did<br>these numbers<br>reach the chart?</p>
                    </div>
                </div>`,
            cues: [
                { say: 'Second is the epidemic curve of this Qingyu County event.' },
                { say: 'It counts by onset date. With data through today, there are 81 cases.' },
                { who: '組長', label: 'Division Chief', say: 'The curve has dropped. Can tomorrow’s slides say the outbreak is subsiding?' },
                { say: 'Do not answer yet. First ask how these numbers reached the chart.' }
            ]
        },
        {
            html: `
                <h2>Three days from onset to showing on the chart</h2>
                <p class="sub" data-in="0">Songgang Township after-school diarrhea outbreak: one teacher</p>
                <div style="position:relative;display:grid;grid-template-columns:repeat(4,1fr);margin-top:10px">
                    <div style="position:absolute;left:0;right:0;top:91px;height:6px;background:var(--line)"></div>
                    <div data-in="0+2.6" data-fx="none" style="position:absolute;left:0;top:91px;height:6px;width:75%;background:var(--red);transform:scaleX(var(--p,0));transform-origin:left"></div>
                    ${[['Day 4', 'Diarrhea starts', '0+2.6', 1], ['Day 5', 'Rests at home', '1', 0], ['Day 6', 'Goes to a clinic', '1+1.6', 0], ['Day 7', 'Reported, listed', '2', 1]].map(([d, t, a, r]) => `
                    <div data-in="${a}" data-fx="fade" style="position:relative"><p style="font-size:46px;font-weight:700;line-height:64px">${d}</p><div style="width:34px;height:34px;margin:13px 0 24px;background:var(--${r ? 'red' : 'teal'})"></div><p>${t}</p></div>`).join('')}
                </div>
                <div class="panel" data-in="3" style="margin-top:20px;display:grid;grid-template-columns:auto 1fr;gap:60px;align-items:center"><p class="big" style="font-size:58px">Day 5 chart: <span class="red">she is missing</span></p><p data-in="4">She is already ill, just not counted yet</p></div>`,
            cues: [
                { say: 'Now a smaller event. A teacher at an after-school program developed diarrhea on the evening of day four.' },
                { say: 'She rested at home first, and did not see a doctor until day six.' },
                { say: 'By the time the clinic reported it and she was listed, it was day seven.' },
                { say: 'So the chart drawn on day five does not include her.' },
                { say: 'She was ill long before. She just had not been counted.' }
            ]
        },
        {
            html: `
                <h2>The same chart, on day 5 and a week later</h2>
                <div class="cols" style="grid-template-columns:1.6fr 1fr;align-items:center;gap:70px">
                    <div style="zoom:1.3">${lateEpi}</div>
                    <div style="display:grid;gap:30px">
                        <p data-in="0+1"><span class="chip">Known on day 5</span></p>
                        <p data-in="2"><span class="chip red">Added later</span></p>
                        <p class="big" data-in="3">2 <span class="muted">→</span> <span class="red">9 cases</span></p>
                        <p data-in="4">The rightmost bars<br>are incomplete data</p>
                    </div>
                </div>`,
            cues: [
                { say: 'This is the after-school chart on day five. It falls from 14 cases to 2.' },
                { say: 'It looks as if it is nearly over.' },
                { say: 'A week later, late reports come in. Everything in red was added afterward.' },
                { say: 'Day five goes from 2 cases to 9.' },
                { say: 'The right edge is where data are incomplete. AI only sees the bars getting shorter.' }
            ]
        },
        {
            html: `
                <h2>Tell it four things before it writes a caption</h2>
                <div class="paper" style="font-size:40px;line-height:1.7"><span class="tag">Brief for AI   After-school outbreak</span>
                    <p data-in="0">Describe this chart in 60 words or fewer.</p>
                    <p data-in="1"><b>[Date]</b> Counted by <span data-hl="1+0.6">onset date</span>, not report date</p>
                    <p data-in="2"><b>[Cut-off]</b> Day 5 18:00; reports <span data-hl="2+0.8">lag about 3 days</span></p>
                    <p data-in="3"><b>[Rules]</b> From day 3, absent pupils are <span data-hl="3+0.8">actively asked</span> about symptoms</p>
                    <p data-in="4"><b>[Do not write]</b> <span data-hl="4+0.6">causes, effectiveness, forecasts</span></p>
                </div>`,
            cues: [
                { say: 'AI cannot see this background in the chart. You have to tell it first.' },
                { say: 'First, which date is counted. Onset date and report date give two different charts.' },
                { say: 'Second, when the data end, and how many days reporting usually lags.' },
                { say: 'Third, whether rules changed. Once you start asking actively, more cases appear.' },
                { say: 'Fourth, tell it not to infer causes or effectiveness, and not to forecast.' }
            ]
        },
        {
            cls: 'top',
            html: `
                <h2>Third: the paper can be found. Then what?</h2>
                <div class="cols stretch">
                    <div class="paper" style="font-size:40px;line-height:1.6"><span class="tag ai">Background note by AI</span>
                        <p>Handwashing posters<br><span class="bad" data-hl="2">raise handwashing by 45%</span><br>among pupils.</p><p class="muted" style="font-size:32px">Shen Yu-An et al. (2022), "Short-term effects of school handwashing posters"</p></div>
                    <div class="paper" data-in="1" style="font-size:40px;line-height:1.6"><span class="tag">Source passage</span>
                        <p>Two weeks after posters,<br>handwashing <span data-hl="1+1">rose from 40% to 45%</span>.</p><p><span data-hl="3">Week eight: back to 40%.</span></p></div>
                </div>
                <div class="cols">
                    <p data-in="2+0.6"><span class="chip red">Meaning of the number</span>   A gain of 5 points</p>
                    <p data-in="3+0.6"><span class="chip red">Conditions</span>   The effect did not last</p>
                </div>
                <p class="small muted">Fictional teaching reference</p>`,
            cues: [
                { say: 'Third, references. This one has authors and a year, and the article really can be found.' },
                { say: 'But the source text says handwashing rose from 40 to 45 percent.' },
                { say: 'That is a gain of only five points. The draft says it rose by 45 percent.' },
                { say: 'By week eight it was back where it started. The draft left that out.' }
            ]
        },
        {
            html: `
                <h2>Each citation passes three checks</h2>
                <div style="display:grid;grid-template-columns:1fr 60px 1fr 60px 1fr;align-items:center;gap:16px">
                    ${[['Exists', 'Is there such a paper?', 'Search the title or DOI in PubMed or the journal site', 0, '0+0.6'], ['Supports', 'Does the source say so?', 'Find the passage; check population, figure and conditions', 1, '2'], ['Still valid', 'Does it still hold?', 'Check retractions and corrections, and that a guideline is current', 2, '3']].map(([a, b, c, i, at]) => `${i ? `<svg data-in="${at}" data-fx="fade" viewBox="0 0 60 60" width="60" height="60"><path d="M6 30h42M32 12l18 18-18 18" fill="none" stroke="#c93f17" stroke-width="6"/></svg>` : ''}
                    <div class="panel" data-in="${at}" style="height:460px"><p class="big" style="color:var(--teal);font-size:64px">${a}</p><p style="font-weight:700">${b}</p><p style="font-size:34px;margin-top:22px" data-in="${i ? at + '+1' : '1'}">${c}</p></div>`).join('')}
                </div>
                <p data-in="4" class="big" style="font-size:52px">Finding it only passes <span class="red">the first check</span></p>`,
            cues: [
                { say: 'So every citation has to pass three checks.' },
                { say: 'First, does it exist? Search for the title yourself. Do not rely on the link text.' },
                { say: 'Second, does it support the claim? Find the passage and confirm what it really says.' },
                { say: 'Last, is it still valid? Look for retractions and corrections, and check the guideline is current.' },
                { say: 'Many people stop once they find the article. That only passes the first check.' }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>Now it is your turn</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>Test three formulas with bad data</span></li>
                    <li data-in="1"><span>Vet a caption for an epidemic curve</span></li>
                    <li data-in="2"><span>Check five citations and decide whether to use them</span></li>
                </ol>
                <p class="big" data-in="3" style="font-size:64px">Each check takes time. What do you check first?</p>
                <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. In real work, follow the original regulations and agency rules.</p>`,
            cues: [
                { say: 'Now it is your turn. First, test three formulas written by AI with bad data.' },
                { say: 'Then judge its caption for the curve. Can it go into the slides?' },
                { say: 'Last, five citations. Every one of them looks real.' },
                { say: 'Each check takes time. What to check, and how much, is up to you.' }
            ],
            hold: 1.8
        }
    ]
};
