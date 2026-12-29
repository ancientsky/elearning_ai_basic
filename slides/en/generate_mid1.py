"""Intermediate Module 1, Scoping and baselines: first decide what is worth doing"""
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from shared import CW, L, MUTED, RED, TEAL, TOP, WHITE, Deck

OWN = "The outreach session returns are a classroom example; all figures are fictional"


def arrow(sl, x1, y1, x2, y2):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = RED, Pt(3)
    ln = c.line._get_or_add_ln()
    ln.append(ln.makeelement("{http://schemas.openxmlformats.org/drawingml/2006/main}tailEnd", {"type": "triangle"}))
    c._element.remove(c._element.find(qn("p:style")))


def build():
    d = Deck(1, "Scoping and baselines: first decide what is worth doing", "5/3 to 5/7", lang="en", course="mid")

    d.cover("An eight-week pilot: week one decides what to do and what counts as success", """
[Timing] About 60 minutes: 30 of explanation, 20 of online exercises, 10 of discussion.
[Preparation] Ask participants to open the Intermediate Module 1 page. The three exercises are topic selection, judgment calibration and the module check; the slides show when to switch.
[Opening] Set the scene: you have used AI tools for a year, and the chief wants you to turn that experience into a team workflow. You have one IT contact, two case officers and eight weeks. (about 2 minutes)""", days_on=["5/3"])

    d.ask("Eight weeks on, the chief asks:\n\"Is it any better?\"", "What will you answer with? Write down one piece of evidence you could actually produce.", """
[Time] About 3 minutes.
[Ask] Have participants write one piece of evidence, then ask two or three to read theirs out.
[Common answers] "Colleagues find it handy", "Much faster", "We built a tool that works".
[Follow-up] Faster than what? Who measured the "before" figure, and when?
[Key point] Do not comment yet. Before the session ends, ask participants to rewrite their sentence.""")

    d.compare("One more question: can it stay reliable?", ("The Foundation course", ["Can this one piece of output be used", "You paste the material and read the result yourself", "If it is wrong, you add a sentence"]),
              ("The Intermediate course", ["Sixty a week, handled by different people: does it stay reliable", "Instructions, material and review steps are written down", "When it goes wrong, someone can see it and knows how to stop it"]), """
[Time] About 3 minutes.
[Explain] With the same tool, personal use and a team workflow have different requirements. Someone else must be able to take over, so every step that relies on memory has to be written down.
[Ask] In the way you use AI now, if a colleague took over tomorrow, which step could they not do?
[Transition] The first decision matters most: which topic. With the wrong one, no amount of good work later will show a benefit.""")

    d.table("Four questions for choosing a pilot task", ["Question", "Suits a pilot", "Not yet"], [
        ["How often is it done?", "Outreach session returns, sent in weekly", "A supplies inventory every two years"],
        ["Is there an answer to compare with?", "Last year's returns and hand-compiled tables are on file", "Whether poster copy is good; people disagree"],
        ["Who sees an error?", "The next officer can tell from the original", "Output goes straight to the public website"],
        ["Is there time to fix it?", "Internal summary table, sent at month end", "Payments are made directly from the list it produces"],
    ], [1.3, 1.8, 1.8], """
[Time] About 4 minutes.
[Explain] Read row by row. If any of the four falls in the right column, work out how to make up for it, or change topic.
[Ask] Have participants apply these to one of their own tasks. Which question stops them first?
[Common misconception] "Start with the most time-consuming work." Time spent only shows the potential benefit, not whether eight weeks can show good or bad.
[Transition] On the next page participants choose for themselves.""", src=OWN)

    d.steps("Exercise 1: eight proposals, twenty person-days", [
        ("Read the eight proposal cards", "Each shows how often, what data exists, and what an error would do"),
        ("Tick the ones to pilot", "The IT unit can give 20 person-days in eight weeks; you need not use all"),
        ("Press \"Propose this set\"", "See how each fares after eight weeks, then compare reasons with your neighbor"),
    ], """
[Time] About 8 minutes: 4 to choose, 4 to read results and discuss.
[Action] Intermediate Module 1, unit 1 on the course site. Give no hints before they answer.
[Debrief answers] Suitable: Compiling county cluster reports (9 person-days), Q&A on internal procedure manuals (7), Meeting minutes (4), 20 person-days in all, saving about 14 hours a week. Cannot be undone once wrong: Automatic closure of cluster events, Automatic replies to public email. The others: Draft remarks for the Director-General is done too rarely; Three-year epidemic trend forecast cannot be verified in eight weeks; Travel expense document check has fixed rules, so ordinary code is cheaper and stable.
[Follow-up] Automatic email replies save the most time, so why still not choose it? If it only drafted and a case officer sent the reply, it would be a different topic and need a new assessment.""")

    sl = d.content("Worth automating is not always worth AI", """
[Time] About 3 minutes.
[Explain] First ask whether the rule can be written down. If it can, use code or a spreadsheet formula: the same input gives the same result every time, and errors are easier to trace.
[Example] Checking a return for blank fields, or whether a date falls in this week: code can do that. Reading a free-form email to find the session, date and head count requires understanding text, and only then is AI needed.
[Ask] Which part of your work could actually be solved with a formula?""")
    for i, (a, b, c, fill) in enumerate([
        ("Can the rule be written clearly?", "Blank field, date in this week, duplicate number", "Ordinary code or a spreadsheet formula", TEAL),
        ("Must it read free-form text?", "Find session, date and head count in varied emails", "AI drafts, a person reviews", TEAL),
        ("Does it decide for people?", "Whether to pay, close a case or reply to the public", "A person decides; AI only gathers the basis", RED)]):
        y = TOP + i * 1.55
        d.panel(sl, L, y, 6.6, 1.35, a, b, size=17, head_size=22)
        arrow(sl, L + 6.8, y + 0.675, L + 7.7, y + 0.675)
        s = d.box(sl, L + 7.9, y, CW - 7.9, 1.35, fill, "Route")
        d.fill_text(s.text_frame, c, 20, WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, pad=0.2)

    d.prompt("Asking AI to help compare proposals", [
        "Which of these tasks suit an eight-week pilot?",
        "[Task list]",
        "[For each: work, frequency, time now, harm if wrong]",
        "Assess each in a table:",
        "1. Enough occurrences in eight weeks?",
        "2. Old data and correct results to compare?",
        "3. Who notices an error? Time to fix it?",
        "4. Would code or a spreadsheet do?",
        "Mark gaps \"to be confirmed\" and say whom to ask.",
        "Recommend one or two; explain why not the rest.",
    ], [
        ("Task list", "Fill in the four items yourself. What you leave out, it can only guess."),
        ("To be confirmed", "Keeps gaps visible instead of filled with guesses."),
        ("Only one or two", "Forces a trade-off and makes reasons easy to check."),
        ("Why not the others", "You have an answer when the chief asks about them."),
    ], size=16, notes="""
[Time] About 2 minutes.
[Action] The template is in Intermediate Module 1, unit 1 on the course site and can be copied.
[Reminder] Put only work descriptions in the list. Paste no case data.
[Key point] Its recommendation is a starting point for discussion. Confirm with the colleagues who do the work who would notice an error and whether it can be fixed.""")

    d.steps("Exercise 2: what to measure first", [
        ("Judge five statements", "For each, choose \"This is true\" or \"This is false\""),
        ("Say how sure you are", "50% is a coin toss; 100% means you would stake your name on it"),
        ("See your calibration", "Compare your confidence with the share you got right"),
    ], """
[Time] About 5 minutes.
[Action] Intermediate Module 1, unit 2 on the course site. The scenario is that you have decided to start with compiling cluster reports.
[Debrief answers] 1. Using colleagues' estimate of six hours as the baseline: false; log for one week. 2. Spot-check the manual error rate first: true. 3. Set stop conditions after it has run a while: false; after investing, everyone finds reasons to continue. 4. "Colleagues find it useful" is worth noting but cannot be the only criterion: true. 5. Time saved equals original time minus AI run time: false; subtract review, correction and maintenance too.
[Follow-up] Which one was wrong with high confidence? Ask that participant for their original reasoning.""")

    sl = d.content("Measure the baseline before you start", """
[Time] About 3 minutes.
[Explain] After launch the way of working changes, and how long it took and how often it was wrong cannot be reconstructed. Measure enough to make a decision; one week of logging and one spot check are usually enough.
[Example] Cluster report compilation on the course site: two colleagues each log one week, 12 hours in all (60 reports); a third person rechecks 50 old records and finds 2 wrong; a review of last year finds 3 missed events that needed follow-up.
[Ask] In your unit, who could be that third person?""")
    w = (CW - 0.8) / 3
    for i, (a, q, how) in enumerate([
        ("Manual time", "How long does a week take?", "Staff log each step for a week; waiting kept apart"),
        ("Manual errors", "How often is it wrong now?", "Someone not involved rechecks random old records"),
        ("Missed items", "How many needed action?", "Look back far enough; note how late each was found")]):
        d.panel(sl, L + i * (w + 0.4), TOP, w, 3.3, a, [f"**{q}**", how], size=20, head_size=28)
    d.text(sl, L, TOP + 3.7, CW, 0.6, "The manual figures are what AI will later be compared with", 24, bold=True)

    d.chart("Log one week to see where time goes", ["Receive, open", "Read, fill in", "Phone for data", "Check"], [("Minutes a week", [40, 140, 90, 60])], [
        "**Outreach session returns**: one officer, one week.",
        "\"About three hours\" turns out to be 330 minutes.",
        "The 90 minutes of phoning remain with any tool.",
        "Size each step before placing AI.",
    ], """
[Time] About 3 minutes. The chart data can be edited in PowerPoint.
[Explain] The log takes only 15 seconds per item, with one column for "why this one took unusually long". The instructions must say the data is only for assessing the workflow, not for appraisal.
[Ask] If only "reading and filling in the form" goes to AI, how many minutes can it affect at most? (140, and review still comes off.)
[Common misconception] Estimating the benefit from total time and ignoring steps the tool cannot touch.""", kind="bar", src=OWN)

    d.numbers("Count review and maintenance too", [("330", "minutes\nweekly work before"), ("100", "minutes\nreview and fixes"), ("30", "minutes\nweekly upkeep"), ("200", "minutes\nreally saved")],
              "Counting only the AI's seconds misses the work people still do.", """
[Time] About 2 minutes.
[Explain] The sum is 330 − 100 − 30 = 200 minutes. Figures are made up for class.
[Ask] What does maintenance include? Expected: instructions change when formats change, revised documents must be swapped, reported errors must be traced.
[Follow-up] If review takes as long as before, do you still continue? You can, but the reason has to be fewer errors, and that too must be measurable.""", src=OWN, hot=3)

    d.table("Conditions: numbers, owners, actions", ["Type", "Written for the outreach session returns", "Who checks"], [
        ["Success", "Weekly manual time 3 hours or less, including review and maintenance", "Pilot lead, every Friday"],
        ["Success", "Field error rate no higher than the pre-pilot spot check", "Spot check by a colleague not involved"],
        ["Stop", "A return is left out of the master table and review misses it: pause that week", "Reviewer, weekly item count"],
        ["Stop", "Personal data misdirected or leaked: disable the function, notify security and privacy contacts", "Anyone who finds it"],
        ["Stop", "No time saved for two weeks running: report to the chief, discuss ending", "Pilot lead"],
    ], [0.7, 3.1, 1.4], """
[Time] About 4 minutes.
[Explain] Set the conditions before you see results. After eight weeks, everyone will have a reason to want it to continue.
[Row by row] Each stop condition says which error, how serious, and what to do then. With no one assigned to check, a condition might as well not be written.
[Ask] Have participants write one stop condition for their own topic and let a neighbor test it: from this sentence, would you know what to do if something happened in week three?""", src=OWN)

    d.steps("Exercise 3: three scoping questions", [
        ("The first pilot topic", "Pick one of three candidates"),
        ("The chief says just do it", "Choose a reply"),
        ("Wording a stop condition", "Compare three wordings"),
    ], """
[Time] About 5 minutes.
[Action] Intermediate Module 1, unit 4 on the course site. Feedback appears after each question.
[Answers] 1. A weekly compilation task with old data to compare against. 2. Spend one week recording current work while preparing test data. 3. "If one event needing follow-up is missed and not caught, pause that day and review".
[Follow-up] In question 2, why is "three months of statistics first" not a good answer? A baseline only needs to be good enough; waiting too long eats into the pilot.""")

    d.ask("For the task your unit wants to pilot,\nwhat is the stop condition?", "Groups of three, five minutes. Write one: which error, how serious, who finds it, what to do then.", """
[Facilitate] About 6 minutes: 5 to write in groups, then one group reads theirs out.
[Follow-up] Does the person who finds it have authority to stop? During the stopped week, who does the work, and how?
[Common problem] Writing "stop on any error". Remind them that manual work has an error rate too, so this would stop in week one.
[Wrap up] Return to the evidence written at the opening and have participants rewrite it as one sentence with a number and a comparison.""")

    d.closing("Take back to the office this week", [
        ("List three candidate topics", "Test each with the four questions"),
        ("Log one week of work time", "By step, with waiting kept apart from hands-on"),
        ("Spot-check old records", "Ask someone not involved; note how many are wrong"),
        ("Write the conditions first", "At least one success and one stop, each with who checks"),
    ], "Exercises and the module check are in Intermediate Module 1. Next week: the material the system reads.", """
[Time] About 2 minutes.
[Wrap up] Ask participants to pick one thing to do this week. Most can start with the log sheet, which costs least.
[Next week] Module 2 covers the knowledge base and shared instructions: the same question gets a different answer when the material is stored differently.""")
    return d.save()


if __name__ == "__main__":
    build()
