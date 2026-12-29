/* Module 1: probabilistic generation, press release check, de-identification. All people, organizations and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'tokens': {
        kind: 'How it works', title: 'It is not looking things up. It is choosing the next word.', skill: 'verify',
        brief: 'Switch between two questions, adjust the randomness and have it answer 20 times. The probabilities are illustrative, not measurements of any product.',
        prompts: [
            {
                name: 'A well-documented question', text: 'The incubation period of norovirus is about ', tail: '.',
                options: [{ t: '24 to 48 hours', logit: 3.4 }, { t: '12 to 48 hours', logit: 3.0 }, { t: '10 to 50 hours', logit: 1.9 }, { t: '1 to 3 days', logit: 1.5 }, { t: '3 to 7 days', logit: -0.6 }],
                note: 'The first four wordings all appear in documents from different agencies, so answers can differ from run to run and each still has a basis. The last one is wrong: unlikely, but not impossible. You need to specify which document governs.'
            },
            {
                name: 'A question it cannot know', text: 'The Qingyu County event currently has ', tail: ' cases.',
                options: [{ t: '47', logit: 1.0 }, { t: '32', logit: 0.9 }, { t: 'dozens of', logit: 1.3 }, { t: '128', logit: 0.6 }, { t: '(says it has no data)', logit: 1.2 }],
                note: 'With no data, the probability does not automatically gather on "I don\'t know". It still picks a plausible-looking word. This is where hallucinations come from, and the tone is exactly the same as when it is right.'
            }
        ]
    },

    'press': {
        kind: 'Checking exercise', title: 'This press release goes out in ten minutes', meta: 'Oct 19 (Mon) 17:20', skill: 'verify',
        brief: 'A colleague pasted the internal summary on the left into the agency AI tool, which produced the draft press release on the right. Click every place you think cannot go out as written. You will not be told how many there are, and wrong flags are recorded too.',
        sourceName: 'Internal situation summary (10/19 17:00)', draftName: 'AI-drafted press release',
        source: [
            ['Event', 'Qingyu County Joint Sports Games, 10/17 to 10/18, 812 participants'],
            ['Symptomatic', '63 people (mainly vomiting and diarrhea)'],
            ['Medical care', '18 sought care, 2 of them hospitalized; no severe cases, no deaths'],
            ['Specimens', '8 collected and sent for testing; results pending'],
            ['Possible exposures', '10/17 boxed lunch, shared water dispenser, shared lodging; all under investigation'],
            ['Advice given', 'Symptomatic people rest at home; food handlers may return to work only after being symptom-free for at least 48 hours; wash hands with soap and water'],
            ['External contact', 'Qingyu County Public Health Bureau; public inquiries 1922']
        ],
        draft: [
            { h: 'Gastroenteritis cluster hits Qingyu County sports games; response team acts promptly' },
            ['The Qingyu County Joint Sports Games were held from October 17 to 18, ',
                { t: 'with 812 participants. ' },
                { t: 'As of 17:00 on October 19, there were 63 confirmed cases, ', bad: 'confirmed', type: 'Wording changes the facts', why: 'The source says 63 people were "symptomatic". Test results are not back and no one is confirmed. The word "confirmed" would go straight into headlines.' },
                { t: 'for an attack rate of about 12.9%. ', bad: 'rate', type: 'Calculation error', why: '63 ÷ 812 is about 7.8%. 12.9 is 812 ÷ 63, with numerator and denominator reversed. A plausible-looking percentage is the easiest to let through.' },
                { t: 'Of these, 18 sought medical care and 2 were hospitalized; there were no severe cases or deaths.' }],
            [{ t: 'Laboratory testing has confirmed norovirus as the pathogen ', bad: 'lab', type: 'Beyond the source', why: '8 specimens, no results yet. The symptom pattern looks very much like norovirus, so the model wrote the most likely answer as confirmed.' },
                { t: 'and identified the boxed lunch served on October 17 as the source of infection. ', bad: 'source', type: 'Beyond the source', why: 'The boxed lunch is only one of three exposures under investigation. For the vendor, this sentence could lead to disputes over reputation and compensation.' },
                { t: 'Health authorities are continuing the outbreak investigation.' }],
            [{ t: 'People with symptoms should rest at home. ', }, { t: 'Food handlers may return to work only after being symptom-free for at least 48 hours. ' },
                { t: 'When out, the public can use alcohol-based hand rub to strengthen hand disinfection and reduce the risk of infection.', bad: 'alcohol', type: 'Technical error', why: 'Alcohol works poorly against norovirus; hands should be washed with soap and water. The source also says soap and water. General infection control advice was applied to the wrong pathogen.' }],
            [{ t: 'These measures follow Section 4.2 of the World Health Organization Guideline on Managing Gastrointestinal Infections at Mass Gatherings. ', bad: 'cite', type: 'Invented basis', why: 'The source mentions no WHO document. The more precise the section number, the more readily people assume someone has checked it.' },
                { t: 'Members of the public with questions can call 1922.' }]
        ],
        onMiss: 'The sentences you missed are mostly ones that read smoothly and sound like something a press release would say. When checking, do not ask whether a sentence reads well. Ask which line of the source it comes from.',
        onClean: 'You checked sentence by sentence against the source. This habit is more reliable than any AI detection tool.'
    },

    'redact': {
        kind: 'De-identification exercise', title: 'How much must go, without making it useless?', meta: 'Oct 19 (Mon) 18:05', skill: 'data',
        brief: 'You want to ask an agency-approved AI tool to summarize the case\'s clinical presentation and exposure history. Click a colored field to cycle through more general wordings or remove it.',
        docName: 'Case investigation interview record (Case 17)', base: 63, goalK: 5, goalUse: 75,
        hint: 'The head count is a rough estimate based on the 63 symptomatic people. It shows the trend and is not a formal risk assessment method.',
        fields: {
            name: { name: 'Name', levels: [{ t: 'Lin Chia-jung', direct: true }, { t: 'Case 17' }] },
            id: { name: 'National ID number', levels: [{ t: 'Q2○○○○1789', direct: true }, { t: '' }] },
            tel: { name: 'Phone', levels: [{ t: '0900-000-137', direct: true }, { t: '' }] },
            age: { name: 'Age', levels: [{ t: '52', keep: 1 / 20, use: 1 }, { t: '50 to 59', keep: 1 / 4, use: 1 }, { t: 'adult', keep: 1, use: 0.5 }] },
            job: { name: 'Role', levels: [{ t: 'Director of the Education Department, Qingyu County Government', keep: 1 / 63 }, { t: 'head of a government unit', keep: 1 / 10 }, { t: 'staff member', keep: 1 / 1.6, use: 0.5 }, { t: '', keep: 1 }] },
            addr: { name: 'Address', levels: [{ t: '12 Dengta Road, Nanjiao Township', direct: true }, { t: 'Nanjiao Township', keep: 1 / 5 }, { t: '', keep: 1 }] },
            onset: { name: 'Onset time', levels: [{ t: '10/18 at 02:30', keep: 1 / 15, use: 2 }, { t: '10/18, early hours', keep: 1 / 4, use: 2 }, { t: '10/18', keep: 1 / 2, use: 1.5 }, { t: '', keep: 1, use: 0 }] },
            event: { name: 'Onset circumstances', levels: [{ t: 'vomited while giving a speech at the closing ceremony; already reported in the media', keep: 1 / 63 }, { t: 'fell ill during the event', keep: 1, use: 0.5 }, { t: '', keep: 1 }] },
            sym: { name: 'Symptoms', levels: [{ t: 'vomiting 6 times, watery diarrhea 4 times, temperature 38.1°C', keep: 1 / 1.2, use: 3 }, { t: 'vomiting, diarrhea, fever', keep: 1, use: 2 }, { t: '', keep: 1, use: 0 }] },
            hx: { name: 'Chronic disease history', levels: [{ t: 'diabetes, collects medication regularly at Nanjiao Township Health Center', keep: 1 / 20, use: 0.5 }, { t: 'has a chronic disease', keep: 1 / 3, use: 0.5 }, { t: '', keep: 1 }] },
            exp: { name: 'Exposure history', levels: [{ t: 'ate the catered boxed lunch at noon on 10/17; 5 of the 8 people at the same table fell ill', keep: 1 / 2, use: 3 }, { t: 'ate the catered boxed lunch at noon on 10/17', keep: 1 / 1.2, use: 2.5 }, { t: '', keep: 1, use: 0 }] }
        },
        text: [
            ['Case: ', { f: 'name' }, '\u00a0\u00a0 National ID number: ', { f: 'id' }, '\u00a0\u00a0 Phone: ', { f: 'tel' }],
            ['Age: ', { f: 'age' }, '\u00a0\u00a0 Role: ', { f: 'job' }, '\u00a0\u00a0 Address: ', { f: 'addr' }],
            ['Onset time: ', { f: 'onset' }, '. Onset circumstances: ', { f: 'event' }, '.'],
            ['Chief complaint: ', { f: 'sym' }, '. Medical history: ', { f: 'hx' }, '.'],
            ['Exposure: ', { f: 'exp' }, '.']
        ]
    },

    'check1': {
        kind: 'Module check', title: 'Four judgment calls on duty', skill: 'verify',
        after: 'Someone would choose each of these options. The difference lies in whether they thought about what happens next.',
        items: [
            {
                q: 'A colleague says, "I asked two different AIs and got the same answer, so we can just use it." How do you respond?',
                o: [
                    { t: 'Two independent sources agree, so it is credible enough to use', why: 'The two models share much of their training data and can make the same mistake together. They are not independent sources.' },
                    { t: 'Ask a third one, and use it if all three agree', why: 'Numbers do not replace sources. However many models you ask, nobody has actually looked at the original document.' },
                    { t: 'Ask them to find the original document that supports it', ok: true, why: 'Agreement helps you find where answers diverge and need checking first, but the final basis is still the original document.' },
                    { t: 'Whatever the result, never ask AI about disease control', why: 'Asking is fine; what matters is how you use the answer. A blanket ban also pushes people to use it privately.' }
                ]
            },
            {
                q: 'You ask AI to summarize a 90-page public report. The summary reads very fluently and completely. What is the most efficient way to check it?',
                o: [
                    { t: 'Ask for page numbers and quotes per point, then spot-check key figures', ok: true, why: 'Checking becomes comparing quotes. In a few minutes you catch most problems and expose passages it cannot source.' },
                    { t: 'Ask it to review its own work and report a confidence score', why: 'Self-review catches some omissions, but the confidence score it gives itself is not its accuracy.' },
                    { t: 'Read all 90 pages, then compare them with every sentence of the summary', why: 'The most rigorous, but it saves no time. Focus on the figures and conclusions that will be quoted.' },
                    { t: 'See whether the text flows and the paragraphs are consistent', why: 'Fluency is its strength and says nothing about correctness. That was the trap in the press release.' }
                ]
            },
            {
                q: 'The agency-approved enterprise AI promises that "data is not used for training". Which judgment is correct?',
                o: [
                    { t: 'Case data can go in, since the contract rules out training and leaks', why: 'Not training on data is not the same as not processing or retaining it. That depends on the data level and agency rules, not the vendor\'s promise.' },
                    { t: 'Only training is addressed; data level and necessity still need review', ok: true, why: 'The enterprise plan handles one risk. Purpose, necessity, retention period and access remain your responsibility.' },
                    { t: 'The promise means nothing; the risk equals that of the free version', why: 'Contract terms and access controls do differ, which is one reason to use approved tools.' },
                    { t: 'With chat history off, it can be treated as an on-premises system', why: 'Turning off history affects only the interface and some retention. Data still leaves the agency environment.' }
                ]
            },
            {
                q: 'Your supervisor reads the draft press release and says, "The numbers are right. Send it." You notice it says the source of infection has been identified, while it is still under investigation. What do you do?',
                o: [
                    { t: 'The supervisor approved it, so release it as written', why: 'The approver checked the numbers. You are the only one who knows where the investigation stands. If you stay silent, no one will notice.' },
                    { t: 'Delete the sentence yourself and then release it', why: 'Right direction, but changing an approved draft without saying so blurs responsibility and version control.' },
                    { t: 'Point out the mismatch, propose a rewrite and ask for confirmation', ok: true, why: 'Say which sentence, on what basis, and how to change it. It takes thirty seconds.' },
                    { t: 'Release the approved version on time, then add a note once results are in', why: 'A correction never catches up with the original headline, and the damage to the vendor cannot be undone.' }
                ]
            }
        ]
    }
});
