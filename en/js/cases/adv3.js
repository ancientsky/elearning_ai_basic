/* Advanced Module 3: reviewing AI-written analysis code, and nowcasting. All organizations and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'adv-code': {
        kind: 'Code review', title: 'Twelve lines that run smoothly', meta: 'Oct 5 (Tue) 14:00', skill: 'build',
        brief: 'AI wrote a program for Signal Desk that calculates the weekly proportion of ED visits for influenza-like illness in each county and city. It runs successfully and the chart looks good. You do not need to know how to code: each line has a plain explanation on the right. Compare it with the specification, run some tests, and flag the lines that should not pass.',
        file: 'weekly_ili_proportion.py',
        facts: [
            'Specification: weekly ILI proportion for each county and city = ED visits for influenza-like illness ÷ all ED visits.',
            'The agency\'s week starts on Sunday and ends on Saturday.',
            'Fields such as occupation and nationality are often blank and do not affect the calculation.',
            '3 hospitals were reorganized this year. The lookup table has one row each for the old and new names, with the same hospital code.',
            'Counties that sent no data must appear in the report as "not received".',
            'The diagnosis field is free text written by physicians, such as "flu", "suspected flu, rapid test negative" or "fever after flu vaccination".'
        ],
        lines: [
            { c: 'v = pd.read_csv("ed_visits.csv")', n: 'Read the ED data, one row per visit' },
            { c: 'v["date"] = pd.to_datetime(v["date"], format="%Y-%m-%d")', n: 'Convert the date column to dates, in a fixed format', why: 'The format is stated, so anything that does not match raises an error. That is better than letting it guess.' },
            { c: 'v = v.dropna()', n: 'Drop rows with blanks', bad: '刪除空白', why: 'A blank in any field, including occupation and nationality, removes the whole row. 139 visits disappear, and since blank occupation is mostly children, the ILI proportion comes out low.' },
            { c: 'v["week"] = v["date"].dt.isocalendar().week', n: 'Work out the week number from the date', bad: '週次定義', why: 'Weeks in this function start on Monday; the agency\'s start on Sunday. Every Sunday visit is counted in the previous week, so figures do not match other reports.' },
            { c: 'h = pd.read_csv("hospital_lookup.csv")', n: 'Read the table linking hospital codes to counties' },
            { c: 'm = v.merge(h, on="hospital_code")', n: 'Attach the county name using the hospital code', bad: '重複對應', why: 'The 3 reorganized hospitals each have two rows in the lookup table, so each of their visits is copied twice. 284 visits are counted an extra time.' },
            { c: 'f = m[m["diagnosis"].str.contains("flu")]', n: 'Keep rows whose diagnosis contains "flu"', bad: '關鍵字比對', why: '"Rapid test negative" and "fever after flu vaccination" also contain the word and are counted as influenza-like illness.' },
            { c: 'a = f.groupby(["county", "week"]).size()', n: 'Count ILI visits per county per week', why: 'The grouping follows the specification. Its result is wrong because the data fed to it are already wrong.' },
            { c: 'b = m.groupby(["county", "week"]).size()', n: 'Count all ED visits per county per week', why: 'The denominator is all visits, as specified.' },
            { c: 'r = (a / b * 100).round(1)', n: 'Divide, convert to a percentage, keep one decimal', why: 'The formula follows the specification.' },
            { c: 'r = r.fillna(0)', n: 'Put 0 where there is no figure', bad: '把缺漏當成零', why: 'A county that sent no data shows 0.0%, as if it had no disease at all. The specification requires "not received".' },
            { c: 'r.to_csv("weekly_proportion.csv")', n: 'Save to a file', why: 'Saving the file is not a problem.' }
        ],
        tests: [
            { t: 'Run it again: same result?', r: 'The two runs are identical. That shows it is consistent, not that it is correct.' },
            { t: 'Record counts before and after each step', r: '4,812 records read in, 4,673 left after line 3, and 4,957 after line 6.' },
            { t: 'Five records worked by hand', r: 'Of the five, physicians actually diagnosed influenza-like illness in 2. The program counted 4.' },
            { t: 'A county with no data all week', r: 'Songgang County sent no data that week. The program output: 0.0%.' },
            { t: 'One visit on 10/3 (Sun)', r: 'By the agency\'s weeks it belongs to week 40. The program put it in week 39.' },
            { t: 'Check that the file opens', r: 'It opens, the column names are right and there is no garbled text.' }
        ],
        titles: { good: 'All five faults caught', mid: 'This code went live with problems' },
        noTest: 'You ran no tests. None of these five problems stops the program, and they are easy to pass over by reading the code alone. A record count check and a small hand-worked data set each take less than a minute.',
        after: 'None of the five errors stops the program or raises a warning. What catches them lies outside the code: your knowledge of the data, and an answer you worked out by hand.'
    },

    'adv-nowcast': {
        kind: 'Nowcasting', title: 'Are visits in Nanwan County falling?', meta: 'Oct 14 (Thu) 08:15', skill: 'build',
        brief: 'The Signal Desk draft says "ED influenza-like illness in Nanwan County has fallen for three days in a row". The chart does show that, but hospital data take several days to arrive in full, so the latest days always look lower. Choose how to present them, see how the chart changes, then back-test on past data.',
        unit: 'Nanwan County ED visits for influenza-like illness',
        days: ['9/27', '9/28', '9/29', '9/30', '10/1', '10/2', '10/3', '10/4', '10/5', '10/6', '10/7', '10/8', '10/9', '10/10', '10/11', '10/12', '10/13'],
        truth: [40, 42, 39, 43, 45, 44, 47, 49, 48, 52, 55, 57, 61, 64, 68, 73, 78],
        snaps: [
            { d: '10/5', v: [40, 42, 37, 43, 36, 41, 35, 27, 16] },
            { d: '10/6', v: [42, 37, 43, 39, 44, 41, 37, 36, 18] },
            { d: '10/7', v: [39, 43, 40, 44, 44, 47, 40, 28, 20] },
            { d: '10/8', v: [43, 40, 44, 45, 48, 46, 36, 30, 20] },
            { d: '10/9', v: [45, 44, 46, 48, 48, 43, 35, 32, 21] },
            { d: '10/10', v: [44, 46, 49, 48, 46, 47, 41, 40, 20] },
            { d: '10/11', v: [47, 49, 48, 49, 50, 47, 53, 39, 25] },
            { d: '10/12', v: [49, 48, 49, 54, 55, 60, 53, 52, 29] },
            { d: '10/13', v: [48, 49, 55, 56, 61, 62, 61, 47, 28] }
        ],
        delay: {
            last: [0.2, 0.42, 0.62, 0.78, 0.89, 0.95, 0.98, 1, 1],
            recent: [0.35, 0.62, 0.8, 0.91, 0.97, 0.99, 1, 1, 1]
        },
        settings: [
            { id: 'show', name: 'How to show the latest days', desc: 'Days whose data are not all in', options: [{ v: 'raw', t: 'Plot as received' }, { v: 'cut', t: 'Leave out the last three days' }, { v: 'est', t: 'Estimate and show a range' }] },
            { id: 'src', name: 'Which period\'s reporting delay to use', desc: 'How complete each day usually is', need: 'est', options: [{ v: 'last', t: 'Last winter' }, { v: 'recent', t: 'Last four weeks' }] },
            { id: 'width', name: 'How wide the range should be', desc: 'Chance that the actual figure falls inside', need: 'est', options: [{ v: '50', t: '50%' }, { v: '80', t: '80%' }, { v: '95', t: '95%' }] }
        ],
        verdicts: [
            { need: ['show=raw'], score: 0, title: 'Every day looks like a decline', text: 'On all eight back-test days the numbers were in fact rising, yet the chart pointed down. Deciding from this chart, you would relax while the outbreak was growing, and be wrong again every day.' },
            { need: ['show=cut'], score: 1, title: 'Not misleading, but three days late', text: 'Leaving out incomplete days is honest and needs no model. The price is that a rise shows three days later. When no one has time to maintain an estimate, this is a reasonable choice.' },
            { need: ['src=last'], score: 1, title: 'From too low to too high', text: 'Last winter hospitals sent data once a day. This year they send twice, so data arrive faster. Scaling up with the old delay predicts a surge that does not exist. However wide the range, the actual figure often falls outside it.' },
            { need: ['width=50'], score: 2, title: 'Right direction, range too narrow', text: 'The actual figure falls outside about half the time. Readers will not remember "50%"; they will only think the estimate is unreliable.' },
            { need: [], score: 3, title: 'The rise is visible, and so is your confidence', text: 'You filled in what had not arrived using the recent delay and showed a range. For 10/13, 28 visits had been received and the estimate was about 80. Two weeks later the complete figure was 78.' }
        ],
        hint: 'Try other combinations. Drag the slider above to see the chart as it stood each day, and the actual figures filled in later.',
        after: 'An estimate is not a guess, provided it can be back-tested: when you said "80% sure" in the past, were you right 80% of the time? Whenever the reporting process changes, the delay must be recalculated.'
    },

    'adv3-check': {
        kind: 'Module check', title: 'Three analysis questions', skill: 'build',
        after: 'The figures now hold up. Next you evaluate the whole system and find its weak points before others do.',
        items: [
            { q: 'An analysis program written by AI runs successfully and the chart looks reasonable. Which step is most likely to show that it calculates wrongly?', o: [
                { t: 'Ask the same AI to explain it line by line and check the logic', why: 'It will explain its own thinking fluently. A wrong premise does not surface in the explanation.' },
                { t: 'Run it on a small data set you worked by hand', ok: true, why: 'You set the answer, not the program. Five to ten records are enough, but include blanks, duplicates and negations.' },
                { t: 'Rerun it on another computer and confirm the results match', why: 'Matching results only show that it is reproducible. A wrong answer can be the same every time.' }] },
            { q: 'The analysis plan is thorough and the AI wrote the code from it. Do you still need to check item by item?', o: [
                { t: 'Yes, a sound plan does not mean the code follows it', ok: true, why: 'A 2026 study of clinical data analysis found that all nine plans chose the right statistical methods, but plan quality did not predict whether the code was correct.' },
                { t: 'No, when the plan is right the code usually is too', why: 'The study observed the opposite: the plans were right, the code still had errors, and the same errors recurred.' },
                { t: 'Only if the code runs to more than a hundred lines', why: 'The program you just saw had only twelve lines and five errors.' }] },
            { q: 'Your manager asks: "The estimate is 80. What will the real number be?" Which answer is best?', o: [
                { t: '"About 80. The model has performed well in the past."', why: 'The manager will remember 80. If it turns out to be 70, they will not believe it next time.' },
                { t: '"So far we have only 28; the rest is projection. I can give you a firm figure in two weeks."', why: 'Honest, but no help to someone who must decide today. Past data support saying more.' },
                { t: '"An 80% chance of 60 to 100, above last week either way."', ok: true, why: 'Give the range, and say which conclusion holds across it. That second part is usually what a manager needs.' }] }
        ]
    }
});

window.CARRY = Object.assign(window.CARRY || {}, {
    'adv-w5': [
        { when: r => r['adv-context'] && r['adv-context'].picks && r['adv-context'].picks.mem === 'all', tone: 'bad', who: 'Duty officer B', t: '"Today\'s brief says again that low Monday figures in Nanwan County are normal. That problem was fixed in September. Why does it still remember it?"' },
        { when: r => r['adv-context'] && r['adv-context'].score === r['adv-context'].max, tone: 'good', who: 'Duty officer B', t: '"In these two weeks, every sentence in the brief has had an ID you can click. The Division Chief asked about one yesterday, and I found the original in thirty seconds."' },
        { when: r => r['adv-tool'] && r['adv-tool'].score < 2, tone: 'bad', who: 'Songgang County officer', t: '"Did you ever find out why those three days were missed? We are still waiting for a reply."' }
    ]
});
