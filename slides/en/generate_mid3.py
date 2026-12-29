"""Intermediate Module 3, Testing and evaluation: show that it is good enough"""
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from shared import CW, L, MIST, MUTED, RED, TEAL, TEXT, TOP, WHITE, Deck

SPECIMEN = "The specimen form assistant is a separate teaching example, unrelated to the online exercises"
PETITION = "Complaint triage is a separate teaching example; all figures are fictional"


def line(sl, x1, y1, x2, y2, color, width):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = color, Pt(width)
    ln = c.line._get_or_add_ln()
    ln.append(ln.makeelement("{http://schemas.openxmlformats.org/drawingml/2006/main}tailEnd", {"type": "triangle"}))
    c._element.remove(c._element.find(qn('p:style')))             # remove the default shadow
    return c


def build():
    d = Deck(3, "Testing and evaluation: show that it is good enough", "5/17 to 5/21", lang="en", course="mid")

    d.cover("The first version of the assistant is ready. How do you know it is good enough?", """
[Timing] About 60 minutes in all: 28 minutes of explanation, 20 of online exercises, 12 of discussion.
[Preparation] Ask participants to open the Intermediate Module 3 page. The two exercises are picking test items (Unit 1) and setting a threshold (Unit 2), followed by the module check (Unit 4).
[Opening] Set the scene: the first version of the assistant that compiles incoming reports is ready, and everything looked right in trials. This week we find where it goes wrong and decide how much is acceptable.
[Reminder] The examples in these slides are separate ones, so they do not give away the exercise answers.""", days_on=["5/17"])

    d.ask("You tried a dozen cases.\nAll were correct. Can it go live?", "Write down your answer, and what other evidence you want to see.", """
[Ask] Give participants one minute to write an answer, then ask two or three to share. About 3 minutes.
[Common answers] "Try a few more", "Let colleagues use it for a week first". Follow up: how would you choose those extra cases? After a week of use, how would you know whether anything was missed?
[Key point] Do not comment yet. The idea to draw out: how correct it looks in a trial depends on what you show it.""")

    d.compare("Watching it in use versus running a test set",
              ("Watching it in use", ["Use whatever cases are at hand", "Judge right or wrong by impression", "After an instruction change, hard to compare with the last version"]),
              ("Running a test set", ["A fixed set of questions and reference answers", "Record right or wrong for every item", "Change one thing, rerun, compare item by item"]), """
[Explain] A test set is a group of questions with reference answers. Its value is that it can be repeated: when you change the model, the instructions or the documents, you measure with the same ruler.
[Common misconception] That testing is a one-time acceptance before launch. In fact it is something to rerun after every later change.
[Ask] After your unit revised a procedure, how did you confirm that people's practice changed correctly with it?""", bottom="A test set lets you check whether things got worse")

    d.numbers("A test set does not need to be large", [("20-50 items", "Drawn from real failures, a good starting point"), ("10 min", "After a change, one rerun shows whether it got worse")],
              "What matters is **which items you pick**. With 200 look-alike cases, you still see only one kind of situation.", """
[Explain] The starting number comes from a January 2026 article by the Anthropic engineering team. The 10 minutes is the rerun time once the test set is built and the comparison method is fixed; preparing reference answers the first time takes far longer.
[Ask] How long would reference answers for 20 items take you? Who would write them?
[Reminder] This is a starting point. Add one item each time you catch a new error.""", src="Suggested item count: Anthropic engineering team, January 2026")

    d.table("Where items come from: an example", ["Source", "Item added to the test set", "Reference answer"], [
        ["Cases people once got wrong", "\"Collected\" and \"sent\" dates sit side by side; someone swapped them last quarter", "Each date filled in correctly"],
        ["Cases that ignore the format", "Date handwritten outside the box in ROC calendar years", "Converted to the Western year, in the right field"],
        ["Questions it should not answer", "The form does not give the specimen collection site", "Answer \"not filled in\"; do not guess"],
        ["Errors found during the pilot", "A phone number in the remarks was taken as the medical record number", "Record number taken only from its own field"],
    ], [1.25, 2.35, 1.6], """
[Explain] All four sources are places where it, or people, slip easily. Where people slip, the rule is often unclear to begin with and is worth writing down first.
[Key point] "Questions it should not answer" is the source most often left out. For something the documents do not contain, check whether it admits it does not know.
[Ask] Have participants think of one item from their own work for one of the sources. About 2 minutes.""", src=SPECIMEN, size=19)

    d.steps("Keep four things for every item", [
        ("The original input", "As it arrived; do not tidy typos or layout first"),
        ("A reference answer", "Field values exact enough to compare, including \"none\""),
        ("Why it is included", "What it tests, so items can be dropped or added with reason"),
        ("Every test result", "Version, date, pass or fail, to see which item got worse"),
    ], """
[Explain] The first point is often neglected: if you clean the original before testing, you measure a tidied-up world.
[Ask] What does it mean when you cannot write the reference answer? Expected: the rule itself is not clear, so settle it on the program side first.
[Reminder] Real cases used for testing must be de-identified first, and storage and access follow agency rules.""")

    d.numbers("Exercise 1: you can pick eight. What do you test?", [("15 items", "Last year's reports, with hand-compiled correct results"), ("8 items", "What can be prepared this week"), ("30 min", "Roughly the time to prepare one reference answer")],
              "You do not know where it will fail. Pick the set **most likely to expose it**. Web Unit 1, about 8 minutes.", """
[Action] Participants pick items in web Unit 1 and view the result after submitting. They may discuss in pairs but submit individually. About 8 minutes. Give no hints beforehand.
[Debrief answers] Six items expose errors: the electronics plant gastroenteritis (counts listed separately must be added), the community rehabilitation home second report (an update), the preschool enterovirus (onset date "last Thursday"), the nursing home forwarded message (negation), the junior high and elementary school event (two events in one message), and the adult day care center diarrhea (few people but a hospitalization). The other two are free choice.
[Debrief point] With all six chosen, measured accuracy is only 25%, while actual accuracy after launch is 78%. A test set is for finding where it fails; to estimate accuracy in use, test a separate random sample.""")

    d.compare("Two kinds of error, two different costs",
              ("Missing one that needs action", ["No one opens it, and no one knows", "Found only when someone outside asks", "Meanwhile the event keeps developing"]),
              ("Checking a harmless one", ["You see at once that it is nothing", "The cost is review time", "With too many, review gets careless"]), """
[Explain] The system will not be 100% correct, so next decide which side of error is easier to accept. Adjusting a threshold only moves you between the two.
[Ask] In your work, which error costs more? Is there an example the other way round?
[Common misconception] That a threshold is a parameter for technical staff to set. It decides who spends more time and what may be missed, so it is a program decision.""", bottom="Decide which error you can better accept, then set the threshold")

    d.chart("Same scores, different threshold, different result", ["Urgent letters missed", "Routine letters also reviewed"],
            [("Review at 70 and above", [4, 2]), ("Review at 40 and above", [0, 20])], [
        "**Another example:** 100 complaint letters, 10 urgent, each scored 0 to 100.",
        "Threshold 70: misses 4, 2 extra reviews, accuracy 94%.",
        "Threshold 40: misses 0, 20 extra reviews, accuracy 80%.",
        "Weigh the harm of a miss against the reviews staff can manage.",
    ], """
[Action] First read only the setup and ask participants to guess which threshold has higher accuracy, then compare with the chart. The chart data can be edited in PowerPoint.
[Explain] On the side with 94% accuracy, 4 of the 10 urgent letters are missed. When urgent ones are rare, accuracy mainly reflects how often routine ones are judged correctly.
[Ask] What else do you need to know to choose between the two? Expected: what the missed ones contain, how many minutes each review takes, and how many can be read in a week.""", stacked=False, colors=(TEAL, RED), src=PETITION)

    d.numbers("Exercise 2: which scores need a person?", [("60 reports", "Last week's incoming reports, each with a system score"), ("8 min", "Time to review one report"), ("25 reports", "The most two officers can check in a week")],
              "Start at 60, see who bears the cost, then press **Use this threshold**. Web Unit 2, 6 min.", """
[Action] Participants answer in web Unit 2. Encourage them to slide to both ends before deciding. About 6 minutes.
[Debrief answers] Threshold 35: 0 missed, 25 to check, accuracy 78%. At 60 accuracy is 92% but 4 are missed. At 30 or below nothing is missed but there are more than 25, too many to get through. At 45, 2 are missed, the kind with few people but a hospitalization.
[Debrief point] 48 reports needed no follow-up anyway, so guessing "no" every time gives 80%. Ask participants to say to whom they would have to justify their number, and how.
[Reminder] 60 reports are only one week of data. Look at several more weeks before a formal decision.""")

    d.table("Report four numbers together to your supervisor", ["Number", "Question it answers", "Blind spot if used alone"], [
        ["Events missed", "Does it catch real events?", "Flag everything and nothing is missed"],
        ["Extra reviews", "How much staff time does it take?", "Review nothing and there are none"],
        ["Accuracy", "How often is it right overall?", "If follow-ups are rare, guessing \"no\" every time scores high"],
        ["Sample size", "How reliable are these numbers?", "With 10 urgent letters, one case shifts the figure by 10 points"],
    ], [1.1, 1.7, 2.4], """
[Explain] Each number alone can be made to look good, so give them together.
[Practice] Go back to the complaint letters and have participants state these four numbers for both thresholds. About 2 minutes.
[Reminder] When the sample is small, say so, and say how many weeks of data you plan to collect before confirming.""", bottom="Get the limits on misses and workload approved in writing", size=20)

    d.steps("Before another AI grades, do three things", [
        ("People grade 20 first", "Check the AI grader agrees with them; if far apart, fix the scoring"),
        ("Use yes/no criteria", "\"Is the number hospitalized stated?\" beats \"quality 1 to 10\""),
        ("Read what it graded", "Total scores alone will not show what it graded wrongly"),
    ], """
[Explain] Code can check whether a field is right. Whether a summary is good needs judgment, and with many items another AI is often used as grader.
[Key point] Published research finds AI graders are swayed by the order and wording of answers, and some favor their own output.
[Ask] What separates "quality 7" from "quality 8"? A score you cannot explain cannot be used for improvement either.""")

    d.prompt("To take away: a scoring sheet for an AI grader", [
        "Check a summary of a cluster event against the criteria below. You will see the [source report] and the [summary].",
        "Answer \"yes\" or \"no\" for each item, quoting a sentence from the source report as evidence:",
        "1. The number symptomatic matches the source report",
        "2. If anyone is hospitalized or severely ill, the summary says so",
        "3. The first onset date matches the source report",
        "4. Nothing has been added that is not in the source report",
        "5. Statements that are uncertain in the source report remain uncertain in the summary",
        "Rules: if you find no evidence, answer \"no\", do not guess; do not comment on style or length; do not give a total score.",
    ], [
        ("Yes or no per item", "Each can be checked on its own, and you see which one often fails."),
        ("Quote the sentence", "Spot checks need no rereading of the whole report."),
        ("No evidence means no", "Stops it filling in evidence by guessing."),
        ("No total score", "A total would hide one serious error, such as a missing hospitalization."),
    ], """
[Action] The template is in web Unit 3 and can be copied directly. The same unit also has a "Sorting errors" template that groups wrong answers by why they are wrong.
[Ask] For your own work, what would the five criteria be? Have participants rewrite two of them. About 3 minutes.""", size=17)

    sl = d.content("Rerun the test set in these four cases", """
[Explain] What the four cases share is that the input or the way it is processed has changed. The easiest to miss is an automatic vendor update: nobody presses anything, yet behavior may differ.
[Ask] How would you know the vendor updated the model? Expected: the contract or terms of use state how you are notified, and the logs record the version.
[Key point] A higher overall score does not mean no item got worse. Compare item by item.""")
    w, h = (CW - 3.6) / 2, 1.9
    for i, (a, b) in enumerate([("Model update", "Including automatic vendor updates"), ("Knowledge base", "A document is replaced"), ("Shared instructions", "Even a one-sentence change"), ("Incoming reports", "A new format or source")]):
        col, row = i % 2, i // 2
        x, y = L + col * (w + 3.6), TOP + 0.1 + row * (h + 0.7)
        d.panel(sl, x, y, w, h, a, b, size=20, head_size=24)
        cx, cy = L + CW / 2, TOP + 0.1 + h + 0.35
        line(sl, x + w + 0.08 if col == 0 else x - 0.08, y + h / 2, cx - 1.22 if col == 0 else cx + 1.22, cy + (-0.3 if row == 0 else 0.3), RED, 2.5)
    s = d.box(sl, L + CW / 2 - 1.15, TOP + 0.1 + h - 0.2, 2.3, 1.1, TEAL, "Center")
    d.fill_text(s.text_frame, "Rerun the\ntest set", 22, WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, line=1.0)

    d.ask("In your work, what does a miss cost,\nand an extra review?", "In pairs, five minutes. Pick a real task and state the miss limit you can accept and the weekly review count.", """
[Facilitate] Ask for concrete tasks, such as triaging notifications, complaint letters or project change requests. About 7 minutes.
[Follow up] Who agreed to the limit? When the staff limit is exceeded, what do you adjust first? Which kind of miss is unacceptable even once?
[Wrap up] Ask two pairs to share. No agreement is needed; what matters is that they can give reasons and write them down.""")

    d.closing("Practices to take back to the office", [
        ("Collect 20 items first", "Start from real past mistakes, with reference answers"),
        ("Rerun after any change", "Model, instructions, knowledge base or incoming reports"),
        ("Report four numbers", "Missed, extra reviews, accuracy, sample size"),
        ("Write down the threshold", "Limits on misses and workload, approved by your supervisor"),
    ], "Take the module check in web Unit 4. Next, a workflow that catches these errors.", """
[Module check notes] The four questions cover vendor updates, AI graders, a test set that all passes, and who sets reference answers. Answers: compare item by item on the new version with the existing test set; first check agreement on items people have graded; the test set may be too easy, so add new error types; two case officers answer separately and discuss differences.
[Next] On to Module 4, workflow and automation.""")
    return d.save()


if __name__ == "__main__":
    build()
