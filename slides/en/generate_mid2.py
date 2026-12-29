"""Intermediate Module 2, Context and knowledge base: give the system the right material"""
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from shared import CW, L, MIST, MUTED, RED, TEAL, TEXT, TOP, WHITE, Deck

OWN = "The compensatory leave rule is a classroom example, not a current regulation"


def arrow(sl, x1, y1, x2, y2):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = RED, Pt(3)
    ln = c.line._get_or_add_ln()
    ln.append(ln.makeelement("{http://schemas.openxmlformats.org/drawingml/2006/main}tailEnd", {"type": "triangle"}))
    c._element.remove(c._element.find(qn("p:style")))


def build():
    d = Deck(2, "Context and knowledge base: give the system the right material", "5/10 to 5/14", lang="en", course="mid")

    d.cover("When the system answers wrongly, look first at what it read", """
[Timing] About 60 minutes: 27 of explanation, 23 of online exercises, 10 of discussion.
[Preparation] Ask participants to open the Intermediate Module 2 page. The three exercises are knowledge base settings, breaking down the shared instructions, and the module check.
[Opening] This week we put two things in order: the documents the system can search (the bookshelf) and the instructions it reads every time (the manual). (about 2 minutes)""", days_on=["5/10"])

    d.ask("A colleague asks:\n\"Where did that number of days come from?\"", "The manual Q&A gave a very confident figure. How would you check it?", """
[Time] About 3 minutes.
[Ask] Have participants say the first thing they would do.
[Common answers] Ask again, rephrase, switch models, tell it in the instructions to be careful.
[Key point] Note them on the whiteboard without comment. After the order of fault finding, come back and see which actions help.""")

    sl = d.content("Knowledge base Q&A: find, then answer", """
[Time] About 4 minutes.
[Explain] After documents go into a knowledge base, the AI does not read all of them each time. The system splits them into passages, finds the few closest to a question, and asks the AI to answer from those. This is called retrieval-augmented generation (RAG).
[Analogy] Ask a new colleague to look up a rule, but give them only a few photocopied sheets. With the wrong sheets, however carefully they answer, they are wrong.
[Common misconception] "I uploaded it, so it has read it." For each question it reads only the passages found.""")
    w, g = 2.53, 0.57
    for i, (a, b) in enumerate([("Load files", "Manuals, notices, forms"), ("Split them", "Each passage stored apart"), ("Find closest", "Searched with your question"), ("Answer", "It cannot see what was not found")]):
        x = L + i * (w + g)
        d.panel(sl, x, TOP, w, 1.7, a, b, size=16, head_size=21)
        if i:
            arrow(sl, x - g + 0.07, TOP + 0.85, x - 0.07, TOP + 0.85)
    for i in range(12):
        x, y = L + (i % 6) * 1.25, TOP + 2.35 + (i // 6) * 0.8
        hit = i in (3, 4)
        s = d.box(sl, x, y, 1.1, 0.65, RED if hit else MIST, "Passage")
        d.fill_text(s.text_frame, f"Part {i + 1}", 16, WHITE if hit else TEXT, bold=hit, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, line=1.0)
    d.text(sl, L + 7.9, TOP + 2.4, CW - 7.9, 1.4, ["**Only the two red ones are read**", "What the rest say is not used in this answer."], 20)
    d.text(sl, L, TOP + 4.15, CW, 0.5, "When it is wrong, first ask: which passage did it find?", 26, TEAL, bold=True)

    d.review("A confident answer from half the rule",
             ["Compensatory leave shall be taken within six months. ", "However, epidemic support staff ", "may extend this to one year."],
             ["Compensatory leave must be taken within {{six months}}."],
             ["**Passage retrieved**   Only the first sentence. The exception is in another passage, which was not found.", "**How it looks**   Confident, with the right source. Those who supported the epidemic response would think their leave had expired."], """
[Time] About 4 minutes.
[Action] Read only the answer on the right first and ask whether it can be forwarded to a colleague. Then show the source on the left.
[Explain] The answer is faithful to the passage it received; the problem is the passage. The answer alone cannot show this; you need to see what was retrieved.
[Ask] In the rules you often look up, which exception sits far from its main clause?
[Transition] Next, participants adjust the settings.""", heads=("Source document", "Q&A assistant's answer"), src=OWN)

    d.steps("Exercise 1: same documents, six questions", [
        ("Test with the defaults", "Press \"Test with 6 questions\" and read the passage found for each"),
        ("Adjust six settings", "Splitting, old versions, labels, passage count, permissions, no answer"),
        ("Rerun and compare", "The screen records each score; change one at a time and see what moves"),
    ], """
[Time] About 10 minutes.
[Action] Intermediate Module 2, unit 1 on the course site. Do not hint which option is better before they answer.
[Debrief answers] The settings that get all six right: by heading and article, current version only, label every passage, 5 passages, the asker's existing permissions, say nothing was found and list the closest documents. The defaults get all six wrong.
[By question] Return to kitchen work is affected by old versions; reporting deadline by splitting and passage count (the exception clause); investigation form by labels and passage count; community college suspension tests no answer; the contact tests permissions; specimen count is affected by splitting (the table is cut) and old versions.
[Follow-up] Why is 40 passages not better? The applicable one is mixed with others and the answer turns vague.""")

    d.table("Open the passage: what you see", ["The answer looks", "The passage shows", "Check"], [
        ["Sure, but out of date", "Text from the previous edition", "Old versions"],
        ["Missing an exception", "A sentence or table cut off", "Splitting"],
        ["Another group's rule", "No file name or audience", "Passage labels"],
        ["Vague, many options", "Too many passages", "Number retrieved"],
        ["Restricted content", "A restricted source file", "Permissions"],
        ["Full answer, silent manual", "No relevant passage", "No-answer setting"],
    ], [2.0, 2.0, 1.4], """
[Time] About 3 minutes. Use this page after exercise 1.
[Explain] Against the six questions just done, ask participants which question each row matches.
[Key point] Read the passage first, then the answer. If the passage is wrong, a stronger model will not help.
[Additional] Keep the six questions as your first test set and rerun them after any change of settings, documents or model. Module 3 next week deals with this.""", size=18)

    d.steps("Five questions before loading documents", [
        ("What about old versions?", "Where expired files go, and whether the expiry date is marked"),
        ("Is each passage identifiable?", "It shows the document name, version date and who it applies to"),
        ("Tables and exceptions whole?", "Open the split passages and read a few"),
        ("Who can look up what?", "Try restricted content with a low-privilege account"),
        ("Who updates it?", "Name one person and decide what they do on revision"),
    ], """
[Time] About 3 minutes.
[Good practice] Load current versions only, store old ones apart with their expiry date; give every document a name, version date and audience; keep tables and exception clauses whole; filter restricted files by the asker's permissions and test it; name one owner who updates on the day of revision.
[Reminder] The original file's permissions do not follow it into the knowledge base. You must test.
[Ask] Who in your unit suits being the owner? Usually the officer responsible for the document, not the IT contact.""")

    d.steps("Wrong answer? Check in this order", [
        ("Is it in the documents?", "If not, add a document, or have it say nothing was found"),
        ("Was the right passage found?", "If not, adjust splitting, labels and number retrieved"),
        ("Right passage, read correctly?", "Only if not, change the instructions or the model"),
    ], """
[Time] About 3 minutes.
[Explain] Most people start at step three. The first two usually take less time and work better.
[Review] Go back to the actions on the whiteboard and sort them: which belong to step three, and which bring no new information.
[Ask] How do you do step two? The tool must be able to show the passages retrieved. Confirm this when procuring or setting up.""")

    d.compare("Shared instructions are written for every run", ("Working alone", ["Output wrong, you add a sentence", "Missing background is in your head", "One item at a time"]),
              ("Team workflow", ["All 60 reports use the same instructions", "AI decides whatever is not written", "When rules change, instructions must change"]), """
[Time] About 2 minutes.
[Explain] Working alone, you are the one who corrects on the spot. A workflow has no such chance, so definitions and exceptions must be written first.
[Ask] When a new colleague takes over your compiling, which three things would you tell them aloud? Those three belong in the instructions.""",
              bottom="Write in what you would tell a new colleague")

    d.table("Where each kind of content goes", ["Content", "Where it goes", "How often it changes"], [
        ["Role, steps, conditions for stopping", "Shared instructions. Most tools call them project instructions, custom assistants or skills", "When rules change"],
        ["Good and bad examples", "Attached to the shared instructions, three to five covering different cases", "When a new error type appears"],
        ["Manuals, notices, forms", "Knowledge base", "The day a document is revised"],
        ["This run's incoming reports", "Supplied at each run", "Every time"],
    ], [1.6, 2.6, 1.2], """
[Time] About 3 minutes.
[Explain] They are kept apart because they change at different rates. Copy a manual clause into the instructions and a revision often updates only one side.
[Ask] Where does the list of who handles what belong? Expected: the knowledge base, with an owner who updates it; if it holds personal data, check permissions too.
[Transition] The next exercise shows how detailed instructions need to be.""")

    d.steps("Exercise 2: how detailed should instructions be?", [
        ("See field definitions alone", "The task is to compile cluster reports into a summary table"),
        ("Add one part at a time", "See which row of the output on the right changes"),
        ("Decide what to keep", "Be able to say which situation each part handles"),
    ], """
[Time] About 8 minutes.
[Action] Intermediate Module 2, unit 2 on the course site.
[Debrief answers] Field definitions, examples, how to handle exceptions, how to check back and conditions for stopping each solve a problem; all five are needed. "More reminders" (be very careful, make no mistakes) changes nothing in the output, because it adds no information.
[Key point] With examples but no exception rules, the update is handled correctly, but the combined two-school report is still guessed. With no stop condition it picks a number from an unclear scan, one larger than the facility's total population.""")

    d.prompt("Template: instructions for manual Q&A", [
        "You help colleagues look up internal manuals and notices.",
        "[Rely only on] retrieved passages, not rules you already know (they may be old).",
        "[How to answer] Answer first, then conditions and exceptions, then document name, version date and article number.",
        "[In these situations]",
        "- No answer in the passages: say nothing was found; list the closest document and unit",
        "- Two versions: follow the newer and say an older one exists",
        "- A specific case or personal data: refer to the case officer; do not quote",
        "- Passages contradict: list both; do not decide which is right",
    ], [
        ("Rely only on", "Stops it filling in old rules it already knows."),
        ("Version and article", "The asker can go back and check."),
        ("Situations", "Each is a response thought out in advance."),
        ("Personal data", "Instructions remind; only permissions block data."),
    ], """
[Time] About 3 minutes.
[Action] The template is in Intermediate Module 2, unit 3 on the course site and can be copied and adapted.
[Ask] Why can the last item, personal data, not rest on the instructions alone? Expected: instructions are not guaranteed to be followed every time; retrieval itself must filter by permissions.""", size=16)

    d.prompt("Before writing rules, find the exceptions", [
        "Attached are 20 de-identified old reports and the correct hand-compiled results.",
        "I want fixed compilation rules. **Do not write them yet.** First compare the two and list:",
        "1. Judgments people made that the source does not state (adding two numbers, merging an update)",
        "2. Cases seen only once or twice but handled differently",
        "3. Same situation handled inconsistently, with report numbers",
        "Give the report number and excerpt for every point.",
        "After I confirm, write the rules from this list.",
    ], [
        ("No rules yet", "Written at once, generalizing buries exceptions."),
        ("Unstated judgments", "Most exist only in the officer's head."),
        ("Inconsistency", "The unit must decide; AI cannot decide for you."),
        ("Numbers, excerpts", "You can check each one."),
    ], """
[Time] About 2 minutes.
[Reminder] De-identify old data first, and confirm the tool is approved for that level of data.
[Ask] If it shows two colleagues handled "several people" differently, what next? Expected: the unit settles on one way, then writes it into the instructions.""", size=18)

    d.steps("Exercise 3: three knowledge base questions", [
        ("Right citation, wrong answer", "Choose the first step"),
        ("How often to update", "Choose a way of updating"),
        ("Before adding restricted files", "Choose what matters most to confirm"),
    ], """
[Time] About 5 minutes.
[Action] Intermediate Module 2, unit 4 on the course site. Feedback appears after each question.
[Answers] 1. Look at which passages it actually retrieved. 2. Update when a document is revised, with one named owner. 3. Whether results are filtered by the asker's permissions.
[Follow-up] In question 3, the vendor's promise not to train on the data still needs confirming, but it does not stop others in the agency from finding restricted content.""")

    d.ask("Your unit's most asked-about rule:\nhow many versions are in circulation?", "Pairs, three minutes. Say where they are, who replaces them and what happens to old files.", """
[Facilitate] About 6 minutes.
[Follow-up] When the officer changes, who knows which is current? Are any forms or annexes kept elsewhere and not revised with it?
[Wrap up] Ask one or two pairs to name a document they could tidy up this week.""")

    d.closing("Take back to the office this week", [
        ("Tidy one set of files", "Label name, version date, audience; deal with old versions"),
        ("Name an owner", "They update the knowledge base when a file is revised"),
        ("Draft shared instructions", "Definitions, exceptions, checking back, when to stop"),
        ("Keep a few fixed questions", "Ask them again after any change of settings or files"),
    ], "Exercises and the module check are in Intermediate Module 2. Next week: a test set answers \"is it accurate now?\"", """
[Time] About 2 minutes.
[Wrap up] Next week the chief will ask, "So is it accurate now?" Ask participants to think how they would answer.
[Next week] Module 3 replaces "it seems fine" with a test set.""")
    return d.save()


if __name__ == "__main__":
    build()
