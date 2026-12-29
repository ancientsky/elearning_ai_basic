"""Intermediate Module 6  Governance and decisions: monitor, respond, keep or drop"""
from shared import CW, L, MUTED, PANEL, RED, TEAL, TOP, WHITE, Deck
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt


def arrow(sl, x1, y1, x2, y2, color=MUTED):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = color, Pt(2.5)
    ln = c.line._get_or_add_ln()
    ln.append(ln.makeelement(qn("a:tailEnd"), {"type": "triangle", "w": "med", "len": "med"}))
    c._element.remove(c._element.find(qn("p:style")))             # drop the default shadow
    c.name = "Arrow"


def changes(d):
    """Three things that change after launch."""
    sl = d.content("Three things change after launch", """
[Timing] 3 minutes.
[Explain] Passing the tests speaks for that day, that version, that batch of incoming reports and the way they were reviewed then. If any of them changes, the original result may no longer hold.
[Ask] Which task in your unit has had its incoming format changed within a year? Who knew first?
[Expected answer] Mostly it was found only on receipt.
[Common misconception] "No complaints means all is normal." No complaints may also mean the errors have not been seen yet, or those who saw them did not know whom to tell.""")
    w = (CW - 0.8) / 3
    items = [("Model", "The vendor updates the version; behavior may differ"), ("Incoming reports", "New formats, new senders, new ways of writing"), ("Reviewers", "They get used to it and may spend less time on each")]
    for i, (a, b) in enumerate(items):
        x = L + i * (w + 0.4)
        d.panel(sl, x, TOP, w, 2.1, a, b, size=18, head_size=26)
        arrow(sl, x + w / 2, TOP + 2.2, x + w / 2, TOP + 2.85)
    s = d.box(sl, L, TOP + 2.95, CW, 0.95, TEAL, "Block")
    d.fill_text(s.text_frame, "Launch-day test results speak only for launch day", 24, WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, pad=0.2)
    d.text(sl, L, 6.25, CW, 0.5, "Monitoring asks: are results still what they were when it passed?", 22, bold=True)


def eight_weeks(d):
    """What each stage leaves behind."""
    sl = d.content("What you should have after eight weeks", """
[Timing] 3 minutes.
[Explain] One line each from left to right: you measured a baseline when choosing the task; the knowledge base holds only current versions with dates; the test set shows whether it is good enough; the workflow says who owns each step; the public service has its limits; and last come the monitoring records and the recommendation.
[Ask] Which of these does your unit already have? Which has it never done?
[Key point] The system will be replaced later, and these can carry over.""")
    items = [("Module 1", "Task and baseline"), ("Module 2", "Knowledge base"), ("Module 3", "Test set"), ("Module 4", "Workflow and access"), ("Module 5", "Public limits"), ("Module 6", "Monitoring and decision")]
    w, g = (CW - 5 * 0.18) / 6, 0.18
    for i, (a, b) in enumerate(items):
        x = L + i * (w + g)
        s = d.box(sl, x, TOP + 0.9, w, 1.9, TEAL if i == 5 else PANEL, "Block")
        d.fill_text(s.text_frame, [a, b], 18, WHITE if i == 5 else TEAL, pad=0.1, gap=10, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
        for r in s.text_frame.paragraphs[1].runs:
            r.font.bold = True
    arrow(sl, L, TOP + 3.2, L + CW, TOP + 3.2)
    d.text(sl, L, TOP + 3.35, 3, 0.4, "5/3", 18, MUTED)
    d.text(sl, L + CW - 4, TOP + 3.35, 4, 0.4, "6/25 decision meeting", 18, RED, bold=True, align=PP_ALIGN.RIGHT)
    d.text(sl, L, TOP + 0.05, CW, 0.5, "Before recommending anything, take stock of the evidence you can show", 22)


def build():
    d = Deck(6, "Governance and decisions: monitor, respond, keep or drop", "6/14 to 6/25", lang="en", course="mid")

    cover = d.cover("No one is complaining. Is that good news?", """
[Timing] 60 minutes in all: 24 minutes of opening and explanation, 28 minutes for three exercises, 8 minutes of discussion and wrap-up. Participants do the final assessment after class.
[Preparation] Ask participants to open the Intermediate Module 6 page. Do the monitoring exercise and the final exercise yourself beforehand.
[Opening] Weeks 7 and 8 of the pilot. The system runs every day. On June 25 you have to recommend to the Deputy Director-General: continue, modify or stop.""", days_on=["6/14", "6/21"])

    for r in cover.shapes.title.text_frame.paragraphs[0].runs:
        r.font.size = Pt(44)                       # the English title is long

    d.ask("The system runs every day\nand no one complains.\nHow do you know it still works?", "Write down one figure you would look at. One minute.", """
[Timing] 2 minutes.
[Ask] Collect answers on the whiteboard first, without comment.
[Common answers] Usage, time saved, whether there are complaints.
[Follow up] When this figure improves, do you look into why?
[Link] Keep the whiteboard. After Exercise 1, come back and see whether these figures are enough.""")

    changes(d)

    d.steps("Exercise 1: when do you step in? (8 min)", [
        ("Read the indicators", "6/14 to 6/24, one table each morning; 5 spot checks a day"),
        ("Read the message", "A line from a colleague, the spot check or another source"),
        ("Choose", "All normal, on to the next day, or intervene now"),
        ("Give your reason", "Which day you stopped, and what made you stop"),
    ], """
[Timing] 5 minutes to answer, 3 minutes to debrief. Module 6, Unit 1 on the website.
[Answers] The vendor updated the model on the night of 6/16 without prior notice (the notice arrived on 6/17). Stepping in between 6/17 and 6/21 is best: edit rate and review time fell together. Stepping in on 6/16 or earlier is a little early, since indicators were in the usual range and the one spot check error had a reasonable cause. On 6/22 or 6/23 it is late: reports with missed hospitalizations had been piling up for days. Holding out until 6/24 means a county found it first.
[Debrief] A falling hand-edit rate has two possible explanations, the system improved or people stopped looking, and independent spot checks tell them apart. Treat a model update as a change: rerun the test set first, then decide.
[Ask] Back to the figures on the whiteboard: watching only that one, on which day would you have noticed?""")

    d.table("Watch four figures weekly, read in pairs", ["Indicator", "What a change may mean", "Read it together with"], [
        ["Share of output edited by hand", "Falling: more accurate, or no one is reading closely", "Errors in independent spot checks"],
        ["Review time per report", "Falling: more practiced, or fatigued", "Number of reports reviewed in one sitting"],
        ["Share sent to a person for low confidence", "Rising: the type of incoming report has changed", "Sources and formats of incoming reports"],
        ["Errors in independent spot checks", "Rising: stop and investigate, however good the other numbers look", "Update times of model, instructions and documents"],
    ], [1.6, 2.2, 1.8], """
[Timing] 3 minutes.
[Explain] A fall in the first two figures may be good news or a warning. You cannot conclude anything from one figure alone.
[How to spot check] A fixed number at a fixed frequency, rechecked by another person who does not look at the original review result.
[Ask] Who does the 5 spot checks? Who covers when they are on leave?
[Reminder] Set baselines before launch. Without them you cannot see change.""", size=18)

    d.steps("The first hour of an incident", [
        ("Contain", "Switch off the faulty function, not necessarily everything"),
        ("Report", "Personal data or information security: notify contacts as required"),
        ("Preserve", "Keep logs, versions and screenshots before fixing"),
        ("Explain", "Tell affected units what happened, what you are doing, when the next update comes"),
    ], """
[Timing] 3 minutes.
[Explain] The order matters: contain first, then let those who need to know find out, and keep the evidence before fixing.
[Roles] Whether to inform the people affected is decided by the privacy contact under the law, not by the case officer alone. The case officer's job is to explain clearly what happened.
[Example] Made up: internal Q&A posts a superseded process chart. Take that document down first, notify the units using it, keep the chat records, then find out why the old version was still in the knowledge base.
[Ask] Can you look up the phone numbers of your security and privacy contacts right now?""")

    d.compare("Review the process, not who was careless",
              ("Writing that blames a person", ["The case officer did not check the document version, so the old timetable was attached to the notice.", "Action: staff to take more care."]),
              ("Writing that examines the process", ["Old and new versions sat in one folder under the same file name; no version check before release.", "Action: move old versions out and add a version column to the release list; IT unit, by 6/30."]), """
[Timing] 3 minutes.
[Explain] Both passages describe the same event, a made-up example. For the action on the left, there is no way to check whether it can be done or has been done. The one on the right has an action, a responsible unit and a date.
[Key point] Only when colleagues are willing to report near misses can the next one be stopped.
[Tool] Unit 2 of the page has the recipe "Post-incident review report". Remind them to remove personal data first, and to point out directly where the log and an account disagree.""", bottom="Each action needs a responsible unit and a date.")

    d.table("Count the full cost, new work included", ["Monthly training sign-up compilation", "Before pilot", "After pilot", "Who carries it"], [
        ["Compiling and review", "6 hours", "2 hours", "Case officer"],
        ["System maintenance", "None", "1 hour", "IT unit"],
        ["Spot checks and test set updates", "None", "0.5 hours", "Case officer"],
        ["Total", "6 hours", "3.5 hours", "Net 2.5 hours saved a month"],
    ], [2.1, 1.0, 1.0, 1.6], """
[Timing] 3 minutes.
[Explain] A small made-up example with assumed figures. Looking only at compiling and review, you would say two thirds were saved. Counting maintenance and spot checks, the saving is 2.5 hours.
[Ask] Which row is most often left unwritten? The one that falls to another unit.
[Follow up] Does the IT unit know it will spend 1 hour a month?
[Link] The final exercise uses this way of writing the table.""", size=20, bottom="State who carries every row.")

    d.table("The AI Basic Act, met by what the pilot leaves", ["What you did in the pilot", "Question it answers"], [
        ["Baseline record", "How long did it take before, and how often was it wrong?"],
        ["Test set and results", "Basis for risk assessment: where does it go wrong?"],
        ["Permission table and human approval points", "Who may do what, and which step does a person always see?"],
        ["Run logs and incident records", "If something goes wrong, can you trace it and what was changed?"],
    ], [1.5, 2.4], """
[Timing] 3 minutes.
[Explain] The Artificial Intelligence Basic Act was promulgated and took effect on January 14, 2026. It requires the government to assess risks when using AI and to set usage rules or internal controls. The right column is this course's summary, not the wording of the law.
[Reminder] For the legal text, rely on the Laws and Regulations Database. Where the agency has other rules, follow them.
[Common misconception] "Labeling output as AI-generated fulfills the obligation." Labeling is only part of transparency.""", size=20, src="Checked December 2026. For the legal text, see the Laws and Regulations Database")

    d.steps("Exercise 2: your pilot proposal (10 min)", [
        ("Pick a task", "One your unit really does, and often"),
        ("Baseline, conditions", "Current state, success criteria with numbers, stop conditions"),
        ("Controls", "Steps a person decides, what happens on updates, who owns it"),
        ("Read the notes", "Work through each one in the side panel, then copy it for your manager"),
    ], """
[Timing] 8 minutes to write, 2 minutes to swap and read in pairs. Module 6, Unit 3 on the website.
[Facilitate] If a topic is too big to write up, have the participant narrow it to one step of it.
[Common problems] A frequency of quarterly or less, which cannot build up evidence in eight weeks; no record of time spent in the baseline; success criteria with no number; stop conditions that omit no one being able to take on maintenance; outward-facing or rights-affecting steps completed automatically by AI; watching only after an update.
[Debrief] Look at just two fields: stop conditions and the owner after launch.
[Reminder] Do not enter personal data or confidential content.""")

    d.steps("Exercise 3: the last four days (10 min)", [
        ("Read the opening", "Your earlier exercise results change the opening messages"),
        ("Make five decisions", "6/22 to 6/25, one choice each time"),
        ("Watch three meters", "Data and public safety, trust, team readiness"),
        ("Prepare a sentence", "When asked what you recommend, what do you say, on what evidence?"),
    ], """
[Timing] 7 minutes to answer, 3 minutes to debrief. Module 6, Unit 4 on the website.
[Reference answers] 1. The misdirected list: disable sending now, notify security and privacy contacts, preserve the run logs. 2. The results figure: say 12 hours down to 7.5, and list who carries each item. 3. Three Section Chiefs want a copy: start with one section that supplies 50 past reports and names an owner. 4. A colleague worries about their job: put them in charge of the test set and criteria, and write it into their duties. 5. Recommendation: continue with conditions; use the compiling, keep sending off until fixed and retested, review in three months.
[Debrief] Start with the point of greatest disagreement.""")

    eight_weeks(d)

    d.ask("Three months from now,\nwho will open\nthat same table?", "Groups of three, four minutes. Name or job title, the date, and what would make them stop.", """
[Timing] 4 minutes.
[Facilitate] Require all three to be specific. "Periodic review" alone does not count.
[Follow up] What if that person is reassigned? Where is the handover written?
[Wrap up] Have two groups share their stop conditions and check for numbers and time limits.""")

    d.steps("Final assessment: after class", [
        ("10 questions", "Drawn from 20 across the six modules, different each time"),
        ("80% to pass", "At least 8 correct; unlimited attempts"),
        ("Read why", "Explanations for each question appear after you submit"),
        ("Certificate", "Six modules completed and the assessment passed"),
    ], """
[Timing] 2 minutes. Not answered in class. Module 6, Unit 5 on the website.
[Reminder] Records are stored only on the computer and browser used, so finish on the same one. Clearing browser data clears them too.
[Reminder] Do not reveal questions or answers in class.""")

    d.closing("Practices to take from these eight weeks", [
        ("Measure a baseline", "Without the old figure, you cannot state the effect"),
        ("Spot check separately", "Even when figures improve, someone else checks"),
        ("Contain first", "Report, preserve records, give updates"),
        ("Count the full cost", "Who carries review, maintenance, spot checks"),
    ], "The final assessment and certificate are in Intermediate Module 6 on the course site.", """
[Timing] 1 minute.
[Wrap up] Ask participants to save their Exercise 2 proposal, show it to a colleague next week and ask them to point out what is unclear.
[Last line] The exercise is fictional; the task on your proposal is real.""")
    return d.save()


if __name__ == "__main__":
    build()
