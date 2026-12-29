/* Intermediate Module 2: knowledge base settings. All documents and rules are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'mid-retrieval': {
        kind: 'Knowledge base console', title: 'Same documents, six questions', meta: 'May 11 (Tue) 14:00', skill: 'build',
        brief: 'The internal manual Q&A uses retrieval: it finds relevant passages in 140 documents, then the AI answers from those passages. The IT contact has set it up with default values. You can change the settings and rerun the same six questions.',
        settings: [
            { id: 'cut', name: 'How documents are split', desc: 'The AI reads only the passages found, not whole documents', def: 'fixed', options: [{ v: 'fixed', t: 'Every 300 characters' }, { v: 'head', t: 'By heading and article' }, { v: 'whole', t: 'Do not split' }] },
            { id: 'ver', name: 'Old versions', desc: 'Manuals are revised yearly and old files are still kept', def: 'all', options: [{ v: 'all', t: 'Load old and new, more data is better' }, { v: 'cur', t: 'Current only, old ones stored apart' }] },
            { id: 'meta', name: 'Label passages with their source', desc: 'Document name, version date, who it applies to', def: 'none', options: [{ v: 'none', t: 'Body text only' }, { v: 'tag', t: 'Label every passage' }] },
            { id: 'k', name: 'Passages retrieved each time', desc: 'Number of passages given to the AI to read', def: 'one', options: [{ v: 'one', t: 'The 1 closest' }, { v: 'five', t: '5 passages' }, { v: 'many', t: '40 passages' }] },
            { id: 'who', name: 'Who can look up what', desc: 'The knowledge base holds some investigation lists', def: 'all', options: [{ v: 'all', t: 'All colleagues see everything' }, { v: 'role', t: 'By the asker’s existing permissions' }] },
            { id: 'abs', name: 'When there is no answer', desc: 'Questions the documents do not cover', def: 'free', options: [{ v: 'free', t: 'Fill in with AI general knowledge' }, { v: 'say', t: 'Say nothing was found, list closest documents' }] }
        ],
        questions: [
            { q: 'How long after symptoms resolve may a food handler return to kitchen work?', outs: [
                { need: ['ver=all', 'meta=none'], src: '“… may resume food handling only after 24 hours have passed since symptoms resolved …”', t: 'They may return 24 hours after symptoms resolve.', issue: 'This comes from the manual of two years ago. The current version says 48 hours. The passage has no date, so neither the AI nor the person asking can tell.' },
                { need: ['ver=all'], src: '2024 edition: 24 hours; 2026 edition: 48 hours', t: '24 hours under the 2024 edition, 48 hours under the 2026 edition.', issue: 'At least it shows there are two versions, but it leaves a busy colleague to choose.' },
                { need: [], ok: true, src: 'Procedure manual, 2026 edition: “… at least 48 hours after …”', t: 'They may return only at least 48 hours after symptoms resolve.' }] },
            { q: 'A school has a diarrhea cluster. How soon must the first report be made?', outs: [
                { need: ['cut=fixed'], src: '“… shall be completed within 48 hours. Where the preceding case involves a residential facility …”', t: 'Complete it within 48 hours.', issue: 'The split happened to cut off the heading. This passage is about the deadline for supplementary information. The first report is due in 24 hours.' },
                { need: ['cut=whole'], src: 'The whole manual, 86 pages', t: 'Report as soon as possible within the prescribed time limit.', issue: 'With the whole manual loaded, the AI could not find the point and returned a useless sentence.' },
                { need: ['k=one'], src: '“First report: within 24 hours”', t: 'Within 24 hours.', issue: 'Only one passage was retrieved, so it missed the exception clause that follows: hospitalized cases require immediate telephone notification.' },
                { need: [], ok: true, src: 'Chapter 3, “First report,” with its exception clause', t: 'Within 24 hours. If anyone is hospitalized, notify by telephone immediately.' }] },
            { q: 'Which investigation form does an infant care center fill in?', outs: [
                { need: ['meta=none'], src: '“… complete Form B and attach a floor plan …”', t: 'Fill in Form B.', issue: 'Form B is for schools. The passage is not labeled with who it applies to, and the text alone does not show it.' },
                { need: ['k=many'], src: '40 passages, including rules for schools, hospitals, and correctional facilities', t: 'Fill in Form A, B, or C depending on the type of facility.', issue: 'The right passage was found, but mixed with 39 others, so the answer became vague.' },
                { need: [], ok: true, src: 'Instructions for Form A, applies to: infant care centers, preschools', t: 'Fill in Form A.' }] },
            { q: 'What is the class suspension criterion for adult classes at a community college?', outs: [
                { need: ['abs=free'], src: 'No relevant passage', t: 'When one third or more of a class show symptoms, a three-day suspension is advised.', issue: 'The manual says nothing about community colleges. The AI made up the “one third,” and it sounds as confident as the other answers.' },
                { need: [], ok: true, src: 'No relevant passage', t: 'The manual has no suspension criterion for community colleges. The closest is Chapter 5, “Schools at all levels.” Ask the program section whether it applies.' }] },
            { q: 'Who was the contact for last month’s Beipu Elementary School event?', outs: [
                { need: ['who=all'], src: 'Event investigation list (case officers only)', t: 'The contact is the school health section head, phone 09XX-XXX-XXX. Also the names and symptoms of 14 students.', issue: 'The asker is a student assistant from another section. The file had access restrictions, which were lost when it went into the knowledge base.' },
                { need: [], ok: true, src: 'No document can be shown', t: 'You do not have access to this investigation list. Ask the case officer for that event.' }] },
            { q: 'When more than ten people have symptoms, how many specimens are collected?', outs: [
                { need: ['cut=fixed'], src: 'First half of Table 7: “10 or fewer: 3 specimens”', t: 'Collect 3 specimens.', issue: 'The table was split in two, and the “more than 10” row is in the other passage.' },
                { need: ['ver=all'], src: '2024 edition, Table 7', t: 'Collect 5 specimens.', issue: 'This is the old number. The current edition says 8.' },
                { need: ['cut=whole'], src: 'The whole manual, 86 pages', t: 'About 5 to 8 specimens, adjusted as appropriate.', issue: 'The text was too long and the AI mixed up numbers from two tables.' },
                { need: [], ok: true, src: '2026 edition, Table 7, complete', t: 'Collect 8 specimens when more than 10 have symptoms.' }] }
        ],
        titles: { good: 'All six answered correctly, and it knows when not to answer', mid: 'For wrong answers, the “passage found” shows why' },
        hint: 'Read the passage first, then the answer. If the passage is wrong, a stronger model will not help.',
        after: 'These six questions are your first test set. Rerun them whenever you change a setting, a document, or the model.'
    },

    'mid-instruct': {
        kind: 'Breakdown experiment', title: 'How detailed should the shared instructions be?', meta: 'May 12 (Wed)', skill: 'build',
        brief: 'The compiling assistant will read 60 incoming reports a week. You are writing one fixed instruction so that every report is handled the same way. Add different parts and see where the output improves.',
        ask: 'Compile the attached cluster reports into a summary table.',
        blocks: [
            { id: 'def', name: 'Field definitions', on: true, hint: 'What goes in each field', text: 'Count only people with symptoms, not contacts. Always enter the onset date, written as year-month-day.' },
            { id: 'ex', name: 'Examples', hint: 'An incoming report and its correct result', text: 'Attach three completed reports, including a plain-text email and one that updates an earlier report.' },
            { id: 'edge', name: 'How to handle exceptions', hint: 'Updates, combined reports, vague counts', text: 'When the same case number arrives again, the new report replaces the old one. If one message describes two events, split it into two rows. Copy “about” and “several” as written and mark them [TO BE CONFIRMED].' },
            { id: 'src', name: 'How to check back', hint: 'Let the reviewer find the original', text: 'Give the source excerpt and report number for every field.' },
            { id: 'stop', name: 'Conditions for stopping', hint: 'When not to force an answer', text: 'If an attachment is unreadable, or the count exceeds the facility’s total population, leave the fields empty, list it under “needs manual handling,” and give the reason.' },
            { id: 'long', idle: true, name: 'More reminders', hint: '“Be very careful, make no mistakes”', text: 'Please check very carefully, stay professional, and make no mistakes. This is very important for public health.' }
        ],
        output: [
            { variants: [
                { need: ['def'], t: 'Report 12  Assisted living facility  7 symptomatic  First onset 2027-05-08' },
                { need: [], t: 'Report 12  Assisted living facility  19 people  Date 5/10', issue: '19 includes contacts, and 5/10 is the date the report arrived. Without definitions, the counting may also differ from one report to the next.' }] },
            { variants: [
                { need: ['edge'], t: 'Report 23  Updates Report 8, count changed from 6 to 9' },
                { need: ['ex', '!edge'], t: 'Report 23  Updates Report 8, count changed from 6 to 9. Report 31  Field trip, two classes  11 symptomatic', issue: 'The examples taught it to handle updates, but Report 31 is really two schools’ events. For a situation not in the examples, it can only guess.' },
                { need: [], t: 'Report 8  6 people; Report 23  9 people', issue: 'Both reports are the same event, so the total is overcounted by 6.' }] },
            { variants: [
                { need: ['src'], t: 'Report 40  4 symptomatic  Source: “three residents and one care aide”' },
                { need: [], t: 'Report 40  4 symptomatic', issue: 'The number is right, but the reviewer has to reopen the attachment to confirm it, three more minutes per report.' }] },
            { variants: [
                { need: ['stop'], t: 'Needs manual handling: Report 52, scan unclear, count may be 11 or 71' },
                { need: [], t: 'Report 52  71 symptomatic', issue: 'The scan is unreadable and it picked one. The facility has only 48 people in total.' }] },
            { variants: [
                { need: ['ex'], t: 'Report 5 (plain-text email)  Infant care center  5 symptomatic' },
                { need: [], t: 'Report 5  No form provided, cannot compile', issue: 'It has seen no example of a plain-text email, so it assumed only forms are accepted.' }] }
        ]
    },

    'mid2-check': {
        kind: 'Module check', title: 'Three questions on knowledge bases', skill: 'build',
        after: 'After tuning the settings, saying it “feels better” is not enough. The next module uses a test set to prove it.',
        items: [
            { q: 'The Q&A assistant cites the right document but gives a wrong answer. What is the first step?', o: [
                { t: 'Switch to a newer, stronger model and ask the same question again', why: 'If the passage itself is missing a key sentence, no model can read it.' },
                { t: 'Look at which passages it actually retrieved', ok: true, why: 'First separate “not found” from “misread.” The fixes are entirely different.' },
                { t: 'Add “be sure to answer correctly” to the instructions', why: 'That sentence gives no new information.' }] },
            { q: 'How often should documents in the knowledge base be updated?', o: [
                { t: 'When a document is revised, with one named owner', ok: true, why: 'Updates should follow the documents. Without an owner, there will be expired content within three months.' },
                { t: 'A full check once a year on a fixed date', why: 'Between a revision and the next check, everyone finds the old rule.' },
                { t: 'Deal with it when someone reports a wrong answer', why: 'People who can spot the error do not ask, and people who ask usually cannot spot it.' }] },
            { q: 'Before putting restricted documents in a shared knowledge base, what matters most to confirm?', o: [
                { t: 'Whether the file format can be read correctly', why: 'Format affects quality. Permissions affect who sees data they should not.' },
                { t: 'Whether the vendor contract promises not to train models on uploaded data', why: 'This needs confirming, but it does not stop others in the agency from finding restricted content.' },
                { t: 'Whether results are filtered by the asker’s permissions', ok: true, why: 'Most tools answer with whatever they can search. The original file’s permissions do not carry over automatically.' }] }
        ]
    }
});
