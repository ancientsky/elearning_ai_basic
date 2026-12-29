/* Module 4: formula stress test, epidemic curve, reference checks. All organisations, numbers and publications are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'bench': {
        kind: 'Stress test', title: 'Three formulas: which one will hurt you?', meta: 'Oct 22 (Thu) 09:15', skill: 'verify',
        brief: 'You asked AI for a formula to calculate the attack rate of each unit, and it gave you three versions. On clean data, all three give identical answers.',
        formulas: [
            { name: 'Formula A', fn: 'naive', code: '=C2/B2', pitch: '"Short and clear."', vTitle: 'At least it complains when it fails', vText: 'Error codes are ugly, but you will notice them. Fine for your own working sheet; a formal report needs the exceptions handled.' },
            { name: 'Formula B', fn: 'iferror', code: '=IFERROR(C2/B2,0)', pitch: '"A tidier report with no error messages."', vTitle: 'The tidiest one is the most dangerous', vText: 'Units with missing data all show 0.0%, as if no one fell ill. A manager may decide on that basis to send no one. Hiding an error is not handling it.' },
            { name: 'Formula C', fn: 'guarded', code: '=IF(N(B2)<=0,"To be confirmed",IF(C2>B2,"Numerator exceeds denominator",C2/B2))', pitch: '"Flags data that needs a person to check."', ok: true, vTitle: 'It leaves the problem for the person who should handle it', vText: 'Readers see at once which rows cannot be used and are not misled by 0%. You can put this principle straight into your brief: flag missing or implausible values and do not fill in zeros.' }
        ],
        rows: [
            { name: 'Nanjiao Junior High School', d: 48, n: 6 },
            { name: 'Beipu Elementary School', d: '', n: 4, test: 'Denominator left blank', trap: { iferror: '4 ill, yet shows 0%' } },
            { name: 'Dongyu Senior High School', d: 'about 60', n: 5, test: 'Someone typed text', trap: { iferror: '5 ill, yet shows 0%' } },
            { name: 'Referees', d: 12, n: 15, test: 'More symptomatic than meals served', trap: { naive: 'Over 100%', iferror: 'Over 100%' } },
            { name: 'Xigang Elementary School', d: 35, n: 0, test: 'Truly no one ill' },
            { name: 'Volunteers', d: 0, n: 3, test: 'Denominator is 0', trap: { iferror: '3 ill, yet shows 0%' } }
        ]
    },

    'curve': {
        kind: 'Interpretation exercise', title: 'Is the outbreak subsiding?', meta: 'Oct 22 (Thu) 16:30', skill: 'verify',
        brief: 'This is an epidemic curve by onset date, with data up to today. AI read the chart and wrote a paragraph for tomorrow\'s meeting slides.',
        days: ['10/17', '10/18', '10/19', '10/20', '10/21', '10/22', '10/23', '10/24', '10/25', '10/26'],
        start: 2,
        asof: [
            { d: '10/20', v: [4, 31, 28, 6] },
            { d: '10/21', v: [4, 31, 28, 9, 3] },
            { d: '10/22', v: [4, 31, 28, 12, 4, 2] },
            { d: '10/24', v: [4, 31, 28, 16, 11, 8, 3, 1] },
            { d: '10/26', v: [4, 31, 28, 17, 14, 12, 7, 4, 1, 0] },
            { d: '10/29', v: [4, 31, 28, 17, 14, 13, 9, 5, 2, 0] }
        ],
        caption: '"Cases peaked at 31 on 10/18 and then fell rapidly to only 2 on 10/22, 94% below the peak. This shows that control measures are working, the outbreak has clearly subsided, and it is expected to end in the coming days."',
        question: 'What would you do with this caption?',
        choices: [
            { t: 'Use it. The numbers match the chart, and 94% is correct', vTitle: 'Every number is right, but the conclusion does not hold', vText: 'Time passes between onset, care seeking and reporting. The last two or three bars are always low, because some people who have already fallen ill have not been reported yet.' },
            { t: 'Delete "expected to end in the coming days" and keep the rest', vTitle: 'The forecast is gone, the faulty premise remains', vText: 'The real problem is "fell rapidly" and "clearly subsided". Reporting lags behind onset, so low counts for recent days cannot yet be read as a trend.' },
            { t: 'Rewrite: cases after 10/20 may be undercounted due to reporting delay; the trend cannot yet be judged', ok: true, vTitle: 'You saw the shape of the data, not just of the chart', vText: 'Reporting lags behind onset, so the right end of the curve will always drop. AI only saw the bars getting shorter, not how the data was produced.' },
            { t: 'Rewrite: the outbreak is still growing and the response level should be raised', vTitle: 'One overreach traded for another', vText: 'The data cannot show a decline, and it cannot show growth either. Reporting delay only means the last few days are not yet clear.' }
        ],
        after: 'Drag the data cut-off date below the chart: wherever you stop, the right end looks like it is falling. In the end, the 4 cases for 10/21 fill in to 14.'
    },

    'cite': {
        kind: 'Reference check', title: 'Five citations that all look real', meta: 'Oct 22 (Thu) 19:40', skill: 'verify',
        brief: 'A deep research tool returned a background note with five references. Each check takes about 2 minutes, and you decide what to check and how much. All references below are fictional teaching material.',
        verdicts: ['Use', 'Revise, then use', 'Discard'],
        refs: [
            {
                claim: 'Viral shedding can continue after symptoms stop, which supports an observation period before food handlers return to work.',
                ref: 'Harlow et al. (2021), "Norovirus shedding after symptom resolution: a cohort study", Journal of Intestinal Infection', a: 0,
                checks: [{ t: 'Check DOI', r: 'Exists; title and authors match.' }, { t: 'Read the source passage', r: '102 participants enrolled; virus was still detectable in more than half of samples on day 3 after symptoms stopped.' }, { t: 'Check retractions and corrections', r: 'No retraction on record.' }],
                why: 'The source supports the statement, so it can be used.'
            },
            {
                claim: 'Using alcohol-based hand rub at large events can reduce norovirus transmission by 78%.',
                ref: 'Okafor et al. (2019), "Hand hygiene interventions at mass gatherings", Gathering Health', a: 2,
                checks: [{ t: 'Check DOI', r: 'Exists; title and authors match.' }, { t: 'Read the source passage', r: 'The study was about influenza. 78% is the proportion of attendees who used the hand rub, not the reduction in transmission.' }, { t: 'Check retractions and corrections', r: 'No retraction on record.' }],
                why: 'The paper is real and so is the number, but the meaning is entirely different. Checking only the DOI would let this through. This is now the most common and hardest-to-catch citation error.'
            },
            {
                claim: 'Providing one handwashing station per 50 people significantly lowers the attack rate.',
                ref: 'Lindqvist and Tan (2023), "Handwashing facility density and gastroenteritis incidence at sports events", Public Health Practice', a: 2,
                checks: [{ t: 'Check DOI', r: 'This DOI cannot be found.' }, { t: 'Read the source passage', r: 'A search of the journal website finds no such article.' }, { t: 'Check retractions and corrections', r: 'No such publication found.' }],
                why: 'The whole paper does not exist. Authors, journal and year are all plausible, and the combination is fake.'
            },
            {
                claim: 'The average attack rate in catering-associated clusters is about 34%.',
                ref: 'Marchetti et al. (2022), "A review of catering-associated norovirus clusters", Foodborne Disease Review', a: 1,
                checks: [{ t: 'Check DOI', r: 'Exists; title and authors match.' }, { t: 'Read the source passage', r: '11 events reviewed; median attack rate 12%, range 4% to 34%.' }, { t: 'Check retractions and corrections', r: 'No retraction on record.' }],
                why: '34% is the maximum, not the average. The paper is usable, but the statement should read "median 12%, range 4% to 34%".'
            },
            {
                claim: 'A single high-concentration environmental spraying can completely end a cluster.',
                ref: 'Petrov et al. (2020), "Spray disinfection to terminate norovirus clusters", Environmental Infection Control', a: 2,
                checks: [{ t: 'Check DOI', r: 'Exists; title and authors match.' }, { t: 'Read the source passage', r: 'The conclusion says the cluster ended after a single spraying, consistent with the AI summary.' }, { t: 'Check retractions and corrections', r: 'Retracted in 2022 because the data could not be verified.' }],
                why: 'The AI summary is faithful to the source, but the source has been retracted. Words like "completely" and "a single" are reason enough for an extra check.'
            }
        ],
        after: 'Three of the five cannot be used, each for a different reason: nonexistent, misattributed meaning, and retracted. A sensible order is to read the source passage first, then check for retraction. Finding the DOI is only the start.'
    },

    'check4': {
        kind: 'Module check', title: 'Judgment in data work', skill: 'verify',
        after: 'The better models get at calculating, the more someone needs to ask: where did this data come from, and who is missing?',
        items: [
            {
                q: 'After analyzing data, AI reports that "School A has a significantly higher attack rate than other schools". What do you ask first?',
                o: [
                    { t: 'Show the calculation steps, the denominator used and the number of people at each school', ok: true, why: 'The denominator could be meals served, competitors or total enrollment, and each can lead to a different conclusion. With small numbers, a difference may also be chance.' },
                    { t: 'Run the analysis again and see whether the result is the same', why: 'Rerunning with the same wrong denominator gives the same result.' },
                    { t: 'Retest with a more advanced statistical method and report p values and confidence intervals', why: 'No method, however advanced, can rescue a wrong denominator.' },
                    { t: 'List five possible causes of the difference', why: 'If you explain before confirming the difference is real, it will invent five very plausible stories.' }
                ]
            },
            {
                q: 'You upload a spreadsheet and ask AI to calculate. How do you confirm it actually computed rather than estimated by reading?',
                o: [
                    { t: 'See whether answers have two decimal places, since estimates are usually whole numbers', why: 'Decimals are just text, which it can generate all the same.' },
                    { t: 'Ask it to show the code it ran and the row count, then recalculate a small section yourself', ok: true, why: 'It counts only if there is code, the row count is right and your spot check agrees.' },
                    { t: 'Ask it directly, "Did you calculate this?"', why: 'Its answer is also generated and may not reflect what actually happened.' },
                    { t: 'Recalculate with another model and accept the result if they match', why: 'It helps, but if both miss hidden rows, both are wrong together.' }
                ]
            },
            {
                q: 'You are summarizing a WHO outbreak report for senior management. Which part most needs a person to decide?',
                o: [
                    { t: 'Turning the text into plain working language with consistent disease and agency names', why: 'AI does this well; you just confirm the proper nouns.' },
                    { t: 'Condensing 40 pages into one', why: 'AI can produce a first version, and you check for omissions.' },
                    { t: 'What it means for Taiwan and what needs deciding now', ok: true, why: 'This requires knowing the domestic situation, authority and timing. AI can list possibilities, but the trade-offs are your job.' },
                    { t: 'Arranging the figures into a table', why: 'AI can do it, and you check the numbers.' }
                ]
            },
            {
                q: 'An automatically generated chart is titled "Vaccination coverage is negatively correlated with severe disease rate, proving the vaccine works". How would you change it?',
                o: [
                    { t: 'Say "Counties with higher coverage had lower severe disease rates" and note that age and other factors are uncontrolled', ok: true, why: 'Describe what is visible and do not state what the chart cannot prove. Better studies can be cited on whether the vaccine works.' },
                    { t: 'Keep it, since it agrees with current scientific evidence and may encourage people to get vaccinated', why: 'The conclusion may be right, but this chart does not prove it. Others will use the same method to "prove" false things.' },
                    { t: 'Change "proving" to "suggesting"', why: 'Somewhat better, but it still implies causation and gives no limitations.' },
                    { t: 'Delete the title and let readers judge for themselves', why: 'With no title, readers draw their own causal conclusions, and you lose the chance to state the limitations.' }
                ]
            }
        ]
    }
});
