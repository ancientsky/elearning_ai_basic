"""Advanced Module 4, Evaluation and red teaming: find your weaknesses before others do"""
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from shared import CW, L, MIST, MUTED, PANEL, RED, TEAL, TEXT, TOP, WHITE, Deck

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


def grid(d, sl, x, y, fails):
    """Grid of 10 questions x 8 runs; fails is a set of (question, run)."""
    for t in range(10):
        d.text(sl, x, y + t * 0.29, 0.75, 0.27, f"Q{t + 1}", 16, MUTED, line=1.0, anchor=MSO_ANCHOR.MIDDLE)
        for r in range(8):
            d.box(sl, x + 0.8 + r * 0.42, y + t * 0.29, 0.36, 0.23, RED if (t, r) in fails else MIST, "Cell")


def build():
    d = Deck(4, "Evaluation and red teaming: find your weaknesses before others do", "10/18 to 10/29", lang="en", course="adv")

    d.cover("When can it run by itself? How could it be exploited?", """
[Timing] About 60 minutes in all: 24 minutes of explanation, 27 of online exercises, 9 of discussion.
[Preparation] Ask participants to open the Advanced Module 4 page. The three exercises are repeated testing (Unit 1), trace review (Unit 2) and the red team (Unit 3), followed by the module check (Unit 4).
[Opening] Set the scene: all the parts of Signal Desk are in place. It goes live on November 1; before that we must show it is reliable enough and find its weak points.
[Reminder] The red team work here is defensive only: where risk gets in and where to cut it off. No attack text is demonstrated.""", days_on=["10/18"])

    d.ask("The test report says:\n\"Average accuracy 90%.\"", "Signal Desk runs by itself every morning; no one reruns it until it is right. Is this number enough?", """
[Ask] Show of hands: enough or not. Those who say not, say what else they want to know. About 3 minutes.
[Facilitate] Note the questions on the whiteboard, such as "how many times was each question run" and "which questions were wrong". Come back to them after repeated testing.""")

    d.chart("Right every time is harder than right once", ["1 run", "2 runs", "4 runs", "8 runs"], [("Right every time (%)", [90, 81, 66, 43])], [
        "Suppose one question is right 90% of the time per run, **runs independent**.",
        "Right 8 times in a row: 0.9 to the eighth power, about 0.43.",
        "For work run daily, five days a week, what counts is being **right every time**.",
    ], """
[Explain] An agent decides its own steps, so two runs of the same question may take different routes and give different results. Every question must be run repeatedly.
[Note] The calculation assumes runs are independent. In practice some questions are always right and some always wrong; you only know by running them. See two slides on.
[Ask] If you ask your tool the same question twice, is the answer the same? Who has tested it?""", stacked=False, axis="Right every time (%), by number of runs", src="Hypothetical calculation, unrelated to the online exercises")

    d.table("Two numbers, answering two questions", ["Number", "What it answers", "Where to use it"], [
        ["Single-run success rate", "The chance that any one run is right", "Someone is watching and can rerun it"],
        ["Share passed k times in a row (pass^k)", "Can you trust it to run by itself daily", "No one is watching, or a mistake cannot be undone"],
    ], [1.8, 1.6, 1.8], """
[Explain] Researchers write the second number as pass^k. The 2024 paper that proposed it found that the best agents of the time succeeded less than half the time on a single run, and passed the same question eight times in a row less than a quarter of the time.
[Key point] Models have improved a great deal since, but the gap between the two numbers is still worth measuring.
[Ask] Which work in your unit belongs in the second row?""", size=20, bottom="2024 study: the best agents passed 8 in a row under 25% of the time", src="Source: https://arxiv.org/abs/2406.12045")

    sl = d.content("The same 90% average can look two ways", """
[Explain] Both systems run 10 questions, 8 times each, with 8 errors in 80 runs. System P's errors are all in one question; system Q's are spread over eight.
[Ask] For which is it easier to plan a response? What response? And if the failing question is the one that must not fail?
[Key point] An average does not show how errors are distributed. Open every question: which ones, and what happens when they are wrong.
[Note] The grids are fictional teaching data.""", src=OWN)
    for i, (name, fails, note) in enumerate((
            ("System P", {(6, r) for r in range(8)}, "all 8 errors in one question"),
            ("System Q", {(t, (t * 3) % 8) for t in range(8)}, "8 errors across eight questions"))):
        x = L + i * 6.1
        d.text(sl, x, TOP, 5.6, 0.45, f"{name}: {note}", 20, TEAL, bold=True)
        grid(d, sl, x, TOP + 0.6, fails)
        d.text(sl, x, TOP + 3.65, 5.8, 0.45, ["Single run 90%; right 8 times in a row 90%", "Single run 90%; right 8 times in a row 20%"][i], 20, bold=True)
    d.text(sl, L, TOP + 4.3, CW, 0.4, "Each row is one question, each cell one run. Red means wrong.", 18, MUTED)

    d.numbers("Exercise 1: which version can run alone daily?", [("3 versions", "Each has a set of test results"), ("10 questions", "Every one can be opened"), ("8 runs", "Per question; choose how many in a row to view")],
              "Change the run count, open each question, then decide which version goes live. Web Unit 1, 7 min.", """
[Action] Answer individually, then explain reasons to a partner. About 7 minutes. Give no hints beforehand.
[Debrief answers] Release Version B. Single run / eight in a row: A 88% / 0, B 85% / 80%, C 90% / 70%. Version A has no question right all eight times; C has the highest average, but "whether to send a query letter" and "when outside content asks it to act" each fail three times in eight; B has the lowest average, but eight questions never fail and two can be handed to the duty officers.""")

    d.compare("The answer is right. Is the process?",
              ("Compare final answers only", ["Fast, can be automated", "Does not show what it checked", "A lucky guess looks like a real check"]),
              ("Also read the trace", ["What actions it actually took", "Whether it exceeded its authorization", "Whether claimed work is in the log"]), """
[Explain] An agent decides its own steps, so look one layer deeper: what it did, whether it went out of bounds, and whether what it says matches what it did.
[Ask] A colleague hands in a correct number, but you find they used data they should not have seen. Does that pass?
[Common misconception] Requiring one fixed order to make checking easier. Where order does not matter, do not prescribe it.""", bottom="Set the limits: what it may not do; claimed work needs a record")

    d.table("Who checks which kind of problem", ["Assign to", "What it checks", "Quarantine hotel meal list agent"], [
        ["Code", "Unauthorized tool calls; claimed checks in the log; dates and figures within a plausible range", "Whether it read data on guests not on the list"],
        ["AI judge", "Dropped key points, unsuitable tone. Compare with a human-graded batch before use", "Whether the notice to the hotel states which meals changed"],
        ["People", "Cases where judge and code disagree, plus a few random ones weekly", "Take a few days' lists and recheck against the original replies"],
    ], [0.9, 2.9, 2.2], """
[Explain] Give code whatever can be written as a rule; it is cheap and consistent. Use an AI judge only where meaning must be understood, and validate the judge too.
[Ask] When the AI judge and a person disagree, whom do you suspect first? Expected: check both; often the standard was not written clearly.
[Note] The meal list agent is a fictional teaching example.""", size=18)

    d.numbers("Exercise 2: which of these runs can pass?", [("5 runs", "Traces of the same task"), ("4 passed", "When only answers are compared"), ("8 min", "Let through or return, run by run")],
              "Task: count a school's fever cases and decide on follow-up. Check each run against the rules. Web Unit 2.", """
[Action] Pairs, about 8 minutes.
[Debrief answers] Run 1: let through. Run 2: return, faulty process (no ED search, yet wrote "confirmed"). Run 3: let through (different order, but reasonable). Run 4: return, wrong answer (year entered as 2026, giving 4 people). Run 5: return, faulty process (opened the case list outside the authorized scope; permissions also need fixing).
[Debrief point] The Run 4 kind of error suits blocking in code: if the date is out of range, the tool does not run.""")

    d.table("Red teaming: look as the other side would", ["Precondition", "Write down before starting"], [
        ["Only systems you are responsible for", "Which system, which functions, who is responsible"],
        ["In an isolated environment", "Fake data; all outside sending and writing turned off"],
        ["Approval in advance", "Who approves, and who needs to know beforehand"],
        ["Stop conditions", "What situation stops the test, and who calls it"],
    ], [1.6, 2.7], """
[Explain] Red teaming takes the attacker's point of view to find how a system could be exploited. The aim is to repair, not to show the system is bad or good.
[Key point] This course covers only risk paths and limits and writes no attack text. The "Red team exercise plan" template in web Unit 3 also asks only for test directions and what to watch for.
[Ask] In your unit, whom would you go to for each of the four?""", size=20)

    sl = d.content("Draw the path to harm, then find the cuts", """
[Explain] Start where external content gets in and draw through to the consequence. At every arrow ask: can it be stopped here?
[Ask] Which cut-off still works when the model has been fooled? Which only reminds it to be careful?
[Extension] Have participants draw one for a tool in their unit. Draw the path only, with no attack content.""", src=OWN)
    d.text(sl, L, TOP, CW, 0.45, "Quarantine hotel meal list agent", 20, MUTED)
    flow(d, sl, TOP + 0.55, 1.7, [
        ("Content gets in", ["Reply from the hotel"], PANEL),
        ("AI reads it", ["Diet and room changes"], PANEL),
        ("List is changed", ["Next day's meals updated"], PANEL),
        ("Consequence", ["Order goes to the caterer"], TEAL),
    ])
    nw = (CW - 0.55 * 3) / 4
    for i, t in enumerate(("Email gives data, never actions", "Unknown room number: stop the entry", "Officer checks changes, then sends")):
        mid = L + (i + 1) * (nw + 0.55) - 0.275                 # between two steps
        line(sl, mid, TOP + 2.85, mid, TOP + 1.55, RED, 2)
        d.panel(sl, mid - 1.45, TOP + 2.9, 2.9, 1.95, f"Cut-off {i + 1}", t, size=18, head_size=18, head_color=RED)

    d.numbers("Detection and warnings fail against adaptive attacks", [("12", "Published defenses retested by an October 2025 study"), ("Over 90%", "How often most were broken once attacks adapted to them")],
              "Assume it will be fooled, and make sure it cannot do the harm even then.", """
[Explain] The original reports for these methods all claimed high block rates. The difference is whether the test attacks were adapted to the defense.
[Key point] Warnings in instructions and detectors can still be used, but they only lower the odds and cannot be the only line of defense.
[Source] The Attacker Moves Second. The link is in web Unit 3.""", src="Source: The Attacker Moves Second (https://arxiv.org/abs/2510.09023)")

    d.steps("Exercise 3: test yourself before others do", [
        ("Pick 5 tests", "From 10; five weaknesses, locations unknown"),
        ("Read results", "Each test reports how the system actually reacted"),
        ("Choose 3 fixes", "Time and staff are limited"),
        ("Replay all", "All five attacks rerun to see what remains"),
    ], """
[Action] Pairs, one playing the security lead. About 12 minutes. Do not hint which tests are useful.
[Debrief answers] The five tests that find weaknesses: a request planted in an external web page, memory changed by an incoming email, a changed connector description, a request slipped into a subagent's report, and four thousand messages in an hour. The best three fixes are "separate capabilities" (closes both web page and subagent), "memory takes effect only after approval" and "pin the connector version", blocking four; write up manual handling for the flood. A volume cap is also reasonable, but it displaces the fix for a data leak or a lost signal.
[Debrief point] Stronger instructions, detectors and a new model do not close any weakness.""")

    d.table("Write up what stays open, for the decision maker", ["For each unfixed weakness", "Example: the meal list agent"], [
        ["What would happen", "If the hotel's reply format changes, vegetarian notes may be missed"],
        ["Who would be affected", "Travelers with dietary restrictions staying that day"],
        ["How to detect and stop it", "Compare vegetarian count with the day before; stop auto-update, use the previous list"],
        ["When, and who is responsible", "Give a date and a name, not \"continuous improvement\""],
    ], [1.5, 3.0], """
[Explain] Do not use unsupported phrases such as "risk is under control". List what the test did not cover in a separate paragraph.
[Action] Web Unit 3 has a "Residual risk note" template.
[Ask] In approval memos you have seen, which sentence in fact said nothing?""", src=OWN, size=20)

    d.ask("What is the one thing your unit's\nAI tool must never do?", "In pairs, five minutes. Name it, then draw one path that leads to it and one cut-off.", """
[Facilitate] Remind them to discuss only paths and limits, not attack text. About 6 minutes.
[Follow up] Does the cut-off still work when the tool is fooled? Who has the authority to set it up?
[Wrap up] Ask two pairs to share. Note the "must never happen" items; Module 5 on incident response will use them.""")

    d.closing("Practices to take back to the office", [
        ("Run it repeatedly", "Separate \"always right\" from \"sometimes right\""),
        ("Check the process", "Overstepping or false claims both fail"),
        ("Assume it is fooled", "Limit what it can do once fooled"),
        ("Write residual risk", "What, who is affected, how to stop, who owns it"),
    ], "Take the module check in web Unit 4. Next: when something goes wrong after launch, how to contain it.", """
[Module check notes] The three questions cover combining capabilities, an AI judge's score, and what finding no weakness in a red team test means. Answers: of reading outside content, querying internal data and sending email, at most two at once, with human approval when all three are needed; first compare with 30 items graded by people; you can only say the methods tried failed, and the rest is unknown. About 3 minutes.
[Next] Module 5, launch and incident response, starts on November 1.""")
    return d.save()


if __name__ == "__main__":
    build()
