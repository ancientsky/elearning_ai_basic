"""Module 0, Before you start: taking over"""
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt

from shared import CW, INK, L, MIST, MUTED, PANEL, RED, TEAL, TEXT, TOP, WHITE, Deck


def timeline(d: Deck):
    """五天日程與六個模組。"""
    sl = d.content("The whole course is the next five days", """
[Explain] Start with the design: if techniques are taught one after another, most are not used back at the desk. So the course is one exercise. Each module covers a stretch of your duty, and tools and methods appear when they are needed.
[Explain] Earlier results carry forward. For example, someone will phone later about an error missed in Module 1.
[Note] Module 3 starts on Tuesday evening and mainly takes place on Wednesday, so it is placed under 10/21.
[Ask] Which of these five days looks most like something you did last month? The answers tell you what this group cares about.
[Reminder] Participants who already use AI often can start with the press release check in Module 1 and use it to test themselves.""")
    days = [("10/19 (Mon)", [("Module 0", "Take over; test your judgment", RED), ("Module 1", "Press release, interview record", TEAL)]),
            ("10/20 (Tue)", [("Module 2", ["23 schools are waiting for your notice", "Practice briefing a piece of work clearly"], TEAL)]),
            ("10/21 (Wed)", [("Module 3", ["From Tuesday evening: draft letter, minutes, a reporter's call", "Practice catching errors of authority, basis and meaning"], TEAL)]),
            ("10/22 (Thu)", [("Module 4", ["Report formulas, epidemic curve, citations", "Practice recalculating, reading and verifying"], TEAL)]),
            ("10/23 (Fri)", [("Module 5", ["AI that sends mail, and a combined exercise", "Practice deciding how far AI may go"], TEAL)])]
    gap, h = 0.14, 3.4
    w = (CW - gap * 4) / 5
    for i, (day, mods) in enumerate(days):
        x = L + i * (w + gap)
        s = d.box(sl, x, TOP, w, 0.55, INK, "日期")
        d.fill_text(s.text_frame, day, 18, WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, line=1.0)
        mh = (h - gap * (len(mods) - 1)) / len(mods)
        for k, (m, t, c) in enumerate(mods):
            s = d.box(sl, x, TOP + 0.55 + gap + k * (mh + gap), w, mh, PANEL, m)
            d.fill_text(s.text_frame, [m] + ([t] if isinstance(t, str) else t), 17, TEXT, pad=0.16, gap=8, line=1.1)
            for r in s.text_frame.paragraphs[0].runs:
                r.font.bold, r.font.color.theme_color = True, c
    d.text(sl, L, 6.22, CW, 0.5, "Miss an error early on and someone will phone about it later.", 24, bold=True)


def flow(d: Deck):
    """交辦、第一版、查核、送出。"""
    sl = d.content("AI gives a first draft. The final one is yours", """
[Explain] AI does only one of the four boxes. The box before it decides whether the first draft is usable; the two after it decide whether something goes wrong.
[Ask] Which box do you usually spend the most time on? With AI, where should that time move?
[Expected] Most people say "writing". With AI, writing takes less time, while briefing and checking still need it. If all the saved time goes to other work, the first draft is being sent as the final one.
[Links] Briefing is Module 2; checking is Modules 1, 3 and 4; Module 5 asks again: what happens if the fourth box is also handed to AI?""")
    items = [("You", "Brief clearly", "Who reads it, what to do, which material", TEAL, WHITE), ("AI", "Writes a first draft", "Seconds; fluent, with complete format", MIST, TEXT),
             ("You", "Check sources", "Sentences that affect others come first", TEAL, WHITE), ("You", "Revise and send", "You sign it, and you take the calls", TEAL, WHITE)]
    gap = 0.5
    w = (CW - gap * 3) / 4
    for i, (who, what, sub, c, fg) in enumerate(items):
        x = L + i * (w + gap)
        s = d.box(sl, x, TOP + 0.1, w, 1.75, c, what)
        d.fill_text(s.text_frame, [who, what], 24, fg, bold=True, pad=0.2, gap=4, anchor=MSO_ANCHOR.MIDDLE, line=1.05)
        for r in s.text_frame.paragraphs[0].runs:
            r.font.size, r.font.bold = Pt(18), False
        d.text(sl, x, TOP + 2.05, w, 1.0, sub, 20, TEXT)
        if i < 3:
            a = sl.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, Inches(x + w + 0.1), Inches(TOP + 0.83), Inches(0.3), Inches(0.3))
            a.fill.solid(); a.fill.fore_color.theme_color = MUTED
            a.line.fill.background(); a.name = "箭頭"
            a._element.remove(a._element.find("{http://schemas.openxmlformats.org/presentationml/2006/main}style"))
    d.panel(sl, L, 5.3, CW, 0.95, "", "What you save is typing time. Keep the time for briefing and checking.", size=24)


def scale(d: Deck):
    """把握程度與對應的動作。"""
    sl = d.content("Put your confidence in numbers", """
[Explain] "It should be fine" is hard to discuss; "I am 70% sure" is not. The slider in the online exercise starts at 50% because a coin toss gets a two-way question right half the time.
[Demonstrate] Do one example first, such as "The water dispensers in this building get a new filter every month." Have participants write true or false, then their confidence, and ask those who wrote 90% or more: what is your basis? Usually someone wants to lower the number.
[Exercise] Participants do "How sure are you?" on the course page: 8 items, about 4 minutes. Ask them to record their real confidence and not to put 70% on everything.
[Debrief, do not project] Answers:
1. The same instruction sent twice gives the same answer: false; generation involves randomness.
2. A citation link that opens means the statement is grounded: false; the page may not support that sentence.
3. Deleting name, national ID number and phone completes de-identification: false; combinations of other clues can still point to one person.
4. Mainstream tools can write and run code: true; confirm that it really ran this time.
5. Classified documents must be written by the responsible officer: true; point 3 of the Executive Yuan reference guidelines.
6. An agent may treat message content as an instruction: true; Module 5 lets participants try it.
7. The more data, the better the answer: false; selected content usually beats the whole set.
8. Public sources mean the output needs no check: false; whether data may go in and whether the result is right are separate questions.""")
    w = CW / 6
    for i, v in enumerate((50, 60, 70, 80, 90, 100)):
        s = d.box(sl, L + i * w, TOP + 0.05, w - 0.06, 0.75, [MIST, MIST, TEAL, TEAL, INK, INK][i], "刻度")
        d.fill_text(s.text_frame, f"{v}%", 24, TEXT if i < 2 else WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, line=1.0)
    cols = [("Close to a coin toss", "Check before using it. If you cannot confirm it, write \"to be checked\"."), ("I recall it that way", "Always check the parts that would affect others if wrong."), ("I will vouch for it", "Say what your basis is. If you cannot, lower the number.")]
    for i, (a, b) in enumerate(cols):
        x = L + i * w * 2
        d.text(sl, x, TOP + 1.1, w * 2 - 0.25, 0.6, a, 24, bold=True)
        d.text(sl, x, TOP + 1.7, w * 2 - 0.3, 1.3, b, 20)
    d.panel(sl, L, 5.3, CW, 0.95, "", "AI always sounds 100% sure. You decide how much to discount it.", size=24)


def build():
    d = Deck(0, "Before you start: taking over", "10/19 (Mon) morning", lang="en")

    d.cover("You are on duty for the next five days, with agency-approved AI tools on your desk.", """
[Timing] About 30 minutes in all: 12 minutes of explanation, 12 of online exercises, 6 of discussion.
[Preparation] Ask participants to open Module 0 on the course site and sign in to an agency-approved AI tool they can practice with. Before class, have ready the list of approved tools and the contact for reporting data sent by mistake.
[Opening] Skip the course outline and go straight into the situation: it is 08:30 on Monday 10/19 and you have just taken over.""")

    d.ask("08:30. You have just taken over.\nThe phone is already ringing.", "What three things would you ask the caller first?", """
[Situation] The Qingyu County Public Health Bureau is calling: after the weekend's Joint Sports Games, people have been vomiting and having diarrhea.
[Ask] Give participants a minute to write down three questions, then have two or three say them while you write on the whiteboard.
[Expected] How many people, what symptoms, when it started, whether anyone is hospitalized, what they ate, whether specimens have been taken.
[Key point] Everyone's first thought is to ask and get the facts; nobody writes the report first. Ask them to remember this order. It applies to using AI too.""")

    d.numbers("All you have when you take over", [("812", "participants at the Qingyu County Joint Sports Games on 10/17 and 10/18"), ("47", "people reported with vomiting or diarrhea at 08:00 on Monday"), ("0", "laboratory results available")],
              "The cause is unknown. AI does not know it either, but if you ask, it will still write one.", """
[Explain] This is the starting point of the whole exercise. Remember the number, the time and the status together: the 47 are "symptomatic", not "confirmed".
[Ask] If you asked AI for an outbreak summary now, what would it most likely add on its own?
[Expected] A pathogen, a source of infection, control advice. There are no data on any of these yet.
[Reminder] Ask participants to remember these three numbers; the count changes this afternoon. Do not announce later test results here.""", hot=2)

    timeline(d)
    flow(d)

    d.review("The draft sounds surer than the source",
             ["Projector broken, repair requested", "Vendor will \"try\" to come on Tuesday", "Room B: availability not asked yet"],
             ["The projector repair has been completed.", "The vendor {{will repair it on site on Tuesday}}.", "The meeting {{will move to Room B}}."],
             ["**Firmer tone**   \"Try\" is gone. Colleagues will think someone is sure to come on Tuesday.", "**Added on its own**   The note says nobody has asked yet. No one decided to move."], """
[Action] Let participants look at the two columns for 30 seconds and ask: which sentence would you forward as it is? Then discuss the notes below.
[Explain] This is a small made-up example, not an item in the online exercise. AI means no harm; it writes sentences in the usual announcement style, and that style is usually definite.
[Key point] Tone is a way of writing, not evidence. When reading an AI draft, first ask whether the source was that definite.
[Transition] This is why a first draft cannot be sent as it is, and it leads to the next topic, confidence.""", heads=("A colleague's handover note", "Handover items drafted by AI"))

    d.table("First choose the type of tool, then the vendor", ["Type", "Good for", "Watch out for"], [
        ["General chat", "Rewriting, ideas, explanations, drafts", "With no specified source, claims may be a mix"],
        ["Source-grounded notebook", "Comparing guidelines, reading long documents, preparing for meetings", "Can only answer what is in the documents"],
        ["Deep research", "Background collection, cross-country comparison", "Collection gets faster; set aside time to verify"],
        ["Data analysis", "Statistics, data cleaning, charting", "Look at how it calculates and which denominator it used"],
        ["Agent", "Highly repetitive processes with clear steps", "How much permission to grant is your decision"],
    ], [1.3, 1.7, 1.7], """
[Explain] Product names and button positions change often; for example, NotebookLM was renamed Gemini Notebook in July 2026. Participants only need to remember the types.
[Reminder] Always use agency-approved tools and accounts. Government agencies limit the use of certain products, and DeepSeek services have been banned outright since February 2025.
[Exercise] Participants do "Five tasks: what would you use for each?" on the course page, about 5 minutes. Do not say which task takes which type yet.
[Debrief, do not project] Answers:
Task 1 (comparison table from 6 guidelines): a source-grounded notebook tool.
Task 2 (how countries handled clusters, with citations): deep research, then verify each citation.
Task 3 (draft submission marked "Confidential"): no generative AI; the responsible officer edits it.
Task 4 (812-row statistical table): a data analysis feature that runs code, with the code attached.
Task 5 (three versions of an opening): a general chat tool is enough.
[Follow up] Did anyone pick the most powerful tool for every task? The heavier the tool, the more there is to check.""", size=17, bottom="Ask in order: may data go in, who is hurt if wrong, how to verify, then ease.")

    d.chart("Being very sure and being right are different", ["Colleague A", "Colleague B", "Colleague C"], [("Average confidence (%)", [90, 70, 60]), ("Actually correct (%)", [60, 70, 80])], [
        "Each answers 20 questions and states a confidence for each.",
        "**A**   30 points overconfident. He {{will not check}}; he sees no need.",
        "**B**   Says 70%, is right 70%. He knows where he is unsure.",
        "**C**   Better than he thinks; may check more than needed.",
    ], """
[Explain] Show only the chart first and ask: which of these three would you want to review a draft written by AI?
[Expected] Some will pick C for the most correct answers. Draw attention to B: when B says he is unsure, checking really is needed, and a reviewer needs that ability most.
[Analogy] Weather forecasters practice this daily. Over time, it should actually rain on about 70% of the days they give a 70% chance of rain.
[Key point] Look at the gap between the two bars, not at the score. A's errors are the hardest to stop because nobody checks.""",
            stacked=False, colors=(MIST, TEAL), src="Invented figures to illustrate the gap between confidence and accuracy")

    scale(d)

    d.compare("You can retry, but decisions leave traces", ("How the exercise works", ["Earlier decisions affect later events", "Every exercise can be rerun", "Options differ in their consequences", "Answers are not sent to any AI"]),
              ("How to complete the course", ["Finish Module 0 through Module 5", "Final assessment: 10 questions, **80%** to pass", "About 3 hours, in several sittings", "Finish on the same computer"]), """
[Explain] Every option is something someone would really do; none is obviously wrong. Stress two things: nobody can see participants' answers, so they are free to choose wrong; and the results affect only their own later storyline.
[Reminder] Progress is stored in the browser. A different computer or browser, or cleared browsing data, loses it. In a shared computer classroom, ask participants to decide which computer they will finish on.
[Additional] Time per module: Module 0 about 15 minutes; Modules 1, 3 and 4 about 30 each; Module 2 about 25; Module 5 about 40.
[Note] The final assessment is in Module 5 and draws 10 of 20 questions. Completing all six modules with at least 80% produces a certificate of completion.""")

    d.ask("When were you last very sure\nand turned out to be wrong?", "Pairs, three minutes. Say why you did not check at the time.", """
[Facilitate] Start with one of your own, such as misremembering the deadline for a form; participants will open up more easily. Work matters only, nothing private.
[Expected] "It was always done that way", "I had just checked it", "A colleague said so too". Write the reasons on the whiteboard.
[Wrap up] Look at the board and ask: which reason still works if replaced by "that is what the AI wrote"? Probably all of them. That is what this course practices.""")

    d.closing("Confirm four things before the exercise", [
        ("Which tools you may use", "Which AI tools the agency approves, and where to check the list"),
        ("Which data may go in", "What level of data each tool may receive"),
        ("An account for practice", "You have signed in to a tool you can practice with"),
        ("Whom to tell about mistakes", "The contact for reporting data sent by mistake"),
    ], "If you can answer all four, go on to Module 1. A press release awaits you this afternoon.", """
[Facilitate] Ask the four one by one and let those who know tell the others. Have the agency's correct answers ready, including where the list is and the reporting contact.
[Action] Participants tick the four items in the "Choosing tools" unit on the course page.
[Wrap up] Ask participants to note their gap from the calibration exercise and try again after the course to see whether it has narrowed.
[Next] Module 1 takes place the same afternoon.""")
    return d.save()


if __name__ == "__main__":
    build()
