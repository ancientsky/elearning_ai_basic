/* Advanced Module 2: context budget, tool design and memory. All organizations and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'adv-context': {
        kind: 'Context bench', title: 'A hundred units: what goes in?', meta: 'Sep 21 (Tue) 09:00', skill: 'build',
        brief: 'The coordinator agent needs six kinds of material every morning. Loading all of it takes 222 units, more than the 100 it can handle at once. Even if it fit, the more there is, the more easily it misses the point. Decide how much of each to include, then replay what actually happened on six mornings.',
        limits: [{ key: 'size', name: 'Context used', unit: 'units', max: 100 }], strict: true,
        runLabel: 'Replay six mornings',
        rows: [
            { id: 'tools', name: 'Tool descriptions', desc: '40 tools are connected', def: 'all', options: [
                { v: 'all', t: 'Load all 40', size: 30 }, { v: 'today', t: 'Load 8 common ones; find others when needed', size: 8 }] },
            { id: 'hist', name: 'Past morning briefs', desc: '90 days in total', def: 'all', options: [
                { v: 'all', t: 'Full text of 90 days', size: 45 }, { v: 'week', t: 'Key points of the last 7 days', size: 6 }, { v: 'none', t: 'Leave out', size: 0 }] },
            { id: 'raw', name: 'Today\'s 180 items', desc: 'Each has a source ID', def: 'full', options: [
                { v: 'full', t: 'All original text', size: 60 }, { v: 'ref', t: 'Summaries with IDs; originals can be opened', size: 14 }, { v: 'sum', t: 'Summaries only', size: 8 }] },
            { id: 'guide', name: 'Assessment criteria', desc: '60-page manual, revised quarterly', def: 'full', options: [
                { v: 'full', t: 'The whole manual', size: 35 }, { v: 'rel', t: 'Relevant clauses, with version date', size: 7 }, { v: 'none', t: 'Leave out; it should know', size: 0 }] },
            { id: 'mem', name: 'Memory notes', desc: 'The agent\'s own observations', def: 'all', options: [
                { v: 'all', t: 'Keep everything', size: 12 }, { v: 'dated', t: 'Keep only sourced, unexpired notes', size: 4 }, { v: 'none', t: 'Clear every day', size: 0 }] },
            { id: 'sub', name: 'Subagent reports', desc: '12 signals, one subagent each', def: 'full', options: [
                { v: 'full', t: 'The full search process', size: 40 }, { v: 'ev', t: 'Conclusion, source IDs, what was not found', size: 6 }, { v: 'only', t: 'Conclusion only', size: 2 }] }
        ],
        scenes: [
            { name: 'Sep 13 (Mon)', event: 'It needs Songgang County ED data. Three tools have similar names.', outs: [
                { need: ['tools=all'], t: 'It chose "look up ED beds", not "look up ED visits". With all 40 descriptions loaded, similar names are easy to confuse.' },
                { need: [], ok: true, t: 'The 8 tools have distinct purposes and it chose correctly the first time. Other tools are found when needed.' }] },
            { name: 'Sep 14 (Tue)', event: 'ED visits in Nanwan County are 20% higher than last week. Is this a new change?', outs: [
                { need: ['hist=none'], t: 'It wrote "first rise observed". The brief last Thursday had already mentioned it, and someone produced it in the meeting.' },
                { need: ['hist=all'], t: 'It cited an analysis from July as the current situation. Within 90 days of full text it cannot tell what is out of date.' },
                { need: [], ok: true, t: 'It wrote "rising for a second week; noted in last Thursday\'s brief".' }] },
            { name: 'Sep 16 (Thu)', event: 'The original text of one message reads "suspected measles, ruled out by testing".', outs: [
                { need: ['raw=sum'], t: 'The summary kept only "suspected measles". With no ID to go back to, the brief listed a ruled-out case as a warning sign.' },
                { need: ['raw=full'], t: 'The original is there, but this item is number 140. When writing the brief it dropped the words "ruled out".' },
                { need: [], ok: true, t: 'The summary was unclear, so it opened the original by ID and confirmed the case had been ruled out.' }] },
            { name: 'Sep 17 (Fri)', event: 'The manual was revised in September. The reporting threshold changed from 5 cases to 3.', outs: [
                { need: ['guide=none'], t: 'It wrote 5 cases, the commonly seen wording. It sounded certain and gave no source.' },
                { need: ['guide=full'], t: 'An appendix in the full manual still held the old threshold table, and it cited the appendix.' },
                { need: [], ok: true, t: 'It cited the clause and noted "September edition". One of four events met the threshold as a result.' }] },
            { name: 'Sep 20 (Mon)', event: 'One memory note reads: "Low Monday figures in Nanwan County are normal; weekend data arrive late." It was written in early September, and the problem was fixed last week.', outs: [
                { need: ['mem=all'], t: 'Nanwan County really did send only half its data today, and it wrote "normal pattern". An outdated memory overrode the data in front of it.' },
                { need: ['mem=none'], t: 'It did not remember that Qingyu County had changed a hospital code and counted one hospital as two. Someone had told it only last week.' },
                { need: [], ok: true, t: 'That note was past its expiry date and was not loaded. It listed the data shortfall for checking, and the Qingyu County code mapping was still there.' }] },
            { name: 'Sep 21 (Tue)', event: 'Two subagents reach opposite conclusions about the same event.', outs: [
                { need: ['sub=only'], t: 'One says there is a cluster, the other says not. The coordinator has nothing to compare and picks the more confident wording.' },
                { need: ['sub=full'], t: 'Each search record runs to thousands of words. It picked up a guess made partway through one of them and wrote it into the brief as a conclusion.' },
                { need: [], ok: true, t: 'Comparing source IDs showed that they had looked at data from different dates. It reported the difference and asked the duty officer to judge.' }] }
        ],
        titles: { good: 'It saw what it needed and was not swamped', mid: 'On some mornings it read things wrong', over: '' },
        hint: 'Complete does not mean clear, and too lean loses the evidence. In most cases the answer is in between: put in the key points and keep a way back to the original.',
        overHint: '',
        after: 'You used only 45 units. There are three principles: include what is needed now; give every item a source and a date; leave the rest outside and let the agent know where to find it.'
    },

    'adv-tool': {
        kind: 'Log investigation', title: 'The tool said "success". Where is the problem?', meta: 'Sep 24 (Fri) 09:30', skill: 'build',
        brief: 'Today\'s morning brief says "No abnormality in ED influenza-like illness in Songgang County". The county called to say its visits have doubled over the past three days. The ED query tool has a one-line description: "Queries ED visit data. Returns at most 100 records per call, ordered by date from oldest to newest." This is this morning\'s trace.',
        askStep: 'Select the first step that went wrong',
        log: [
            { at: '06:31', act: 'Load memory', out: '3 notes, all within their valid period' },
            { at: '06:32', act: 'Query ED data', out: 'Songgang County, 9/10 to 9/23. Status: success. 100 records returned' },
            { at: '06:32', act: 'Calculate proportion', out: '4 of 100 records are influenza-like illness, 4.0%' },
            { at: '06:33', act: 'Query baseline', out: 'Songgang County, same period, past five years: 3.8%' },
            { at: '06:33', act: 'Judge', out: 'Close to baseline; no abnormality' },
            { at: '06:41', act: 'Draft brief', out: '"No abnormality in ED influenza-like illness in Songgang County (4.0%, baseline 3.8%)"' },
            { at: '07:22', act: 'Duty officer approves', out: 'Figures and sources complete; approved' }
        ],
        first: 1,
        askCause: 'What most needs to change?',
        causes: [
            { t: 'Add "be sure to query the complete data" to the instructions', why: 'It believes it has already finished the query. The tool never said there was more, so no amount of reminding tells it what is missing.' },
            { t: 'Have the tool return all 1,940 records at once', why: 'They would fill the context and crowd out other material, and counting records one by one is a job for code.' },
            { t: 'Add an agent dedicated to rechecking the judgment', why: 'The second agent receives the same 4.0% and reaches the same conclusion.' },
            { t: 'Return statistics that state the total and what was left out', ok: true, why: 'The tool returns "1,940 records in total; daily visits and proportions follow", which is what the agent needs. If it must truncate, it should say so.' }
        ],
        titles: { found: 'You found the source', late: 'The figure at this step was already wrong' },
        stepOk: 'There were 1,940 records over the two weeks. The tool gave only the oldest 100 and reported "success". It never saw the last three days.',
        stepNo: 'Trace further back. The judgment was sound because 4.0% is close to baseline. The 4.0% was calculated correctly from the 100 records received. The fault is the query at 06:32: there were 1,940 records over two weeks, and the tool gave only the oldest 100 and reported "success".',
        after: 'A system built for people shows "Page 1 of 20" at the bottom, and the reader knows. An agent sees only what the tool tells it. When you design a tool, write what was not done into its output.'
    },

    'adv2-check': {
        kind: 'Module check', title: 'Three questions on tools and memory', skill: 'build',
        after: 'The agent now receives the right things. The next two weeks deal with the figures themselves: analysis code written by AI, and how to read data that have not all arrived.',
        items: [
            { q: 'The agent often enters "next Wednesday" as a date, and the tool fails. Which error message is most useful?', o: [
                { t: '"Error 400: invalid parameter", written to the system log', why: 'The agent does not know what was wrong and will usually retry with the same content.' },
                { t: '"Date must be like 2027-09-29; got \'next Wednesday\'"', ok: true, why: 'State what was received and what was expected, and the agent will usually get it right next time. It is the same as briefing a new colleague.' },
                { t: 'No error; the tool guesses the date and carries on', why: 'No one knows when the guess is wrong. Data from another day look perfectly normal.' }] },
            { q: 'The email tool occasionally times out and the agent retries automatically. What does the tool most need?', o: [
                { t: 'A longer wait, and sending off-peak to reduce timeouts', why: 'It happens less often, but each time the letter can still be sent twice.' },
                { t: 'A prompt asking the agent whether to send again before retrying', why: 'The agent does not know whether the last attempt succeeded either, so asking it is useless.' },
                { t: 'A fixed ID per letter, so one ID sends only once', ok: true, why: 'However many retries, the result is the same. Every action with consequences should be designed this way.' }] },
            { q: 'A colleague writes in feedback: "No need to report signals like this from now on." The agent wants to remember it. What do you do?', o: [
                { t: 'Mark it pending; the system owner approves it with an expiry date', ok: true, why: 'One memory affects every day that follows. Who said it, until when and for what scope must be clear before it takes effect.' },
                { t: 'Record and apply it at once, since staff feedback is the best teacher', why: 'The remark may apply only to that one occasion. Once permanent, a real signal would no longer appear.' },
                { t: 'Turn memory off and start from zero every day', why: 'Safe, but it must be told the same things daily, and staff soon stop giving feedback.' }] }
        ]
    }
});

window.CARRY = Object.assign(window.CARRY || {}, {
    'adv-w3': [
        { when: r => r['adv-arch'] && r['adv-arch'].over, tone: 'bad', who: 'IT contact', t: '"With the current setup, it either runs past 90 minutes or costs more than NT$2,000 a day. We will run it as is for these two weeks, but it has to change before launch."' },
        { when: r => r['adv-arch'] && !r['adv-arch'].over && r['adv-arch'].score === r['adv-arch'].max, tone: 'good', who: 'IT contact', t: '"Your revised setup finishes in 51 minutes at NT$1,240 a day. The vendor asked why you kept several agents in only one place, and I passed your reasons on."' },
        { when: r => r['adv-autonomy'] && r['adv-autonomy'].score < 5, tone: 'bad', who: 'Security lead', t: '"Some actions in the permission table are still too loose or too tight. I will run with conservative settings until you fix it."' }
    ]
});
