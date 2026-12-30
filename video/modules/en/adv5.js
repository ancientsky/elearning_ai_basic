(() => {
    const stage = (name, when, who, go, back, at) => `<tr data-in="${at}"><td><b>${name}</b><br><span class="muted" style="font-size:27px">${when}</span></td><td>${who}</td><td>${go}</td><td class="red">${back}</td></tr>`;
    const sw = (name, on, at) => `<div class="panel" data-in="${at}" style="padding:38px 40px;text-align:center"><h3>${name}</h3><div style="margin:28px auto 18px;width:190px;height:84px;border-radius:42px;background:${on ? 'var(--teal)' : '#b9c4c8'};position:relative"><i style="position:absolute;top:10px;${on ? 'right' : 'left'}:10px;width:64px;height:64px;border-radius:32px;background:#fff"></i></div><p>${on ? 'Running' : 'Turned off alone'}</p></div>`;
    const cells = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

    window.VIDEO = {
        title: 'Advanced Module 5: Launch and incident response: keep control when things go wrong',
        head: 'Advanced Module 5\u2003Nov 1 to Nov 12',
        scenes: [
            {
                cls: 'dark',
                html: `
                    <p class="sub">Advanced Module 5&emsp;Launch and incident response</p>
                    <h1>The system goes on duty.<br>Can you keep control?</h1>
                    ${terms(5)}`,
                cues: [{ say: "Signal Desk is going on duty. In these two weeks, something will really go wrong. You deal with it, and make sure it cannot happen the same way again." }]
            },
            {
                html: `
                    <h2>What a test environment never shows you</h2>
                    <div class="cols stretch">
                        <div class="paper" data-in="0"><span class="tag">Test environment</span><p>Data format is fixed</p><p>If it fails, run it again</p><p>No one is waiting</p></div>
                        <div class="paper"><span class="tag ai">Live operation</span><p data-in="1">A source <span data-hl="1+0.6">changes format overnight</span></p><p data-in="2">Someone phones at <span data-hl="2+0.6">07:50</span> to chase you</p><p data-in="3">Sent emails cannot be taken back</p></div>
                    </div>
                    <p class="big" data-in="4" style="font-size:64px">A launch is a gradual letting go</p>`,
                cues: [
                    { say: 'In testing, the data is tidy. If something fails, you just run it again.' },
                    { say: 'In live operation, a data format may change in the middle of the night.' },
                    { say: 'At 7:50 in the morning, someone phones to chase you.' },
                    { say: 'And an email that has gone out cannot be taken back.' },
                    { say: 'So you launch in stages, letting go one step at a time.' }
                ]
            },
            {
                html: `
                    <h2>Three stages, each with a way back</h2>
                    <style>.scene table td { padding-top: 16px; padding-bottom: 16px; }</style>
                    <table style="font-size:32px">
                        <tr><th style="width:19%">Stage</th><th style="width:22%">Who sees it</th><th style="width:31%">To move on</th><th>Step back</th></tr>
                        ${stage('Parallel run', '9/20 to 10/29', 'Only the system owner', 'No important signal missed for 10 days in a row', 'Any one missed', '1')}
                        ${stage('Limited release', '11/1 to 11/26', 'Duty officers and the chief', '95% on time, 0 messages sent in error', 'Any unapproved external action', '2')}
                        ${stage('Full release', 'From 12/1, subject to review', 'Agency-wide morning meeting', 'Reviewed again every quarter', '3 wrong of 10 spot-checked: step down that day', '3')}
                    </table>
                    <p data-in="4">Conditions for forward and back are <span data-hl="4+0.5">written before you start</span></p>`,
                cues: [
                    { say: 'Signal Desk goes in three steps, with more people seeing its output at each one.' },
                    { say: 'First, a parallel run. Only you see the output, and the manual brief continues.' },
                    { say: 'Then a limited release. People still send anything that goes outside.' },
                    { say: 'Full release comes last, and this step needs a review.' },
                    { say: 'For every step, write the conditions for moving on and stepping back before you start.' }
                ]
            },
            {
                html: `
                    <h2>Agree first on what "normal" means</h2>
                    <p class="sub" data-in="0">In every 20 working days, the brief is ready by 08:00 on at least 19</p>
                    <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:22px">
                        ${cells(20, i => `<div data-in="1+${(i * 0.07).toFixed(2)}" data-fx="fade" style="height:120px;background:${i === 13 ? 'var(--red)' : 'var(--teal)'};color:#fff;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700">${i === 13 ? 'Late' : i + 1}</div>`)}
                    </div>
                    <div class="cols">
                        <div class="say" data-in="2"><b>The one day of leeway</b>For updates and drills</div>
                        <div class="say" data-in="3"><b>Leeway used up</b>Stop changes, restore stability</div>
                    </div>`,
                cues: [
                    { say: 'Agree on what normal means. Write targets your colleagues care about, such as when the brief is ready.' },
                    { say: 'Out of twenty working days, at least nineteen are on time.' },
                    { say: 'The one day of leeway is for updates and drills.' },
                    { say: 'Once it is used up, stop making changes and restore stability.' }
                ]
            },
            {
                html: `
                    <h2>Every function can be stopped on its own</h2>
                    <p class="sub" data-in="0">Example: a vaccine cold chain system</p>
                    <div class="cols c3 stretch">
                        ${sw('Compile temperature logs', true, '0+0.6')}${sw('Send over-temperature alerts', false, '1')}${sw('Update the stock table', true, '0+1.4')}
                    </div>
                    <p class="big" data-in="2" style="font-size:60px">Duty officers can stop it, at any hour</p>`,
                cues: [
                    { say: 'Take a vaccine cold chain example. The system has several functions.' },
                    { say: 'If alerts go wrong, turn off sending only. The logs are still compiled.' },
                    { say: 'The duty officer turns it off, without waiting for the vendor or for office hours.' }
                ]
            },
            {
                html: `
                    <h2>Drill the fallback every month</h2>
                    <div class="cols c3 stretch">
                        <div class="panel" data-in="0"><h3>Who takes over</h3><p>Named by job title, with a deputy</p></div>
                        <div class="panel" data-in="1"><h3>What to open</h3><p>Where the data is, and the first step</p></div>
                        <div class="panel" data-in="2"><h3>How long</h3><p>Do it once for real and time it</p></div>
                    </div>
                    <p class="big" data-in="3" style="font-size:64px">A fallback never drilled <span class="red">counts as none</span></p>`,
                cues: [
                    { say: 'After the system stops, someone still has to get the work done.' },
                    { say: 'Decide in advance who takes over, and their deputy. They need to know what to open first.' },
                    { say: 'Only by doing it once do you learn how long it takes.' },
                    { say: 'Treat a fallback that has never been drilled as no fallback.' }
                ]
            },
            {
                html: `
                    <h2>Write a response card before anything happens</h2>
                    <p class="sub" data-in="0">A first-timer at dawn must be able to follow it</p>
                    <div class="paper" style="padding:30px 52px"><span class="tag">Duty response card</span>
                        <table style="font-size:40px">
                            <tr data-in="1"><td style="width:36%"><b>System and functions</b></td><td>What they are and what each does</td></tr>
                            <tr data-in="2"><td><b>Turning each off</b></td><td>What you see after each step</td></tr>
                            <tr data-in="3"><td><b>Contacts</b></td><td>Job titles and order of contact</td></tr>
                            <tr data-in="4"><td style="border:0"><b>Not to decide alone</b></td><td style="border:0">Whom to ask first</td></tr>
                        </table>
                    </div>`,
                cues: [
                    { say: 'In an incident, there is no time to leaf through a thick manual. Keep a response card at the duty desk.' },
                    { say: 'The card lists the functions of the system.' },
                    { say: 'How to stop each one, and what the screen shows afterwards.' },
                    { say: 'Whom to contact, by job title and in order.' },
                    { say: 'And what not to decide alone. Where information is missing, write "to be added". Do not guess.' }
                ]
            },
            {
                html: `
                    <h2>November 9, 06:40</h2>
                    <div class="cols wide-left" style="align-items:center">
                        <div style="display:grid;grid-template-columns:repeat(11,1fr);gap:14px">
                            ${cells(66, i => `<div data-in="${1 + Math.floor(i / 22)}+${((i % 22) * 0.04).toFixed(2)}" data-fx="fade" style="height:50px;border:3px solid var(--red);background:var(--red-bg);position:relative;overflow:hidden"><i style="position:absolute;left:12px;right:12px;top:-20px;height:36px;border:3px solid var(--red);transform:rotate(45deg) skew(12deg,12deg);width:36px;margin:auto"></i></div>`)}
                        </div>
                        <div class="say" data-in="0"><b>A duty officer calls</b>Three counties just received an urgent query letter from us. Yesterday only one was approved.</div>
                    </div>
                    <p class="big" data-in="3" style="font-size:60px">Every ten minutes, another 22 emails</p>`,
                cues: [
                    { say: 'Early on November 9, a duty officer calls.' },
                    { say: 'The system is sending urgent query letters that no one approved.' },
                    { say: 'Ten minutes later, another round goes out.' },
                    { say: 'Every action takes time. What to do first is your decision.' }
                ]
            },
            {
                html: `
                    <h2>A correction must tell people what to do</h2>
                    <div class="cols stretch">
                        <div class="paper" data-in="0+0.6"><span class="tag ai">Version 1 (meal list example)</span><p>A system irregularity occurred. We apologize for any inconvenience.</p></div>
                        <div class="paper"><span class="tag">Version 2</span><p data-in="1">This morning's list is wrong: the restriction field is blank.</p><p data-in="2">Do not serve meals from it. A corrected list is attached.</p><p data-in="3">We will explain the cause before noon.</p></div>
                    </div>`,
                cues: [
                    { say: 'If you send something wrong, send a correction. An apology alone does not tell recipients what to do.' },
                    { say: 'State the fact in the first sentence.' },
                    { say: 'Then say what they should do and what they should not.' },
                    { say: 'Then say when the next update comes. Leave out causes not yet confirmed.' }
                ]
            },
            {
                html: `
                    <h2>The week before, the phone rang 61 times</h2>
                    <p class="sub" data-in="0">Alerts on the duty phone, one box each</p>
                    <div style="display:grid;grid-template-columns:repeat(16,1fr);gap:18px">
                        ${cells(61, i => `<div data-in="0+${(i * 0.02).toFixed(2)}" data-fx="fade" style="height:52px;background:#b9c4c8;position:relative">${i % 21 === 8 ? '<i data-in="1" data-fx="fade" style="position:absolute;inset:0;background:var(--red)"></i>' : ''}</div>`)}
                    </div>
                    <p class="big" data-in="1" style="font-size:64px">Only <span class="red">3</span> needed any action</p>
                    <p data-in="2">Worth waking someone: <span data-hl="2+0.4">it needs action now</span>, and <span data-hl="3+0.4">a person can act</span></p>`,
                cues: [
                    { say: 'The incident review found that the phone did ring that morning.' },
                    { say: 'But it had rung 61 times the week before, and 58 of those needed no action.' },
                    { say: 'An alert worth waking someone for concerns something that needs action now.' },
                    { say: 'And the person who gets it can do something about it.' }
                ]
            },
            {
                cls: 'dark',
                html: `
                    <h2>Now it is your turn</h2>
                    <ol class="steps">
                        <li data-in="0+0.6"><span>Handle an incident under time pressure, then review it</span></li>
                        <li data-in="1"><span>Reset the alerts for six situations</span></li>
                        <li data-in="2"><span>Answer three operations questions</span></li>
                    </ol>
                    <p class="end-note" data-in="2+0.8">Narration is AI-generated speech. In practice, follow the legal text and agency rules.</p>`,
                cues: [
                    { say: 'Now it is your turn. The incident exercise is against the clock, so react as you normally would.' },
                    { say: 'Then decide how the system should alert people in six situations. Each choice shows its consequence.' },
                    { say: 'Finally, answer three operations questions.' }
                ],
                hold: 1.8
            }
        ]
    };
})();
