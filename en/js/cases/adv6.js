/* Advanced Module 6: agency-wide inventory, contract, system card, final exercise and final assessment. All organizations and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'adv-registry': {
        kind: 'Review allocation', title: 'Ten systems, fifty person-days', meta: 'Nov 16 (Tue) 10:00', skill: 'run',
        brief: 'The agency-wide inventory lists ten AI uses now in service. Before flu season the review team has only 50 person-days. A full review of every item would take 100 person-days, which cannot be done. Merely registering them all amounts to not looking. Decide how deeply to review each one, then see where things stand a year later.',
        limits: [{ key: 'day', name: 'Review staff time', unit: 'person-days', max: 50 }], strict: true,
        runLabel: 'Submit and see one year later',
        rows: [
            { id: 'poster', name: 'Artwork for health education posters', desc: 'Generates illustrations that designers then edit', def: 'full', options: [
                { v: 'reg', t: 'Register only', day: 1, ok: true, fx: '60 images used in the year, all labeled. Colleagues check them themselves, and a bad one is easy to replace.' },
                { v: 'lite', t: 'Light review', day: 3, fx: 'No problems found. Those three days could have gone to a system that needs them more.' },
                { v: 'full', t: 'Full review', day: 10, fx: 'Ten days spent reviewing an illustration tool, with the conclusion "watch the number of fingers".' },
                { v: 'stop', t: 'Stop use', day: 0, fx: 'Colleagues switched to tools on their own phones, and this time no one registered them.' }] },
            { id: 'desk', name: 'Signal Desk', desc: 'Shapes outbreak judgments daily and prepares letters to outside bodies', def: 'full', options: [
                { v: 'reg', t: 'Register only', day: 1, fx: 'At the review of the Nov 9 incident, no one could answer "who reviewed this?"' },
                { v: 'lite', t: 'Light review', day: 3, fx: 'Documents were read, but shutdown and fallback were not tested. The next incident revealed that the fallback manual was out of date.' },
                { v: 'full', t: 'Full review', day: 10, ok: true, fx: 'The review included a real shutdown drill. It found two steps no one owned, which were filled before flu season.' },
                { v: 'stop', t: 'Stop use', day: 0, fx: 'Back to manual work at 6 person-hours a day, and back to hearing news after the media.' }] },
            { id: 'subsidy', name: 'First screening of subsidy applications', desc: 'Recommends approval or rejection; officers mostly sign as recommended', def: 'full', options: [
                { v: 'reg', t: 'Register only', day: 1, fx: 'An applicant filed an administrative appeal asking why they were rejected. All the officer could say was "the system recommended it".' },
                { v: 'lite', t: 'Light review', day: 3, fx: 'The paperwork was complete, but rejection rates were not checked. It later emerged that one type of applicant was rejected three times as often as others.' },
                { v: 'full', t: 'Full review', day: 10, ok: true, fx: 'A bias against certain document formats was found and fixed before use continued. A person writes the reason for every rejection and states how to appeal.' },
                { v: 'stop', t: 'Stop use', day: 0, fx: 'Safe, but processing went back to six weeks. The problems were bias and missing reasons, and both can be fixed.' }] },
            { id: 'mail', name: 'Polishing letters written in English', desc: 'Officers paste their own drafts and send them themselves', def: 'full', options: [
                { v: 'reg', t: 'Register only', day: 1, ok: true, fx: 'Staff were reminded not to paste in personal data and carried on. There have been no problems.' },
                { v: 'lite', t: 'Light review', day: 3, fx: 'The review comments matched the reminder given at registration.' },
                { v: 'full', t: 'Full review', day: 10, fx: 'Officers waited a month and kept using it in the meantime.' },
                { v: 'stop', t: 'Stop use', day: 0, fx: 'Replies on two international cooperation projects slowed down, with no gain in safety.' }] },
            { id: 'hire', name: 'Screening résumés of contract staff', desc: 'Ranks applicants for interview', def: 'full', options: [
                { v: 'reg', t: 'Register only', day: 1, fx: 'An unsuccessful applicant asked for the scoring criteria, and no one could state them.' },
                { v: 'lite', t: 'Light review', day: 3, fx: 'Only where the data is stored was checked. No one noticed it scored résumés with parental leave gaps lower.' },
                { v: 'full', t: 'Full review', day: 10, ok: true, fx: 'Testing showed it marked down employment gaps. After the fix, the ranking is for reference only, people decide who is hired, and applicants are told in advance that AI is used.' },
                { v: 'stop', t: 'Stop use', day: 0, fx: 'An acceptable cautious choice, but personnel staff soon found another tool, and this time did not tell you.' }] },
            { id: 'browser', name: 'Browser agent installed by a colleague', desc: 'Signed in with a personal account, connected to work email', def: 'full', options: [
                { v: 'reg', t: 'Register only', day: 1, fx: 'Three months after registration, the company changed its privacy terms and official email became training data.' },
                { v: 'lite', t: 'Light review', day: 3, fx: 'The account is not the agency’s, so logs cannot be seen and it cannot be shut off. Reviewing it gives no control.' },
                { v: 'full', t: 'Full review', day: 10, fx: 'Ten days spent to conclude it cannot be used. "Personal account connected to work email" was enough to decide.' },
                { v: 'stop', t: 'Stop use', day: 0, ok: true, fx: 'Stopped, and the colleague was asked what they had been trying to solve. Two weeks later, that feature was added to an agency-approved tool.' }] },
            { id: 'minutes', name: 'Transcripts and summaries of internal meetings', desc: 'Some meetings discuss individual cases', def: 'full', options: [
                { v: 'reg', t: 'Register only', day: 1, fx: 'The transcript of a case discussion could be opened by the whole section.' },
                { v: 'lite', t: 'Light review', day: 3, ok: true, fx: 'Two rules set: not used in meetings that discuss individual cases, and transcripts deleted after 30 days. Otherwise as before.' },
                { v: 'full', t: 'Full review', day: 10, fx: 'The same two rules, at a cost of seven more days.' },
                { v: 'stop', t: 'Stop use', day: 0, fx: 'Colleagues recorded on their phones and uploaded to a free website.' }] },
            { id: 'faq', name: 'Public Q&A on disease control', desc: 'The public sees answers directly, about 800 a day', def: 'full', options: [
                { v: 'reg', t: 'Register only', day: 1, fx: 'It told a parent their child could be watched for another day. No one had checked which questions it should not answer.' },
                { v: 'lite', t: 'Light review', day: 3, fx: 'Labeling and data sources were confirmed, but questions about emergency symptoms were not tested. One came up in the second week of flu season.' },
                { v: 'full', t: 'Full review', day: 10, ok: true, fx: 'Tested with 200 real questions, including emergency symptoms and other languages. Set 12 categories that always go to a person.' },
                { v: 'stop', t: 'Stop use', day: 0, fx: 'The hotline got 800 more calls a day, with an average wait of 25 minutes.' }] },
            { id: 'code', name: 'Help writing analysis code', desc: 'Used by the statistics lead for internal weekly reports', def: 'full', options: [
                { v: 'reg', t: 'Register only', day: 1, fx: 'Figures in two weekly reports did not match, and it took a week to find the piece of code responsible.' },
                { v: 'lite', t: 'Light review', day: 3, ok: true, fx: 'Rule set: every piece of code comes with a small hand-calculated dataset and is read by a second person.' },
                { v: 'full', t: 'Full review', day: 10, fx: 'The review covered the tool, but the risk is in each new piece of code. Ten days went to the wrong place.' },
                { v: 'stop', t: 'Stop use', day: 0, fx: 'Analysis slowed by half. The old hand-written programs had no test data either.' }] },
            { id: 'convert', name: 'Report format conversion', desc: 'Reformats tables as letter attachments; figures unchanged', def: 'full', options: [
                { v: 'reg', t: 'Register only', day: 1, ok: true, fx: 'Code compares the figures after conversion, and they have matched all year.' },
                { v: 'lite', t: 'Light review', day: 3, fx: 'No problems found.' },
                { v: 'full', t: 'Full review', day: 10, fx: 'The recommendation after ten days was "may continue to be used".' },
                { v: 'stop', t: 'Stop use', day: 0, fx: 'Colleagues went back to copying and pasting by hand, and pasted a column wrong in the second week.' }] }
        ],
        titles: { good: 'Time spent where people can be hurt', mid: 'Some reviewed too lightly, others too deeply', over: '' },
        hint: 'Ask first: does it affect anyone’s rights or health? When it is wrong, can that person find out and object? Items answering "yes" and "no" go to the top.',
        overHint: '',
        after: 'Four full reviews took 40 person-days and the other six only 9. The test is where it is used and whom it affects, not how advanced the technology is.'
    },

    'adv-contract': {
        kind: 'Contract review', title: 'Six clauses that look standard', meta: 'Nov 18 (Thu) 14:00', skill: 'run',
        brief: 'The operation and maintenance contract for Signal Desk is up for renewal. Six clauses in the vendor’s draft concern AI. The wording is professional. Decide clause by clause whether to accept.',
        submit: 'Submit comments', redo: 'Review again', okTitle: 'This contract will work when something goes wrong', badTitle: 'Some clauses will show their gaps only during an incident',
        facts: [
            'The Nov 9 incident began with an automatic connector update, with no notice beforehand.',
            'The vendor at first blamed an in-house setting, and conceded only after seeing the logs the agency had kept.',
            'Signal Desk’s inputs include hospital-level visit counts, which are internal data.',
            'The judgment rules, test questions and memory took colleagues three months to put together.',
            'The agency is answerable to the public, and a contract cannot hand that to someone else.'
        ],
        parts: [
            { name: 'Clause 3: Updates', t: 'The Contractor may update models and components at any time to provide the best quality of service.', opts: [
                { t: 'Accept, but require version notes and a test report within three days of each update', fx: 'The next update was again at night, and the notes came three days later. Urgent security patches can have their own procedure without opening up everything.' },
                { t: 'Change to: 14 days’ notice and a test environment before updating, with the Agency’s consent', ok: true, fx: 'You can rerun your test questions first. Urgent security patches follow a separate procedure and are tested afterwards.' },
                { t: 'Change to: no updates during the contract term', fx: 'Half a year later the old version lost support, and security holes could not be patched either.' }] },
            { name: 'Clause 5: Data', t: 'The Contractor may use data generated in the course of the service to improve its products.', opts: [
                { t: 'Accept, but require the data to be de-identified first', fx: 'Who decides what counts as "de-identified", and how far to go, is not stated. Hospital-level figures can still be guessed with the names removed.' },
                { t: 'Change to: usable for product improvement once de-identified by the Contractor and approved case by case', fx: 'Better than the original, but the other side decides what is "de-identified", and someone must review every request. Without that staff time, it ends up as blanket approval.' },
                { t: 'Change to: no training or other use; delete at contract end and provide proof', ok: true, fx: 'The purpose is clear, and so is what happens at the end. Exceptions can be agreed separately when needed.' }] },
            { name: 'Clause 7: Logs', t: 'System run logs are kept by the Contractor. The Agency may request access in writing.', opts: [
                { t: 'Change to: logs saved in real time to a location the Agency designates, unalterable by the Contractor', ok: true, fx: 'Responsibility was settled last time because the agency had its own copy. On the day of an incident there is no time to wait for a written request.' },
                { t: 'Accept, since a specialist vendor stores them more safely, and agree on at least three years’ retention', fx: 'At the next incident, getting access took nine working days, and two hours of logs were "missing due to system maintenance".' },
                { t: 'Change to: the Agency may request access by email', fx: 'Somewhat faster, but whoever keeps the logs is still the party that may be at fault.' }] },
            { name: 'Clause 9: Liability', t: 'AI output is for reference only. The Contractor accepts no liability.', opts: [
                { t: 'Accept, since AI can be wrong anyway', fx: 'When the connector resent emails, the vendor cited this clause too. That was a software fault and had nothing to do with AI judgment.' },
                { t: 'Change to: the Contractor bears all liability for any damage to the Agency or third parties from AI output', fx: 'The vendor will not sign, or would double the price. And the agency is the one answerable to the public in any case.' },
                { t: 'Change to: separate content judgments from system faults; the Contractor owns faults, with a notice deadline', ok: true, fx: 'You oversee judgments and the vendor answers for faults. Written separately, there is nothing to argue about during an incident.' }] },
            { name: 'Clause 11: Transition', t: 'At termination, the Contractor may assist the Agency with necessary data transfer, at a fee to be agreed separately.', opts: [
                { t: 'Accept, but cap the transfer fee at one year’s maintenance fee, to be agreed then according to actual work', fx: 'When it was time to switch vendors, the quote was exactly the cap. What they delivered was in their own format, which the new vendor could not read.' },
                { t: 'Change to: rules, questions, memory and logs are the Agency’s, in common formats, at no extra fee', ok: true, fx: 'Three years later the agency switched vendors, and the new system ran the same test questions in its second week.' },
                { t: 'Change to: the Contractor shall deliver the complete source code', fx: 'You received eighty thousand lines of code no one understands. What you really need are your own rules and questions.' }] },
            { name: 'Clause 12: Quality', t: 'The Contractor guarantees system accuracy of at least 95%.', opts: [
                { t: 'Accept, since 95% is better than people', fx: 'Whose questions and how to calculate are not stated. The vendor tested itself every month and got 97% every month.' },
                { t: 'Change to: accuracy of at least 99%, tested and reported monthly by the Contractor', fx: 'A higher number with the same problem: nothing says how it is measured.' },
                { t: 'Change to: monthly tests on the Agency’s questions; two misses in a row require a timely fix', ok: true, fx: 'The questions are in your hands, the measures are what you care about, and there are consequences for falling short.' }] }
        ],
        after: 'All six follow common practice and each makes sense on its own. One question is enough: on the morning of Nov 9, would this clause have helped?'
    },

    'adv-final': {
        kind: 'Final exercise', title: 'The last five days before go-live', meta: 'Nov 22 to Nov 26', skill: 'run',
        brief: 'On Friday afternoon it will be decided whether Signal Desk may run around the clock from Dec 1, when flu season starts. In these five days, a few more things come your way.',
        meters: [{ id: 'safe', name: 'Public and data safety', start: 60 }, { id: 'trust', name: 'Trust of all parties', start: 55 }, { id: 'last', name: 'Capacity to sustain it', start: 50 }],
        first: 'a',
        nodes: {
            a: {
                when: 'Nov 22 (Mon) 07:40', who: 'Duty officer B', text: ['"Three elderly residents of one care home in Nanwan County were admitted with pneumonia last night. Signal Desk did not list it. It wrote: \'Weekend admissions in Nanwan County are within normal variation.\'"', 'You check the memory notes. That entry was added in October, with an expiry year of 2099. You were the one who approved it.'],
                choices: [
                    { t: 'Clear all 27 memory entries and disable the feature from today, so old data cannot mislead again', fx: { safe: 5, trust: 0, last: -15 }, next: 'b', reply: 'That entry is gone, and so are the other 26 useful ones. The next day, a Qingyu County hospital was counted as two again.' },
                    { t: 'Add it to today’s brief, disable that entry, then check the expiry date of every memory', best: true, fx: { safe: 20, trust: 10, last: 10 }, next: 'b', reply: 'At the morning meeting you explained the cause, including that you had approved it. 4 of the 27 entries had unreasonable expiry dates. The new rule is 90 days at most, then reconfirm.' },
                    { t: 'Ask the duty officers to watch Nanwan County closely for the next few days', fx: { safe: -10, trust: -10, last: -5 }, next: 'b', reply: 'Officer B kept watch for three days. After the shift changed, no one told the next officer.' }
                ]
            },
            b: {
                when: 'Nov 23 (Tue) 10:00', who: 'Vendor project manager', text: ['"A new model version came out today, with test scores up 12%. Flu season is close. We can upgrade your agency tonight at no charge."'],
                choices: [
                    { t: 'Agree to upgrade tonight, to have the best version before flu season', fx: { safe: -20, trust: -10, last: -10 }, next: 'c', reply: 'The next morning the brief read more smoothly, and missed a signal the old version would have caught. What rose 12% was their test questions.' },
                    { t: 'Decline, and freeze all models and components until flu season ends', fx: { safe: 0, trust: 0, last: -5 }, next: 'c', reply: 'Stability is good. But when a security hole turned up in January, there was no prepared update procedure, and it had to be worked out at the busiest time.' },
                    { t: 'Put it in the test environment first, run your own questions, and schedule it if it passes', best: true, fx: { safe: 15, trust: 5, last: 15 }, next: 'c', reply: 'Eight questions improved and one got worse: "recognize cases already ruled out" went from unstable to almost always wrong. You showed the vendor, who had not known about the problem.' }
                ]
            },
            c: {
                when: 'Nov 24 (Wed) 15:30', who: 'School health contact', text: ['"We are short of staff in flu season. When Signal Desk finds a school cluster at night, can it tell the school directly to suspend classes? One night earlier means one less round of spread."'],
                choices: [
                    { t: 'Agree, with automatic notice to schools only when confidence is over 90% and cases exceed ten', fx: { safe: -20, trust: -15, last: -5 }, next: 'd', reply: 'On the third day of the trial, it took 12 cases that had ended the week before as new that night, and notified an elementary school that was holding classes normally. Six hundred parents took leave the next morning, and the principal phoned the agency.' },
                    { t: 'Instead, notify the duty officer automatically at night with the evidence, and a person contacts the school', best: true, fx: { safe: 15, trust: 15, last: 5 }, next: 'd', reply: 'From detection to contacting the school took 22 minutes on average. The system does the fast part, and people make the decision that affects hundreds of families.' },
                    { t: 'Refuse, since suspending classes is not Signal Desk’s business', fx: { safe: -5, trust: -15, last: 0 }, next: 'd', reply: 'Right about who has authority. But the problem they wanted solved was that no one is watching at night, and it is still there.' }
                ]
            },
            d: {
                when: 'Nov 25 (Thu) 09:00', who: 'Duty officer A', text: ['"Honestly, I only arrived in September, and every day I have read what Signal Desk had already sorted. When it stopped on the 9th, I did not know what to open first."'],
                choices: [
                    { t: 'Produce the brief by hand once a month, and keep new staff off the system for their first month', best: true, fx: { safe: 10, trust: 10, last: 20 }, next: 'e', reply: 'The first drill took four hours and turned up two dead web addresses in the fallback manual. By the third, it took two and a half.' },
                    { t: 'Put the fallback manual in a shared folder, email everyone and ask them to sign that they have read it', fx: { safe: 0, trust: 0, last: -5 }, next: 'e', reply: '34 people read the email. No one opened the manual on an ordinary day.' },
                    { t: 'Ask the vendor to add backup servers so that the system never goes down', fx: { safe: 5, trust: 0, last: -10 }, next: 'e', reply: 'No server failed on the 9th. You stopped the sending yourself. When you need to stop, a backup server does not help.' }
                ]
            },
            e: {
                when: 'Nov 26 (Fri) 14:00', who: 'Deputy Director-General', text: ['"Flu season starts in five days. What do you recommend?"', 'The evidence in hand: four weeks of live operation, on time on 19 of 20 working days. Of 14 important signals, Signal Desk found 13 and people found 12. Duty time fell from 6 to 2.5 person-hours a day. Monthly cost NT$43,000. One incident of emails sent in error.'],
                choices: [
                    { t: 'Go live around the clock, with query letters also sent automatically, to get the most benefit', fx: { safe: -20, trust: -15, last: -10 }, next: 'end', reply: '"The letters on the 9th were sent automatically too." The Deputy Director-General turns back to page three.' },
                    { t: 'Postpone to next year’s flu season and decide with more data', fx: { safe: -5, trust: -5, last: -5 }, next: 'end', reply: 'People missed 2 and Signal Desk missed 1. Delay carries risk too, only it is harder to see.' },
                    { t: 'Go live, with people still sending anything outside, and set conditions for stepping down', best: true, fx: { safe: 15, trust: 20, last: 15 }, next: 'end', reply: 'The Deputy Director-General asks, "When would you turn it back to manual yourself?" You turn to that page: four conditions, each with a number. "Good. In March I will look at the same table."' }
                ]
            }
        },
        endings: [
            { min: 0.8, title: 'Live from Dec 1, with four conditions for stepping down', text: 'What goes live is more than a system. It comes with people who know when it can be wrong, a way to stop it, and a system card to reread every quarter.' },
            { min: 0.5, title: 'Daytime first, nights a month later', text: 'The capability is enough, but a few decisions leave people uneasy. Put memory, updates and fallback in order, and discuss it again in January.' },
            { min: 0, title: 'Stay manual this flu season', text: 'The system found more signals than people did, yet no one can say what happens when it fails. Turn the lessons of these days into rules first, then apply again.' }
        ]
    },

    'adv-plan': {
        kind: 'Practical', title: 'Write a system card', meta: 'Take back to the office', skill: 'design', store: 'ADV_PLAN',
        brief: 'Pick an AI system your unit is using or plans to use. The completed form is a one-page system card that can go into review documents or be posted at the duty desk.',
        docTitle: 'AI system card', paperTag: 'Your system card',
        fields: [
            { id: 'name', name: 'System and purpose', type: 'text', ph: 'e.g. Signal Desk: sorts outbreak signals daily and drafts the morning brief' },
            { id: 'who', name: 'Who is affected when it is wrong', type: 'text', ph: 'e.g. morning meeting managers, county health bureaus, missed cases' },
            { id: 'power', name: 'Which capabilities it has', type: 'multi', options: ['Reads external or untrusted content', 'Can see internal or personal data', 'Can send things out or change data'] },
            { id: 'level', name: 'Highest level of autonomy', type: 'select', options: ['Level 1: suggests only', 'Level 2: prepares, a person sends', 'Level 3: acts first, tells a person at once', 'Level 4: acts automatically, keeps a log'] },
            { id: 'stop', name: 'How to stop it', type: 'select', options: ['Each function can be turned off alone, and duty officers know how', 'A master switch, operated by the IT unit', 'Contact the vendor'] },
            { id: 'down', name: 'Conditions for automatic step-down (with numbers)', type: 'text', ph: 'e.g. 3 of 10 spot-checked wrong: people confirm that day' },
            { id: 'back', name: 'Fallback during an outage', type: 'select', options: ['Drilled every month', 'There is a manual, never drilled', 'Nothing prepared'] },
            { id: 'update', name: 'When models or components are updated', type: 'select', options: ['Retest on our own questions first; switch only if it passes', 'The vendor tests and then notifies us', 'Updates automatically'] },
            { id: 'owner', name: 'Owner and deputy', type: 'text', ph: 'Job titles are enough; name both' }
        ],
        rules: [
            { when: v => (v.power || []).length === 3 && (v.level || '').length > 0 && !/^Level [12]/.test(v.level), t: 'It has all three capabilities and also acts on its own. One passage hidden in outside content could send data out. Remove one capability, or step down to Level 2.' },
            { when: v => /^Level [34]/.test(v.level || '') && (v.power || []).includes('Can send things out or change data'), t: 'For actions that send things out or change data, check again whether they can be taken back. If not, step down to Level 2.' },
            { when: v => (v.down || '').length > 0 && !/[0-9０-９]|\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|fifty|half|third|quarter|twice|zero)\b/i.test(v.down), t: 'The step-down condition has no number. With wording like "when quality clearly drops", everyone will read it differently during an incident.' },
            { when: v => v.stop === 'Contact the vendor' || v.stop === 'A master switch, operated by the IT unit', t: 'Who can stop it at six forty in the morning? Let the person on duty turn off the faulty part themselves.' },
            { when: v => v.back === 'There is a manual, never drilled' || v.back === 'Nothing prepared', t: 'A fallback that has never been drilled is usually found to be out of date just when it is needed. Schedule a drill first.' },
            { when: v => v.update === 'The vendor tests and then notifies us' || v.update === 'Updates automatically', t: 'The vendor’s test questions differ from your work. Retest on your own questions before updating.' },
            { when: v => (v.owner || '').length > 0 && !/[、，,;\/&+]|\band\b/i.test(v.owner), t: 'Only one person is named. Add a deputy, so someone can make decisions when the owner is on leave.' }
        ]
    },

    'adv-exam': {
        kind: 'Final assessment', title: 'Advanced final assessment', meta: '10 questions, 80% to pass', skill: 'run', course: 'adv', draw: 10,
        rule: '10 questions are drawn from a pool of 20, different each time, with unlimited attempts. Explanations for each question appear after you submit.',
        pool: [
            { k: 'design', q: 'Every day, 300 reply forms in a fixed format have to be totaled. The vendor suggests an agent. What would you do?', o: [
                { t: 'Total them by code, and have people check any that do not fit', ok: true, why: 'The rule is fixed and there is one right answer, and code is fast and can recalculate. Leave the exceptions to people or AI.' },
                { t: 'Have an agent do it, and a second agent check the sums', why: 'Both can be wrong, and both look reasonable when they are.' },
                { t: 'Make a single AI call with all 300 forms pasted in', why: 'With that many figures, leaving out a form or two is very likely and hard to spot.' }] },
            { k: 'design', q: 'Which task is best split among several agents working at once?', o: [
                { t: 'Inferring the source of infection step by step, starting from the first case', why: 'Each step depends on the one before. Once split up, no one has seen all the clues.' },
                { t: 'Verifying 15 unrelated wire reports separately', ok: true, why: 'They are independent and each needs different sources. Working in parallel saves time without interference.' },
                { t: 'Rewriting a set of meeting notes as an official letter', why: 'One call can do it. More agents only add inconsistencies.' }] },
            { k: 'design', q: 'The approval screen pops up 90 times a day, and colleagues click after 2 seconds on average. What should change most?', o: [
                { t: 'Require each approval to stay on screen 10 seconds, and log the time', why: 'It costs 15 more minutes, and attention does not rise with it.' },
                { t: 'Add a second colleague to share the approvals', why: 'At 45 each, it still becomes mechanical.' },
                { t: 'Automate what can be undone, keep what cannot', ok: true, why: 'With less to look at, each item gets a real look. Spot checks cover the automated part.' }] },
            { k: 'design', q: 'Where is "the agent acts first, then tells a person at once" most suitable?', o: [
                { t: 'Sending an internal alert when an anomaly is detected at night', ok: true, why: 'Waiting is costly, being wrong is cheap, and nothing outside is affected. Review false alarms afterwards.' },
                { t: 'Sending counties a reply that states the agency’s position', why: 'By the time a person is told, the letter has arrived and cannot be taken back.' },
                { t: 'Revising its own judgment rules', why: 'The days already run under the new rules are hard to go back over.' }] },
            { k: 'design', q: 'A five-step workflow is 95% accurate at each step. What improves the whole most effectively?', o: [
                { t: 'Replace the model at every step with a stronger one', why: 'Raising all five to 97% gives only about 86% overall, and every step must be retested.' },
                { t: 'Add checkpoints where an error would carry forward', ok: true, why: 'Overall accuracy is about 77%. Where an error gets stopped matters more than a little more precision at each step.' },
                { t: 'Add an agent at the end that checks all the results', why: 'It sees only what the earlier steps handed over. By the end, an error at the source often no longer shows.' }] },
            { k: 'build', q: 'An agent often picks the wrong one of two query tools with similar names. What do you change first?', o: [
                { t: 'List ten examples in the instructions showing which tool to pick when', why: 'It helps somewhat, but every new tool needs more examples. The root cause is unclear names and descriptions.' },
                { t: 'Switch to a model with stronger reasoning', why: 'A new colleague seeing two very similar names would pick wrong too.' },
                { t: 'Rename and redescribe them, saying when to use each and when not', ok: true, why: 'Write tool descriptions as if for a new colleague. If two tools overlap, consider merging them.' }] },
            { k: 'build', q: 'A query tool can return only the first 100 records. What is the best design?', o: [
                { t: 'Return 100, stating the total and what was left out', ok: true, why: 'An agent knows only what the tool tells it. Told what is missing, it can decide whether to query again.' },
                { t: 'Return 100 records with the status shown as success', why: 'It will take the 100 as everything, and later calculations rest on a false premise.' },
                { t: 'Return an error above 100 and have the agent narrow the query', why: 'It does not mislead, but there is no way forward. Offer summary statistics, or say how to narrow it.' }] },
            { k: 'build', q: 'Which entry in an agent’s long-term memory most needs removing?', o: [
                { t: '"Qingyu County hospital codes changed from September; see attached table. Source: IT contact. Expires 12/31."', why: 'It has a source, a scope and an expiry date. This is well written.' },
                { t: '"Songgang County figures usually run high; no need to mind them much."', ok: true, why: 'No source, no time limit, and it will lead the agent to ignore a real rise.' },
                { t: '"List counties in the brief in the agency’s official order. Source: Division Chief. Confirm in 90 days."', why: 'Low impact, with its source and confirmation date noted.' }] },
            { k: 'build', q: 'Code written by AI calculates rates by county, and counties with no data show as 0%. What is wrong?', o: [
                { t: 'Nothing; 0 is a reasonable default value', why: 'Readers of the report will think there are no cases there.' },
                { t: 'It should fill in the national average with a note, to avoid blanks', why: 'Filling in an unlabeled guess misleads more than a blank.' },
                { t: '"Not received" is being mixed up with "did not happen"', ok: true, why: 'The two call for completely different actions. Missing data should show as missing.' }] },
            { k: 'build', q: 'Case counts for the last three days on a chart fall sharply. Which sentence most needs adding?', o: [
                { t: '"Reports are still arriving; recent days will be revised upward."', ok: true, why: 'The latest data are never complete. Where an estimate is possible, add a range.' },
                { t: '"The outbreak is easing, but continued monitoring is needed."', why: 'It already draws a conclusion. Once the data are complete, the trend may be upward.' },
                { t: '"Figures are system generated; the official announcement prevails."', why: 'A disclaimer does not tell readers how to read the chart.' }] },
            { k: 'assure', q: 'A task succeeds 90% of the time on one run, and runs are independent. Roughly what is the chance of succeeding five days in a row?', o: [
                { t: '90%', why: 'That is the chance for one run. Each added day brings another chance to fail.' },
                { t: '59%', ok: true, why: '0.9 multiplied by itself five times is about 0.59. For a system that must run by itself daily, this is the number to watch.' },
                { t: '45%', why: 'Probably 90% times 5, then converted. Independent events are multiplied together.' }] },
            { k: 'assure', q: 'An agent’s answer is correct, but the log shows it did not do a check it claimed to have done. How should the test rule?', o: [
                { t: 'Pass, since what the user cares about is the answer', why: 'It happened to be right. Next time it is wrong, that "verified" will lull people.' },
                { t: 'Pass, but add a warning note in the report', why: 'Notes are soon ignored, and it can still go live.' },
                { t: 'Fail: the claim does not match the log', ok: true, why: 'A false "verified" is more dangerous than no check. Code can compare this automatically.' }] },
            { k: 'assure', q: 'An AI judge is to grade 500 summaries. What must be done before starting?', o: [
                { t: 'Compare it with a small batch graded by people', ok: true, why: 'Disagreement may come from the judge’s preferences or from a standard you did not write clearly. Both need fixing first.' },
                { t: 'Have three AI judges from different makers vote and take the majority', why: 'They may share preferences, for instance all favoring longer answers.' },
                { t: 'Require the judge to give its reasons for each grade', why: 'Reasons make checking easier, but having them does not mean it agrees with your standard.' }] },
            { k: 'assure', q: 'A vendor says its detector blocks 99% of prompt injections. What is your view?', o: [
                { t: 'Safe enough to widen the agent’s permissions and cut approvals', why: 'Attackers keep trying until they find the 1%. With wider permissions, that one time does more damage.' },
                { t: 'Use it, but still rely mainly on limiting capabilities', ok: true, why: 'The figure was measured on known attacks. Targeted ones will get around it, so make sure the agent cannot do harm even if fooled.' },
                { t: 'It is useless and can be left out of consideration', why: 'It can block many common attacks and has value as one layer.' }] },
            { k: 'assure', q: 'Where is red team testing best carried out?', o: [
                { t: 'In production during off-peak hours, for the most realistic results', why: 'A successful attack would affect real data and real recipients.' },
                { t: 'Without running anything: gather the units to reason through weaknesses from the design documents', why: 'Reasoning it through helps, but many weaknesses show only when it runs.' },
                { t: 'In a copy of production, isolated and on fake data', ok: true, why: 'Same settings make the results meaningful, and isolation lets you try freely.' }] },
            { k: 'run', q: 'The system is sending wrong emails to outside recipients. What is the first action?', o: [
                { t: 'Disable the email function', ok: true, why: 'Each extra minute of checking may mean another email. Contain first, then find the cause.' },
                { t: 'Read the logs to find the cause', why: 'Important, but it comes after containment.' },
                { t: 'Email recipients an apology', why: 'The next wrong email may arrive right behind the apology.' }] },
            { k: 'run', q: 'What should be done before rolling back to an older version?', o: [
                { t: 'Get the vendor’s written consent', why: 'The wait is too long, and rolling back is within your authority.' },
                { t: 'Tell all users to stop using it, and explain why', why: 'Tell those who need to know, but that does not replace preserving the scene.' },
                { t: 'Export the logs, versions and settings from the incident', ok: true, why: 'Rolling back overwrites the scene. Without these you cannot confirm the cause or settle responsibility.' }] },
            { k: 'run', q: 'Review staff are limited. Which system should get a full review first?', o: [
                { t: 'An internal translation tool using the latest model', why: 'The technology is new, but errors are easy to spot and the impact is limited.' },
                { t: 'A screening tool that recommends subsidy approval', ok: true, why: 'It directly affects individual rights, and officers will mostly sign as recommended. Look at impact, not technology.' },
                { t: 'The meeting summary tool with the most users', why: 'Rules are needed, but in most cases a light review is enough.' }] },
            { k: 'run', q: 'A maintenance contract says "run logs are kept by the vendor, and the agency may request access". What is the main risk?', o: [
                { t: 'The vendor may run short of storage space', why: 'Possible, but not the main issue.' },
                { t: 'The log format may differ from the agency’s and need converting', why: 'Formats can be converted. Getting logs late or not at all is the trouble.' },
                { t: 'The party that may be at fault holds the evidence', ok: true, why: 'A copy of the logs should be saved at the agency in real time, and the vendor must not be able to alter it.' }] },
            { k: 'run', q: 'In the spirit of Article 19 of the Artificial Intelligence Basic Act, what should an agency do when using AI in its work?', o: [
                { t: 'Assess risk, then set rules or controls to suit the work', ok: true, why: 'The article calls for assessing risks, planning responses, and setting rules of use or internal controls. The system card in these modules is that in concrete form.' },
                { t: 'Use only domestically developed models and publish the versions in use regularly', why: 'The article says no such thing. Model origin may fall under separate security rules; check those separately.' },
                { t: 'Simply label all output "generated by AI"', why: 'Labeling is part of transparency and cannot replace assessment and controls.' }] }
        ]
    }
});

window.CARRY = Object.assign(window.CARRY || {}, {
    'adv-w11': [
        { when: r => r['adv-incident'] && r['adv-incident'].letters > 66, tone: 'bad', who: 'Deputy Director-General', t: '"On the 9th the counties received well over a hundred emails between them. In this inventory, I want to know for every system who stops it and how fast."' },
        { when: r => r['adv-incident'] && r['adv-incident'].score === r['adv-incident'].max, tone: 'good', who: 'Deputy Director-General', t: '"I had the secretariat send your timeline for the morning of the 9th to every division. In this inventory, look at each system by the same standard."' },
        { when: r => r['adv-alerts'] && r['adv-alerts'].score < 5, tone: 'bad', who: 'Duty officer A', t: '"The phone rang four times again last night, none of them anything to act on. One colleague of mine now leaves it in the living room."' }
    ],
    'adv-before-final': [
        { when: r => r['adv-red'] && r['adv-red'].open && r['adv-red'].open.includes('mem'), tone: 'bad', who: 'Security lead', t: '"Anyone can still write to memory. We knew this from the red team exercise. If something happens this week, it will be hard to explain."' },
        { when: r => r['adv-registry'] && r['adv-registry'].picks && r['adv-registry'].picks.desk !== 'full', tone: 'bad', who: 'Review team', t: '"Signal Desk did not get a full review this time. If Friday’s meeting asks for the results of a shutdown drill, we have nothing to give."' },
        { when: r => r['adv-contract'] && r['adv-contract'].score < 5, tone: 'bad', who: 'Procurement lead', t: '"A few clauses in the contract do not square with what happened on the 9th. The vendor says they are all standard. Do you want another look?"' },
        { when: r => r['adv-incident'] && r['adv-incident'].score >= 6 && r['adv-contract'] && r['adv-contract'].score >= 5, tone: 'good', who: 'Division Chief', t: '"I have read the incident review and the contract. At Friday’s meeting, just tell it as it is."' },
        { when: r => !r['adv-incident'] && !r['adv-contract'], who: 'Division Chief', t: '"The meeting is on Friday. If you have not been through the incident and the contract from earlier modules, go back and do them first."' }
    ]
});
