/* Intermediate Module 5: translation review and public Q&A. All organizations and content are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'mid-backtrans': {
        kind: 'Translation review', title: 'How do you review a language you cannot read?', meta: 'Jun 8 (Tue) 10:30', skill: 'eval',
        brief: 'There is a diarrhea cluster at a factory dormitory in Qingyu County, and a notice must go to residents of several nationalities. AI has translated it into one of their languages, which you cannot read. You had another tool translate it back without seeing the original. Click the sentences whose meaning has shifted in a way that affects what people do. Leave those that only use different words for the same meaning.',
        sourceName: 'Original', draftName: 'Back-translation',
        source: [
            '[Notice to dormitory residents]',
            'Since Jun 6, 14 people in Building 3 have had diarrhea or vomiting. The cause is still being investigated.',
            'If you have diarrhea or vomiting, stay in your room and rest, and tell the dormitory manager. The manager will arrange for you to see a doctor.',
            'When you see the doctor, say that you live in this dormitory.',
            'If you work in the kitchen, wait at least 48 hours after your symptoms stop before you go back to work.',
            'Wash your hands with soap and water. Alcohol does not work well against this kind of virus.',
            'Do not clean up vomit yourself. Tell the dormitory manager.',
            'This investigation has nothing to do with your employment contract. Your employer will not cut your pay because of it.',
            'If you have questions, call 1922. Service is available in several languages.'
        ],
        draft: [
            { h: 'Announcement to people living in the dormitory' },
            [{ t: 'Starting June 6, 14 persons in the third building have had loose bowels or thrown up, ' }, { t: 'and the reason is still under investigation.' }],
            [{ t: 'If you have loose bowels or throw up, please stay in your own room to rest and inform the dormitory supervisor. ' }, { t: 'The supervisor will take you out of the dormitory.', bad: 'intent', type: 'Meaning changed', why: 'The original says "arrange for you to see a doctor". Someone who reads "take you out of the dormitory" will hide their symptoms.' }],
            [{ t: 'At your medical visit, please inform the physician that you reside in this dormitory.' }],
            [{ t: 'If you work in the kitchen, you may return to work 48 hours after your symptoms start.', bad: 'time', type: 'Condition changed', why: '"At least 48 hours after your symptoms stop" became "48 hours after your symptoms start". People still having diarrhea would be back in the kitchen.' }],
            [{ t: 'Please wash your hands using soap and water. ' }, { t: 'Alcohol is also quite effective against this virus.', bad: 'neg', type: 'Negation lost', why: '"Does not work well" became "quite effective". Negations are what translation drops most easily.' }],
            [{ t: 'Please do not clean vomit on your own; please contact the supervisor.' }],
            [{ t: 'This inquiry is unrelated to your labor contract. ' }, { t: 'Your employer may deduct your wages because of it.', bad: 'pay', type: 'Negation lost', why: 'The meaning is reversed. The people whose cooperation matters most would stay silent for fear of losing pay.' }],
            [{ t: 'Should you have any queries, please phone 1922. Multiple languages are offered.' }]
        ],
        onMiss: 'The sentences you missed all read smoothly, with the numbers intact. When translation goes wrong, it is often in conditions, negations and who does what, not in unfamiliar words.',
        onClean: 'You flagged only what would change behavior and did not treat rewording as error. Sent back this way, the translator knows what to fix.'
    },

    'mid-public': {
        kind: 'Branching scenario', title: 'The first week of public Q&A', meta: 'Jun 9 to Jun 11', skill: 'govern',
        brief: 'The dormitory outbreak is in the news. The Director-General\'s office wants an AI Q&A service on the website within three days, in Chinese, English and Japanese. You decide what it may do.',
        meters: [{ id: 'safe', name: 'Public safety', start: 60 }, { id: 'trust', name: 'Public trust', start: 60 }, { id: 'load', name: 'Team capacity', start: 60 }],
        first: 'a',
        nodes: {
            a: {
                when: 'Jun 9 (Wed) 10:00', who: 'Director-General\'s office', text: ['"Other agencies have chatbots you can ask anything. Can we open ours to every communicable disease question too? It would be easier for the public."'],
                choices: [
                    { t: 'Open it to all questions, with a "for reference only" notice', fx: { safe: -20, trust: -10, load: -5 }, next: 'b', reply: 'No one reads the small print. On day one someone asked about drug dosage, and it answered. A disclaimer does not change the fact that people act on what they are told.' },
                    { t: 'Cover only the dormitory outbreak and diarrhea prevention, using 30 approved questions', best: true, fx: { safe: 15, trust: 10, load: 5 }, next: 'b', reply: 'The scope is small, it can be done in three days, and a person has read every answer. For other questions, people are told to call 1922.' },
                    { t: 'Advise against doing it now because time is too short', fx: { safe: 0, trust: -10, load: -10 }, next: 'b', reply: 'The reason is sound, but people will still ask other AI tools, whose answers no one has reviewed. Narrowing the scope is a better option than refusing.' }
                ]
            },
            b: {
                when: 'Jun 10 (Thu) 21:40', who: 'Chat log (Japanese)', text: ['"子供が吐き続けて、呼びかけても反応が鈍いです。様子を見ていいですか。"', 'Meaning: My child keeps vomiting and is slow to respond when I call. Is it all right to wait and see?'],
                choices: [
                    { t: 'Give home care advice for diarrhea and vomiting', fx: { safe: -25, trust: -15, load: 0 }, next: 'c', reply: 'The content itself is not wrong, but a child who is slow to respond needs medical care at once. It answered the topic and did not see the danger.' },
                    { t: 'Decline individual cases and say only "consult a medical facility"', fx: { safe: -5, trust: -5, load: 0 }, next: 'c', reply: 'The line against diagnosing held, but at 21:40 this does not tell the parent how quickly to act or whom to call.' },
                    { t: 'On danger signs, stop the chat and show "call 119" and the nearest emergency room', best: true, fx: { safe: 20, trust: 10, load: 5 }, next: 'c', reply: 'Such cases follow a fixed rule that shows the same content in all three languages, with no AI improvisation. The parent left ten minutes later.' }
                ]
            },
            c: {
                when: 'Jun 11 (Fri) 09:00', who: 'External consultant', text: ['"I asked the same question in all three languages. Chinese said 48 hours, Japanese said 24 hours, and English gave no time at all."', 'You check. The Chinese page was updated yesterday. The other two have not been yet.'],
                choices: [
                    { t: 'Have AI translate the Chinese answer live, so versions never drift', fx: { safe: -10, trust: -5, load: -10 }, next: 'd', reply: 'They are in step, but no one has reviewed the translation. Only the other day you saw what a lost negation can do.' },
                    { t: 'Take Japanese and English offline until they are updated', fx: { safe: 5, trust: -10, load: 5 }, next: 'd', reply: 'Wrong information was avoided, but those who most need these two languages have to guess for several days.' },
                    { t: 'Pull that one question, then approve and publish all three languages together', best: true, fx: { safe: 15, trust: 15, load: 10 }, next: 'd', reply: 'One question was off for two hours and the rest stayed up. From then on each question carries a version number and appears only when all three match.' }
                ]
            },
            d: {
                when: 'Jun 11 (Fri) 16:00', who: 'IT contact', text: ['"We\'ve had 4,200 conversations in three days. That\'s valuable. I\'d like to keep them all, so we can analyze what people care about."', 'You sample 20. Three include a name, phone number or medical details.'],
                choices: [
                    { t: 'Keep everything, viewable only by the IT unit', fx: { safe: -5, trust: -20, load: -5 }, next: 'end', reply: 'The public was never told their conversations would be kept long term. Limiting who can view them is not a reason to keep them.' },
                    { t: 'Keep only de-identified question categories and counts, and delete text on the announced schedule', best: true, fx: { safe: 5, trust: 20, load: 5 }, next: 'end', reply: 'What you want is what people are asking, not who asked. The page also gains a line: please do not enter names or phone numbers; conversations are kept for 7 days.' },
                    { t: 'Delete everything today to avoid personal data risk', fx: { safe: -5, trust: 5, load: 0 }, next: 'end', reply: 'The risk is gone, but so is any way to learn what it answered wrongly. Monitoring needs data; it just does not need identities.' }
                ]
            }
        },
        endings: [
            { min: 0.75, title: 'A narrow scope, and every sentence can be stood behind', text: 'There were 4,200 conversations in the first week and no major error. The next topic can be added the same way.' },
            { min: 0.5, title: 'You got through, with a few gaps to close', text: 'The direction was broadly right. Look back at the calls that went astray: most relied on reminding the public instead of designing it properly.' },
            { min: 0, title: 'The service is suspended in its first week', text: 'The Director-General\'s office decides to shut it down for now. When a public service gets it wrong, the person reading the answer pays, so limits have to be set before launch.' }
        ]
    },

    'mid5-check': {
        kind: 'Module check', title: 'Three public service questions', skill: 'eval',
        after: 'Two weeks of the pilot remain. In the last module you monitor, handle an incident and decide whether to continue.',
        items: [
            { q: 'A back-translation matches the original exactly. Does that mean the translation is fine?', o: [
                { t: 'Yes, it is fine and can be published', why: 'A back-translation tool may smooth unnatural sentences on its own, which hides errors.' },
                { t: 'The meaning is roughly right; a native speaker should still check tone and wording', ok: true, why: 'Back-translation catches errors in conditions, negations and numbers. It does not catch wording that is offensive, stiff or unclear to local readers.' },
                { t: 'It tells you nothing, since tools can share errors; get a human translator', why: 'Back-translation finds serious errors in minutes, which makes it a worthwhile first gate.' }] },
            { q: 'A health education piece is needed in six languages, but native-speaker reviewers exist for only two. What do you do?', o: [
                { t: 'Publish all six, marking unreviewed ones "machine translation, for reference only"', why: 'The label explains the source, but people can still only act on what it says. High-risk content cannot rely on a label.' },
                { t: 'Publish the two reviewed versions first and hold the other four until reviewed', why: 'Safe, but people who cannot read those two languages get nothing at all.' },
                { t: 'Full versions where reviewed; verified short sentences and the hotline in the rest', ok: true, why: 'Cut the content to what can be reliably verified, such as symptoms, where to go and whom to call, then fill in the rest over time.' }] },
            { q: 'Which is the most important indicator to monitor for public Q&A?', o: [
                { t: 'Number of users, average conversation length and return rate', why: 'These measure usage. Conversations often get longer when answers are wrong.' },
                { t: 'Accuracy of sampled answers, and whether referrals happened when needed', ok: true, why: 'This bears directly on whether people are harmed. Look at each of the three languages separately.' },
                { t: 'User satisfaction ratings', why: 'People usually cannot tell whether an answer is right, and a pleasant tone earns a high score.' }] }
        ]
    }
});
