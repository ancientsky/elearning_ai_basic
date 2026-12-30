(() => {
    const cells = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
    const depth = (name, n, b, at) => `<div style="display:grid;grid-template-columns:300px 1fr;gap:30px;align-items:center" data-in="${at}"><h3>${name}</h3><div style="display:flex;gap:28px;align-items:center"><i style="display:block;height:76px;width:${n * 66}px;background:var(--teal)"></i><b>${n} person-day${n > 1 ? 's' : ''}</b><span class="muted" style="font-size:34px">${b}</span></div></div>`;
    const col = (head, items, at) => `<div class="panel" data-in="${at}" style="padding:30px 36px"><h3>${head}</h3>${items.map(x => `<p style="border-top:2px solid var(--line);padding:16px 0;margin-top:14px">${x}</p>`).join('')}</div>`;

    window.VIDEO = {
        title: 'Advanced Module 6: Agency-wide governance and decisions: put limited attention in the right place',
        head: 'Advanced Module 6\u2003Nov 15 to Nov 26',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">Advanced Module 6&emsp;Agency-wide governance and decisions</p>
                    <h1>Where should limited<br>attention go?</h1>
                    ${terms(6)}`,
                cues: [{ say: 'The last two weeks. You have dealt with one system, and now face ten. Review staff are limited, and a contract is up for renewal.' }]
            },
            {
                html: `
                    <h2>Agency-wide inventory: ten items reported</h2>
                    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:26px">
                        ${cells(10, i => `<div class="panel" data-in="0+${(0.3 + i * 0.12).toFixed(2)}" style="height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;position:relative"><h3>Item ${i + 1}</h3>${[2, 5, 8].includes(i) ? '<span class="chip red" data-in="1" data-fx="fade">Not known</span>' : ''}</div>`)}
                    </div>
                    <p class="big" data-in="2" style="font-size:60px">First thank those who wrote them down</p>`,
                cues: [
                    { say: 'In the first inventory, the divisions reported ten tools in use.' },
                    { say: 'The IT unit had not known about three of them.' },
                    { say: 'Thank the colleagues who wrote them down, or no one will next time.' }
                ]
            },
            {
                html: `
                    <h2>Depth of review changes the staff time greatly</h2>
                    <div style="display:grid;gap:40px">
                        ${depth('Register only', 1, 'Know it exists', '0+1.5')}${depth('Light review', 3, 'Read documents, set rules', '1+1.0')}${depth('Full review', 10, 'Test it', '1+2.0')}
                    </div>
                    <p class="big" data-in="2" style="font-size:60px">Full review of all ten: 100 person-days. <span class="red">You have 50.</span></p>`,
                cues: [
                    { say: 'After the inventory, decide how deeply to review each system.' },
                    { say: 'Registering takes one person-day, a light review three, and a full review ten.' },
                    { say: 'A full review of all ten would take 100 person-days. You have only 50.' },
                    { say: 'Yet merely registering them all amounts to not looking.' }
                ]
            },
            {
                html: `
                    <h2>Before setting the depth, ask</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:42%">Inventory column</th><th>Example: suggesting isolation days from traveler data</th></tr>
                        <tr data-in="0+0.8"><td><b>Who uses it</b></td><td>Quarantine case officer</td></tr>
                        <tr data-in="1"><td><b>Who is affected</b></td><td>The traveler</td></tr>
                        <tr data-in="2"><td><b>What it affects</b></td><td>Whether they can go out or work</td></tr>
                        <tr data-in="3"><td><b>Can they find out and object</b></td><td>Depends on whether they are told the basis and how to appeal</td></tr>
                    </table>`,
                cues: [
                    { say: 'Before setting the depth, ask a few things. First, who uses it?' },
                    { say: 'Then, who is affected? Often these are not the same people.' },
                    { say: "Does it affect anyone's rights, health or subsidies?" },
                    { say: 'When it is wrong, can that person find out and object?' }
                ]
            },
            {
                html: `
                    <h2>Similar technology, different depth</h2>
                    <table style="font-size:40px">
                        <tr><th style="width:42%">Use (example)</th><th>When wrong</th><th style="width:23%">Depth</th></tr>
                        <tr data-in="0+0.6"><td>Draft of a wastewater sampling roster</td><td>The officer sees it and fixes it</td><td><span class="chip">Register only</span></td></tr>
                        <tr data-in="1"><td>Sorting problem reports from quarantine hotels</td><td>Handled late, and guests do not know why</td><td><span class="chip">Light review</span></td></tr>
                        <tr data-in="2"><td>Suggesting isolation days for travelers</td><td>Affects movement and work</td><td><span class="chip red">Full review</span></td></tr>
                    </table>
                    <p data-in="3">The test is <span data-hl="3+0.4">where it is used and whom it affects</span></p>`,
                cues: [
                    { say: 'Three examples. With a draft roster, the officer can see errors, so registering is enough.' },
                    { say: 'Sorting reports decides who is handled first, so check how it is used.' },
                    { say: "Suggesting isolation days directly affects a person's movement and work. It needs a full review." },
                    { say: 'Judge the depth by where it is used and whom it affects, however new the technology.' }
                ]
            },
            {
                html: `
                    <h2>Laws and guidance</h2>
                    <div style="display:grid;gap:20px">
                        <style>.scene .paper.law { padding: 20px 36px; font-size: 34px; line-height: 1.55; } .paper.law .tag { margin-bottom: 4px; }</style>
                        <div class="paper law" data-in="0"><span class="tag">Artificial Intelligence Basic Act, Article 19&emsp;In force January 14, 2026</span><p>Government bodies using AI are to <span data-hl="1">assess the risks</span> and set <span data-hl="1+1.2">rules of use or internal control mechanisms</span></p></div>
                        <div class="paper law" data-in="2"><span class="tag">AI Risk Classification Framework&emsp;Ministry of Digital Affairs, version 1.0, July 2026</span><p>Inventory, identify, assess, respond. It does not label applications high or low</p></div>
                        <div class="paper law" data-in="3"><span class="tag">Guidelines on Protecting Workers’ Rights in Employers’ Use of AI&emsp;December 2026</span><p>Hiring, appraisal and other important decisions should ultimately be made by a person</p></div>
                    </div>`,
                cues: [
                    { say: 'The Artificial Intelligence Basic Act took effect in January 2026.' },
                    { say: 'Government bodies using AI are to assess risks and set rules of use or internal controls.' },
                    { say: 'The risk classification framework gives no ready labels. Each agency judges by its own use.' },
                    { say: 'The labor guidelines say decisions like hiring and appraisal should ultimately be made by a person.' }
                ]
            },
            {
                html: `
                    <h2>The contract: will it help on the day?</h2>
                    <div class="paper"><span class="tag">Quarantine hotel meal delivery contract (example)</span><p>The Contractor <span data-hl="1">may</span> adjust delivery times <span data-hl="1+0.3">as appropriate</span> and notify the Agency <span data-hl="2">where necessary</span>, with related costs <span data-hl="3">to be agreed</span>.</p></div>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="4"><h3>Who</h3><p>Which party, which contact</p></div>
                        <div class="panel" data-in="4+0.6"><h3>When</h3><p>How many days before, within how many hours</p></div>
                        <div class="panel" data-in="4+1.2"><h3>How to verify</h3><p>Which record shows it was done</p></div>
                    </div>`,
                cues: [
                    { say: 'A contract covers things no one reads about, until the day they are needed.' },
                    { say: 'When you see "may" and "as appropriate", stop.' },
                    { say: '"Where necessary": who decides that?' },
                    { say: '"To be agreed" means it has not been settled.' },
                    { say: 'Write it so anyone can tell who acts, when, and how to verify it.' }
                ]
            },
            {
                html: `
                    <h2>One system, one-page system card</h2>
                    <p class="sub" data-in="0">Managers and duty officers can both read it</p>
                    <div class="cols c3 stretch">
                        ${col('What it is', ['System and purpose', 'Who is affected', 'Its capabilities'], '1')}
                        ${col('How far, how to stop', ['Level of autonomy', 'How to stop it', 'Step-down conditions'], '2')}
                        ${col('Who looks after it', ['Outage fallback', 'How it is updated', 'Owner and deputy'], '3')}
                    </div>`,
                cues: [
                    { say: 'Write a one-page system card for each system you keep. Managers and duty officers should both understand it.' },
                    { say: 'First, what it does and who is affected when it is wrong.' },
                    { say: 'Next, how far it can go and how to stop it.' },
                    { say: 'Last, who looks after it, and who deputizes during leave.' }
                ]
            },
            {
                html: `
                    <h2>What you hold after twelve weeks</h2>
                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:stretch">
                        ${[['Architecture and authority tables', 'What it may do alone', '0+0.6'], ['Context and memory list', 'What it sees and remembers', '0+1.2'], ['Code test data', 'Are the sums right', '0+1.8'], ['Test questions and red team records', 'Where it goes wrong', '1'], ['Response card and alert settings', 'How to stop, when to call', '1+0.6'], ['Inventory and system cards', 'What we run, who looks after it', '1+1.2']].map(([a, b, at]) => `<div class="panel" data-in="${at}" style="padding:14px 26px"><h3>${a}</h3><p style="margin-top:4px">${b}</p></div>`).join('')}
                    </div>
                    <p class="big" data-in="2" style="font-size:48px;margin:0">Models change. These documents stay.</p>`,
                cues: [
                    { say: 'Over the past ten weeks, you built authority tables, a memory list and test data for the code.' },
                    { say: 'Also test questions and a response card, and now an inventory and system cards.' },
                    { say: 'Models and vendors will change, but these documents carry over. When asked why it can go live, answer with them.' }
                ]
            },
            {
                html: `
                    <h2>The last five days before go-live</h2>
                    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:22px">
                        ${['11/22', '11/23', '11/24', '11/25', '11/26'].map((d, i) => `<div class="panel" data-in="0+${(0.3 + i * 0.25).toFixed(2)}" style="text-align:center;padding:30px 10px;${i === 4 ? 'background:var(--mist)' : ''}"><h3>${d}</h3><p>${i === 4 ? 'Go-live review' : 'One decision'}</p></div>`).join('')}
                    </div>
                    <div style="display:grid;gap:26px">
                        <div class="meter" data-in="1"><span>Public and data safety</span><div class="track"><div class="fill" style="--v:60"></div></div><b></b></div>
                        <div class="meter" data-in="1+0.5"><span>Trust of all parties</span><div class="track"><div class="fill" style="--v:55"></div></div><b></b></div>
                        <div class="meter" data-in="1+1.0"><span>Capacity to sustain it</span><div class="track"><div class="fill" style="--v:50"></div></div><b></b></div>
                    </div>
                    <p data-in="2">Friday: advise on round-the-clock running from December 1</p>`,
                cues: [
                    { say: 'Five days remain before go-live, and each day brings something to your door.' },
                    { say: 'Each decision affects safety, trust and the capacity to sustain the work.' },
                    { say: 'On Friday, you advise the Deputy Director-General. Can Signal Desk run around the clock in flu season? What is your evidence?' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>Now it is your turn</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>Allocate 50 person-days and review six clauses</span></li>
                        <li data-in="1"><span>Write a system card for your own system</span></li>
                        <li data-in="2"><span>Work through the last five days and advise</span></li>
                        <li data-in="3"><span>Final assessment</span></li>
                    </ol>
                    <p class="end-note" data-in="3+0.8">Narration is AI-generated speech. In practice, follow the legal text and agency rules.</p>`,
                cues: [
                    { say: 'Now it is your turn. First allocate the review staff, then review the contract.' },
                    { say: 'Then pick a system your unit uses or plans to use, and write its card.' },
                    { say: 'Work through the last five days and give your advice.' },
                    { say: 'The final assessment comes last.' }
                ],
                hold: 1.8
            }
        ]
    };
})();
