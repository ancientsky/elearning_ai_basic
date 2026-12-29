window.VIDEO = {
    title: 'Module 0: Before you start: taking over',
    head: 'Module 0\u2003Oct 19 (Mon) morning',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">Module 0&emsp;Before you start: taking over</p>
                <h1>08:30. You have just taken over.<br>The phone is ringing.</h1>
                ${days('10/19')}`,
            cues: [{ say: "Monday, 8:30 a.m. You have just taken over, and the phone rings." }]
        },
        {
            html: `
                <div class="cols wide-right" style="align-items:center">
                    <div>
                        <p class="huge red" data-in="0" data-count="47">47</p>
                        <p class="big" style="font-size:44px;margin-top:22px" data-in="0+0.3">vomiting or diarrhea</p>
                        <p class="muted" data-in="1">812 participants, 10/17 to 10/18</p>
                    </div>
                    <div style="display:grid;gap:30px">
                        <div class="say" data-in="0" data-fx="fade"><b>Qingyu County Public Health Bureau</b>After the sports games, 47 people already have vomiting or diarrhea this morning.</div>
                        <div class="cols">
                            <div class="panel" data-in="2"><h3>Cause</h3><span class="red">Not yet known</span></div>
                            <div class="panel" data-in="2+0.6"><h3>Lab results</h3><span class="red">None yet</span></div>
                        </div>
                    </div>
                </div>`,
            cues: [
                { who: '來電', label: 'Caller', say: 'This is the Qingyu County Public Health Bureau. After the sports games, 47 people are vomiting or have diarrhea.' },
                { say: "The weekend's Joint Sports Games had 812 participants." },
                { say: "The cause is unknown, and there are no lab results. You are on duty for the next five days." }
            ]
        },
        {
            html: `
                <h2>The course is these five days</h2>
                <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:20px">
                    ${[['10/19', 'Mon', 'A press release due in ten minutes', '1'], ['10/20', 'Tue', '23 schools waiting for a notice', '1+1.4'], ['10/21', 'Wed', 'A meeting transcript with no conclusion', '1+2.8'], ['10/22', 'Thu', 'An epidemic curve that seems to be falling', '2'], ['10/23', 'Fri', 'AI that sends mail on its own', '2+1.6']].map(([d, w, t, at]) => `
                    <div><p style="background:var(--teal);color:#fff;padding:12px 24px;font-size:34px;font-weight:700">${d} (${w})</p>
                        <div class="panel" style="padding:34px 24px;height:300px;font-size:36px" data-in="${at}">${t}</div></div>`).join('')}
                </div>
                <p class="big" style="font-size:54px" data-in="3">Miss an error today and someone will phone later</p>`,
            cues: [
                { say: "This course does not start with theory. The whole course is a five-day exercise." },
                { say: "You will meet an urgent press release, schools waiting for notice, and a meeting with no conclusion." },
                { say: "There is also a curve that seems to be falling, and an AI that sends mail on its own." },
                { say: "Earlier decisions stay with you. Miss an error today, and someone will phone about it later." }
            ]
        },
        {
            html: `
                <div class="say" style="max-width:1150px" data-in="0" data-fx="fade"><b>Colleague</b>AI can write all of these. Why not just use what it writes?</div>
                <div style="display:grid;grid-template-columns:1fr 60px 1fr 60px 1fr 60px 1fr;align-items:center;gap:12px;margin-top:26px">
                    ${[['You', 'Brief clearly', '2', 1], ['AI', 'First draft', '1', 0], ['You', 'Check sources', '2+0.8', 1], ['You', 'Revise and send', '2+1.6', 1]].map(([w, t, at, me], i) => `${i ? `<span class="big muted" style="font-size:54px;text-align:center" data-in="${i === 1 ? '2' : at}" data-fx="fade">→</span>` : ''}
                    <div data-in="${at}" style="padding:34px 32px;${me ? 'background:var(--teal);color:#fff' : 'background:var(--red-bg)'}"><p style="font-size:34px">${w}</p><p style="font-size:46px;font-weight:700;line-height:1.3">${t}</p></div>`).join('')}
                </div>
                <p class="big" style="font-size:60px;margin-top:26px" data-in="3">You sign it, and you take the calls</p>`,
            cues: [
                { who: '同事', label: 'Colleague', say: 'AI can write all of these. Why not just use what it writes?' },
                { say: "It can write them, and fast. But what it gives you is a first draft." },
                { say: "Before it, you brief clearly. After it, you check sources, revise, and then send." },
                { say: "Because you are the one who signs it and takes the calls." }
            ]
        },
        {
            html: `
                <h2>What to watch in a first draft: tone</h2>
                <div class="cols">
                    <div class="paper" data-in="0" data-fx="fade"><span class="tag">A colleague's handover note</span>
                        <p>Projector broken, repair requested</p><p>Vendor will <span data-hl="1">"try" to come Tuesday</span></p><p><span data-hl="2">Room B not asked about yet</span></p></div>
                    <div class="paper" data-in="0+0.5" data-fx="fade"><span class="tag ai">Handover items drafted by AI</span>
                        <p>The projector repair has been completed.</p><p>The vendor <span class="bad" data-hl="1+1.2">will repair it on site Tuesday.</span></p><p>The meeting <span class="bad" data-hl="2+1.6">will move to Room B.</span></p></div>
                </div>
                <div class="cols">
                    <p data-in="1+1.6"><span class="chip red">Firmer tone</span>　"Try" is gone</p>
                    <p data-in="2+2"><span class="chip red">Added on its own</span>　No one decided this</p>
                </div>`,
            cues: [
                { say: "Here is a small example. On the left is a colleague's note. On the right, AI tidied it up." },
                { say: "The note says the vendor will try to come Tuesday. The AI says the vendor will come." },
                { say: "Nobody has asked about Room B, yet it has already moved your meeting there." },
                { say: "Both sentences read well and sound sure. Sounding sure does not mean there is a basis." }
            ]
        },
        {
            html: `
                <h2>Say 70% sure, be right 70% of the time</h2>
                <div class="cols wide-right" style="align-items:center;margin-top:20px">
                    <div data-in="0"><p class="muted">Weather forecast</p><p class="huge" style="font-size:170px;color:var(--teal)">70%</p><p>chance of rain</p></div>
                    <div>
                        <p data-in="1">Ten days forecast at 70%</p>
                        <div style="display:grid;grid-template-columns:repeat(5,150px);gap:18px;margin-top:22px">
                            ${[1, 1, 0, 1, 1, 1, 0, 1, 0, 1].map((r, i) => `<div data-in="1+${(0.5 + i * 0.16).toFixed(2)}" data-fx="fade" style="height:130px;display:grid;place-items:center;font-size:44px;font-weight:700;${r ? 'background:var(--teal);color:#fff' : 'background:var(--panel);color:var(--muted)'}">${r ? 'Rain' : 'Dry'}</div>`).join('')}
                        </div>
                        <p class="big" style="font-size:52px;margin-top:30px" data-in="1+2.4">It rained on 7: that is accurate</p>
                    </div>
                </div>`,
            cues: [
                { say: "AI always sounds sure. So what gets checked depends on how well you judge your own confidence." },
                { say: "Forecasters practice this daily. When they say 70% chance of rain, over time it rains on 70% of those days." }
            ]
        },
        {
            html: `
                <h2>How far apart are confidence and accuracy?</h2>
                <div style="display:grid;gap:26px;max-width:1680px">
                    <h3 data-in="0" data-fx="fade">Colleague A</h3>
                    <div class="meter" data-in="0+0.3"><span>Avg. confidence</span><div class="track"><div class="fill" data-in="0+0.5" style="--v:90"></div></div><b>90%</b></div>
                    <div class="meter" data-in="1"><span>Actually correct</span><div class="track"><div class="fill red" data-in="1+0.2" style="--v:60"></div></div><b class="red">60%</b></div>
                    <h3 data-in="3" style="margin-top:14px">Colleague B</h3>
                    <div class="meter" data-in="3"><span>Avg. confidence</span><div class="track"><div class="fill" data-in="3+0.2" style="--v:70"></div></div><b>70%</b></div>
                    <div class="meter" data-in="3+0.6"><span>Actually correct</span><div class="track"><div class="fill ok" data-in="3+0.8" style="--v:70"></div></div><b class="ok">70%</b></div>
                </div>
                <p class="small muted">Invented figures to illustrate the gap</p>`,
            cues: [
                { say: "Now take ourselves. This colleague says he is 90% sure on every question." },
                { say: "He gets only 60% right." },
                { say: "The bigger trouble with the wrong 40% is that he sees no need to check." },
                { say: "Another says 70% and is right 70% of the time. She knows what to check." }
            ]
        },
        {
            html: `
                <h2>How it runs and how to finish</h2>
                <div class="cols c3">
                    <div data-in="0+0.3"><p class="huge" style="font-size:150px;color:var(--teal)">3<span style="font-size:54px;letter-spacing:0">　hours</span></p><p>About in all, in several sittings</p></div>
                    <div data-in="1"><p class="huge" style="font-size:150px;color:var(--teal)">6<span style="font-size:54px;letter-spacing:0">　modules</span></p><p>Module 0 to Module 5</p></div>
                    <div data-in="1+1.4"><p class="huge red" style="font-size:150px">80%</p><p>Pass mark, final assessment</p></div>
                </div>
                <div class="cols" style="margin-top:20px">
                    <div class="panel" data-in="2"><h3>Wrong choices are fine</h3>Every exercise can be rerun</div>
                    <div class="panel" data-in="3"><h3>Answers stay private</h3>Records are kept only in your browser</div>
                </div>`,
            cues: [
                { say: "The course takes about three hours, and you can split it into several sittings." },
                { say: "Complete all six modules and score 80% on the final assessment to get a certificate." },
                { say: "You can rerun any exercise, try another approach, and see how the consequences differ." },
                { say: "Records stay in your browser. No one else sees what you chose." }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>Now it is your turn</h2>
                <ol class="steps">
                    <li data-in="0"><span>Five tasks from the chief: pick a type of tool for each</span></li>
                    <li data-in="1"><span>Eight questions: record your confidence for each</span></li>
                </ol>
                <p class="big" data-in="2">Look at the gap before the score</p>
                <p class="end-note" data-in="2+0.6">Narration is AI-generated speech. For actual work, legal texts and agency rules govern.</p>`,
            cues: [
                { say: "Now it is your turn. Choose tools for five tasks, and consider whether any should use none." },
                { say: "Then answer eight questions. For each one, state how sure you are." },
                { say: "Look at the gap before the score. This afternoon, your first press release arrives." }
            ],
            hold: 1.8
        }
    ]
};
