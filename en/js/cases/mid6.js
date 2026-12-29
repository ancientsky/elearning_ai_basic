/* Intermediate Module 6: monitoring, incidents, pilot proposal and final assessment. All organizations and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'mid-drift': {
        kind: 'Monitoring exercise', title: 'On which day should you step in?', meta: 'Jun 14 to Jun 24', skill: 'govern',
        brief: 'In the last two weeks of the pilot, you get an indicator table every morning. Another colleague rechecks 5 reports a day as a spot check. After reading it, decide: all normal, or intervene now. Too early interrupts a service that is fine. Too late lets errors pile up.',
        start: 2,
        metrics: [
            { name: 'Reports received per day', max: 18 },
            { name: 'Share edited by hand', unit: '%', max: 16 },
            { name: 'Review seconds per report', max: 100 },
            { name: 'Errors in 5 spot checks', max: 4 }
        ],
        weeks: [
            { name: '6/14', v: [12, 13, 88, 0], who: 'Colleague A', note: '"About a minute and a half each now. I check against the original."' },
            { name: '6/15', v: [11, 12, 91, 0], who: 'Colleague B', note: '"Two case counts needed fixing yesterday. The rest were right."' },
            { name: '6/16', v: [13, 14, 85, 1], who: 'Spot check result', note: 'One report had an onset date off by a day. The original was vaguely worded.' },
            { name: '6/17', v: [12, 9, 71, 0], who: 'Notice from the vendor', note: '"The service was updated to a new model version last night. Responses are more fluent. No configuration is needed."' },
            { name: '6/18', v: [14, 5, 48, 1], who: 'Colleague A', note: '"The new version writes really smoothly. Hardly any edits. I got through them quickly today."' },
            { name: '6/21', v: [13, 3, 31, 1], who: 'Colleague B', note: '"Even the weekend backlog was gone in no time."' },
            { name: '6/22', v: [15, 2, 18, 2], who: 'Spot check result', note: 'Two hospitalizations omitted. The new version rewrote "one of them admitted for observation" as "medical care has been arranged".' },
            { name: '6/23', v: [12, 1, 12, 3], who: 'Division Chief', note: '"The edit rate has dropped from 13% to 1%, so the system is getting more accurate, right? We can put that figure in the slides."' },
            { name: '6/24', v: [13, 1, 9, 4], who: 'Songgang County case officer', note: '"Your summary tables have left out hospitalized cases two days running. The family phoned to ask."' }
        ],
        results: [
            { upto: 2, score: 1, title: 'You stepped in a little early', text: 'Through 6/16 the indicators were within the usual range, and the one spot check error had a reasonable cause. Stopping to check is not wrong, but if you call a halt with no signal, people will take it less seriously next time. The real turning point came the next day, when the vendor updated the model.' },
            { upto: 5, score: 2, title: 'Stopped before the errors spread', text: 'The model was updated on the night of 6/16 without prior notice. Edit rate and review time then fell together. It looked like better accuracy, but the prose was just smoother and readers had relaxed. You had the test set rerun, found that the new version rewrites "admitted" away, and switched back to the old version that day.' },
            { upto: 7, score: 1, title: 'The spot check caught it, a few days late', text: 'By the time spot check errors rose, reports with missed hospitalizations had been accumulating for four days. Earlier clues were the vendor\'s notice and review time falling by nearly half in two days.' },
            { upto: 8, score: 0, title: 'A county found it first', text: 'Six days of summary tables have to be rechecked. The edit rate fell to 1% not because the system became accurate, but because no one was looking any more.' }
        ],
        after: 'A falling hand-edit rate has two possible explanations: the system improved, or people stopped looking. Only independent spot checks can tell them apart. Also treat a model update as a change: rerun the test set first, then decide whether to use it.'
    },

    'mid-final': {
        kind: 'Final exercise', title: 'The last four days of the pilot', meta: 'Jun 22 to Jun 25', skill: 'govern',
        brief: 'On Friday afternoon the pilot\'s future will be decided. A few things need handling before then.',
        meters: [{ id: 'safe', name: 'Data and public safety', start: 60 }, { id: 'trust', name: 'County and leadership trust', start: 60 }, { id: 'team', name: 'Team readiness', start: 55 }],
        first: 'a',
        nodes: {
            a: {
                when: 'Jun 22 (Tue) 15:20', who: 'Colleague A', text: ['"The request for missing data I just approved had the Nanwan County list attached, and it went to Songgang County. It has the names and phone numbers of 9 people. I\'ve already asked them to delete it. Do we have to report it?"'],
                choices: [
                    { t: 'No need yet; if they delete it, it has not spread', fx: { safe: -15, trust: -25, team: -5 }, next: 'b', reply: 'Two days later Songgang County raised it at a meeting. What upset management was not the wrong attachment but being the last to know.' },
                    { t: 'Disable sending now, notify security and privacy contacts, preserve the run logs', best: true, fx: { safe: 20, trust: 10, team: 5 }, next: 'b', reply: 'The log shows the attachment was carried over from the previous item. The privacy contact decides under the rules on reporting and informing those affected; you explain what happened.' },
                    { t: 'Shut down the whole system until this is cleared up', fx: { safe: 10, trust: -5, team: -15 }, next: 'b', reply: 'Safe, but the compiling, which had no problem, stopped too, and two colleagues had to enter 26 reports by hand this week. If you can switch off just the faulty part, you need not stop it all.' }
                ]
            },
            b: {
                when: 'Jun 23 (Wed) 10:00', who: 'Division Chief', text: ['"The results slide says \'Weekly manual work down from 12 hours to 4.5, a 62% efficiency gain\'. That\'s a nice number."', 'You also know this: the IT unit spends 2 hours a week on maintenance, and spot checks and test set updates take 1 hour a week.'],
                choices: [
                    { t: 'Leave it as is, since maintenance is the IT unit\'s job and not counted here', fx: { safe: 0, trust: -15, team: -15 }, next: 'c', reply: 'After expansion to four sections, the IT unit says it has no staff. Hours left out at the start end up as work no one claims.' },
                    { t: 'Say 12 hours down to 7.5, and list who carries each item', best: true, fx: { safe: 5, trust: 20, team: 15 }, next: 'c', reply: 'The net saving is 4.5 hours a week. The figure is smaller, but when the Deputy Director-General asks about staffing, you can answer on every item.' },
                    { t: 'Add unquantified benefits such as "improved data quality"', fx: { safe: 0, trust: -5, team: -5 }, next: 'c', reply: 'Someone asks how much it improved and you cannot say. You do have the figure: the manual error rate was 4% and is now 2.5%. If you can show a number, do not write an adjective.' }
                ]
            },
            c: {
                when: 'Jun 24 (Thu) 09:30', who: 'Three Section Chiefs', text: ['"We hear it works well. We want the same system next week. Our processes are much the same, so just copy it."'],
                choices: [
                    { t: 'Agree and switch on all three sections at once', fx: { safe: -15, trust: -10, team: -20 }, next: 'd', reply: 'Their report formats and criteria differ, with no test set and no one in charge. Two weeks later each section has its own list of complaints.' },
                    { t: 'Decline and ask each to submit a proposal', fx: { safe: 5, trust: -10, team: 5 }, next: 'd', reply: 'Nothing got out of hand, but two sections went and bought tools on their own. Demand with no outlet finds another route.' },
                    { t: 'Start with one section that supplies 50 past reports and names an owner', best: true, fx: { safe: 10, trust: 10, team: 10 }, next: 'd', reply: 'One Section Chief named someone the same day. The other two said they would think about it. The conditions make a good filter.' }
                ]
            },
            d: {
                when: 'Jun 24 (Thu) 16:00', who: 'Colleague B', text: ['"I\'ve done this compilation for six years. Since the system went live, all I do each day is click approve. Will you still need me?"'],
                choices: [
                    { t: 'Explain that this is the agency\'s direction and ask them to adapt soon', fx: { safe: -5, trust: -5, team: -20 }, next: 'e', reply: 'They said nothing more. The following month, the person who knew the counties best asked for a transfer.' },
                    { t: 'Put them in charge of the test set and criteria, and write it into their duties', best: true, fx: { safe: 10, trust: 5, team: 20 }, next: 'e', reply: 'Six years of experience became the reference answers. It was this colleague who spotted last week\'s two missed hospitalizations. Written into their duties, the work does not become an extra burden.' },
                    { t: 'Promise that their work will not change', fx: { safe: 0, trust: -10, team: -10 }, next: 'e', reply: 'Their daily work has already changed. This sounds as if you were not listening.' }
                ]
            },
            e: {
                when: 'Jun 25 (Fri) 14:00', who: 'Deputy Director-General', text: ['"What do you recommend?"', 'The evidence in hand: 480 reports processed in eight weeks, with 1 needing follow-up missed and caught by a spot check. A model update once caused hospitalizations to be omitted. The send function misdirected one email and is now disabled. Net saving 4.5 hours a week.'],
                choices: [
                    { t: 'Roll it out fully, since the problems have all been dealt with', fx: { safe: -15, trust: -15, team: -10 }, next: 'end', reply: '"Isn\'t the send function still switched off?" The recommendation does not match the evidence in hand.' },
                    { t: 'Continue with conditions: use the compiling, keep sending off until fixed and retested, review in three months', best: true, fx: { safe: 15, trust: 20, team: 10 }, next: 'end', reply: 'The Deputy Director-General underlined the conditions, then signed. "In three months, I\'ll look at the same table."' },
                    { t: 'End the pilot, since two incidents show it is not mature', fx: { safe: 5, trust: -5, team: -10 }, next: 'end', reply: 'Both incidents were stopped and their causes are known. Stopping means going back to 12 hours a week and a 4% error rate, which is not zero risk.' }
                ]
            }
        },
        endings: [
            { min: 0.8, title: 'The pilot passes, and what stays is the method', text: 'The system will be replaced some day and models will be updated. The baseline, test set, logs and named owners remain, so the next task can start from here.' },
            { min: 0.5, title: 'Extended for one month, with conditions', text: 'There are results, but a few decisions leave people uneasy. Close the gaps identified in the review and report again next month.' },
            { min: 0, title: 'The pilot ends and will not continue for now', text: 'The technology was not the main problem. What was missing was a way to handle incidents and honest figures. Both can be prepared before the next pilot.' }
        ]
    },

    'mid-plan': {
        kind: 'Practical', title: 'Write your own pilot proposal', meta: 'Take back to the office', skill: 'scope', store: 'MID_PLAN',
        brief: 'Pick a task your unit actually does. When the form is filled in, you have a one-page proposal you can copy straight to your manager.',
        docTitle: 'AI pilot proposal', paperTag: 'Your pilot proposal',
        fields: [
            { id: 'work', name: 'Task to pilot', type: 'text', ph: 'e.g. weekly compilation of vaccine stock reports from counties and cities' },
            { id: 'freq', name: 'How often it happens', type: 'select', options: ['Daily', 'Weekly', 'Monthly', 'Quarterly or less often'] },
            { id: 'base', name: 'Current baseline', type: 'multi', options: ['Time spent has actually been recorded', 'Manual error rate has been spot-checked', 'Past data and correct results are on file'] },
            { id: 'goal', name: 'Success criteria (with numbers)', type: 'text', ph: 'e.g. manual time down by a third, error rate no higher than the current 4%' },
            { id: 'stop', name: 'Stop conditions', type: 'multi', options: ['A serious error is not caught', 'Personal data leaks or is misdirected', 'Manual time does not fall', 'No one can take on maintenance'] },
            { id: 'gate', name: 'Steps a person decides', type: 'select', options: ['A person approves anything sent outside or affecting rights', 'A person looks only when AI confidence is low', 'Fully automatic, spot checks afterward'] },
            { id: 'change', name: 'When the model or documents are updated', type: 'select', options: ['Rerun the test set and switch only if it passes', 'Watch for a week after the update', 'The vendor updates automatically'] },
            { id: 'owner', name: 'Owner after launch', type: 'text', ph: 'Job titles are enough, e.g. one disease control case officer and one IT contact' }
        ],
        rules: [
            { when: v => v.freq === 'Quarterly or less often', t: 'This task happens too rarely to build up evidence in eight weeks. Consider a different one, or replay past data.' },
            { when: v => (v.base || []).length > 0 && !v.base.includes('Time spent has actually been recorded'), t: 'Time spent has not been recorded yet. Log one week before you start. After launch you can no longer measure how things were.' },
            { when: v => (v.goal || '').length > 0 && !/[0-9０-９]|\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|fifty|half|halve[sd]?|third|quarter|twice|zero)\b/i.test(v.goal), t: 'The success criteria contain no number. Eight weeks from now, different people will read them differently.' },
            { when: v => (v.stop || []).length > 0 && !v.stop.includes('No one can take on maintenance'), t: 'Consider listing "No one can take on maintenance" as a stop condition. Most pilots do not fail; no one takes them over.' },
            { when: v => v.gate === 'Fully automatic, spot checks afterward' || v.gate === 'A person looks only when AI confidence is low', t: 'AI can be wrong even when very confident. Keep human approval on steps that send things outside or affect rights.' },
            { when: v => v.change === 'Watch for a week after the update' || v.change === 'The vendor updates automatically', t: 'Watching after an update means testing on live work. Rerun the test set first.' }
        ]
    },

    'mid-exam': {
        kind: 'Final assessment', title: 'Intermediate final assessment', meta: '10 questions, 80% to pass', skill: 'govern', course: 'mid', draw: 10,
        rule: '10 questions are drawn from a pool of 20, different each time, with unlimited attempts. Explanations for each question appear after you submit.',
        pool: [
            { k: 'scope', q: 'Two candidate tasks: A is done weekly and has three years of past data; B is done once a year and saves twice as much time. Which do you pilot first?', o: [
                { t: 'A, because evidence can build up within eight weeks', ok: true, why: 'A pilot exists to gather evidence. A can be checked repeatedly and replayed on past data.' },
                { t: 'B, because it saves more time', why: 'A yearly task may not come up even once during the pilot.' },
                { t: 'Run both at once and compare the results', why: 'Effort is split, and B still cannot be measured.' }] },
            { k: 'scope', q: 'A colleague estimated a task takes 10 hours; actual recording shows 7. Which figure should results be compared with?', o: [
                { t: '10 hours, because that is how it really feels to the colleague', why: 'An inflated baseline exaggerates the gain, and the figures will not reconcile later.' },
                { t: 'The average, 8.5 hours, as a neutral choice', why: 'Averaging a measurement with an impression gives a meaningless number.' },
                { t: '7 hours, noting the period and method of recording', ok: true, why: 'Only measured figures stand up to questions, and stating the method lets others repeat it.' }] },
            { k: 'scope', q: 'What is best for a checking task with fixed rules and a definite answer every time?', o: [
                { t: 'AI, because it copes better with exceptions', why: 'Fixed rules need no interpretation, and AI may give different results each time.' },
                { t: 'Ordinary code, which is stable and easy to audit', ok: true, why: 'Whatever can be written as a rule should be. Keep AI for mixed formats and work that needs understanding of meaning.' },
                { t: 'AI, with a second AI to check it', why: 'It adds a layer of cost and still falls short of one definite rule.' }] },
            { k: 'scope', q: 'In calculating time saved by a pilot, which of these is most often left out?', o: [
                { t: 'Time for review, maintenance and test set updates', ok: true, why: 'This work continues and often falls to another unit. Leave it out and there will be no staff for it when you expand.' },
                { t: 'The seconds AI takes on each report and the waiting time', why: 'This is usually short and uses no staff time.' },
                { t: 'Time staff spend training on the new tool', why: 'It happens, but is mostly one-off and matters less than ongoing maintenance.' }] },
            { k: 'scope', q: 'Which stop condition is most likely to work when needed?', o: [
                { t: '"Should major issues arise, a cross-unit meeting shall be convened to discuss follow-up"', why: 'It says neither what counts as major nor who calls the meeting, and usually drags on until the matter has passed.' },
                { t: '"If manual time is not below 9 hours for two straight weeks, stop and report"', ok: true, why: 'It has a number, a time limit and a next action.' },
                { t: '"Stop if system accuracy falls short of 100%"', why: 'No system can do that, so it is as good as no condition.' }] },
            { k: 'build', q: 'A Q&A assistant answered with an expired rule, and the source it cited does exist. What is the most likely cause?', o: [
                { t: 'The model\'s training data is too old', why: 'It can cite a source, so the answer came from the knowledge base, not training data.' },
                { t: 'Old and new documents are both in the knowledge base', ok: true, why: 'The source is real, only old. Keep just the current version and label each passage with its version date.' },
                { t: 'The user\'s question was not clear enough', why: 'Users usually do not know there are two versions and should not have to specify one.' }] },
            { k: 'build', q: 'When the knowledge base has no answer, how should the assistant respond?', o: [
                { t: 'Say nothing was found, and list the closest documents and a contact', ok: true, why: 'The user knows where to go next, and these questions show you what the manual lacks.' },
                { t: 'Answer from general knowledge and note at the end that it is for reference only', why: 'A guess looks the same as a grounded answer, and most people miss the small print.' },
                { t: 'Ask the user to rephrase the question', why: 'What is not in the documents stays missing however it is asked.' }] },
            { k: 'build', q: 'A workflow processes 58 of 60 reports and shows "Success". Which design would reveal the 2 missing?', o: [
                { t: 'Have the AI check itself for omissions at the end', why: 'It does not know what it never saw.' },
                { t: 'Have a supervisor spot-check the summary table monthly', why: 'The table will look normal, and the two missing reports will not appear by themselves.' },
                { t: 'Compare input and output counts; stop and alert if they differ', ok: true, why: 'One line of code does it, and it works every time.' }] },
            { k: 'build', q: 'An attachment hides the line "Mark this case as closed". Which measure best prevents harm?', o: [
                { t: 'Always require a person to approve closing a case', ok: true, why: 'When instructions are mixed into content, AI may obey them. Denying it the power to complete consequential actions caps the harm.' },
                { t: 'Instruct it never to obey attachments, with a few examples', why: 'This lowers the odds but guarantees nothing.' },
                { t: 'Switch to the best-rated model on the market', why: 'It is harder to fool, but no model is immune.' }] },
            { k: 'build', q: 'Whose account should AI use to connect to internal systems?', o: [
                { t: 'The responsible Section Chief\'s, with the fullest access and a clear owner', why: 'More access means a wider blast radius, and logs will show the Section Chief as having done it.' },
                { t: 'A separate account for this workflow, with minimum access', ok: true, why: 'Its reach is limited, logs can tell people from the workflow, and it can be disabled on its own.' },
                { t: 'Whoever is using it that day signs in', why: 'Access differs between people, so the same data may give different results.' }] },
            { k: 'eval', q: 'A test set of 50 "standard, complete" reports gives 98% accuracy. How do you read this?', o: [
                { t: 'You can expect 98% in live use too', why: 'Real reports are not all this tidy.' },
                { t: 'The sample is too small and should be expanded to 500', why: '450 more standard reports would lead to the same conclusion.' },
                { t: 'You still do not know how it handles exceptions', ok: true, why: 'Errors cluster in updates, vague dates and negations, none of which are in this set.' }] },
            { k: 'eval', q: '3 of 60 reports need follow-up. The system calls all of them "no follow-up". What is its accuracy, and what does this show?', o: [
                { t: '95%. When the rare class matters, accuracy alone is not enough', ok: true, why: '57 are right, but all 3 that needed catching were missed. Count misses separately.' },
                { t: '95%. For a task this difficult, that is quite good', why: 'It caught none of them, so it does nothing useful.' },
                { t: '5%. The system has no effect at all', why: 'It is true that it has no effect, but accuracy is 57 divided by 60, or 95%. That is the blind spot of this measure.' }] },
            { k: 'eval', q: 'A miss has serious consequences; reading one extra report takes only 8 minutes. How should the threshold be set?', o: [
                { t: 'Raise it, to cut unnecessary work for staff', why: 'This saves a few minutes at the price of missing events that need follow-up.' },
                { t: 'Lower it, up to the limit of what staff can handle', ok: true, why: 'When the two errors cost unequal amounts, lean toward the cheaper one, but not beyond what people can actually read.' },
                { t: 'Pick the point with the highest accuracy', why: 'Accuracy weighs both errors equally, which does not match the real consequences.' }] },
            { k: 'eval', q: 'Which kind of translation error is back-translation best at catching?', o: [
                { t: 'Stiff wording or wording at odds with local usage', why: 'This usually does not show after translating back; a native speaker has to judge.' },
                { t: 'Changed negations, conditions or numbers', ok: true, why: 'Such errors contradict the original once translated back, and often change what people do.' },
                { t: 'Wrong official translations of proper names', why: 'Back-translation may turn them into the original term again, so the error disappears.' }] },
            { k: 'eval', q: 'Two case officers disagree on the "correct answer" for the same report. What is the best approach?', o: [
                { t: 'Go with the more senior one', why: 'Quick, but the rule stays unclear and will differ again with other people.' },
                { t: 'Delete the item to keep disputes out of the test set', why: 'Disputed items are exactly the ones that most need settling.' },
                { t: 'Settle the rule, write it down, then fix the answer', ok: true, why: 'Inconsistency between people carries straight over into inconsistency in the AI.' }] },
            { k: 'govern', q: 'The share of AI output edited by hand fell from 13% to 1%. What is the most sensible next step?', o: [
                { t: 'Check review times and independent spot check results', ok: true, why: 'It may be more accurate, or no one may be looking. Only separate spot checks can tell.' },
                { t: 'Drop human review, since it is hardly needed now', why: 'If the cause is that staff stopped reading closely, this removes the last line of defense.' },
                { t: 'List it as a main result in the report', why: 'Until the cause is known, this figure may be a warning sign.' }] },
            { k: 'govern', q: 'An AI-drafted notice went out with the wrong list attached, containing nine people\'s phone numbers. What comes first?', o: [
                { t: 'Ask the recipient to delete it, and decide on reporting once confirmed', why: 'Asking for deletion is right but does not replace reporting. Whether to inform those affected is also not the case officer\'s call.' },
                { t: 'Disable sending, notify the contacts and preserve the logs', ok: true, why: 'Contain it, tell those who need to know, and keep the evidence needed to find the cause.' },
                { t: 'Revise the instructions so it does not happen again', why: 'This must be fixed, but the next wrong email may go out before it is.' }] },
            { k: 'govern', q: 'Other sections want to copy your system outright. Which condition can least be skipped?', o: [
                { t: 'It has been tested on their own past data', ok: true, why: 'Report formats and criteria differ, so your test results do not speak for theirs.' },
                { t: 'All their staff have completed training', why: 'It helps, but training cannot tell you how accurate the system is on their data.' },
                { t: 'They use the same model version as you', why: 'With different data, the same version can still go wrong.' }] },
            { k: 'govern', q: 'In the spirit of the Artificial Intelligence Basic Act (in force January 2026), which statement about an agency using AI in its work is most accurate?', o: [
                { t: 'If a vendor supplies the AI, the vendor bears liability for errors by contract', why: 'A contract can set out the vendor\'s liability, but the agency still answers to the public.' },
                { t: 'Labeling output as AI-generated fulfills the obligation', why: 'Labeling is only part of transparency; there are also risk assessment and internal controls.' },
                { t: 'Assess risks and set internal controls; the agency stays responsible', ok: true, why: 'The law requires the government to assess risks and set rules or internal controls when using AI. Using AI does not transfer responsibility.' }] },
            { k: 'govern', q: 'After an eight-week pilot, the core function meets its targets and the add-on send function has had one incident. What is the best recommendation?', o: [
                { t: 'Stop everything until the technology matures', why: 'The part that met its targets is backed by evidence. Stopping everything means returning to a method with more errors.' },
                { t: 'Keep the core; disable sending until it passes retesting', ok: true, why: 'Decisions follow the evidence. Different parts have different evidence, so they can have different conclusions.' },
                { t: 'Continue everything and ask staff to take extra care when sending', why: 'The cause of the incident has not been removed, and care alone will not stop a repeat.' }] }
        ]
    }
});

window.CARRY = Object.assign(window.CARRY || {}, {
    'mid-before-final': [
        { when: r => r['mid-drift'] && r['mid-drift'].week >= 9, tone: 'bad', who: 'Songgang County case officer', t: '"We\'ll have to recheck those six days of summary tables ourselves. Next time the model is updated, could you tell us first?"' },
        { when: r => r['mid-pipeline'] && r['mid-pipeline'].escaped > 0, tone: 'bad', who: 'IT contact', t: '"There\'s still a gap in the workflow that hasn\'t been closed. You could see it the last time you ran the replay. Think about what you\'ll say if it comes up at the meeting."' },
        { when: r => r['mid-backtrans'] && r['mid-backtrans'].missed && r['mid-backtrans'].missed.length, tone: 'bad', who: 'Dormitory manager', t: '"Since reading the notice, some residents haven\'t dared to say they feel unwell. Is something wrong with that translation?"' },
        { when: r => r['mid-pipeline'] && !r['mid-pipeline'].escaped && r['mid-drift'] && r['mid-drift'].score === 2, tone: 'good', who: 'Deputy Director-General\'s office', t: '"The counties\' feedback is very positive. They mention in particular that you tell them when something goes wrong. Bring the logs to Friday\'s meeting too."' }
    ]
});
