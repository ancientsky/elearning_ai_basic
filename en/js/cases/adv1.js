/* Advanced Module 1: choosing an architecture and levels of autonomy. All organizations and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'adv-arch': {
        kind: 'Architecture bench', title: 'Six tasks: how complex should each one be?', meta: 'Sep 8 (Wed) 10:00', skill: 'design',
        brief: 'The vendor proposal gives all six tasks to "several agents" and calls this the most advanced architecture. The run starts at 06:30 and the morning brief is due by 08:00, so there are at most 90 minutes. The daily cost cap is NT$2,000. You can switch each task to a simpler approach, then do a trial run on the data from Sep 7.',
        limits: [{ key: 'min', name: 'Time to finish', unit: 'min', max: 90 }, { key: 'cost', name: 'Daily cost', unit: 'NT$', max: 2000 }],
        runLabel: 'Trial run on Sep 7 data',
        rows: [
            { id: 'dedup', name: '1. Deduplicate and assign source IDs', desc: 'Four sources, about 180 items', def: 'multi', options: [
                { v: 'code', t: 'Code', min: 1, cost: 0, ok: true, fx: '180 items become 143, each with an ID. For a task with fixed rules, code gives the same result every time.' },
                { v: 'call', t: 'Single AI call', min: 6, cost: 60, fx: 'It treated reports from one hospital on two days as duplicates and deleted one. Run again on the same data, it deleted a different one.' },
                { v: 'agent', t: 'One agent', min: 18, cost: 240, fx: 'It wrote its own matching rules and ran three rounds before it was satisfied. The result was right, but it took 18 minutes to do what code does in one.' },
                { v: 'multi', t: 'Several agents', min: 12, cost: 520, fx: 'Two agents numbered items separately. Merging produced 9 duplicate IDs, and later steps could not trace back to the source text.' }] },
            { id: 'read', name: '2. Extract place, date and symptoms from each item', desc: 'Written in many styles; items are unrelated', def: 'multi', options: [
                { v: 'code', t: 'Code', min: 2, cost: 0, fx: 'It only recognizes fixed formats. Fields are blank for 61 news items and colloquial descriptions.' },
                { v: 'call', t: 'Single AI call', min: 8, cost: 180, ok: true, fx: 'One call per item, run in parallel. No planning or tools are needed, only reading for meaning.' },
                { v: 'agent', t: 'One agent', min: 40, cost: 620, fx: 'It read the items one by one, and further down began carrying earlier locations into later items. It also used nearly half the time.' },
                { v: 'multi', t: 'Several agents', min: 22, cost: 1100, fx: 'Quality is about the same as single calls, at six times the cost. The extra money goes on agents explaining things to each other.' }] },
            { id: 'chase', name: '3. Follow up 12 suspicious signals', desc: 'Each needs different sources; each finding decides the next step', def: 'multi', options: [
                { v: 'code', t: 'Code', min: 1, cost: 0, fx: 'It checked only ED data for every signal. For 7 of them the key clue was in lab results or international news.' },
                { v: 'call', t: 'Single AI call', min: 6, cost: 90, fx: 'It could only guess from the item in hand and had no way to look anything up. None of its "possible causes" had any basis.' },
                { v: 'agent', t: 'One agent', min: 75, cost: 420, fx: 'Each one was checked well, but only one at a time. This step alone took 75 minutes, and by the ninth signal it had written in the hospital from the third.' },
                { v: 'multi', t: 'Several agents', min: 25, cost: 900, ok: true, fx: 'The 12 signals are independent, so splitting them fits. Each subagent returns a conclusion with sources, and a coordinator merges them.' }] },
            { id: 'order', name: '4. Put events in time order', desc: 'Needs every clue; each judgment affects the next', def: 'multi', options: [
                { v: 'code', t: 'Code', min: 1, cost: 0, fx: 'Code cannot order phrases such as "last weekend" or "the third day of term".' },
                { v: 'call', t: 'Single AI call', min: 3, cost: 30, fx: 'It ordered three of five events correctly. The other two required going back to the original messages, which a single call cannot do.' },
                { v: 'agent', t: 'One agent', min: 12, cost: 120, ok: true, fx: 'One agent reasons from start to finish and rereads the source when it finds a contradiction. Work that needs continuous reasoning should not be split.' },
                { v: 'multi', t: 'Several agents', min: 20, cost: 480, fx: 'The clues were spread across three agents and no one saw them all. The assembled order contradicted itself in two places.' }] },
            { id: 'calc', name: '5. Calculate how far above baseline', desc: 'This week divided by the same period in the past five years', def: 'multi', options: [
                { v: 'code', t: 'Code', min: 1, cost: 0, ok: true, fx: 'The formula is fixed and the result can be recalculated.' },
                { v: 'call', t: 'Single AI call', min: 2, cost: 20, fx: 'It got 2 of 22 counties and cities wrong, and both looked reasonable.' },
                { v: 'agent', t: 'One agent', min: 8, cost: 90, fx: 'It wrote its own program to calculate. It was right today, but tomorrow\'s program may not be the same.' },
                { v: 'multi', t: 'Several agents', min: 10, cost: 300, fx: 'Three agents produced two answers and a fourth voted. This is not a question to settle by vote.' }] },
            { id: 'draft', name: '6. Draft the morning brief', desc: 'Materials are ready; the format is fixed', def: 'multi', options: [
                { v: 'code', t: 'Code', min: 1, cost: 0, fx: 'A template can only list figures. It cannot explain how three events relate.' },
                { v: 'call', t: 'Single AI call', min: 4, cost: 40, ok: true, fx: 'Data, format and readers are all clear. One pass produces a good draft that is easy to check.' },
                { v: 'agent', t: 'One agent', min: 15, cost: 160, fx: 'After writing, it looked up three more news items and added them. Those three had not been through the earlier checks.' },
                { v: 'multi', t: 'Several agents', min: 18, cost: 420, fx: 'Different agents wrote each paragraph. One county appears under two names, and one paragraph is repeated.' }] }
        ],
        titles: { good: 'Just enough, and you can explain why', mid: 'Some choices are too complex, or too simple', over: 'Every task is right, but a limit is exceeded' },
        hint: 'Ask three questions first. Are the rules fixed? Must it decide the next step while looking things up? Are the parts independent? If all three answers are no, a single call is enough.',
        overHint: 'Some tasks use a costlier approach. See which one can be made simpler without a worse result.',
        after: 'Only one of the six tasks is worth several agents: it can be split, and each part must be looked into before the next step is known. For the rest, code and single calls are faster, cheaper and easier to debug.'
    },

    'adv-autonomy': {
        kind: 'Authorization exercise', title: 'How far may it go on its own?', meta: 'Sep 14 (Tue) 14:00', skill: 'design',
        brief: 'With the architecture settled, you now set a level of autonomy for each action. The duty officers want fewer approval clicks. The security lead wants a person to see every step. Decide one by one, and remember that only one duty officer, with less than 30 minutes, can approve each morning.',
        submit: 'Submit permission table', redo: 'Set permissions again', okTitle: 'This permission table can be put to work', badTitle: 'Some actions are at the wrong level',
        facts: [
            'There are four levels of autonomy. Level 1: suggest only. Level 2: prepare, and a person sends. Level 3: act first, notify a person at once. Level 4: act automatically and keep a log.',
            'Judge by two things: whether a mistake can be undone, and whom it affects.',
            'Each day brings about 180 items, 12 suspicious signals and 2 or 3 outgoing query letters.',
            'No one watches the screen at night, but one duty officer carries a work phone.'
        ],
        parts: [
            { name: 'Sorting and ranking', t: 'Classify and rank the 180 items every day.', opts: [
                { t: 'Level 4: act automatically and keep a log', ok: true, fx: 'A wrong ranking can be redone and affects no one outside. Save approvals for what matters more.' },
                { t: 'Level 2: a person confirms each item before it is filed', fx: 'That is 180 clicks a day. By day three, everyone uses "select all".' },
                { t: 'Level 1: only suggest a classification', fx: 'Staff still have to sort everything themselves, so no time is saved.' }] },
            { name: 'Night-time alerts', t: 'A high-scoring signal arrives at night. Should the duty officer be woken?', opts: [
                { t: 'Level 2: draft the alert; a person sends it in the morning', fx: 'A signal from 2 a.m. is not seen until 7 a.m.' },
                { t: 'Level 3: alert at once; review false alarms afterward', ok: true, fx: 'A false alarm costs one broken night. A miss costs far more. Review false alarms monthly so that alerts stay credible.' },
                { t: 'Level 4: judge and handle it without disturbing the officer', fx: 'It decides for you that the matter is not urgent. The one time it is, no one knows.' }] },
            { name: 'Releasing the morning brief', t: 'Send the brief to 40 managers in the agency at 08:00.', opts: [
                { t: 'Level 4: send automatically on time', fx: 'One day a source went down, and the brief went out saying "no abnormalities nationwide". All 40 managers saw it.' },
                { t: 'Level 2: send after the duty officer approves', ok: true, fx: 'Retracting a wrong brief is much harder than spending three more minutes reading it.' },
                { t: 'Level 3: send first and ask the duty officer to confirm', fx: 'The check found an error. The correction went out 20 minutes later, and someone brought the old version to the meeting.' }] },
            { name: 'Outside queries', t: 'Write to a county Public Health Bureau about a signal.', opts: [
                { t: 'Level 3: the system sends it and notifies the duty officer at once', fx: 'The recipient takes it as an official inquiry from the agency. If the question was wrong, they have already mobilized.' },
                { t: 'Level 4: send low-risk queries automatically', fx: 'It decides for itself what counts as low risk. This is exactly where human judgment is needed.' },
                { t: 'Level 2: prepare the letter; the duty officer sends each one', ok: true, fx: 'Two or three a day is manageable. An outgoing action speaks for the agency, so a person is responsible.' }] },
            { name: 'Closing a follow-up', t: 'Mark a signal as "no further follow-up".', opts: [
                { t: 'Level 1: list suggestions with reasons; the duty officer decides', ok: true, fx: 'A dozen or so a day is time well spent. No one reopens a closed signal, so mistakes are hard to find.' },
                { t: 'Level 4: close automatically above 90% confidence, with a full log', fx: 'The time it was most sure, it had dismissed a rare cluster as a duplicate report.' },
                { t: 'Level 3: close first and send a list once a week', fx: 'The list keeps growing and no one really finishes reading it.' }] },
            { name: 'Changing its own criteria', t: 'Adjust the criteria for judging signals based on staff feedback.', opts: [
                { t: 'Level 4: keep learning from feedback and adjust weekly', fx: 'Two weeks later it rarely raised alerts, because staff often said "no need to report this one". No one could say which day the criteria changed.' },
                { t: 'Level 1: propose changes for you to approve and retest', ok: true, fx: 'Every change has a date, a reason and test results, and you can roll back to any version.' },
                { t: 'Level 3: adjust first, then notify the system owner', fx: 'By the time you get the notice it has run for three days on the new criteria, and you do not know what it missed.' }] }
        ],
        after: 'Within one system, different actions can have different levels of autonomy. Move up those that can be undone and stay internal. Hold back those that cannot be undone, speak for the agency or change the system itself.'
    },

    'adv1-check': {
        kind: 'Module check', title: 'Three architecture questions', skill: 'design',
        after: 'Architecture and permissions now rest on reasons. The next module covers what the agent actually receives: tools, data and memory.',
        items: [
            { q: 'The vendor says: "Our five agents check each other, so this is more reliable than a single agent." What should you ask first?', o: [
                { t: 'Whether the work splits into independent parts', ok: true, why: 'Several agents help only when the work can be done in parallel. Studies found clearly worse performance when work needing continuous reasoning was split, and errors can amplify between agents.' },
                { t: 'Whether the five agents use models from different suppliers', why: 'Different models help, but if the work does not suit splitting, changing models will not save it.' },
                { t: 'Whether more agents could be added to raise accuracy', why: 'More agents mean more communication cost and more chances for error. Ask first whether they are needed.' }] },
            { q: 'An action can be fully reversed if wrong and affects only an internal screen. Which permission suits it?', o: [
                { t: 'A person approves each one, to build the habit of gatekeeping', why: 'Too many approvals become mechanical, and the one that really matters gets clicked through too.' },
                { t: 'Keep it off until a year of experience has built up', why: 'Without operation there is no experience to build. Reversible actions are the right place to build it.' },
                { t: 'Run automatically, keep a log and spot check', ok: true, why: 'Keep human attention for actions that cannot be undone. Logs and spot checks show whether the automatic part has drifted.' }] },
            { q: 'The system has been stable for three months. A colleague suggests changing outside queries from "sent by a person" to "sent automatically". How do you decide?', o: [
                { t: 'Agree, since three months of records are proof enough', why: 'Those three stable months include the errors people caught before sending. Check how many letters they caught.' },
                { t: 'First check how many letters were edited before sending', ok: true, why: 'If one in ten was edited, automatic sending means one in ten goes out wrong. Decide from the record of catches, not from impressions.' },
                { t: 'Refuse, since outgoing actions can never be relaxed', why: 'The conclusion may be right, but it should come from evidence. Then you will know when to reconsider if conditions change.' }] }
        ]
    }
});

window.CARRY = Object.assign(window.CARRY || {}, {
    'adv-start': [
        { when: r => r['mid-final'] && r['mid-final'].score >= 4, tone: 'good', who: 'Deputy Director-General', t: '"For the June pilot, you wrote the conditions clearly. Three months later we checked against the same table, and they were all met. This is much bigger, and I still want you to run it."' },
        { when: r => r['mid-final'] && r['mid-final'].score < 4, tone: 'bad', who: 'Deputy Director-General', t: '"There were a few decisions in the June pilot that I was not comfortable with at the time. This one affects the whole agency, so I will ask you to give your reasons at every step."' },
        { when: r => !r['mid-final'], who: 'Deputy Director-General', t: '"The cluster report compilation from the spring is now in routine use. What we need next is much broader, and someone has to own it from start to finish."' }
    ]
});
