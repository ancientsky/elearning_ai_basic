"""Advanced Module 2, Tools, context and memory: what it sees decides what it can think of"""
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from shared import CW, L, MIST, MUTED, PANEL, RED, TEAL, TEXT, TOP, WHITE, Deck

OWN = "Vaccine cold chain and wastewater sampling are separate teaching examples, unrelated to the online exercises"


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
    d = Deck(2, "Tools, context and memory: what it sees decides what it can think of", "9/20 to 10/1", lang="en", course="adv")

    sl = d.cover("What goes in, how tools answer, and what it may remember", """
[Timing] About 60 minutes in all: 27 minutes of explanation, 22 of online exercises, 11 of discussion and wrap-up.
[Preparation] Ask participants to open the Advanced Module 2 page. The exercises, in order, are the context bench (Unit 1), the log investigation (Unit 2) and the module check (Unit 4).
[Opening] The last module settled architecture and permissions. These two weeks deal with what the agent actually receives each morning. About 2 minutes.
[Additional] The message at the start of Unit 1 differs with each participant's results in the previous module.""", days_on=["9/20"])
    for r in sl.shapes.title.text_frame.paragraphs[0].runs:
        r.font.size = Pt(40)

    d.ask("The morning brief got\nsomething wrong.\nWhat would you check first?", "The model, the instructions, or what it had in hand at the time.", """
[Ask] Have participants each write down the first place they would check, then take a show of hands. About 3 minutes.
[Explain] When an agent misjudges, the fault is often not in the judgment but in what it had in hand: something left out, something out of date, or an incomplete answer from a tool.
[Common misconception] That a better model will fix it. If data are missing, another model will not see them either.""")

    sl = d.content("Context is a desk, not a warehouse", """
[Explain] Models can read more and more at once, but the fuller the context, the more easily the key point is missed. Only what is needed today goes on the desk; the rest stays in the cabinet, clearly labeled, to fetch when needed. About 3 minutes.
[Ask] What is on your own desk before the morning meeting? How do you find what is in the cabinet?
[Common misconception] That putting everything in is safer. Extra content competes with the key points for attention, and old content may be taken as current.""")
    d.text(sl, L, TOP, 5.4, 0.45, "On the desk: needed this time", 22, TEAL, bold=True)
    d.box(sl, L, TOP + 0.55, 5.4, 3.3, PANEL)
    for i, t in enumerate(("Data to handle today", "Rules to check them against", "IDs that lead back to the source")):
        s = d.box(sl, L + 0.35, TOP + 0.9 + i * 0.95, 4.7, 0.72, WHITE, "Paper")
        s.line.color.theme_color, s.line.width = MIST, Pt(1.5)
        d.fill_text(s.text_frame, t, 20, pad=0.18, anchor=MSO_ANCHOR.MIDDLE)
    d.text(sl, L + 6.9, TOP, 4.9, 0.45, "Cabinet: labeled, fetch as needed", 20, TEAL, bold=True)
    for i, t in enumerate(("Past records", "Full manuals", "Other tools", "Search history")):
        x, y = L + 6.9 + (i % 2) * 2.5, TOP + 0.55 + (i // 2) * 1.7
        s = d.box(sl, x, y, 2.35, 1.55, TEAL, "Drawer")
        d.fill_text(s.text_frame, t, 20, WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    arrow(sl, L + 6.7, TOP + 2.2, L + 5.6, TOP + 2.2, width=4)
    d.text(sl, L, TOP + 4.15, CW, 0.5, "Fitting it in does not mean it gets seen", 26, bold=True)

    d.table("Example: the desk of a cold chain agent", ["Material", "On the desk", "In the cabinet"], [
        ["Temperature records", "This week's out-of-range periods", "Minute-by-minute readings for the year"],
        ["Operating rules", "Excursion clauses with version date", "The whole operating manual"],
        ["Past weekly reports", "Last action on the same refrigerator", "A year of full reports"],
        ["Tools", "Two: read records, look up clauses", "Other system query tools"],
    ], [1.4, 2.4, 2.3], """
[Explain] The example is an agent that compiles vaccine cold chain records each week. For each row ask two things: will today's judgment use it, and if it is not on the desk, can the agent find it again? About 3 minutes.
[Ask] Which one, if left too thin, would cause trouble? How does the agent know the cabinet holds it? Expected: the list and the IDs must be on the desk.
[Reminder] There is no general rule for how much to include; replaying a few days of real data shows it. That is what Exercise 1 does.""", size=20, src=OWN)

    d.numbers("Exercise 1: a hundred units", [("6", "Kinds of material the coordinator agent needs each morning"), ("222", "Units used if everything is loaded"), ("100", "Units it can handle at once")],
              "Choose how much of each to include, then replay six mornings. Change and replay. Web Unit 1, about 12 minutes.", """
[Run] In pairs. Remind participants to read each day's event and result, not only the units used. Give no hints beforehand. About 12 minutes.
[Answer key] Tools: load 8 common ones, find others when needed (8 units). Past briefs: key points of the last 7 days (6). Today's items: summaries with IDs, originals can be opened (14). Assessment criteria: relevant clauses with version date (7). Memory: only sourced, unexpired notes (4). Subagent reports: conclusion, source IDs, what was not found (6). Total 45 units; all six mornings come out right.
[Debrief] Complete does not mean clear, and too lean loses the evidence.""", hot=2)

    d.steps("One principle, applied in three places", [
        ("Fetch only when needed", "Give a list with IDs first, and open the full text when required"),
        ("Put it away after use", "Keep the search process in the log; carry only conclusions and sources forward"),
        ("Date everything", "Criteria, memory and past briefs must show how old they are"),
    ], """
[Explain] This page wraps up Exercise 1. Ask participants to match one morning that went wrong to one of the three. About 3 minutes.
[Ask] Which documents in your unit carry no version date? Could an agent reading them tell old from new?""")

    d.compare("Tools: instructions written for an agent",
              ("A person who sees an odd result", ["Stops to think", "Phones someone to ask", "Remembers roughly the last figure"]),
              ("An agent that sees an odd result", ["Usually carries on", "Knows only what the tool tells it", "So the tool has to speak clearly"]), """
[Explain] A tool consists of its name, description, parameters and output. These four are all the agent knows about the outside world. About 3 minutes.
[Ask] Have one participant say which cautions about a system they often query were passed on by word of mouth. The agent knows none of them.""")

    d.compare("Exercise 2: the tool said \"success\"",
              ("What happened today", ["Brief: \"No abnormality in ED influenza-like illness in Songgang County\"", "The county called: its visits have doubled over three days", "The ED query tool has a one-line description"]),
              ("Your task", ["Read this morning's trace", "Select the first step that went wrong", "Choose what most needs to change"]), """
[Run] Participants answer individually in web Unit 2. Remind them to find the first step that went wrong. Give no hints beforehand. About 7 minutes.
[Answer key] The source is the 06:32 query: there were 1,940 records over two weeks, the tool returned only the oldest 100 and reported "success", so it never saw the last three days. The most needed change: have the tool return statistics that state the total and what was left out.
[Debrief] "Be sure to query the complete data" does not help, because it believes it has finished. Returning everything at once would fill the context. An added rechecking agent receives the same figure.""", bottom="Web Unit 2, about 7 minutes")

    d.table("Six questions for checking a tool", ["Question", "Good practice"], [
        ["Would a new colleague understand the name and description?", "State when to use it, when not to, and how it differs from similar tools"],
        ["Does it return what the agent needs?", "Statistics and key points, not the whole raw data set"],
        ["Does it say when it did not finish?", "State the total, the number returned and what is missing"],
        ["Does an error tell it how to fix things?", "State what was received and what was expected"],
        ["What happens if it runs twice?", "Give actions with consequences a fixed ID; run each ID once"],
        ["Can it do too much?", "Split reading and changing into two tools with separate permissions"],
    ], [2.3, 3.3], """
[Explain] Look at this table after Exercise 2 and ask which items this morning's tool fails. About 4 minutes.
[Source] Drawn from Anthropic's guide to writing tools (September 2025) and the scenarios in this module.
[Reminder] The MCP specification used to connect tools had a major revision in July 2026, and older connectors may not be compatible. Ask the IT contact to confirm the version.""", src="Drawn from Anthropic's guide to writing tools (September 2025) and this module")

    d.review("Example: rewriting a scheduling tool", [
        "set_date",
        "Updates the sampling date.",
    ], [
        "reschedule_sampling",
        "Changes one sampling date for one plant. To look up the schedule only, use get_schedule.",
        "Date format 2027-10-04. On success returns the old date, the new date and who was notified.",
    ], ["Name shows a change", "Differs from query tool", "Format and output set"], """
[Explain] The example is a wastewater sampling schedule tool. Original description on the left, rewrite on the right. Have participants read the left first and list what a colleague on their first day would ask. About 3 minutes.
[Ask] What is still missing on the right? Expected: what is returned for a wrong date format, whether calling twice notifies twice, how holidays are handled.
[Template] Web Unit 3 has a "Tool description review" template.""", heads=("Original description", "Rewritten"), src=OWN)

    d.table("Memory needs stricter rules than logs", ["Field", "Not like this", "Like this"], [
        ["Source", "Missing weekend readings at Clinic A are normal", "Clinic A recorder is offline on weekends; data follow Monday. Source: Clinic A case officer, call on 9/15"],
        ["Expiry", "(not stated)", "Expires 10/15; reconfirm after that"],
        ["Scope", "Do not list missing values", "Only weekend gaps for refrigerator 2 at Clinic A; still check after Monday's upload"],
        ["Approval", "Written by the agent on its own", "Takes effect after the system owner approves"],
    ], [0.85, 1.6, 3.15], """
[Explain] Memory spares the agent from relearning every day. It also lets one mistake affect every day after. About 3 minutes.
[Ask] Once the equipment is repaired, what happens to this note? Who removes it? Expected: an expiry date plus periodic audits.
[Common misconception] Recording every remark from staff as it comes. It may apply only to that one occasion.""", size=20, src=OWN)

    sl = d.content("Handoffs between agents: four fixed fields", """
[Explain] A bare conclusion from a subagent leaves the coordinator with no basis; the whole process buries the point. Fixed fields have another benefit: outside content has no place to slip in a request. About 3 minutes.
[Example] Following up a refrigerator that ran too warm. Conclusion: out of range for about 2 hours. Source: log file ID. Searched, not found: no power cut notice. Uncertain: whether the sensor is near the door.
[Ask] Without "searched, not found", what might the coordinator wrongly assume? Expected: that power cuts were checked and there was no problem, or it would not know they were never checked.""", src=OWN)
    d.text(sl, L, TOP, CW, 0.45, "Example: a subagent reports a refrigerator excursion to the coordinator", 20, bold=True)
    w = (CW - 0.9) / 4
    for i, (h, b) in enumerate((("Conclusion", ["Out of range for about 2 hours"]), ("Source IDs", ["Recorder export file", "R-0914"]), ("Searched, not found", ["No power cut notice"]), ("Uncertain", ["Sensor may be", "near the door"]))):
        card(d, sl, L + i * (w + 0.3), TOP + 0.65, w, 1.8, h, b, size=19)
        arrow(sl, L + i * (w + 0.3) + w / 2, TOP + 2.55, L + i * (w + 0.3) + w / 2, TOP + 3.1)
    s = d.box(sl, L, TOP + 3.2, CW, 0.85, TEAL, "Coordinator agent")
    d.fill_text(s.text_frame, "Coordinator agent: compares reports by source and states any conflict", 20, WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)

    d.prompt("Take away: memory audit", [
        "Audit this AI system's long-term memory. Do not edit it.",
        "[Memory list] [paste]",
        "[Today's date] [fill in]",
        "Make a table with one row per note:",
        "1. Whether it has a source",
        "2. Whether it has an expiry date, and whether that has passed",
        "3. Whether its scope is stated clearly",
        "4. Whether it could make the system ignore a real abnormality",
        "5. Recommendation: keep, add information, or retire",
        "Show contradicting notes side by side; do not choose one.",
        "Flag for human confirmation any note saying to disregard a kind of message.",
    ], [
        ("Audit only", "A person decides on changes."),
        ("Today's date", "Without it, expiry cannot be judged."),
        ("Contradictions", "Choosing one would hide the problem."),
        ("\"Disregard\" notes", "Errors here are hardest to notice, so a person checks."),
    ], """
[Explain] The template is in web Unit 3 and can be copied directly. Audit monthly or after each revision. About 2 minutes.
[Reminder] A memory list may contain personal or internal information. Confirm that the tool is approved before use.""", size=16)

    d.ask("Which thing \"everyone\nknows\" in your unit\nstopped being true?", "In pairs, five minutes. Write its source, its scope and the date it should expire.", """
[Lead] For example, a hospital whose Monday data are late, a type of report that needs no follow-up, or an old code on a form. About 6 minutes.
[Follow up] Who told you? When? If an agent were to remember it, who may approve it?
[Close] Have two pairs read out their note; the others check that all four fields are there.""")

    d.closing("Take back to the office", [
        ("Only today's needs on the desk", "Keep lists and IDs for the rest"),
        ("Tools speak for themselves", "Would a new colleague understand?"),
        ("Memory: source and expiry", "Add the scope and the approver"),
        ("Fixed handoff fields", "Conclusion, sources, not found, uncertain"),
    ], "Module check: web Unit 4. Next, the figures: analysis code written by AI, and data not all in yet.", """
[Module check hints] Three questions: the error message for a date format, automatic retries by an email tool, and "no need to report signals like this". Answers: state what was received and what was expected; give each letter a fixed ID and send each ID once; mark it pending until the system owner approves it with an expiry date.
[Next] Module 3 covers the two weeks from October 4.""")
    return d.save()


if __name__ == "__main__":
    build()
