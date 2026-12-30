"""Advanced Module 5, Launch and incident response: keep control when things go wrong"""
from shared import CW, L, MUTED, PANEL, RED, TEAL, TEXT, TOP, WHITE, Deck
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt


def arrow(sl, x1, y1, x2, y2, color=MUTED):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = color, Pt(2.5)
    ln = c.line._get_or_add_ln()
    ln.append(ln.makeelement(qn("a:tailEnd"), {"type": "triangle", "w": "med", "len": "med"}))
    c._element.remove(c._element.find(qn("p:style")))
    c.name = "Arrow"


def block(d, sl, x, y, w, h, lines, fill=PANEL, color=TEXT, size=20, align=PP_ALIGN.CENTER):
    s = d.box(sl, x, y, w, h, fill, "Block")
    d.fill_text(s.text_frame, lines, size, color, pad=0.14, gap=6, align=align, anchor=MSO_ANCHOR.MIDDLE)
    return s


def stages(d):
    """Three stages: conditions for moving forward and stepping back."""
    sl = d.content("Three steps to release, each with a way back", """
[Time] 3 minutes. The table in Module 5, Unit 1 of the web page.
[Explain] Each stage needs three things written down: who sees the output, the condition to move on, and the condition to step back. Write them before starting, so they are not adjusted by mood later.
[Ask] The parallel run requires 10 days in a row without a miss. If one is missed partway, how are the days counted?
[Common misconception] "Launch" is flipping a switch on one day. In fact, more and more people can see the output and be affected by it.""")
    w, g = (CW - 0.9) / 3, 0.45
    cols = [("Parallel run", "9/20 to 10/29", "Only the system owner sees it", "10 days in a row without missing an important signal people found", "Any one missed"),
            ("Limited release", "11/1 to 11/26", "Duty officers and the chief", "95% on time,\n0 messages sent in error", "Any unapproved external action"),
            ("Full release", "From 12/1, subject to review", "Agency-wide morning meeting", "Reviewed again every quarter", "3 wrong out of 10 spot-checked: step down the same day")]
    for i, (a, when, b, c, e) in enumerate(cols):
        x = L + i * (w + g)
        block(d, sl, x, TOP, w, 1.45, [f"**{a}**", when, b], TEAL, WHITE, 16)
        d.text(sl, x, TOP + 1.62, w, 0.35, "To move on", 18, TEAL, bold=True)
        d.text(sl, x, TOP + 2.0, w, 0.95, c, 18)
        d.box(sl, x, TOP + 3.05, w, 0.04, RED, "Divider")
        d.text(sl, x, TOP + 3.22, w, 0.35, "Step back", 18, RED, bold=True)
        d.text(sl, x, TOP + 3.6, w, 0.9, e, 18)
        if i < 2:
            arrow(sl, x + w + 0.06, TOP + 0.72, x + w + g - 0.06, TOP + 0.72)


def budget(d):
    """One late day allowed in 20."""
    sl = d.content("Example: sampling schedule, one delay in twenty", """
[Time] 3 minutes.
[Explain] A separate example written for this class. Write the service target in terms colleagues care about: of every 20 weekly schedules, at least 19 reach the treatment plants by 17:00 on Friday. The one allowed miss is for updates and drills.
[Ask] There has already been one delay this month, and a change is due to go live this week. Do you release it?
[Expected answer] Stop making changes and restore stability first.
[Common misconception] A 100% target is more responsible. 100% means no change is ever allowed, and in practice people stop looking at the figure.""")
    d.text(sl, L, TOP, CW, 0.5, "Target: at least 19 of every 20 weekly schedules reach the plants by Friday 17:00", 20, bold=True)
    cw, g = 0.94, 0.26
    x0 = L + (CW - 10 * cw - 9 * g) / 2
    for i in range(20):
        x, y = x0 + (i % 10) * (cw + g), TOP + 0.9 + (i // 10) * 1.1
        late = i == 13
        block(d, sl, x, y, cw, 0.9, ["Late" if late else str(i + 1)], RED if late else PANEL, WHITE if late else MUTED, 18)
    d.text(sl, L, TOP + 3.35, 5.6, 1.2, "**Allowance left**\nSchedule changes, swap components, run shutdown drills", 20)
    d.text(sl, L + 6.2, TOP + 3.35, CW - 6.2, 1.2, "**Allowance used up**\nStop making changes and restore stability first", 20)


def build():
    d = Deck(5, "Launch and incident response: keep control when things go wrong", "11/1 to 11/12", lang="en", course="adv")

    sl = d.cover("The morning the system goes wrong, who can stop it?", """
[Timing] 60 minutes in all: 25 of opening and explanation, 22 for the two exercises, 13 of discussion and wrap-up. The module check can be done after class.
[Preparation] Ask participants to open the Advanced Module 5 page. Work through both exercises yourself once beforehand.
[Opening] Weeks 9 to 10. Signal Desk enters limited release. There will be an incident during these two weeks.
[Reminder] For the incident exercise, let participants react as they normally would on the first attempt. Do not teach the order of handling beforehand.""", days_on=["11/1"])
    for para in sl.shapes.title.text_frame.paragraphs:
        for r in para.runs:
            r.font.size = Pt(34)

    d.ask("Early on a holiday morning,\nthe system is doing something\nno one asked it to do.\nDo you know how to stop it?", "Write down the first person you would call or the first thing you would press. One minute.", """
[Time] 2 minutes.
[Ask] Collect answers on the whiteboard first, without comment.
[Common answers] Call the IT unit, call the vendor, shut down the computer, don't know.
[Follow-up] Can that person be reached by phone early in the morning?
[Link] Keep the whiteboard and come back to it after Exercise 1.""")

    d.compare("What a test environment never shows you",
              ("Test environment", ["Data format is fixed, and you prepare it yourself", "If something goes wrong, run it again", "No one is waiting for the result"]),
              ("Live operation", ["A source changes its format in the middle of the night", "Actions sent outside cannot be taken back", "Someone phones at 07:50 to chase you"]), """
[Time] 2 minutes.
[Explain] The tests in Module 4 answer "is it capable enough". A launch must answer another question: under real time pressure, can you keep control when it goes wrong?
[Ask] What time was your last system problem? Who was there?""", bottom="So launch in stages, with a way back at every step.")

    stages(d)

    d.table("Example: three stages for hotel meal lists", ["Stage", "Scope", "To move on", "Step back"], [
        ["Parallel run", "Only the officer sees it\nManual list still in use", "Matches the manual list two weeks running", "Any dietary restriction missed"],
        ["Limited release", "One hotel\nA person confirms before sending", "No wrong meals for four weeks", "Any list sent without confirmation"],
        ["Full release", "All hotels", "Reviewed again every quarter", "Spot check finds a blank restriction field: back to manual that day"],
    ], [1.1, 1.9, 1.7, 2.1], """
[Time] 4 minutes.
[Explain] A separate example written for this class. Another person should be able to judge whether each cell has been met.
[Activity] In pairs, pick a task from your own unit and write the step-back condition for the first stage. One minute.
[Ask] Can "running smoothly" serve as a condition to move on?
[Expected answer] No. There is no way to judge it.""", size=18, bottom="Write conditions so that a colleague can judge whether they are met.")

    budget(d)

    d.table("Example: stopping each cold chain function", ["Function", "How to stop", "Who can", "After stopping"], [
        ["Send over-temperature alerts", "Turn off sending on the admin page", "Duty officer", "Duty officer phones instead"],
        ["Compile temperature logs", "Pause the schedule", "Duty officer", "Download logger export files by hand"],
        ["Update the stock table", "Withdraw write access", "Duty officer", "Enter by hand, reconcile afterwards"],
    ], [1.6, 1.7, 0.9, 1.9], """
[Time] 3 minutes.
[Explain] A separate example written for this class. Three points from Unit 1 of the web page: every tool can be turned off on its own; duty officers do the turning off, without waiting for the vendor or office hours; drill the fallback every month, and treat a fallback never drilled as none.
[Ask] In the "After stopping" column, can you state who does it and how long it takes?
[Follow-up] Do duty officers have permission to turn things off? When was it last tried?""", size=18, bottom="Drill the fallback monthly. One never drilled counts as none.")

    d.steps("Exercise 1: November 9, 06:40 (14 min)", [
        ("Read the opening", "A duty officer calls; others will come to you later"),
        ("Choose actions", "Each takes time, and while time passes, events go on"),
        ("Decide when to end", "When you think enough is done, go to the review"),
        ("Read the review", "Note one thing you would do differently"),
    ], """
[Time] 9 minutes to work, 5 to discuss. Module 5, Unit 2 of the web page. It can be retried; on the first attempt, react as you normally would.
[Scenario] Early on Nov 9, 22 wrong urgent query letters go out every ten minutes. The morning meeting is at 08:30.
[Reference order] Disable the email tool (3 min), notify the duty supervisor and security lead (4), export logs, versions and settings (5), read the run logs (12), send the correction (10), prepare the media statement (8), roll the connector back a version (10), retest with a test mailbox (12), restore email (2, or leave it off for now), produce the brief by hand under the fallback procedure (30, must be finished within 110 minutes of the start). 96 minutes in all.
[Review criteria] Contained within ten minutes; only the faulty part turned off; reported within twenty minutes; preserved before rolling back; a clear correction sent within an hour; a brief ready for the meeting; restored only after testing.
[Cause] The connector updated itself the night before, treated a response timeout as a failure and resent, and the recipients grew to the whole address book.
[Key point] The order on the page: contain, report, preserve, investigate, correct, roll back and retest. Reveal it only in the discussion.""")

    d.ask("What was the first action you took?\nWhat did you know at that moment?", "Groups of three, five minutes. Compare your first three actions.", """
[Time] 5 minutes. Run as part of the Exercise 1 discussion.
[Facilitate] Each group says where their orders differed and why, then compare with the review screen.
[Sum up] Write it as an order: contain, report, preserve, investigate, correct, roll back and retest. Post it at the duty desk.
[Follow-up] The "first person to call" on the whiteboard: can they be found early in the morning?
[Tool] The "Incident response card" template in Unit 3 of the web page. The whole card stays under 200 words; write "to be added" where information is missing.""")

    d.compare("Correction notice: say what recipients must do",
              ("Version 1", ["Our system has experienced an irregularity.", "We apologize for any inconvenience.", "The cause is under investigation."]),
              ("Version 2", ["The meal list sent at 06:00 today is wrong: the restriction field is blank for 3 guests.", "Do not serve meals from that list. A corrected version is attached.", "We will phone each hotel to confirm by 09:00 and explain the cause before noon."]), """
[Time] 3 minutes.
[Explain] A separate example written for this class. The right side states in order: whether the event is real, what recipients must and must not do, current status, and when the next update comes. Leave out causes not yet confirmed.
[Ask] What will a hotel that receives the left-hand letter do next?
[Tool] The "Correction notice" template in Unit 3 of the web page, no more than 150 words, sent after the duty supervisor approves it.""", bottom="Facts and actions first. Explain the cause once confirmed.")

    d.numbers("The phone did ring that morning", [
        ("61", "times the duty phone rang the week before"),
        ("58", "of those needed no action at all"),
        ("3", "needed a person to act"),
    ], "Ignoring a phone that mostly needs nothing is to be expected. What needs changing is the alerts.", """
[Time] 2 minutes. Module 5, Unit 3 of the web page.
[Ask] With someone else on duty, would the result be different?
[Explain] With too many alerts, people learn that "this phone need not be answered". Deciding the response to each situation again is design work.""", hot=1)

    d.table("Two questions before waking someone", ["Example: cold chain", "Act now?", "Can a person act?", "Response"], [
        ["Refrigerator over temperature now; a spare is available", "Yes", "Move the vaccines", "Phone and wake"],
        ["Logger battery has two weeks left", "No", "Replace it in office hours", "Add to today's tasks"],
        ["Notice of a planned power cut next Tuesday", "No", "Arrange in advance", "Put in the calendar"],
        ["Door opened more often than usual this week", "No", "Watch the trend", "Check at weekly review"],
    ], [2.5, 1.0, 1.7, 1.5], """
[Time] 3 minutes.
[Explain] A separate example written for this class. The reason to wake someone is that it needs action now and a person can do something about it. Only when both hold is a phone call worth it.
[Ask] Which of your current alerts answers "no" to both and still rings?
[Common misconception] More alerts are safer. The more there are, the easier it is to skip the important one.""", size=18)

    d.steps("Exercise 2: reset six alerts (8 minutes)", [
        ("Read four conditions", "The facts listed at the top of the screen"),
        ("Decide one by one", "Six situations, one response for each"),
        ("Submit and see", "The consequence is explained for each"),
        ("Set again", "Change and resubmit to compare"),
    ], """
[Time] 5 minutes to work, 3 to discuss. Module 5, Unit 3 of the web page.
[Answers] Data missing: handle it in office hours, and the brief notes the gap automatically. Duplicate sending: disable sending automatically and notify the duty officer at once. Cost at 80%: notify the system owner to check that day. Agent blocked from a personnel folder: notify the security lead and find the cause that day. One slow query: record only and watch the trend weekly. 3 of 10 spot-checked wrong: people confirm classifications that day, and check recent changes.
[Discuss] Only one needs someone woken at once, and the system stops itself first.""")

    d.ask("Of last week's automatic notices\nin your unit, how many made you\nactually do something?", "Each estimate a share, then compare with your neighbor. Four minutes.", """
[Time] 4 minutes.
[Ask] Which notices could become a daily digest? Which could be dropped? Who has the authority to decide?
[Follow-up] Before changing them, how would you confirm that nothing needing action is missed?
[Common answer] The notices are system defaults and no one has ever adjusted them.""")

    d.closing("Practices to take back to the office", [
        ("Two conditions per step", "One for moving forward, one for stepping back"),
        ("Write how to stop each part", "Duty officers can do it without the vendor"),
        ("Drill the fallback monthly", "Do it by hand, and find outdated manual steps"),
        ("Count a week of alerts", "How many need action now, and can someone act"),
    ], "Module check: Unit 4 of the web page. Next: inventory AI use across the agency.", """
[Time] 2 minutes.
[Wrap-up] Ask participants to pick one system, write a card with the "Incident response card" template, and have a colleague who has never touched the system read it once.
[Module check answers] 1. Parallel for two weeks, a few users for two, then open to all. 2. Ask instead why one letter could go out 22 times and still depend on someone noticing. 3. So that someone still knows how when the system is down.""")
    return d.save()


if __name__ == "__main__":
    build()
