"""Advanced Module 3, Analysis code written by AI: running is not the same as correct"""
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from shared import CW, L, MIST as MIST_C, MUTED, PANEL, RED, TEAL, TEXT, TOP, WHITE, Deck

OWN = "This page is a separate teaching example, unrelated to the online exercises"


def line(sl, x1, y1, x2, y2, color, width):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = color, Pt(width)
    ln = c.line._get_or_add_ln()
    ln.append(ln.makeelement("{http://schemas.openxmlformats.org/drawingml/2006/main}tailEnd", {"type": "triangle"}))
    c._element.remove(c._element.find(qn('p:style')))             # remove the default shadow
    return c


def flow(d, sl, y, h, nodes, size=20, gap=0.55):
    """A row of boxes and arrows. nodes are (head, body, fill)."""
    w = (CW - gap * (len(nodes) - 1)) / len(nodes)
    for i, (head, body, fill) in enumerate(nodes):
        x = L + i * (w + gap)
        dark = fill == TEAL
        s = d.box(sl, x, y, w, h, fill, "Step")
        d.fill_text(s.text_frame, [head] + body, size, WHITE if dark else TEXT, pad=0.16, gap=10)
        for r in s.text_frame.paragraphs[0].runs:
            r.font.bold, r.font.color.theme_color = True, WHITE if dark else TEAL
        if i:
            line(sl, x - gap + 0.07, y + h / 2, x - 0.07, y + h / 2, RED, 2.5)


def build():
    d = Deck(3, "Analysis code written by AI: running is not the same as correct", "10/4 to 10/15", lang="en", course="adv")

    d.cover("If you cannot write code, how do you review it?", """
[Timing] About 60 minutes in all: 29 minutes of explanation, 21 of online exercises, 10 of discussion.
[Preparation] Ask participants to open the Advanced Module 3 page. The two exercises are the code review (Unit 1) and nowcasting (Unit 2), followed by the module check (Unit 4).
[Opening] Set the scene: AI has started writing the analysis part of Signal Desk. These two weeks are about reviewing and interpreting, not about learning to program.
[Additional] The messages at the start of Unit 1 depend on each participant's earlier exercise results. Some will see none, which is normal.""", days_on=["10/4"])

    d.ask("The program ran with no error\nmessage. The chart is drawn.", "Would you put it straight into the morning brief? What would you look at first?", """
[Ask] Have participants write down one thing they would do before putting it in the brief. Read out a few and write them on the whiteboard. About 3 minutes.
[Facilitate] You will probably hear "check whether the chart looks reasonable". Follow up: what if a wrong result looks reasonable too?
[Wrap up] Keep the whiteboard and compare it when you reach the five tests.""")

    d.compare("\"It runs\" and \"it is correct\" are different things",
              ("That it runs tells you", ["There are no syntax errors", "Files can be read and columns found", "The same data give the same result again"]),
              ("To be correct, also check", ["Definitions match the specification", "No data silently dropped or counted twice", "Exceptions are handled the agency's way"]), """
[Explain] Error messages only catch places where the program cannot proceed. With a wrong premise or a missing block of data, the program still runs to the end.
[Key point] AI does not know the exceptions in your data unless you tell it. The basis for review is in your hands: definitions, data habits, known answers.
[Common misconception] "A rerun gives the same result, so it is right." Stable and correct are different; a wrong program also gives the same number every time.""", bottom="The computer will not remind you of the right-hand column")

    d.table("Example: when was the latest sample?", ["Sampling date on record", "Program sorts as text", "Sorted as dates"], [
        ["9/3", "9/10", "9/3"],
        ["9/8", "9/17", "9/8"],
        ["9/10", "9/3", "9/10"],
        ["9/17", "9/8 (takes the last)", "9/17 (takes the last)"],
    ], [1, 1, 1], """
[Action] Read only the first and second columns first and ask whether anyone sees the problem. About 3 minutes.
[Explain] If the date column is treated as text, sorting compares one character at a time: "1" comes before "3", so 9/10 lands before 9/3. The program takes the last row as the latest and gets 9/8. No error message appears at any point.
[Ask] How would you find this without reading the code? Expected: feed it a small data set with both one-digit and two-digit days, having written down the latest date yourself.""", src="The wastewater sampling schedule is a separate teaching example, unrelated to the online exercises", bottom="No error message, and the answer is nine days off")

    d.table("The reviewer brings knowledge of the data", ["What you know (vaccine cold chain records)", "Question to put to the program"], [
        ["Loggers at two health centers use Fahrenheit", "Which line converts units? What if no unit is given?"],
        ["After a power cut, the logger resends its data", "How are resent records recognized? Are excursion hours counted once?"],
        ["Night-time excursions often cross midnight", "Is one excursion over two days counted as one or two?"],
        ["Some sites do not upload on weekends", "Can the screen tell \"not uploaded\" from \"no excursion\"?"],
    ], [1, 1.25], """
[Explain] Reviewing code does not require reading syntax. Take the data habits you know and ask one by one: where does the program handle this?
[Action] Ask participants to write down two things about their own data that only the people doing the work know. About 4 minutes.
[Reminder] You can ask AI for a plain-language note on each line, but that is its understanding of its own code. Still test with data.""", src=OWN, size=18)

    d.table("Five tests that need no coding knowledge", ["Test", "How to do it", "What you are looking for"], [
        ["Reconcile counts", "Count records before and after each step", "Every gain or loss needs a reason"],
        ["Work it by hand", "Five to ten records; answer first, then run", "A result that differs from yours"],
        ["Add awkward data", "One each: blank, duplicate, negation, date across a week boundary", "How unexpected wording is handled"],
        ["Remove one county", "Deliberately give one county no data", "Does it show \"not received\" or 0?"],
        ["Compare old reports", "Recalculate last year's published figures", "Has a definition changed unnoticed?"],
    ], [1.2, 2.2, 1.8], """
[Explain] None of the five requires opening the code. Go back to the whiteboard and see which ideas are already in the table.
[Ask] Which is easiest to do in your unit? Which is done least?
[Reminder] Keep the hand-worked data set and rerun it after every change to the program.""", size=18)

    sl = d.content("Hand test: write the answer, then run", """
[Explain] Order matters. Once you have seen the program's answer, it is easy to find it reasonable.
[Action] Ask participants to think through this example: if the program gives 3.5 hours, what might differ? Expected: the excursion across midnight was dropped or counted twice, or the resent record was not removed.
[Reminder] The data and rules in this example are fictional, for teaching only.""", src=OWN)
    flow(d, sl, TOP + 0.1, 3.0, [
        ("Make small data", ["6 cold chain records", "One resend, one excursion past midnight"], PANEL),
        ("Work by hand", ["Excursion total 2.5 hours", "On paper, with the working"], PANEL),
        ("Run the program", ["Same file", "Note the number it gives"], PANEL),
        ("Compare", ["If different, find the record", "Fix, rerun the same file"], TEAL),
    ])
    d.text(sl, L, TOP + 3.35, CW, 0.5, "Small enough to work by hand, with the cases most likely to go wrong.", 22, bold=True)

    d.compare("A 2026 study: AI agents analyzing clinical data",
              ("What they managed", ["All the code ran", "The statistical methods were right"]),
              ("Where errors remained", ["Boundaries of inclusion criteria", "Simultaneous events", "Plan quality did not predict whether the code was correct"]), """
[Explain] This is a single study on clinical data analysis and cannot be extended to all analysis work. The point to take away: having read the plan does not replace checking the code.
[Ask] Does your review stop at "the method is reasonable", or do you check the actual output?
[Source] JMIR, 2026. The link is under Unit 1 on the web page.""", bottom="After reading the plan, still check the program's output", src="Source: JMIR, 2026 (https://www.jmir.org/2026/1/e99597)")

    d.numbers("Exercise 1: can this code be released?", [("12 lines", "A plain explanation beside each"), ("6 tests", "Tests you can run"), ("10 min", "In pairs: one reads the specification, one the code")],
              "AI wrote the weekly ILI proportion code. Compare with the specification, run tests, flag bad lines. Web Unit 1.", """
[Action] Pairs, about 10 minutes. Give no hints about which lines to look at before they answer.
[Debrief answers] The five faults are on lines 3, 4, 6, 7 and 11. Line 3: a whole row is dropped if any field is blank, and 139 visits disappear. Line 4: the function's week starts on Monday, the agency's on Sunday. Line 6: the 3 reorganized hospitals have two rows in the lookup table, so 284 visits are counted twice. Line 7: "rapid test negative" and "fever after flu vaccination" also contain "flu". Line 11: counties without data show 0.0%.
[Record counts] 4,812, then 4,673 after line 3, then 4,957 after line 6.
[Debrief point] None of the five stops the program or raises a warning. Ask each pair which test made them notice.""", hot=-1)

    d.chart("Nowcasting: the latest days are not all in", ["Mon", "Tue", "Wed", "Thu", "Fri"],
            [("Received", [20, 20, 20, 15, 8]), ("Estimated not yet in", [0, 0, 0, 5, 12])], [
        "Positive tests by collection date, seen Friday night: **a clear drop on the last two days**.",
        "Past record: 40% arrive same day, 75% next day, all after two days or more.",
        "Friday has 8 so far; 8 ÷ 0.4 is about 20.",
        "Filled in, the week is **flat**.",
    ], """
[Explain] Not everything that happens today arrives today. Plot only what has arrived and the last few days always drop. Filling in what is missing is called nowcasting.
[Ask] Without an estimate, what other honest ways of presenting it are there? Let participants think.
[Reminder] The estimate divides by "the share usually in by now", so if that share changes, the result changes. In real work give a range, not a single number.
[Note] The figures in the chart are fictional teaching data and can be edited in PowerPoint.""", src=OWN, colors=(TEAL, MIST_C), axis="Positive tests, by collection date")

    d.table("Check three things before adopting an estimate", ["To check", "What exactly to ask"], [
        ["Back-tested?", "On past data, do actual figures fall within the range as often as it claims?"],
        ["Delay unchanged?", "Have reporting methods, transmission times or holidays changed?"],
        ["Difference visible?", "Can readers tell received figures from estimated ones?"],
    ], [1.2, 3.2], """
[Explain] A back-test example: a model says it is 80% sure of its range, but over the past 20 days the actual figure fell inside on only 11. It was overconfident.
[Ask] When did your data source last change its reporting method? Who would know?
[Source] In explaining nowcasting, the US CDC notes that without it, recent data will almost always appear to be declining because of reporting delays.""", src="Reference: US CDC explanation of nowcasting (link in web Unit 2)", size=20)

    d.compare("Exercise 2: are Nanwan County visits falling?",
              ("The draft brief says", ["\"ED influenza-like illness in Nanwan County has fallen three days in a row\"", "The chart does show that", "Hospital data take days to arrive in full"]),
              ("What you do", ["Choose a way to present it and watch the chart", "Back-test on past data", "Drag the slider: each day's view against the later actual figures"]), """
[Action] Web Unit 2, about 8 minutes. Encourage participants to try several combinations before submitting. Do not hint which one.
[Debrief answers] Plot as received: numbers rose on all eight back-test days, yet the chart pointed down. Leave out the last three days: not misleading, but three days late. Last winter's delay: data are now sent twice a day, so it predicts a surge that does not exist. A 50% range is too narrow. Best is the last four weeks' delay with a range (80% or 95%): for 10/13, 28 received, estimate about 80, actual 78 two weeks later.""", bottom="Web Unit 2, about 8 minutes")

    d.table("Reproducible analysis: ready for the next person", ["What to keep", "Why"], [
        ["Analysis specification", "Definitions, denominator and exclusions give something to check against"],
        ["Code and versions", "Shows what changed and when"],
        ["Hand-worked test data", "Can be rerun after every change"],
        ["When raw data were extracted", "One day's figures differ with the time they are pulled"],
        ["Reviewer and comments", "Writer and reviewer are separate, even when the writer is AI"],
    ], [1.4, 2.6], """
[Explain] Asking AI for a one-off analysis in a chat differs from an analysis run every week. In three months someone else may take over, and no one will remember how the question was asked.
[Reminder] Run analysis code in an approved environment with restricted network access and permissions. Before running, see what packages it installs and where it connects.
[Ask] If someone else took over your routine analysis tomorrow, which missing item would stop them?""", bottom="Run code in an approved environment; check first where it connects", size=18)

    d.prompt("To take away: specification first, then code", [
        "I want to analyze the following data. Do not write any code yet.",
        "[Purpose] [the question to answer]",
        "[Fields] [name, meaning, possible values; do not paste real personal data]",
        "[Known exceptions] [things only the people doing the work know]",
        "First list definitions of numerator, denominator, time and area, and:",
        "1. Which data will be excluded, and roughly how many records",
        "2. How blanks, duplicates and text such as \"ruled out\" are handled",
        "3. How units that sent no data are shown",
        "4. Anything you still need to ask me",
        "Once I confirm, write the code to this specification. It must print the record count before and after every step.",
    ], [
        ("No code yet", "Definitions are visible early and cheap to change."),
        ("Known exceptions", "Hand it what you know and it does not."),
        ("Records affected", "The cost of each exclusion is in the open."),
        ("Counts per step", "Later you can reconcile without reading code."),
    ], """
[Explain] The specification is also the basis for review. Correct wrong definitions at this step.
[Action] The template is in web Unit 3. The same unit has a "Generate test data" template: AI makes dummy data and you fill in the answers.
[Reminder] Do not paste real personal data into the prompt.""", size=16)

    d.ask("Which number in your unit would\nstay wrong longest before detection?", "In pairs, five minutes. Name the number, then one check that needs no reading of code.", """
[Facilitate] Ask for a specific report field, such as a rate, a cumulative count or an overdue count. About 7 minutes.
[Follow up] Who checks it now, and against what? Who decided the denominator?
[Wrap up] Ask two pairs to share, each naming a small hand-worked data set they could make this week.""")

    d.closing("Practices to take back to the office", [
        ("Specification first", "Definitions, denominator, exclusions; confirm, then code"),
        ("Have your own answer", "Keep hand-worked data; rerun after every change"),
        ("Reconcile each step", "Every gain or loss needs a reason"),
        ("Back-test estimates", "Show received and estimated apart, with a range"),
    ], "Take the module check in web Unit 4. Next: show the system is reliable enough, and find its weak points.", """
[Module check notes] The three questions cover finding calculation errors, plan versus code, and how to answer "what will the real number be". Answers: run it on a small data set worked by hand; still check item by item; give the range and the conclusion it does not affect (an 80% chance of 60 to 100, above last week either way). About 3 minutes.
[Next] Module 4, evaluation and red teaming, starts on October 18.""")
    return d.save()


if __name__ == "__main__":
    build()
