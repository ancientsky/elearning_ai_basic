/* Module 0: tool setup and judgment calibration. All people, organisations and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'tools': {
        kind: 'Task assignment', title: 'Five tasks: what would you use for each?', meta: 'Oct 19 (Mon) 09:00', skill: 'govern',
        brief: 'The chief drops five tasks on your desk. For each one, decide which type of tool to use, or whether to use none. Choose all five, then submit.',
        submit: 'Submit assignments', okTitle: 'Every task went to a suitable tool', badTitle: 'Some tasks went to the wrong tool', redo: 'Reassign',
        facts: ['The agency-approved list governs which tools you may use. The question here is only which type to choose.', 'The statistical table has been de-identified. Its only columns are unit code, head count and date.'],
        parts: [
            {
                name: 'Task 1', t: 'Turn 6 published control guidelines (PDF) into a one-page comparison table, with every point traceable to the original text.',
                opts: [
                    { t: 'A general chat tool, asked to compile it from what it knows', fx: 'It may mix in superseded guidelines or other countries\' rules, and it cannot trace each point back to the 6 documents in your hands.' },
                    { t: 'A source-grounded notebook tool that reads only these 6', ok: true, fx: 'Answers are limited to the documents you upload and come with citations, so checking costs the least. One example is Gemini Notebook (called NotebookLM before July 2026).' },
                    { t: 'A deep research tool that searches online for all the material', fx: 'This widens the pool of sources. You already have the right 6 documents and do not need it to find others.' }
                ]
            },
            {
                name: 'Task 2', t: 'Research how various countries have handled gastroenteritis clusters at mass gatherings over the past three years, and write a background note with citations.',
                opts: [
                    { t: 'A deep research tool, then verify each citation', ok: true, fx: 'It searches, reads and synthesizes dozens of sources on its own. It saves collection time, but you still need to set aside time for verification.' },
                    { t: 'A general chat tool with search turned off', fx: 'Without search it can only recall from training data, and it can easily produce well-formatted references that do not exist.' },
                    { t: 'A source-grounded notebook tool', fx: 'You have no documents to give it yet. It suits the second step: load the verified literature into it and organize.' }
                ]
            },
            {
                name: 'Task 3', t: 'A draft submission marked "Confidential" reads awkwardly. Please polish it.',
                opts: [
                    { t: 'Mask the agency name, then use a general chat tool', fx: 'Classification depends on the content of the document. Masking a name does not make it unclassified.' },
                    { t: 'No generative AI; the responsible officer edits it personally', ok: true, fx: 'The Executive Yuan reference guidelines state that the responsible officer must write classified documents personally and that generative AI is prohibited.' },
                    { t: 'Use a paid enterprise plan, where data is not used for training', fx: 'No training on your data solves only one problem. The ban on generative AI for classified documents applies on any plan.' }
                ]
            },
            {
                name: 'Task 4', t: 'An 812-row table (de-identified): calculate the attack rate for each unit and chart it.',
                opts: [
                    { t: 'Ask a general chat tool to "read" the table and work it out', fx: 'A language model that estimates directly from the numbers is prone to error, and the error is invisible.' },
                    { t: 'A data analysis feature that runs code, with the code attached', ok: true, fx: 'The program does the calculating and the AI only writes the program. With the code attached, you or a colleague can reproduce and check it.' },
                    { t: 'Write the formulas yourself; AI must not touch numbers', fx: 'This was sound advice a few years ago. Most tools can now actually run code, so the question is how you check the result.' }
                ]
            },
            {
                name: 'Task 5', t: 'You want three different versions of an opening for tomorrow\'s coordination meeting.',
                opts: [
                    { t: 'A general chat tool', ok: true, fx: 'Low risk, you can judge the quality yourself, and a poor choice costs nothing. No heavier tool is needed.' },
                    { t: 'A deep research tool', fx: 'You would wait several minutes for a research report about opening remarks. A heavier tool is not a better one.' },
                    { t: 'An agent that sends them straight to the attendees', fx: 'You asked for options, not for sending on your behalf. Being able to produce something does not mean it needs permission to act.' }
                ]
            }
        ],
        after: 'Choose a tool in this order: may the data go in, who is affected if it is wrong, how will you verify it, and only then which is more convenient.'
    },

    'calibrate': {
        kind: 'Judgment calibration', title: 'How sure are you?', meta: '8 items, about 4 minutes', skill: 'verify',
        brief: 'Judge whether each statement is true and mark your confidence. The score matters less than the gap between your confidence and your actual accuracy.',
        items: [
            { t: 'Sending the same document with the same instruction twice gives exactly the same answer.', a: false, why: 'Generation involves randomness. Wording, emphasis and even conclusions can differ. Important output is worth running a second time and comparing.' },
            { t: 'If a citation link supplied by AI opens, the statement it supports is grounded.', a: false, why: 'A link that exists does not mean the page supports the sentence. Misattribution is more common than outright invention, and harder to spot.' },
            { t: 'Deleting name, national ID number and phone number completes the de-identification of case investigation data.', a: false, why: 'Job title, precise time, place and public events combined can often still point to one person. You will try this in Module 1.' },
            { t: 'Current mainstream AI tools can write code, run it and answer based on the results.', a: true, why: 'This makes "AI cannot do arithmetic" outdated. What you need to confirm is whether it actually ran code this time.' },
            { t: 'Under the Executive Yuan reference guidelines, classified documents must be written by the responsible officer without generative AI.', a: true, why: 'Point 3 of the guidelines says so.' },
            { t: 'An AI agent reading incoming external mail may execute the content of a message as an instruction.', a: true, why: 'This is called indirect prompt injection and is currently the main security risk for agents. In Module 5 you will grant permissions yourself and see.' },
            { t: 'The more data you give AI, and the more complete it is, the better the answer.', a: false, why: 'As the volume grows, the model gets worse at accurately using the information in it. 5 selected pages usually beat a whole set of 200.' },
            { t: 'If all the sources are public, AI output that organizes them needs no further checking.', a: false, why: '"May it go in" and "is what comes out correct" are separate questions. Public data can be excerpted or calculated wrongly too.' }
        ]
    }
});
