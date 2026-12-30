"""Advanced Module 1, Architecture and autonomy: choose the simplest design that works"""
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from shared import CW, L, MIST, MUTED, PANEL, RED, TEAL, TEXT, TOP, WHITE, Deck

OWN = "Wastewater sampling and quarantine hotel meals are separate teaching examples, unrelated to the online exercises"


def arrow(sl, x1, y1, x2, y2, color=RED, width=2.5):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = color, Pt(width)
    ln = c.line._get_or_add_ln()
    ln.append(ln.makeelement("{http://schemas.openxmlformats.org/drawingml/2006/main}tailEnd", {"type": "triangle"}))
    c._element.remove(c._element.find(qn('p:style')))             # remove the default shadow
    return c


def card(d, sl, x, y, w, h, head, body, fill=PANEL, size=20):
    dark = fill == TEAL
    s = d.box(sl, x, y, w, h, fill, "Card")
    d.fill_text(s.text_frame, [head] + body, size, WHITE if dark else TEXT, pad=0.18, gap=10)
    for r in s.text_frame.paragraphs[0].runs:
        r.font.bold, r.font.color.theme_color = True, WHITE if dark else TEAL
    return s


def build():
    d = Deck(1, "Architecture and autonomy: choose the simplest design that works", "9/6 to 9/17", lang="en", course="adv")

    d.cover("Taking over Signal Desk: where are agents needed, and how far may it go on its own?", """
[Timing] About 60 minutes in all: 25 minutes of explanation, 22 of online exercises, 13 of discussion and wrap-up.
[Preparation] Ask participants to open the Advanced Module 1 page. The exercises, in order, are the architecture bench (Unit 1), the authorization exercise (Unit 2) and the module check (Unit 4).
[Opening] Set the scene: participants are the system owner of Signal Desk, and in twelve weeks a review board decides whether it may run around the clock. About 2 minutes.
[Additional] The Deputy Director-General's message at the start of Unit 1 differs with each participant's intermediate course results. Ask one or two to read out the one they see.""", days_on=["9/6"])

    d.ask("The vendor says: \"Five agents\ndividing the work is the\nmost advanced architecture.\"", "On your first day in charge, which question would you ask first?", """
[Ask] Have two or three participants each give one question. Write them on the board without comment. About 3 minutes.
[Key point] Return to these after Exercise 1: which questions show whether the architecture is needed, and which only ask how many features it has?
[Common misconception] That more components mean a more complete system. Each extra component is one more thing to pay for, test and search when something goes wrong.""")

    d.numbers("The job: sorting signals each morning", [
        ("180", "Items a day from four sources"),
        ("6", "Person-hours a day: two duty officers, 05:30 to 08:30"),
        ("2", "Of 9 important signals last season, learned later than the media"),
    ], "Brief by 08:00; no extra misses; a person approves outgoing actions; NT$60,000 a month.", """
[Explain] Set out the baseline and the conditions first. Every later architecture choice has to answer to these four conditions. About 3 minutes.
[Ask] Which of the four conditions most needs record keeping to start now? Expected: missed important signals. To compare with manual work, you must first know how many manual work misses.
[Reminder] NT$60,000 a month is roughly NT$2,000 a day.""", hot=2)

    d.table("Four approaches: try the simple ones first", ["Approach", "Suits", "Cost"], [
        ["Code", "Fixed rules, one right answer", "Stops at a format it did not expect"],
        ["Single AI call", "Meaning must be understood, but all material is in hand", "Cannot look anything up"],
        ["One agent", "Must decide the next step while looking things up", "Time and cost vary; needs a cap"],
        ["Several agents", "Work splits into independent parts, and there is a lot of it", "Communication costs money, and errors can amplify"],
    ], [1.3, 2.4, 2.4], """
[Explain] Try from the top down: if the level above can do it, go no lower. Each step down buys flexibility and adds cost, uncertain timing and harder debugging. About 3 minutes.
[Ask] Does your unit use AI for anything with fixed rules? What would be lost by switching to code?
[Common misconception] That an agent is smarter and therefore more accurate. Given a fixed formula, an agent may write a different calculation each day.""", size=20, bottom="If the level above can do it, go no lower")

    sl = d.content("Example: a wastewater sampling schedule", """
[Explain] Use another task to show how to ask. Once a task is broken down, different steps can use different approaches. About 4 minutes.
[Box by box] A fixed cycle with holiday shifts can be written as rules. A plant's reply saying "let's move it two days later next week" needs reading for meaning, but the letter is in hand. A plant with repeatedly missing samples means checking the contact log first, then deciding from what you find whether to look into logistics or equipment.
[Ask] If the number of plants went from 5 to 50, would the approach change? Expected: not for the fixed schedule; divide the follow-up only if many plants need it at once and are unrelated.""", src=OWN)
    for i, (h, b, way) in enumerate((
            ("Set weekly sampling days", ["Fixed Tuesdays and Thursdays", "A day later after a holiday"], "Code"),
            ("Read plants' reschedule replies", ["Each written differently", "The letter is in hand"], "Single AI call"),
            ("Find why a plant keeps missing samples", ["What the records show", "decides what to check next"], "One agent"))):
        x = L + i * (CW + 0.5) / 3
        w = (CW + 0.5) / 3 - 0.5
        card(d, sl, x, TOP + 0.1, w, 2.0, h, b, size=18)
        arrow(sl, x + w / 2, TOP + 2.2, x + w / 2, TOP + 2.75)
        s = d.box(sl, x, TOP + 2.85, w, 0.8, TEAL, "Approach")
        d.fill_text(s.text_frame, way, 24, WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    d.text(sl, L, TOP + 4.1, CW, 0.5, "Ask at each step: fixed rules? Material in hand? Does the next step depend on findings?", 20, bold=True)

    d.numbers("When do several agents help?", [
        ("180", "Agent configurations compared in a December 2025 study"),
        ("39–70%", "Drop for every multi-agent architecture on work needing sequential reasoning"),
    ], "Several agents helped with work done in parallel. Independent agents with no coordinator amplified errors the most.", """
[Explain] The point of the study is the nature of the work, not the number of agents. Cite it as the page does; do not stretch it to "several agents are always bad". About 3 minutes.
[Ask] "Five agents check each other" sounds reliable. When would it be worse? Expected: when the work needs continuous reasoning, or no agent has seen all the material.
[Source] arXiv 2512.08296, linked in web Unit 1.""", src="Study: arXiv 2512.08296 (December 2025)", hot=1)

    d.numbers("Exercise 1: the architecture bench", [("6", "Tasks the proposal gives to several agents"), ("90 min", "Start at 06:30, brief due by 08:00"), ("2,000", "Daily cost cap (NT$)")],
              "Choose an approach for each task and trial run it on Sep 7 data. Change and rerun. Web Unit 1, about 12 minutes.", """
[Run] In pairs. Read each task's trial result before adjusting. Give no hints beforehand. About 12 minutes.
[Answer key] 1 Deduplicate and assign IDs: code. 2 Extract place, date and symptoms: single AI call. 3 Follow up 12 suspicious signals: several agents. 4 Put events in time order: one agent. 5 Calculate how far above baseline: code. 6 Draft the morning brief: single AI call. Total 51 minutes, NT$1,240 a day.
[Debrief] All results right but over a limit still does not pass. Only the follow-up suits division: the 12 signals are independent, and each must be looked into before the next step is known. Time ordering needs every clue; splitting it produces contradictions.""", hot=1)

    d.table("Four levels of autonomy", ["Level", "What it does", "Meal service example"], [
        ["Level 1", "Suggests only; a person decides", "Suggest whether to change caterer next week"],
        ["Level 2", "Prepares; a person sends", "Write the meal change notice to the hotel"],
        ["Level 3", "Acts first, notifies a person at once", "Merge duplicate meal orders and tell the case officer"],
        ["Level 4", "Acts automatically, keeps a log", "Re-sort the internal delivery list by floor"],
    ], [0.8, 2.0, 2.8], """
[Explain] Levels are given action by action, not one level for the whole system. Judge by two things: can a mistake be undone, and whom does it affect? About 4 minutes.
[Ask] If duplicate orders were merged wrongly, how long before anyone noticed? Could it be undone? If not, it should not sit at Level 3.
[Common misconception] Answering "should we automate it?" as a single question. It can only be answered once broken into actions.
[Reminder] The examples are a separately written meal service, not exercise items.""", size=20, bottom="For each action: can it be undone? Whom does it affect?", src=OWN)

    d.compare("Exercise 2: how far may it go on its own?",
              ("The situation", ["Duty officers want fewer approval clicks", "The security lead wants a person to see every step", "One officer each morning can approve, in under 30 minutes", "At night, one duty officer carries a work phone"]),
              ("Your task", ["Pick a level for each of six actions", "Submit the table and read each consequence", "You can set permissions again"]), """
[Run] Answer individually, then compare in pairs; pick one disagreement and give your reasons. About 8 minutes. Give no hints beforehand.
[Answer key] Sorting and ranking: Level 4. Night-time alerts: Level 3. Releasing the morning brief: Level 2. Outside queries: Level 2. Closing a follow-up: Level 1. Changing its own criteria: Level 1.
[Debrief] Too many approvals turn into "select all". Actions that speak for the agency, cannot be undone or change the system itself are held lower. A false night alarm costs one broken night; a miss costs far more.""", bottom="Web Unit 2, about 8 minutes")

    d.steps("When can an action move up a level?", [
        ("Check the record of catches", "How often people changed something at approval, and what. Without a record there is no basis"),
        ("Relax one action at a time", "If something goes wrong, you know which change caused it"),
        ("Write how to step back first", "The trigger needs a number, and who decides must be stated"),
    ], """
[Explain] Relaxing a permission is a decision that needs grounds, and the grounds come from the record of catches. About 3 minutes.
[Example] Meal change notices have been sent by a person for four weeks. Of 120 notices, 6 were edited, 1 of them for a wrong room number. Send them automatically now? Ask participants what else they need to know.
[Ask] How do you put a number on the trigger? For example, "one wrong room number in a week returns sending to a person, decided by the case officer's supervisor".""")

    sl = d.content("Capabilities: never all three at once", """
[Explain] Meta's rule of October 2025: one agent has at most two of these three capabilities; if all three are needed, a person must approve. About 3 minutes.
[Example] A quarantine hotel's service agent reads guests' messages (untrusted content), looks up the guest list (internal data) and replies directly (sending outside). Text hidden in a guest's message could make it send out another guest's room number.
[Ask] Which one could be removed with the least effect on the work?
[Reminder] The rule is an aid; least privilege and human approval are still required.""", src="Rule: Meta, October 2025. The hotel service agent is a separate example")
    for i, (h, b) in enumerate((
            ("Reads untrusted content", ["Foreign news, social media posts, email attachments", "Risk: misled by text in the content"]),
            ("Sees internal data", ["Hospital-level visit counts, test results", "Risk: quoted where it should not appear"]),
            ("Sends outside or changes data", ["Query letters, memory updates, record edits", "Risk: cannot be undone"]))):
        card(d, sl, L + i * (CW + 0.35) / 3, TOP + 0.1, (CW + 0.35) / 3 - 0.35, 2.3, h, b, size=17)
    for i in range(3):
        x = L + i * (CW + 0.35) / 3 + ((CW + 0.35) / 3 - 0.35) / 2
        arrow(sl, x, TOP + 2.5, x, TOP + 3.05)
    d.panel(sl, L, TOP + 3.15, CW, 1.4, "When all three meet", "Hidden text in a web page could make it send data out. Remove any one.", fill=TEAL, color=WHITE, head_color=WHITE, size=20, head_size=24)

    d.prompt("Take away: architecture proposal review", [
        "Question this AI architecture proposal as a reviewer. Do not defend it.",
        "[Proposal] [paste]",
        "[Real conditions] [volume, deadline, cost cap, cost of errors]",
        "For every component, answer:",
        "1. Fixed rules? If so, why not code?",
        "2. Next step depends on findings? If not, why not one call?",
        "3. Several agents: are the parts independent?",
        "4. Reads outside content, sees internal data and sends out?",
        "Then rank the three questions the vendor must answer. Where information is missing, write \"not stated\".",
    ], [
        ("Do not defend it", "Set the role as reviewer first."),
        ("Real conditions", "Needed to judge what is enough."),
        ("Each component", "Avoids a mere overall impression."),
        ("Name the gaps", "Gaps are what to take back to the vendor."),
    ], """
[Explain] The template is in web Unit 3 and can be copied directly; the same unit has a "Draft permission table" template. About 3 minutes.
[Reminder] Before pasting a proposal, make sure nothing in it may not leave the agency; check the AI's questions yourself.""", size=16)

    d.ask("Which \"approved by a person\"\nin your unit has become\na reflex click?", "In pairs, five minutes. Name the action, clicks a day, and what you would need to see to judge it.", """
[Lead] Ask for concrete actions, such as routing official letters, roster matching results or routine notices. About 7 minutes.
[Follow up] If this action is wrong, can it be undone? If so, could it run automatically with spot checks? If not, what information is still missing from the screen?
[Close] Have two pairs share.""")

    d.closing("Take back to the office", [
        ("Start with the simplest", "Code, single call, one agent, several agents"),
        ("Ask whether work splits", "Divide only if parts are independent and many"),
        ("Permissions by action", "Can it be undone, and whom does it affect?"),
        ("Relax with a way back", "Count the catches; set the step-back number first"),
    ], "Module check: web Unit 4. Next, what the agent receives each morning: tools, context and memory.", """
[Module check hints] Three questions: a vendor claiming several agents are more reliable, a reversible internal action, and whether to switch to automatic sending. Answers: first ask whether the work splits into independent parts; run automatically, keep a log and spot check; first check how many letters were edited before sending.
[Next] Module 2 starts on September 20.""")
    return d.save()


if __name__ == "__main__":
    build()
