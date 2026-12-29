window.VIDEO = {
    title: 'Module 1: Understanding generative AI: capabilities, errors and limits',
    head: 'Module 1\u2003Oct 19 (Mon) afternoon',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">Module 1&emsp;Understanding generative AI</p>
                <h1>Where can a draft that reads<br>smoothly go wrong?</h1>
                ${days('10/19')}`,
            cues: [{ say: "It is your first afternoon on duty. You will get two items. Both involve AI, and neither can be taken as is." }]
        },
        {
            html: `
                <div class="cols wide-right" style="align-items:center">
                    <p class="huge red">17:20</p>
                    <div style="display:grid;gap:28px">
                        <div class="say" data-in="1"><b>Division Chief</b>The press release goes out at 17:30. AI has drafted it. Look it over and send.</div>
                        <p class="big" data-in="2" style="font-size:66px">What does "look it over" mean?</p>
                    </div>
                </div>`,
            cues: [
                { say: "At 5:20 p.m., your chief looks in from the corridor." },
                { who: '組長', label: 'Division Chief', say: 'The press release goes out at 5:30. AI has drafted it. Look it over and send it.' },
                { say: "So what exactly are you supposed to look at?" }
            ]
        },
        {
            html: `
                <h2>First update your picture of it</h2>
                <table>
                    <tr><th style="width:40%">Said in 2023</th><th>Now</th></tr>
                    <tr data-in="1"><td><span data-strike="1+0.6">Knows nothing recent</span></td><td>Usually searches the web; confirm it did this time</td></tr>
                    <tr data-in="2"><td><span data-strike="2+0.6">Cannot do arithmetic</span></td><td>Writes code to calculate; ask for it and check</td></tr>
                    <tr data-in="3"><td><span data-strike="3+0.6">Errors are obvious</span></td><td>Fewer errors, and they look more real</td></tr>
                </table>`,
            cues: [
                { say: "If your picture of AI dates from 2023, several things have changed." },
                { say: "It usually searches the web itself. What you must confirm is whether it did this time." },
                { say: "It can write code to calculate. Ask for the code, and you can check the result." },
                { say: "It also makes fewer errors. But the ones left are harder to sense." }
            ]
        },
        {
            html: `
                <h2>It picks the next word, not a looked-up fact</h2>
                <p class="big" style="font-size:60px">The incubation period of norovirus is about <br><span style="border-bottom:6px solid var(--red);padding:0 40px"><span data-in="2" data-fx="fade">24 to 48 hours</span></span></p>
                <div style="display:grid;gap:20px;max-width:1450px">
                    <div class="meter" data-in="1"><span>24 to 48 hours</span><div class="track"><div class="fill" data-in="1" style="--v:57"></div></div><b>57%</b></div>
                    <div class="meter" data-in="1+0.2"><span>12 to 48 hours</span><div class="track"><div class="fill" data-in="1+0.2" style="--v:32"></div></div><b>32%</b></div>
                    <div class="meter" data-in="1+0.4"><span>Other wordings</span><div class="track"><div class="fill" data-in="1+0.4" style="--v:11"></div></div><b>11%</b></div>
                </div>
                <p class="small muted">Probabilities are illustrative</p>`,
            cues: [
                { say: "To know where to look, first see how it produces words." },
                { say: "It writes a small piece at a time, based on what is most likely to come next." },
                { say: "For common questions, the likeliest wording is usually right. That is why it is useful." }
            ]
        },
        {
            html: `
                <h2>With no data, it still picks one</h2>
                <p class="big" style="font-size:68px">Qingyu County currently has <span style="border-bottom:6px solid var(--red);padding:0 40px"><span class="red" data-in="1" data-fx="fade">128</span></span> cases</p>
                <div class="cols">
                    <div class="panel" data-in="2"><h3>Guessing on an exam</h3>A right guess scores; a blank scores zero</div>
                    <div class="panel" data-in="3"><h3>What it learned</h3>Give an answer even when unsure</div>
                </div>`,
            cues: [
                { say: "What about a question it cannot possibly know?" },
                { say: "It still fills in a number, in the same tone as when it is right." },
                { say: "OpenAI research in 2025 found that models are scored like exam takers. A lucky guess scores. Saying I don't know scores zero." },
                { say: "So it learned to give an answer even when it is unsure." }
            ]
        },
        {
            cls: 'top',
            html: `
                <h2>Check: which line of the source says this?</h2>
                <div class="cols">
                    <div class="paper"><span class="tag">Material from the case officer</span>
                        <p>Health talk held on 9/12</p><p><span data-hl="2">120 signed up, 86 attended</span></p><p>Satisfaction survey not yet returned</p></div>
                    <div class="paper"><span class="tag ai">Outcome report written by AI</span>
                        <p>The talk was held on September 12,</p><p><span class="bad" data-hl="2+0.5">with 120 participants.</span></p><p><span class="bad" data-hl="3">The response was enthusiastic and satisfaction was high.</span></p></div>
                </div>
                <div class="cols">
                    <p data-in="2+0.8"><span class="chip red">Overstated</span>　Signing up is not attending</p>
                    <p data-in="3+0.5"><span class="chip red">No source</span>　The survey is not back</p>
                </div>`,
            cues: [
                { say: "Practice on a report about a health talk. The source is on the left, the AI report on the right." },
                { say: "Skip the question of whether it reads well. Ask which line of the source says this." },
                { say: "120 is the number who signed up. Only 86 attended." },
                { say: "High satisfaction is worse. The survey is not back yet, so that claim has no source at all." }
            ]
        },
        {
            html: `
                <h2>With ten minutes, check what can hurt first</h2>
                <p class="sub">Order by consequence, not by paragraph</p>
                <ol class="steps two" style="gap:40px">
                    <li data-in="1"><span>Names and blame<small>Who is the source, who is responsible</small></span></li>
                    <li data-in="2"><span>Instructions to the public<small>Disinfection, isolation days, when to seek care</small></span></li>
                    <li data-in="3"><span>Figures and their units<small>Numerator, denominator, cutoff time</small></span></li>
                    <li data-in="4"><span>Articles, numbers, literature<small>It counts once seen in the original system</small></span></li>
                </ol>`,
            cues: [
                { say: "When time is short, do not read straight through. First check what would hurt people if wrong." },
                { say: "First, sentences saying who is responsible." },
                { say: "Second, instructions the public is asked to follow." },
                { say: "Third, figures, with their units and cutoff times." },
                { say: "Fourth, legal articles, document numbers and literature. Leave tone and typos to the end." }
            ]
        },
        {
            html: `
                <h2>Without the name, still recognizable</h2>
                <div class="paper"><span class="tag">Interview record   Case 23</span><p><span data-strike="1">Chen Yi-an</span>, <span data-hl="2">a teacher at a junior high school</span>, <span class="bad" data-hl="3">led a team to the championship last week</span>. Vomiting since the early hours of 10/18.</p></div>
                <div class="cols c3" style="align-items:end">
                    <div data-in="1"><p class="huge" style="font-size:150px">63</p><p>symptomatic people</p></div>
                    <div data-in="2"><p class="huge" style="font-size:150px">8</p><p>+ "junior high teacher"</p></div>
                    <div data-in="3"><p class="huge red" style="font-size:150px">1</p><p>+ "led the winning team"</p></div>
                </div>
                <p class="big" data-in="4" style="font-size:54px">Personal data is not one field but a <span class="red">combination</span></p>`,
            cues: [
                { say: "The second item is an interview record. You want AI to help summarize it, but it contains personal data." },
                { say: "Is removing the name enough? There are 63 symptomatic people." },
                { say: "Add that the person teaches at a junior high school, and perhaps eight remain." },
                { say: "Add that they led a winning team last week, and any colleague knows who it is." },
                { say: "So count how many people still fit all the clues together, not one field at a time." }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>Now it is your turn</h2>
                <ol class="steps">
                    <li data-in="1"><span>Stop a press release due out in ten minutes</span></li>
                    <li data-in="2"><span>Prepare an interview record so AI can take it</span></li>
                </ol>
                <p class="big" data-in="3">Someone will phone about what you miss</p>
                <p class="end-note" data-in="3+0.6">Narration is AI-generated speech. For actual work, legal texts and agency rules govern.</p>`,
            cues: [
                { say: "Now it is your turn." },
                { say: "First, stop that press release. You will not be told how many problems it has." },
                { say: "Then handle the interview record. Remove too little and people are recognized. Remove too much and AI is no help." },
                { say: "Your judgments are kept. If you miss something, someone will phone about it later." }
            ],
            hold: 1.8
        }
    ]
};
