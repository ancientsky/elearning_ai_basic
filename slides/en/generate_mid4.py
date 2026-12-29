"""Intermediate Module 4, Workflow and automation: putting AI where it belongs"""
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from shared import CW, L, MUTED, PANEL, RED, TEAL, TEXT, TOP, WHITE, Deck

COLD = "The vaccine cold chain compilation is a separate teaching example, unrelated to the online exercises"


def line(sl, x1, y1, x2, y2, color, width):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = color, Pt(width)
    ln = c.line._get_or_add_ln()
    ln.append(ln.makeelement("{http://schemas.openxmlformats.org/drawingml/2006/main}tailEnd", {"type": "triangle"}))
    c._element.remove(c._element.find(qn('p:style')))             # remove the default shadow
    return c


def flow(d, sl, y, h, nodes, size=20, gap=0.42):
    """A row of boxes and arrows. nodes are (head, body, fill)."""
    w = (CW - gap * (len(nodes) - 1)) / len(nodes)
    for i, (head, body, fill) in enumerate(nodes):
        x = L + i * (w + gap)
        dark = fill == TEAL
        s = d.box(sl, x, y, w, h, fill, "Step")
        d.fill_text(s.text_frame, [head] + body, size, WHITE if dark else TEXT, pad=0.14, gap=10)
        for r in s.text_frame.paragraphs[0].runs:
            r.font.bold, r.font.color.theme_color = True, WHITE if dark else TEAL
        if i:
            line(sl, x - gap + 0.05, y + h / 2, x - 0.05, y + h / 2, RED, 2.5)


def build():
    d = Deck(4, "Workflow and automation: putting AI where it belongs", "5/24 to 6/4", lang="en", course="mid")

    d.cover("Chain five steps together. Where does an error stop?", """
[Timing] About 60 minutes in all: 27 minutes of explanation, 22 of online exercises, 11 of discussion.
[Preparation] Ask participants to open the Intermediate Module 4 page. The two exercises are designing the workflow (Unit 1) and reading a run log (Unit 2), followed by the module check (Unit 4).
[Opening] Set the scene: the last module showed where the assistant goes wrong. These two weeks we decide who gets each step, and where an error gets stopped.
[Additional] The message at the start of Unit 1 differs with each participant's earlier exercise results. Ask one or two to read out the one they see.""", days_on=["5/24", "5/31"])

    d.ask("The IT contact says:\n\"Give it all to AI. Least trouble.\"", "Intake, reading, totals, follow-up decision, notices. Which step would you not hand over?", """
[Ask] Take a show of hands on each of the five steps: would you give it entirely to AI? Note the counts. About 3 minutes.
[Key point] Do not comment yet. Come back here after Exercise 1, ask whether anyone changed their mind, and what changed it.""")

    d.chart("95% per step leaves under 80% after five", ["1 step", "2 steps", "3 steps", "4 steps", "5 steps"], [("Right end to end (%)", [95, 90, 86, 81, 77])], [
        "Each step alone is accurate, but **chained they multiply**.",
        "0.95 to the fifth power is about 0.77. Of 100 reports, about 23 go wrong in at least one step.",
        "Later steps cannot see earlier errors and carry on from them.",
        "What to decide: at which step will an error be seen?",
    ], """
[Explain] This calculation assumes the steps err independently, which may not hold, but the direction does: the more steps, the lower the share right end to end.
[Ask] What if each step rose to 99%? Five steps give about 95%. Then ask: which is easier, raising single-step accuracy or adding checks?
[Reminder] The chart data can be edited in PowerPoint.""", stacked=False, axis="Right end to end (%), by number of chained steps")

    d.compare("Let AI plan the steps, or fix the workflow",
              ("The agent plans its own steps", ["The route may differ each time", "When wrong, first work out what it did", "Suits work whose steps cannot be stated in advance"]),
              ("The workflow is fixed", ["Same order every week", "Every step's input and output can be checked", "AI only where meaning must be understood"]), """
[Explain] Agents that plan their own steps are convenient, but for weekly work with clear steps, a fixed workflow is more reliable and easier to audit.
[Ask] Does your unit have work whose steps cannot be spelled out and must be decided along the way? Only that kind calls for an agent.
[Common misconception] That more automation is always better. Look at who would notice an error, and whether it can be undone.""", bottom="For routine work with clear steps, a fixed workflow is more reliable")

    d.table("Three roles, each doing what it does well", ["Assign to", "Good for", "Watch out for"], [
        ["Code", "Clear rules with a fixed correct answer", "Fails outright on unexpected formats, so make the failure visible"],
        ["AI", "The same thing written many ways, where meaning must be understood", "Results can vary slightly for the same input, and it can be confidently wrong"],
        ["People", "Heavy consequences, things that cannot be undone, situations never seen", "Too many items at once and review becomes clicking approve"],
    ], [0.6, 2.0, 2.4], """
[Explain] Dividing the work starts with two questions: is there a fixed correct answer, and can a mistake be undone?
[Ask] Which is "assign addresses to their county"? Expected: code when the format is fixed; with handwriting and abbreviations, AI may need to read them, but code can still check the result against a list.
[Reminder] Web Unit 3 has a "Break down a workflow" template that has AI list these two answers step by step.""", size=20)

    sl = d.content("Example: weekly vaccine cold chain records", """
[Explain] Another task illustrates the division of work, so as not to carry it straight into the exercise. Ask of each box: does this step have a fixed answer? Would the next step see an error?
[Ask] If AI decided directly whether a vaccine can be used, what is the worst outcome? Could it be undone?
[Follow up] If the AI in step two misreads a remark, how would the person in step four find out? Expected: the screen shows the original remark.""", src=COLD)
    flow(d, sl, TOP + 0.1, 3.0, [
        ("Import records", ["Data logger export", "**Code**"], PANEL),
        ("Read remarks", ["Causes, with source text", "**AI**"], PANEL),
        ("Excursion hours", ["From temperature and time", "**Code**"], PANEL),
        ("Usable or not", ["Maker and agency rules", "**Person**"], TEAL),
        ("Weekly draft", ["Decisions and reasons", "**AI drafts**"], PANEL),
    ])
    d.text(sl, L, TOP + 3.4, CW, 0.5, "Every arrow is a handover: can you tell where the next step's input came from?", 22, bold=True)
    d.text(sl, L, TOP + 4.0, CW, 0.5, "The dark step has the heaviest consequences; other steps feed data into that judgment.", 20, MUTED)

    d.numbers("Exercise 1: who does which step?", [("5 steps", "From intake to requests for missing data"), ("2 safeguards", "The most you can add"), ("5 hours", "Weekly manual work goal, down from 12")],
              "Assign steps, add safeguards, replay 5 batches, adjust and rerun. Web Unit 1, 12 min.", """
[Action] Participants work in pairs and read each batch result before adjusting. About 12 minutes. Give no hints beforehand.
[Debrief answers] Intake and deduplication: code matches case IDs. Reading: AI, quoting the source. Totals and rates: code. Follow-up: "A person decides at 35 and above". Requests for missing data: AI drafts, a person approves. Safeguards: reconciliation count and spot checks of low scores. About 4.8 hours a week.
[By batch] 1: code cannot read plain-text emails, and AI totals are sometimes wrong. 3: the lost connection is found by reconciliation. 4: the hidden instruction means a person must guard both follow-up and sending. 5: the low-score miss is caught by spot checks (or by people deciding all, which exceeds the time goal). Stronger instructions and a second AI only lower the odds; they do not reconcile and share the same blind spot.""")

    d.table("The visible error is last; the cause is often earlier", ["Time", "Step", "Output"], [
        ["08:00", "Collect health center record files", "12 files received"],
        ["08:02", "Sort by file name (code)", "Station A used an old code and was filed under Station B"],
        ["08:05", "Compile", "No data for Station A"],
        ["08:10", "Send reminders", "Station A gets a reminder, though it submitted last week"],
    ], [0.6, 1.7, 2.8], """
[Action] Show only the last row first and have participants guess the cause, then read backward row by row. About 3 minutes.
[Explain] How to read a log: start at the bad result and walk back, asking at each step "was what it received correct?" The first step that received correct input and passed on an error is the source. Here it is 08:02.
[Ask] What check would stop this on the spot? Expected: after sorting, confirm each station has one file, and list any file name not in the code list.""", src=COLD, size=20)

    d.compare("Exercise 2: which step went wrong first?",
              ("What happened this morning", ["An urgent \"suspected large cluster\" notice went to Qingyu County", "The county has already sent staff", "The facility phones: only 11 people are unwell"]),
              ("What you do", ["Read yesterday's run log", "Click the first step that went wrong", "Pick what most needs fixing, and submit both"]), """
[Action] Participants answer in web Unit 2. Stress the "first" step that went wrong, not the last one seen. About 6 minutes.
[Debrief answers] The source is the 08:04 reading of report 31: a scanned file with recognition confidence 0.41 still had 71 entered as the case count, and the plausibility check was then skipped because the facility's total was blank. The most needed fix: send low-confidence or uncheckable items to a person.
[Debrief point] Approving 24 items in 54 seconds is a real problem, but relying on the last gate alone will miss things sooner or later. A better model will also meet scans it cannot read.""", bottom="Web Unit 2, about 6 minutes")

    d.table("Five things to record at every step", ["What to record", "The question it answers later"], [
        ["Incoming report ID", "Which original file a number in the final table came from"],
        ["Input and output", "What the AI actually read, and what it handed over"],
        ["Confidence or check results", "Whether any check could not run and was skipped"],
        ["Versions", "Which model, instructions and knowledge base were in use"],
        ["Who approved, and how long it took", "What the review actually did"],
    ], [1.6, 3.0], """
[Explain] If only the final table is saved, you can only guess when something is wrong. "Check skipped" must be recorded too, and not treated as a pass.
[Ask] Which of these does your current process lack?
[Reminder] The log itself may contain personal data. Set retention period and access rights together.""", bottom="Logs may hold personal data: set retention and access rights together", size=20)

    sl = d.content("Connect with only as much capability as needed", """
[Explain] Many tools read files, mailboxes and systems through connectors. MCP (Model Context Protocol) is now a common standard. Connecting is easy, so settle the scope first.
[Key point] In the OWASP top ten risks for agentic applications (December 2025), the first is goal hijacking by outside content and the second is tool misuse. The matching principle is least agency.
[Ask] What is wrong with connecting under the case officer's own account? Expected: it sees far more than the workflow needs, and logs cannot tell the person from the AI.""", src="Risk list: OWASP top ten risks for agentic applications, December 2025")
    flow(d, sl, TOP + 0.1, 2.7, [
        ("County reports folder", ["This one only", "Read-only"], PANEL),
        ("Workflow account", ["Created for the workflow", "Easy to disable"], PANEL),
        ("Drafts folder", ["Save drafts only", "Cannot send"], PANEL),
        ("Approve, send", ["A person decides"], TEAL),
    ], gap=0.55)
    d.panel(sl, L, TOP + 3.0, CW, 1.45, "Least agency", "Grant only what this job needs. Any request written in an attachment is treated as data.", size=20, head_size=24)

    d.table("Decide five things before connecting", ["Decide", "What this pilot does"], [
        ["Whose account", "A separate one for the workflow, which can be disabled on its own"],
        ["What it can see", "Only the \"county reports\" folder, read-only"],
        ["What it can do", "Save drafts to the drafts folder only; it cannot send"],
        ["Outside content", "Attachments are data; a person approves actions with consequences"],
        ["Where connectors come from", "Only IT-approved sources, reviewed again before updates"],
    ], [1.4, 3.0], """
[Explain] This table can serve directly as your list of requests to the IT unit.
[Ask] Which one is hardest to do in your unit? Who can decide?
[Reminder] Once granted, permissions are rarely remembered and withdrawn, so start with the smallest scope and add as needed.""", size=20)

    d.prompt("To take away: a screen for reviewers", [
        "Turn the items below into a review list for a colleague. Each item must be decidable within 30 seconds. For each item, show only:",
        "1. What has to be decided, written as a question",
        "2. The system's recommendation and a one-sentence reason",
        "3. One source sentence for the recommendation and one against",
        "4. Any checks not completed (for example, the facility total is missing)",
        "Order: items with incomplete checks first, then those affecting the most people.",
        "Leave out items that need no human decision; just state how many there are.",
        "[Items] [paste]",
    ], [
        ("Ask a question", "The reviewer knows what is being decided."),
        ("One for, one against", "The opposing reason shows without opening the file."),
        ("Unfinished checks", "Gaps are laid out on the review screen."),
        ("Only real decisions", "Fewer approvals, so each is read with care."),
    ], """
[Explain] "Someone reviews it" does not mean it is guarded. The screen needs the information for the judgment, in a volume people can finish.
[Action] The template is in web Unit 3 and can be copied directly. The same unit has the "Break down a workflow" template.
[Ask] Among the approvals you click every day, which ones give you nothing to judge by?""", size=16)

    d.ask("In which routine task would\nan error surface only much later?", "In pairs, five minutes. Name the step, and where you could leave a visible mark.", """
[Facilitate] Ask for concrete processes, such as weekly report compilation, roster matching or routing of official letters. About 7 minutes.
[Follow up] Who finds it now, and when? If that step goes wrong, can the next step tell? Can the mistake be undone?
[Wrap up] Ask two pairs to share, each naming one record or check they could add next week.""")

    d.closing("Practices to take back to the office", [
        ("Ask two questions", "Is there a fixed answer; can a mistake be undone"),
        ("Make failure visible", "Logs show what each step did and did not do"),
        ("Read back from the result", "Find the first step that got correct input and passed on an error"),
        ("Start with least access", "Own account, read-only folder, drafts only"),
    ], "Take the module check in web Unit 4. Next: multilingual content the public sees.", """
[Module check notes] The three questions cover reruns, permissions and review fatigue. Answers: however often an item is rerun it counts once (judged by case ID); give only the folders the workflow needs, and drafts only in the mailbox; show people only items with consequences, next to the source text.
[Next] On to Module 5. The story resumes on 6/7, when a factory dormitory in Qingyu County reports diarrhea and its residents come from four countries.""")
    return d.save()


if __name__ == "__main__":
    build()
