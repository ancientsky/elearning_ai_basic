/* Intermediate Module 1: choosing the pilot topic, baselines, and stop conditions. All units and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'mid-portfolio': {
        kind: 'Scoping exercise', title: 'Eight proposals, twenty person-days', meta: 'May 4 (Tue) 10:00', skill: 'scope',
        brief: 'The sections have sent in eight tasks they want to use AI for. The IT unit can give you 20 person-days over these eight weeks. Pick the ones you will pilot. You do not have to use them all.',
        budget: 20,
        items: [
            { name: 'Compiling county cluster reports', desc: 'Turn the weekly reports from counties and cities into one table.', cost: 9, hours: 7, fit: 2, facts: ['About 60 a week, in varying formats', 'Last year’s reports and hand-compiled results are on file', 'A case officer can spot errors against the original'], fx: 'New reports arrive every week for testing, and old data shows what is right. By week three you can tell whether it is worth continuing.' },
            { name: 'Automatic closure of cluster events', desc: 'AI reads the investigation report and marks the event closed.', cost: 8, hours: 6, fit: 0, facts: ['About 25 a month', 'Closed events are no longer followed', 'The criteria live in individual officers’ experience'], fx: 'In week five an event was closed early and two more cases appeared later. No one could explain what the decision had been based on.' },
            { name: 'Q&A on internal procedure manuals', desc: 'Colleagues ask questions to search manuals and internal notices.', cost: 7, hours: 4, fit: 2, facts: ['140 manuals and notices, with version dates', 'New staff ask about three times a day', 'Answers cite sources that link to the original'], fx: 'The scope is clear and answers can be traced to the source. The questions it cannot answer show you what the manuals are missing.' },
            { name: 'Draft remarks for the Director-General', desc: 'Generate talking points before press conferences.', cost: 5, hours: 2, fit: 1, facts: ['About 3 times a month', 'A different topic each time', 'Officers already revise them line by line'], fx: 'It can be built, but it is used three times a month, six times in eight weeks, which shows nothing. Drafting in a chat tool is enough.' },
            { name: 'Automatic replies to public email', desc: 'AI reads each message and replies to the sender directly.', cost: 8, hours: 9, fit: 0, facts: ['About 200 messages a week', 'About 20% involve personal medical details', 'A sent reply cannot be recalled'], fx: 'It saved the most time. In week four it told a symptomatic person to “wait and see,” and that person sought care three days late.' },
            { name: 'Meeting minutes', desc: 'Produce summaries and action items from recordings.', cost: 4, hours: 3, fit: 2, facts: ['5 internal meetings a week', 'A transcript is available for comparison', 'The chair confirms before release'], fx: 'Cheap to build, used every week, and someone already confirms before release. Colleagues feel the benefit quickly.' },
            { name: 'Three-year epidemic trend forecast', desc: 'Predict next year’s case counts by county.', cost: 14, hours: 1, fit: 1, facts: ['Results can only be verified a year later', 'Reporting rules changed three times in recent years', 'No one currently makes decisions from forecasts'], fx: 'It used 70% of the effort, and in eight weeks there was no way to know whether it was accurate. This needs statistical expertise and more time.' },
            { name: 'Travel expense document check', desc: 'Check claims for missing documents.', cost: 5, hours: 2, fit: 1, facts: ['About 30 a week', 'Fixed rules that code can check', 'An error only means sending the missing paper'], fx: 'Worth automating, but the rules are fixed. Ordinary code is cheaper and gives the same result every time.' }
        ],
        titles: { good: 'All three topics have measurable results and someone checking them', mid: 'After eight weeks, some topics will still be impossible to judge', risky: 'One topic cannot be undone once it goes wrong' },
        after: 'A good first batch of pilots has four things in common: the task happens often enough, old data exists to check answers, someone sees the errors, and there is time to fix them. Time saved comes after these.'
    },

    'mid-baseline': {
        kind: 'Judgment calibration', title: 'What should you measure before you start?', meta: 'May 6 (Thu)', skill: 'scope',
        brief: 'You have decided to start with compiling cluster reports. For each statement about baselines and success criteria, mark it true or false, then say how sure you are.',
        items: [
            { t: 'The case officers say it takes about six hours a week, so that can serve as the baseline.', a: false, why: 'Estimates from memory are often off. When the two officers logged their time for a week, 20% went on phoning for missing information, which AI cannot remove.' },
            { t: 'Manual compilation also makes mistakes, so spot-check the manual error rate first.', a: true, why: 'A spot check of 50 old records found 2 entered wrongly, an error rate of 4%. Without this figure you cannot tell whether a 5% AI error rate is good or bad.' },
            { t: 'It is more practical to set stop conditions after the system has run for a while.', a: false, why: 'After eight weeks of investment, everyone will find a reason to continue. Write the conditions down first, so you do not have to argue with your own hard work later.' },
            { t: '“Colleagues find it useful” is worth noting, but cannot be the only success criterion.', a: true, why: 'Satisfaction is affected by the interface and novelty. When output reads smoothly, users tend to underestimate errors. Look at it together with accuracy and manual time.' },
            { t: 'Weekly time saved equals the original time minus the time the AI takes to run.', a: false, why: 'Review, correction, and maintenance also come off. If 12 hours becomes 4 hours of review plus 1 hour of maintenance, the saving is 7 hours.' }
        ]
    },

    'mid1-check': {
        kind: 'Module check', title: 'Three questions on scoping', skill: 'scope',
        after: 'The next module deals with the knowledge base. The same question gets a different answer when the material is stored differently.',
        items: [
            { q: 'Which of these is the best first pilot topic?', o: [
                { t: 'The annual report, our longest document, with AI writing the full first draft', why: 'It comes once a year, so the pilot has no chance to verify it.' },
                { t: 'A weekly compilation task with old data to compare against', ok: true, why: 'It happens often and has answers to compare with, so eight weeks give enough evidence.' },
                { t: 'The review work that now takes the most time and involves discretion', why: 'Time-consuming does not mean suitable. Discretionary work with no clear answer should not be first.' }] },
            { q: 'The chief says, “Just do it and fill in the numbers later.” What is the best reply?', o: [
                { t: 'Spend one week recording current work while preparing test data', ok: true, why: 'A baseline can only be measured before you start. After launch the way of working changes and it cannot be recovered.' },
                { t: 'Agree, and use colleagues’ impressions as a provisional baseline', why: 'Impressions cannot be verified afterward and will not hold up when the results report is questioned.' },
                { t: 'Insist on three months of complete statistics before starting', why: 'A baseline only needs to be good enough. One week of logging and 50 spot checks already support a decision.' }] },
            { q: 'Which wording of a pilot stop condition is most useful?', o: [
                { t: '“If results fall short of expectations, the relevant units will meet in due course to review”', why: 'No numbers and no owner, so everyone will read it differently when the time comes.' },
                { t: '“Stop immediately if any error occurs”', why: 'Manual work also has a 4% error rate. This wording means stopping in week one.' },
                { t: '“If one event needing follow-up is missed and not caught, pause that day and review”', ok: true, why: 'It names which error, how serious, and what to do when.' }] }
        ]
    }
});
