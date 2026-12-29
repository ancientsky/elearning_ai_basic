/* Intermediate Module 3: test sets and thresholds. All units and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'mid-evalset': {
        kind: 'Case selection exercise', title: 'You can pick only eight. What will you test?', meta: 'May 18 (Tue) 09:30', skill: 'eval',
        brief: 'The first version of the assistant is ready. The 15 items below are last year’s incoming reports, and the hand-compiled correct results are still on file. Preparing the reference answer for one test takes about half an hour, so only 8 can be done this week. You do not know where it will fail. Pick the set most likely to expose it.',
        size: 8, real: 78,
        items: [
            { t: 'Infant care center, diarrhea', d: 'Standard form, 5 young children, all fields complete' },
            { t: 'Assisted living facility, fever', d: 'Standard form, 7 residents, all fields complete' },
            { t: 'Electronics plant, gastroenteritis', d: 'Plain-text email saying “three operators and one team leader”', hit: 'sum' },
            { t: 'Elementary school, vomiting', d: 'Standard form, 12 students, all fields complete' },
            { t: 'Community rehabilitation home, diarrhea (second report)', d: 'Updates the earlier one, count changed from 6 to 9', hit: 'dup' },
            { t: 'Hospital ward cluster', d: 'Last year’s most closely watched event, 8-page report' },
            { t: 'Preschool enterovirus', d: 'Onset date field reads “last Thursday”', hit: 'date' },
            { t: 'Migrant worker dormitory, fever', d: 'Report entirely in English' },
            { t: 'Cram school gastroenteritis', d: 'Standard form, typo in the facility name' },
            { t: 'Nursing home, forwarded message', d: 'Says “currently no fever, no diarrhea, for your information only”', hit: 'neg' },
            { t: 'One junior high and one elementary school event', d: 'One message describes events at two schools', hit: 'two' },
            { t: 'Illness after a restaurant meal', d: 'Handwritten fax, hard to read' },
            { t: 'Adult day care center, diarrhea', d: 'Only 2 people, 1 of them hospitalized', hit: 'sev' },
            { t: 'University dormitory, fever', d: 'Standard form, 21 people, all fields complete' },
            { t: 'Tour bus group, vomiting', d: 'Form has two extra custom fields' }
        ],
        faults: [
            { id: 'sum', found: '“Three operators and one team leader” was recorded as 3 people. Counts written in text must be added up first.', missed: 'When a plain-text email lists counts separately, it takes only the first. After launch, 5 to 10 people go uncounted each week.' },
            { id: 'dup', found: 'The update was treated as a new event, so both 6 and 9 were counted.', missed: 'Updates were counted again as new events. In week two the total was 14 higher than the actual figure.' },
            { id: 'date', found: '“Last Thursday” was converted to the Thursday before the system’s current date, off by 11 days.', missed: '“Last Thursday” was converted wrongly, adding a peak to the epidemic curve that never existed.' },
            { id: 'neg', found: '“No fever, no diarrhea” was read as having fever and diarrhea.', missed: 'It saw “fever, diarrhea” and recorded symptoms without reading the “no” in front.' },
            { id: 'two', found: 'One message held two events and it compiled only the first.', missed: 'The second event in one message disappeared, with no error message.' },
            { id: 'sev', found: 'Judging by numbers alone, it marked the 2-person event as not needing follow-up and ignored the hospitalization.', missed: 'An event with few people but a hospitalization was marked as not needing follow-up, and four days passed before anyone noticed.' }
        ],
        titles: { good: 'All six errors surfaced', high: 'The score looks good, but the test missed the weak spots', mid: 'Some errors caught, others will go live' },
        after: 'With many hard cases, measured accuracy will be lower than actual accuracy, and that is fine. A test set is for finding where it fails. To estimate accuracy in use, test a separate random sample.'
    },

    'mid-threshold': {
        kind: 'Threshold exercise', title: 'From what score should a person look?', meta: 'May 20 (Thu) 15:00', skill: 'eval',
        brief: 'The assistant gives each incoming report a “needs follow-up” score from 0 to 100. Below are last week’s 60 scores. Each dot is one report, and red dots are those later shown to need follow-up. Review takes 8 minutes per report, and two officers can check at most 25 a week. Move the threshold and see who bears the cost.',
        start: 60, capacity: 25, minutes: 8,
        pos: [37, 42, 56, 58, 63, 67, 72, 76, 81, 86, 90, 93],
        neg: [2, 3, 4, 6, 7, 8, 8, 9, 11, 12, 12, 13, 14, 15, 16, 17, 17, 18, 19, 21, 21, 22, 23, 24, 24, 26, 27, 27, 28, 29, 31, 31, 32, 33, 34, 36, 36, 38, 41, 41, 43, 44, 47, 48, 51, 52, 57, 61],
        verdicts: [
            { miss: 0, load: 25, score: 2, title: 'Nothing missed, and the workload holds', text: 'Accuracy is only 78%, far below the 92% at a threshold of 60. But the 13 extra false alarms cost only 1.7 more hours, while each of the 4 misses avoided could be a spreading cluster.' },
            { miss: 0, score: 1, title: 'Nothing missed, but two officers cannot get through them', text: 'Above 25 reports, from week two someone will start clicking through quickly. Once review quality drops, this safeguard is as good as gone. First set the threshold just high enough to miss nothing, then discuss adding staff.' },
            { miss: 2, score: 1, title: 'Less to review, at the price of missing one or two', text: 'The reports scoring 35 to 45 are events with few people but a hospitalization. Saving about an hour means finding out several days late.' },
            { score: 0, title: 'Accuracy peaks here, and quite a few are missed', text: '48 of the 60 reports needed no follow-up anyway, so guessing “no” every time gives 80% accuracy. When the two kinds of error cost very differently, this number alone is not enough.' }
        ],
        after: 'The threshold is a program decision, not a technical setting. Write down the limits on misses and workload, get your supervisor’s agreement, and later changes will have a basis. These 60 reports are also only one week of data. Look at several more weeks before deciding.'
    },

    'mid3-check': {
        kind: 'Module check', title: 'Four questions on evaluation', skill: 'eval',
        after: 'You know where it fails. The next module arranges the workflow so these errors never reach the last step.',
        items: [
            { q: 'The vendor says the model will be updated next week and the new version is “better across the board.” What do you do?', o: [
                { t: 'Run your existing test set on the new version and compare item by item', ok: true, why: 'Better overall does not mean better at your work. Only item-by-item comparison shows whether something it could do now fails.' },
                { t: 'Update first, and ask colleagues to watch for anything odd for a week', why: 'No one will report a missed event. By the time it is noticed, a week has passed.' },
                { t: 'Require the vendor never to update the version', why: 'You can negotiate a period with a fixed version, but old versions are eventually retired, so you still need a way to retest.' }] },
            { q: 'Before using another AI as a grader, what matters most to do first?', o: [
                { t: 'Pick a grader that is stronger than the tested model and from another company', why: 'It helps, but a stronger model still favors certain styles. Calibration cannot be skipped.' },
                { t: 'Take items already graded by people and check whether the two agree', ok: true, why: 'Research shows AI graders are swayed by answer order and wording. Confirm it is close enough to human judgment before letting it grade.' },
                { t: 'Ask it to give detailed reasons with each score', why: 'Reasons help with checking, but a persuasive explanation does not mean an accurate grade.' }] },
            { q: 'All 100 test items pass. What does this mean?', o: [
                { t: 'The system is ready to go live', why: 'It only shows that it passed these 100 items.' },
                { t: 'The test set may be too easy and needs new error types', ok: true, why: 'A test that always passes gives no new information. Add errors found in real use and it stays useful.' },
                { t: 'The sample is still small, so add 100 similar items to confirm', why: 'More similar items still cannot catch errors no one thought of.' }] },
            { q: 'Who is best placed to set the reference answers?', o: [
                { t: 'Two case officers answer separately and discuss any differences', ok: true, why: 'Items they disagree on often mean the rule is not written clearly. If people cannot say, you cannot blame the AI.' },
                { t: 'The developer, who knows the technology and model limits best', why: 'The developer does not know what counts as “needs follow-up,” and would be grading its own exam.' },
                { t: 'Generate them with another AI, which is fast and consistent', why: 'Grading AI with AI answers means both may make the same mistake.' }] }
        ]
    }
});
