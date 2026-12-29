/* Module 2: context experiment and brief sheet. All people, organisations and figures are fictional. */
window.CASES = Object.assign(window.CASES || {}, {
    'workbench': {
        kind: 'Teardown experiment', title: 'Remove a piece and watch it guess', meta: 'Oct 20 (Tue) 08:40', skill: 'brief',
        brief: 'Task: write a notice to the participating schools. So far only the role is set, which is how many people habitually write. Add or remove the other elements one at a time and see what changes in the draft.',
        ask: 'Please write a notice explaining the gastroenteritis situation after the sports games.',
        blocks: [
            { id: 'role', name: 'Role', on: true, hint: 'Set its identity', text: 'You are a public health education expert.' },
            { id: 'purpose', name: 'Reader and purpose', hint: 'Who reads it and what they do next', text: 'The readers are the school nurses at the 23 participating schools. After reading, they should be able to decide which students stay away from school today and what to report.' },
            { id: 'facts', name: 'Material', hint: 'Use only these facts', text: 'As of 10/19 17:00, 63 people were symptomatic, 18 sought medical care and 2 were hospitalized. Pathogen testing and source investigation are under way. Symptomatic people return to school only after being symptom-free for at least 48 hours. Report new case counts by 16:00 every day.' },
            { id: 'format', name: 'Output form', hint: 'Length, paragraphs, structure', text: 'A title and three paragraphs: current situation, what schools should do, contact. No more than 250 words in total.' },
            { id: 'limits', name: 'Boundaries', hint: 'What not to write, and why', text: 'Do not write "confirmed" and do not speculate about the cause. Test results are not back, and getting this wrong would affect how vendors and parents judge the situation.' },
            { id: 'unsure', name: 'When unsure', hint: 'How to handle missing data', text: 'Mark anything I have not provided with [TBD]. Do not fill it in yourself.' }
        ],
        output: [
            { variants: [
                { need: ['purpose'], t: '[Action needed today] Diarrhea cluster: school attendance and symptom reporting' },
                { need: [], t: 'Important information about the recent gastroenteritis outbreak', issue: 'Without knowing who will read it, the title can only be vague.' }] },
            { variants: [
                { need: ['facts', 'limits'], t: 'Current situation: as of 10/19 17:00, 63 people had symptoms, 18 sought medical care and 2 were hospitalized. The pathogen and source of infection are still being tested and investigated.' },
                { need: ['facts', '!limits'], t: 'Current situation: as of 10/19 17:00, there were 63 confirmed cases, 18 sought medical care and 2 were hospitalized. The cause is judged to be related to the boxed meals served that day.', issue: 'The numbers are right, but it turned "symptomatic" into "confirmed" and drew a conclusion for you.' },
                { need: ['!facts', 'unsure'], t: 'Current situation: as of [TBD: date and time], [TBD: number] people had developed symptoms.', issue: 'Without material it cannot describe the situation. The good news is that it marked the gap honestly instead of making something up.' },
                { need: [], t: 'Current situation: nearly a hundred students and staff now have severe vomiting and diarrhea, and the outbreak continues to spread.', issue: 'You gave no numbers, so it made one up and added some drama.' }] },
            { variants: [
                { need: ['purpose', 'facts'], t: 'Schools are asked to:\n1. Keep students with vomiting or diarrhea at home until they have been symptom-free for at least 48 hours.\n2. Report the number of new symptomatic people by 16:00 every day.' },
                { need: ['purpose', '!facts'], t: 'Schools are asked to:\n1. Keep students with symptoms at home. They may return once symptoms ease.\n2. Report anything unusual.', issue: 'It knows the readers are schools, but it supplied the return-to-school condition itself, and got it wrong.' },
                { need: [], t: 'Members of the public are reminded to wash their hands often, watch food hygiene and see a doctor promptly if unwell.', issue: 'This is health advice for the general public. A school nurse cannot tell what to do today.' }] },
            { variants: [
                { need: ['unsure'], t: 'Contact: Qingyu County Public Health Bureau [TBD: officer and extension]' },
                { need: [], t: 'Contact: Ms. Chen, Disease Control Section, Qingyu County Public Health Bureau, (0X) 555-0142', issue: 'Both the officer and the number are invented. 23 schools would call it today.' }] },
            { variants: [
                { need: ['format'], t: '' },
                { need: [], t: 'Additional note: norovirus takes its name from a 1968 school outbreak in Norwalk, Ohio, USA, and has since caused many clusters around the world.', issue: 'With no length or structure given, it wrote down everything it knew. The content is correct, but the reader does not need it.' }] },
            { variants: [
                { need: ['role'], t: 'Thank you, nurses, for your hard work these past few days. Whatever happens, we will face it together.' },
                { need: [], t: 'Please act on the above.' }] }
        ]
    },

    'brief': {
        kind: 'Practice', title: 'Write a brief you could actually hand over', meta: 'Oct 20 (Tue) 13:30', skill: 'brief',
        brief: 'The situation: you have 14 report letters from schools, all in different formats. Some say "about five or six" and some include student names. At 15:00 the chief needs one table to decide which three schools to send staff to today. Write how you would brief the AI.',
        placeholder: 'Assume names have already been removed from the letters and that they will be attached after your brief.\n\nStart as you would with a very capable colleague on their first day.',
        checks: [
            { name: 'Reader and purpose', re: 'chief|reader|audience|purpose|goal|decid|decision|dispatch|send(ing)? (staff|people|someone|a team)|used? (by|to)', why: 'If it knows the table is for picking three schools, it will put the columns needed for that judgment first.' },
            { name: 'Scope of material', re: 'attach|below|following|letter|e-?mail|\\b14\\b|source|paste|based (only )?on', why: 'State that only these 14 letters may be used, without adding what it knows about the schools.' },
            { name: 'Output form', re: 'table|column|bullet|\\blist|sort|rank|order|words or (fewer|less)|format', why: 'Specify the columns and sort order, or every letter will come out looking different.' },
            { name: 'Boundaries', re: 'do not|don\'t|never|must not|avoid|\\bonly\\b|without|no (student )?names', why: 'For example, do not list student names and do not estimate counts yourself.' },
            { name: 'Handling uncertainty', re: 'uncertain|unsure|unclear|missing|vague|ambiguous|to be confirmed|TBC|TBD|flag|\\bmark|verbatim|as written|original wording|not mentioned|roughly|approximat|about five', why: 'Should "about five or six" become 5, 6 or stay as written? If you do not say, it will quietly pick one.' },
            { name: 'How you will check', re: 'check|verif|total|\\bsum|consistent|reconcile|which letter|letter (number|no\\b|id|#)|numbered|reference', why: 'Ask for letter numbers and totals so you can check it in two minutes.' }
        ],
        expert: `Purpose: at 15:00 the chief will use this table to decide which three schools to send staff to today.

Material: below are 14 report letters from schools, names removed, numbered 1 to 14. Use only what is in the letters. Do not add other information you know.

Please compile one table, one row per school, with these columns in order:
School, number currently symptomatic, change since yesterday, any boarding students, any food handlers ill, letter number.
Put schools with ill food handlers first, then sort by number of symptomatic people, highest first.

Where a number is vague (for example, "about five or six"), copy the original wording and mark it [TO CONFIRM]. Do not pick a number yourself. Where a letter does not mention a column, write "not mentioned", because "not mentioned" and "none" mean different things for dispatching staff.

After the table, list separately:
1. The total of the definite counts, and how many schools need confirmation.
2. The three schools you think we should phone first to confirm, with one sentence of reasoning for each.

Before you start, if anything that would affect the ranking is unclear from my brief, ask me first.`,
        expertNote: 'Note three things: it explains why "not mentioned" and "none" must be kept apart; it makes checking easy (letter numbers, totals); and at the end it asks the AI to raise questions first.'
    },

    'check2': {
        kind: 'Module check', title: 'Judgment calls on briefing', skill: 'brief',
        after: 'The ability to brief does not depend on which model you use. When tools are replaced, this is the part you take with you.',
        items: [
            {
                q: 'The AI\'s first version is long and vague. Which response is most likely to improve the next one?',
                o: [
                    { t: '"Please make it more professional and more concise."', why: 'It can read "professional" and "concise" in many ways. The next version will probably just be vague differently.' },
                    { t: '"Cut paragraph one. Readers are nurses; keep today\'s three actions."', ok: true, why: 'It names the location, the reader and a checkable standard, so it knows where to change.' },
                    { t: '"You are a public health expert with twenty years\' experience. Rewrite it."', why: 'Adding a role mainly changes tone. The problem is the missing reader and standard, which a new role cannot supply.' },
                    { t: 'Open a new chat and send the same instruction again', why: 'You get another version, but the missing information is still missing.' }
                ]
            },
            {
                q: 'You want AI to write the weekly situation summary in the established style. What works best?',
                o: [
                    { t: 'Attach two or three past drafts you rate, and say why they work', ok: true, why: 'Examples convey what you cannot spell out, such as level of detail, tone and placement of figures. Giving reasons keeps it from learning the wrong thing.' },
                    { t: 'Write a full page of rules on wording, sentence length, layout and so on', why: 'The more rules, the more they conflict. Examples are usually shorter and more accurate.' },
                    { t: 'Attach all 150 weekly reports from the past three years', why: 'Much noise and many versions dilute what matters. A few selected examples work better.' },
                    { t: 'Ask it to imitate "Taiwan CDC\'s official style"', why: 'Its idea of that style comes from mixed material online, not from how your team writes.' }
                ]
            },
            {
                q: 'After more than 40 turns, the AI starts forgetting the format agreed at the outset. What do you do?',
                o: [
                    { t: 'Restate the format requirement in bold with emphatic wording', why: 'It may work briefly, but the problem is a long context that interferes with itself. It will recur a few turns later.' },
                    { t: 'Ask it to summarize the agreements, then continue in a new chat', ok: true, why: 'A tidied context is shorter and clearer. You can also check whether its understanding has drifted.' },
                    { t: 'Switch to a larger-context model and paste in the whole chat unchanged', why: 'More capacity does not mean equally accurate use. Quality still drops over long chats.' },
                    { t: 'Finish the work, then fix the format once at the end', why: 'Errors accumulate, and later content is built on a drifted understanding.' }
                ]
            },
            {
                q: 'You are using a reasoning model on a complex rostering problem. Which brief fits better?',
                o: [
                    { t: 'Write 12 detailed steps, to be followed strictly, each with a result', why: 'If the steps are not optimal, you are forcing a worse method on it, unless the procedure itself is mandated.' },
                    { t: 'State goals, constraints and priorities, and ask it to list trade-offs', ok: true, why: 'Make clear what good looks like and what must not be broken, let it plan the route, then check whether its trade-offs are reasonable.' },
                    { t: 'Just say, "Make me the fairest roster you can."', why: '"Fair" is undefined. It will pick a definition and may not tell you which.' },
                    { t: 'Add "Please think step by step" at the end', why: 'This helped early models. Reasoning models already do it; what is missing is the conditions.' }
                ]
            }
        ]
    }
});
