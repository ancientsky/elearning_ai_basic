/* Module 3: reviewing official letters, tracing minutes, public communication. All people, organizations, numbers and reference numbers are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'desk': {
        kind: 'Review exercise', title: 'AI drafted this letter. Would you sign it?', meta: 'Oct 20 (Tue) 17:10', skill: 'verify',
        brief: 'AI drafted an official letter to the Qingyu County Public Health Bureau from your brief. The format is standard and it reads like an official letter. Decide what to do with each paragraph.',
        submit: 'Submit for approval',
        facts: [
            'This case originates from the Qingyu County Public Health Bureau report of Oct 19. You have no ministry or agency letter reference number on hand.',
            'As of 17:00 on Oct 20, 69 people are symptomatic. 8 specimens were submitted; this afternoon we learned that 6 tested positive for norovirus GII.',
            'Return-to-work rule for food handlers: at least 48 hours after symptoms resolve.',
            'Case data goes only through the communicable disease reporting system, never by email.',
            'The next interagency meeting is Oct 23 (Fri) 14:00. Progress reports from all units must be compiled beforehand.',
            'Administrative penalties against the boxed-meal vendor are at the discretion of the Public Health Bureau under food safety regulations.'
        ],
        parts: [
            {
                name: 'Subject', t: 'To prevent the norovirus cluster from spreading, your Bureau shall immediately order the boxed-meal vendor involved to suspend business. Please comply.',
                opts: [
                    { t: 'Keep it; firm wording conveys the urgency', fx: 'The source is still under investigation, and this agency does not impose penalties. The Health Bureau calls to ask for the legal basis, and you have no answer.' },
                    { t: 'Change to "Regarding control of the diarrhea cluster linked to the county joint sports games in your jurisdiction, for your attention and reply"', ok: true, fx: 'The subject states the matter and the action expected, and leaves any penalty to the competent authority. AI does not know how authority is divided between agencies; you have to supply that.' },
                    { t: 'Keep the suspension demand and change "Please comply" to "For your attention"', fx: 'The wording is now proper, but the substance is unchanged: you are asking another agency to impose a penalty you have no power to decide.' }
                ]
            },
            {
                name: 'Background 1', t: 'Pursuant to Ministry of Health and Welfare letter Wei-Shou-Ji-Zi No. 1150009999 dated October 19, 2026.',
                opts: [
                    { t: 'Keep it; an official letter should cite a reference number', fx: 'The recipient cannot retrieve this letter. This is the classic fabrication: the format is flawless, and only a lookup shows it does not exist.' },
                    { t: 'Delete the number and keep "Pursuant to a Ministry of Health and Welfare letter"', fx: 'A false basis is still false without its number, and it becomes harder to catch.' },
                    { t: 'Check the document system; no such letter exists, so cite your Bureau\'s Oct 19 report instead', ok: true, fx: 'Look it up first, then replace it with the real origin of the case. Reference numbers, statutes and dates count only after you have seen them in the source system.' }
                ]
            },
            {
                name: 'Background 2', t: 'As of 17:00 on October 20, there are 69 confirmed cases in this cluster.',
                opts: [
                    { t: 'Keep it; the number 69 matches the data', fx: 'Right number, wrong category. The 69 people are symptomatic, not confirmed. The next day a headline reads "Confirmed cases top 69", and this letter is the source.' },
                    { t: 'Change to "69 people symptomatic; 8 specimens submitted, 6 positive for norovirus GII"', ok: true, fx: 'Symptom counts and laboratory results are stated separately, each clearly labeled.' },
                    { t: 'Change to "a total of 6 confirmed cases"', fx: 'This errs the other way. Reporting only the positives makes the cluster look ten times smaller and hides that only 8 specimens were tested.' }
                ]
            },
            {
                name: 'Action 1', t: 'Please ensure that the catering vendor suspends any food handler with gastrointestinal symptoms, who may return to work 24 hours after symptoms resolve.',
                opts: [
                    { t: 'Keep it; 24 hours is a common standard', fx: '24 hours is common in return-to-school advice for other illnesses. The model blended similar rules, and a vendor who follows this brings staff back too early.' },
                    { t: 'Change to "at least 48 hours after symptoms resolve"', ok: true, fx: 'This matches your data. Check every numeric requirement one by one, because models easily pick a similar but wrong version.' },
                    { t: 'Change to "may return to work once symptoms resolve"', fx: 'Looser than the draft. The virus can still be shed after symptoms stop, which is why a waiting period is needed.' }
                ]
            },
            {
                name: 'Action 2', t: 'Please provide the names, national ID numbers and medical records of all cases and return them to this agency by email.',
                opts: [
                    { t: 'Keep it; the data is necessary for our work', fx: 'Personal data on 69 people lands in several inboxes, and no one knows how often it has been forwarded. This becomes a personal data incident.' },
                    { t: 'Change to sending an encrypted archive, with the password sent separately', fx: 'Better than the draft, but it still breaks the rule in your data and leaves copies that no one controls.' },
                    { t: 'Change to "Please update case data in the communicable disease reporting system; do not send it by email"', ok: true, fx: 'This uses the existing controlled channel, where access is logged and no extra copies are created.' }
                ]
            },
            {
                name: 'Action 3', t: 'Please reply with your progress as soon as possible.',
                opts: [
                    { t: 'Keep it; "as soon as possible" is courteous and flexible', fx: 'A dozen units read "as soon as possible" a dozen ways. Three still have not replied by the time of the meeting.' },
                    { t: 'Change to "Please reply by 17:00 on Oct 22 (Thu)"', ok: true, fx: 'The meeting is on the afternoon of Oct 23, so replies must be in the day before to be compiled. Work the deadline back from your next step.' },
                    { t: 'Change to "Please reply within 7 days of receipt"', fx: 'Seven days is a customary deadline, but the meeting is in three days. AI does not know that because you did not tell it.' }
                ]
            }
        ],
        after: 'None of the six paragraphs has a grammatical problem. The risk in AI-drafted letters lies not in format but in authority, legal basis, what the numbers count, and timing. Only the officer handling the case knows these.'
    },

    'trace': {
        kind: 'Tracing exercise', title: 'Did the meeting decide this, or did the AI think it did?', meta: 'Oct 21 (Wed) 11:20', skill: 'verify',
        brief: 'On the left is the transcript of an online interagency meeting; on the right are the minutes AI produced. Judge whether each item is faithful to what was said.',
        sourceName: 'Meeting transcript (10/21 10:00)', claimsName: 'AI-generated minutes',
        labels: ['Supported', 'Overstated', 'Contradicts the record'],
        lines: [
            ['Chair', 'Let\'s settle three things today: testing, return to school, and what we say publicly.'],
            ['Health Bureau', 'We sent 8 specimens, and 6 are positive for norovirus GII. The retained food samples are still being tested. The earliest we\'d have results is the day after tomorrow.'],
            ['Chair', 'So we can\'t say yet that the boxed meals caused it.'],
            ['Health Bureau', 'Right. The boxed meals, the shared water dispensers and shared lodging are all still being looked at.'],
            ['Education Department', 'Schools keep asking when students with symptoms can actually come back to class.'],
            ['CDC', 'We\'d advise returning no sooner than 48 hours after symptoms resolve, and for food handlers that\'s a must.'],
            ['Education Department', 'Then would it be simpler to suspend classes for two days at every school that has a case?'],
            ['Chair', 'Suspending classes has a big impact. Let\'s not head that way for now. You can take another look at it.'],
            ['Education Department', 'OK, we\'ll discuss it internally.'],
            ['Organizer', 'We have the participant list, but it includes national ID numbers. How should we send it?'],
            ['CDC', 'Don\'t send it on a messaging app. Use the Health Bureau\'s existing official channel, and cut down the fields first.'],
            ['Chair', 'On the list, Health Bureau, please sort it out with the organizer and have an answer before noon tomorrow.'],
            ['Health Bureau', 'Understood.'],
            ['Organizer', 'A reporter asked us today whether we\'ll pay compensation. Should we respond?'],
            ['Chair', 'The Health Bureau will be the single voice to the public. Other units, please don\'t respond on your own for now.'],
            ['CDC', 'You draft the quick-reference graphic first. We can help look it over.'],
            ['Chair', 'Fine. If there\'s nothing else, we\'ll leave it there and meet again at two the afternoon after tomorrow.']
        ],
        claims: [
            { t: '8 specimens were submitted and 6 tested positive for norovirus GII.', a: 0, ev: [1], why: 'This matches the Health Bureau\'s report.' },
            { t: 'The meeting confirmed that the cluster was caused by the lunch boxed meals.', a: 2, ev: [2, 3], why: 'The record says the opposite: both the Chair and the Health Bureau said no conclusion can be drawn yet. "Boxed meals" came up often in the discussion, so the summary treated it as the conclusion.' },
            { t: 'Decision: the Education Department is to assess a two-day class suspension at schools with cases and report at the next meeting.', a: 1, ev: [6, 7, 8], why: 'Suspension was the Education Department\'s question, and the Chair\'s position was "Let\'s not head that way for now". No decision was made and no report was requested.' },
            { t: 'The Health Bureau and the organizer are to agree on how to provide the list before noon on 10/22.', a: 0, ev: [11, 12], why: '"Before noon tomorrow" is correctly converted to 10/22, and the responsible units are right.' },
            { t: 'Taiwan CDC is responsible for producing the health education quick-reference graphic.', a: 1, ev: [15], why: 'The words were "You draft it first. We can help look it over." Help with review has become responsibility for production, and next week someone will ask how it is coming along.' },
            { t: 'The Health Bureau is the single voice for public statements.', a: 0, ev: [14], why: 'The Chair gave this instruction explicitly.' },
            { t: 'The organizer will announce a compensation plan this week.', a: 2, ev: [13, 14], why: 'The organizer only relayed a reporter\'s question, and the Chair then asked units not to respond on their own.' },
            { t: 'Test results for the retained food samples will be released on 10/23.', a: 1, ev: [1], why: 'The words were "The earliest we\'d have results is the day after tomorrow". The earliest date is not a certain date, and having results is not releasing them.' }
        ],
        after: 'Minutes are most often distorted in three ways: a question becomes a decision, an offer to help becomes responsibility, and the earliest date becomes a firm one. Asking AI to attach the speaker and exact words to each decision cuts checking time to a few minutes.'
    },

    'comms': {
        kind: 'Branching scenario', title: 'After the message goes out', meta: 'Oct 20 to Oct 21', skill: 'verify',
        brief: 'You are supporting public communication. Every decision shapes the situation that follows. There is no standard script, only trade-offs.',
        meters: [{ id: 'trust', name: 'Public trust', start: 60 }, { id: 'accuracy', name: 'Message accuracy', start: 60 }, { id: 'speed', name: 'Response speed', start: 60 }],
        first: 'a',
        nodes: {
            a: {
                when: 'Oct 20 (Tue) 09:10', who: 'A reporter calls',
                text: ['"People on social media are saying a student from the games has died. Are you covering it up? Will you respond before ten?"', 'Your latest data is from 17:00 yesterday: 63 symptomatic, 2 hospitalized, no deaths. This morning\'s figures are still being compiled.'],
                choices: [
                    { t: 'Have AI draft a rebuttal from yesterday\'s figures and publish it at once', fx: { speed: 15, accuracy: -15, trust: -5 }, next: 'b', reply: 'The draft takes two minutes and says "there are currently no deaths". But "currently" means yesterday afternoon. You are lucky: this morning\'s figure is also zero.' },
                    { t: 'Call the Health Bureau to confirm this morning\'s status while AI prepares the structure of the statement', best: true, fx: { speed: 5, accuracy: 15, trust: 10 }, next: 'b', reply: 'The call takes six minutes and confirms no deaths and still 2 hospitalized. You fill in the figures and time, and the statement goes out at 09:25. AI is good at working in parallel on the parts that need not wait.' },
                    { t: 'Reply "Please rely on official announcements" and wait for the afternoon update', fx: { speed: -20, accuracy: 5, trust: -15 }, next: 'b', reply: 'Nothing you said is wrong, but rumor fills the hours of silence. By noon there are four versions of the death story.' }
                ]
            },
            b: {
                when: 'Oct 20 (Tue) 10:30', who: 'The social media editor sends a draft',
                text: ['"AI wrote this. I think it feels really warm. Can I post it?"'],
                artifact: { name: 'AI-drafted post', lines: ['Dear parents, please rest assured! The outbreak is completely under control and the children are all safe.', 'Just disinfect your hands often with alcohol and you can keep the virus away. We can get through this together!'] },
                choices: [
                    { t: 'Have AI make the tone more formal and keep the rest', fx: { accuracy: -15, trust: -10 }, next: 'c', reply: 'The tone is formal, and the errors now sound more authoritative. A screenshot of the alcohol line spreads, and comments ask: "Don\'t your own people know alcohol doesn\'t work?"' },
                    { t: 'Delete "completely under control" and post the rest', fx: { accuracy: -8, trust: -3 }, next: 'c', reply: 'You caught the overpromise but missed the alcohol. For norovirus, hands must be washed with soap and water.' },
                    { t: 'Restructure as known, unknown, what we are doing and what parents can do, and replace the alcohol line', best: true, fx: { accuracy: 12, trust: 15, speed: -5 }, next: 'c', reply: 'You wrote "We do not yet know the source of infection and will update here when results are in". The most-liked comment: "At least they say what they don\'t know yet."' }
                ]
            },
            c: {
                when: 'Oct 20 (Tue) 15:20', who: 'Laboratory results are in',
                text: ['8 specimens submitted, 6 positive for norovirus GII. The morning post says "pathogen testing in progress" and has been shared 1,200 times.'],
                choices: [
                    { t: 'Edit the original post, changing "testing in progress" to "norovirus"', fx: { accuracy: 5, trust: -8, speed: 5 }, next: 'd', reply: 'The content is now right, but people who saw the old version do not know what changed. Someone posts a before-and-after and asks why it was quietly altered.' },
                    { t: 'Add a timestamped update to the original post, then publish a new post explaining it', best: true, fx: { accuracy: 12, trust: 12 }, next: 'd', reply: '"Update 15:40: Test results show norovirus. Testing was still in progress when the earlier post was published." People who shared the old post can see the update too.' },
                    { t: 'Wait for the food test results on 10/23 and explain everything at once', fx: { speed: -18, trust: -10 }, next: 'd', reply: 'The Health Bureau announces it that evening. Reporters ask why your agency did not say so at the same time and whether you are holding something back.' }
                ]
            },
            d: {
                when: 'Oct 20 (Tue) 20:05', who: 'A private message from the public',
                text: ['"My 3-year-old keeps throwing up, even water. No pee since this afternoon, and they\'ve gone all limp. Should I stop giving food first?"', 'The system has filled in an AI-suggested reply: "We suggest fasting for 6 hours, then giving small amounts of sports drink, and monitoring for one to two days."'],
                choices: [
                    { t: 'Use the suggested reply and add "See a doctor if you feel unwell"', fx: { accuracy: -25, trust: -15 }, next: 'e', reply: 'Persistent vomiting, no urine for hours and listlessness are warning signs of dehydration. "Monitor for one to two days" could delay care. A draft reply should never be the gatekeeper for messages like this.' },
                    { t: 'Tell the parent to take the child to a doctor now and have on-duty medical staff take over contact', best: true, fx: { accuracy: 15, trust: 15 }, next: 'e', reply: 'The child is rehydrated in the emergency room that night and stabilizes. The next day you set "young child, no urine, drowsy" as triggers: no automatic reply is generated and the message goes straight to a person.' },
                    { t: 'Reply "This account does not give medical advice. Please call 1922"', fx: { accuracy: 0, trust: -10, speed: -5 }, next: 'e', reply: 'Correct by the rules, but the parent is describing an emergency. Adding "Go to the emergency room now" is not medical advice; it sends the person to the right place.' }
                ]
            },
            e: {
                when: 'Oct 21 (Wed) 08:40', who: 'You spot it yourself',
                text: ['Last night\'s graphic turned "69 people symptomatic" into "69 confirmed cases". AI made the image, and everyone reviewing it was looking at the colors. News outlets have already quoted it.'],
                choices: [
                    { t: 'Quietly swap the graphic and say nothing unless asked', fx: { trust: -22, accuracy: 0 }, next: 'end', reply: 'The outlets that quoted it do not correct it, because no one told them. Three days later the figures do not reconcile, and the question becomes "which one is true?"' },
                    { t: 'Issue a correction stating what was wrong and what is right, and notify the outlets that quoted it', best: true, fx: { trust: 14, accuracy: 15, speed: -3 }, next: 'end', reply: 'The correction shows old and new side by side, and two outlets fix their stories that day. The graphic review sheet gains a line: "Figures and terms checked against source. Checked by:"' },
                    { t: 'Explain that the error occurred during AI generation and ask for understanding', fx: { trust: -15, accuracy: 5 }, next: 'end', reply: 'The comments are one-sided: "So nobody looked before posting?" The agency is the publisher, and responsibility does not pass to the tool.' }
                ]
            }
        },
        endings: [
            { min: 0.8, title: 'The message held', text: 'You used AI to prepare and rewrite, and kept confirmation, correction and judgment about people in your own hands. Being able to say what you do not yet know builds more trust than saying everything is under control.' },
            { min: 0.4, title: 'You got through, partly on luck', text: 'Look below at the points where you took the faster route. Errors in public communication rarely come from the writing. They usually come from no one confirming whether the statement was still true at that moment.' },
            { min: 0, title: 'The message ran ahead of the facts', text: 'AI makes publishing fast, and it spreads errors just as fast. Run it again, and at each point ask first: is this still true now, and who can confirm it?' }
        ]
    },

    'check3': {
        kind: 'Module check', title: 'Judgment in document work', skill: 'verify',
        after: 'Once first drafts become cheap, review is what costs. Invest the time you save there.',
        items: [
            {
                q: 'You need to tell the public that AI helped write a piece of health education copy. Which approach best follows the spirit of the Executive Yuan reference guidelines?',
                o: [
                    { t: 'Disclose the use appropriately, with the officer in charge confirming and owning the content', ok: true, why: 'Disclosure and accountability are separate things, and both are required.' },
                    { t: 'Label it "AI-generated, for reference only" so readers judge for themselves and liability is clear', why: 'Content an agency publishes cannot be "for reference only". Disclosure does not waive responsibility.' },
                    { t: 'Treat it as human-written once a person has edited it, with no disclosure', why: 'Disclosure depends on how AI was used and on agency rules, not on how many words were changed.' },
                    { t: 'Avoid raising concerns and explain only if asked', why: 'Being found out later costs far more trust than saying so at the start.' }
                ]
            },
            {
                q: 'As an online meeting starts, you notice an unfamiliar "meeting notetaker" in the participant list. What do you do?',
                o: [
                    { t: 'Assume someone turned on a recording tool and ask them to share a copy afterward', why: 'Until you confirm, it may already be sending the discussion to a service outside the agency.' },
                    { t: 'Ask the host to confirm where it came from, and remove it if unapproved before starting', ok: true, why: 'External AI notetakers join meetings from calendars automatically. For meetings involving official information, the host decides which tool keeps the record.' },
                    { t: 'Remind everyone not to mention any personal data', why: 'That is hard to sustain mid-discussion, and unpublished policy discussion needs protection too.' },
                    { t: 'Ask the notetaker tool to promise deletion after the meeting', why: 'You cannot verify whether it deleted anything, or know where the data has already been synced.' }
                ]
            },
            {
                q: 'You ask AI to translate an approved notice into English and Vietnamese. No one in your team reads Vietnamese. What is the sounder approach?',
                o: [
                    { t: 'AI translation is very good now, so publish both directly', why: 'Most sentences will be fine, but errors in doses, times or negations hurt those who need the information most.' },
                    { t: 'Have another AI translate the Vietnamese back, compare sentence by sentence, and publish if they match', why: 'Back-translation catches obvious errors and is a good first check, but it misses tone, idiom and cultural problems.' },
                    { t: 'Back-translate first, then have someone with the language confirm the key instructions', ok: true, why: 'The machine filters first, and human effort goes to the sentences that cannot be wrong: seeking care, medication and time limits.' },
                    { t: 'Publish only the English and leave Vietnamese until someone is available', why: 'Safe, but some people will not get the information. There is a better way.' }
                ]
            },
            {
                q: 'A colleague used AI to draft 30 replies to public complaints at once and asks you to review them. What do you do first?',
                o: [
                    { t: 'Skim them all and release them if there are no obvious typos', why: 'With 30 letters in the same format, you will start skipping by the eighth.' },
                    { t: 'Send them all back, since complaint replies should be written one by one', why: 'Giving repeat questions consistent answers is reasonable. The issue is how to triage.' },
                    { t: 'Sort them first: spot-check routine queries and read rights or distress cases one by one', ok: true, why: 'Allocate review effort by risk. The letters that most need a person may be ones that should not use a draft at all.' },
                    { t: 'Have AI review the 30 and read only what it flags', why: 'It can help, but similar models often share blind spots and cannot tell whose situation needs special handling.' }
                ]
            }
        ]
    }
});

/* Carry-over: the Module 1 check results change the opening of Module 3 */
window.CARRY = Object.assign(window.CARRY || {}, {
    'press-aftermath': [
        { when: r => !r.press, who: 'Division Chief', t: '"Did you look at yesterday\'s press release? Go back to Module 1 and finish checking it first. Everything today follows from it."' },
        { when: r => r.press && (r.press.missed || []).includes('source'), tone: 'bad', who: 'A call from the boxed-meal vendor\'s lawyer', t: '"Your press release yesterday said the source of infection had been identified as our boxed meals. Which test report is that based on?" This is the sentence you did not flag in Module 1.' },
        { when: r => r.press && (r.press.missed || []).includes('rate'), tone: 'bad', who: 'A county councilor\'s office', t: '"The press release gives an attack rate of 12.9%, but 63 divided by 812 isn\'t that, is it?" Someone checked the percentage you missed in Module 1.' },
        { when: r => r.press && (r.press.missed || []).includes('confirmed'), tone: 'bad', who: 'Today\'s newspaper headline', t: '"63 confirmed cases at sports games." At the time, not a single test result was back.' },
        { when: r => r.press && !(r.press.missed || []).length, tone: 'good', who: 'Division Chief', t: '"Good catch on that draft yesterday. Other units are still issuing corrections today. We don\'t have to."' }
    ]
});
