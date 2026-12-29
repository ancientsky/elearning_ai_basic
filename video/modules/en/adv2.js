window.VIDEO = {
    title: 'Advanced Module 2: Tools, context and memory: what it sees decides what it can think of',
    head: 'Advanced Module 2\u2003Sep 20 to Oct 1',
    scenes: [
        {
            cls: 'dark',
            html: `
                <p class="sub">Advanced Module 2&emsp;Tools, context and memory</p>
                <h1>What it sees decides<br>what it can think of</h1>
                ${terms(2)}`,
            cues: [
                { say: "Architecture and permissions are settled. Next, what the agent has in hand each morning." },
                { say: "When its judgment is wrong, the cause often lies in what it was given." }
            ]
        },
        {
            html: `
                <h2>Three things an agent has each morning</h2>
                <div class="cols c3 stretch">
                    <div class="panel" data-in="0+0.5" style="min-height:360px"><h3>Context</h3><p style="margin-top:24px">What is put in for it to read this time</p></div>
                    <div class="panel" data-in="1" style="min-height:360px"><h3>Tools</h3><p style="margin-top:24px">How it looks up data and gets things done</p></div>
                    <div class="panel" data-in="2" style="min-height:360px"><h3>Memory</h3><p style="margin-top:24px">Notes kept from earlier days</p></div>
                </div>
                <p class="big" data-in="3" style="font-size:50px">A fault in any one skews the judgment</p>`,
            cues: [
                { say: "These two weeks cover three things. First is context, the content it is given to read." },
                { say: "Second are tools. It uses them to look up data and get things done." },
                { say: "Third is memory, the notes kept from earlier days." },
                { say: "If any one of them is faulty, the judgment goes wrong with it." }
            ]
        },
        {
            html: `
                <h2>Fitting it in does not mean it gets seen</h2>
                <div style="display:grid;gap:44px">
                    <div class="meter" data-in="1"><span>Capacity, units</span><div class="track"><div class="fill" style="--v:45"></div></div><b>100</b></div>
                    <div class="meter" data-in="2"><span>All six, units</span><div class="track"><div class="fill red" style="--v:100"></div></div><b>222</b></div>
                </div>
                <p class="big" data-in="3" style="font-size:50px">The fuller it is, the easier to miss the point</p>
                <p class="muted" data-in="0">Context: everything the model can read this time</p>`,
            cues: [
                { say: "Context is everything the model can read this time." },
                { say: "At Signal Desk, the coordinator agent can handle 100 units at once." },
                { say: "But loading all six kinds of material takes 222 units." },
                { say: "Even if it fit, more content makes the key point easier to miss." }
            ]
        },
        {
            html: `
                <h2>Treat it as your desk each morning</h2>
                <div class="cols stretch">
                    <div class="panel" data-in="0+0.5" style="min-height:430px"><h3>On the desk: for today</h3>
                        <p class="paper" style="margin-top:26px;padding:16px 30px">Data to handle</p><p class="paper" style="margin-top:18px;padding:16px 30px">Rules to check against</p><p class="paper" style="margin-top:18px;padding:16px 30px">IDs back to the source</p></div>
                    <div class="panel" data-in="1" style="background:var(--teal);color:#fff"><h3>In the cabinet: labeled</h3>
                        <p style="margin-top:26px">Past records</p><p>Full manuals</p><p>Other tools</p><p>Search history</p></div>
                </div>
                <p data-in="2" style="font-size:44px">Date every item, so old and new are clear</p>`,
            cues: [
                { say: "Treat it as a desk. Put on it only what is needed today." },
                { say: "Keep the rest in a labeled cabinet, and fetch it when needed." },
                { say: "Criteria, records and past briefs must all show how old they are." }
            ]
        },
        {
            html: `
                <h2>Example: weekly vaccine cold chain summary</h2>
                <table>
                    <tr><th style="width:22%">Material</th><th style="width:40%">On the desk</th><th>In the cabinet</th></tr>
                    <tr data-in="0+0.6"><td><b>Temperatures</b></td><td>This week's excursions</td><td>Every reading all year</td></tr>
                    <tr data-in="1"><td><b>Rules</b></td><td>Excursion clauses, version date</td><td>The whole manual</td></tr>
                    <tr data-in="2"><td><b>Past reports</b></td><td>Last action, same refrigerator</td><td>A year of full reports</td></tr>
                </table>
                <p class="big" data-in="3" style="font-size:50px">Keep lists and IDs so it can find its way back</p>`,
            cues: [
                { say: "Take a weekly cold chain summary. Include only this week's temperature excursions." },
                { say: "Include only the relevant rules, with their version date." },
                { say: "From past reports, include only the last action on the same refrigerator." },
                { say: "Keep lists and IDs for everything else, so it can be found when needed." }
            ]
        },
        {
            html: `
                <h2>A tool is a manual written for an agent</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0"><span class="tag">A person sees an odd result</span><p>Stops to think</p><p>Phones to ask</p></div>
                    <div class="paper" data-in="1"><span class="tag ai">An agent sees an odd result</span><p>Usually carries on</p><p>Knows only what the tool says</p></div>
                </div>
                <p class="big" data-in="2" style="font-size:52px">The tool has to speak clearly</p>`,
            cues: [
                { say: "Now tools. A person who sees an odd result stops to think." },
                { say: "An agent usually carries on. It knows only what the tool tells it." },
                { say: "So a tool's name, description and output must all speak clearly for themselves." }
            ]
        },
        {
            html: `
                <h2>Example: rewriting a scheduling tool</h2>
                <div class="cols wide-right stretch">
                    <div class="paper" data-in="0+0.4"><span class="tag">Original</span><p><b>set_date</b></p><p>Updates the sampling date.</p></div>
                    <div class="paper" data-in="1"><span class="tag ai">Rewritten</span><p><b>reschedule_sampling</b></p>
                        <p data-in="1+0.6">Changes one sampling date for one plant</p><p data-in="2">To look up only, use get_schedule</p><p data-in="3">Date format 2027-10-04; returns old and new dates</p></div>
                </div>
                <p data-in="4" style="font-size:44px">The test: a colleague on their first day</p>`,
            cues: [
                { say: "This tool changes a sampling date. Its original description is one line." },
                { say: "In the rewrite, the name shows that it changes data, and the scope is stated." },
                { say: "Say how it differs from the similar query tool." },
                { say: "Agree the date format and the output as well." },
                { say: "The test is simple. Would a colleague on their first day understand it?" }
            ]
        },
        {
            html: `
                <h2>Connecting tools: separate the permissions</h2>
                <div class="cols stretch">
                    <div class="paper" data-in="0+0.5"><span class="tag">Query tools</span><p>Read data only</p><p>Can be granted more freely</p></div>
                    <div class="paper" data-in="1"><span class="tag ai">Change tools</span><p>Edit, send, delete</p><p>Authorized separately</p></div>
                </div>
                <p data-in="2" style="font-size:40px">The MCP specification had a major revision in July 2026</p>
                <p data-in="3" class="big" style="font-size:46px">Older connectors: have the IT contact check the version</p>`,
            cues: [
                { say: "When connecting tools, split looking up and changing into two tools." },
                { say: "Authorize separately anything that edits data, sends mail or deletes." },
                { say: "MCP, a common connection specification, had a major revision in July 2026." },
                { say: "Older connectors may not be compatible. Ask the IT contact to confirm the version." }
            ]
        },
        {
            html: `
                <h2>Memory: one mistake affects every later day</h2>
                <div class="paper" style="font-size:40px"><span class="tag">Memory note</span>
                    <p data-in="0+0.6">Clinic A recorder is offline on weekends; data follow Monday</p>
                    <p data-in="1"><b>Source:</b> Clinic A case officer, call on 9/15</p>
                    <p data-in="2"><b>Expiry:</b> 10/15, then reconfirm</p>
                    <p data-in="3"><b>Scope:</b> only weekend gaps for refrigerator 2</p>
                    <p data-in="4"><b>Approval:</b> system owner</p>
                </div>`,
            cues: [
                { say: "Memory saves the agent relearning every day, but mistakes stay too." },
                { say: "Each note should record who said it, and when." },
                { say: "Give an expiry date, and reconfirm after it." },
                { say: "Make the scope as specific as possible." },
                { say: "And a person must approve it before it takes effect." },
                { say: "Written this way, you will later know when to remove it." }
            ]
        },
        {
            html: `
                <h2>Audit memory regularly</h2>
                <table>
                    <tr><th style="width:52%">Ask of each note</th><th>If there is a problem</th></tr>
                    <tr data-in="0+0.6"><td>Does it have a source?</td><td>Add one, or retire it</td></tr>
                    <tr data-in="1"><td>Has it expired?</td><td>Reconfirm</td></tr>
                    <tr data-in="2"><td>Do two notes conflict?</td><td>Show both; a person decides</td></tr>
                    <tr data-in="3"><td>Would it cause messages to be ignored?</td><td>A person always confirms</td></tr>
                </table>`,
            cues: [
                { say: "Once notes are written, audit them regularly. First check that each has a source." },
                { say: "Then check the expiry date. Expired notes must be reconfirmed." },
                { say: "Where two conflict, show both. Do not let the system choose." },
                { say: "Any note that makes it disregard a kind of message needs a person to confirm it." }
            ]
        },
        {
            cls: 'dark',
            html: `
                <h2>Now it is your turn</h2>
                <ol class="steps">
                    <li data-in="0+0.5"><span>Fit six kinds of material into 100 units; replay six mornings</span></li>
                    <li data-in="1"><span>Read a trace and find the first step that went wrong</span></li>
                    <li data-in="2"><span>Answer three questions on tools and memory</span></li>
                </ol>
                <p class="end-note" data-in="2+0.6">Narration is AI-generated speech. For actual work, follow the original regulations and agency rules.</p>`,
            cues: [
                { say: "Now it is your turn. Fit six kinds of material into 100 units, then replay six mornings." },
                { say: "Then investigate a case where a tool reported success, but the result was wrong." },
                { say: "Finally, answer three questions on tools and memory." },
                { say: "On the context bench, change a setting and replay to see which mornings change." }
            ],
            hold: 1.8
        }
    ]
};
