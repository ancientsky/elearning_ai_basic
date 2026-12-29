"""Module 4  Data and evidence: recalculate, interpret, verify"""
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt

from shared import CW, L, MIST, MUTED, RED, TEAL, TEXT, TOP, WHITE, Deck

CLASSROOM = "The Songgang Township after-school outbreak is a separate teaching example, unrelated to Qingyu County"


def line(sl, x1, y1, x2, y2, color, width, arrow=False):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = color, Pt(width)
    if arrow:
        ln = c.line._get_or_add_ln()
        ln.append(ln.makeelement("{http://schemas.openxmlformats.org/drawingml/2006/main}tailEnd", {"type": "triangle"}))
    c._element.remove(c._element.find(qn('p:style')))             # drop the default shadow
    return c


def build():
    d = Deck(4, "Data and evidence: recalculate, interpret, verify", "10/22 (Thu)", lang="en")

    d.cover("You report tomorrow. Which figure will you vouch for?", """
[Timing] About 60 minutes in total: 25 minutes of talk, 25 minutes of online exercises, 10 minutes of discussion.
[Preparation] Ask participants to open the Module 4 page. The three exercises are the formula stress test, reading the epidemic curve and checking references. The slides signal when to switch after each part.
[Opening] Set the scene: it is Oct 22 (Thu), and tomorrow you brief the Deputy Director-General. AI has prepared formulas, a chart and a background note with five references.""")

    d.ask("The Deputy Director-General points\nat a figure: \"Where is this from?\"", "You have formulas, an epidemic curve and references, all prepared by AI. Which are you least sure you can answer for?", """
[Question] Show of hands: formulas, chart or references, which are you least sure about? Ask one person for each to say why. About 3 minutes.
[Common answers] Most choose references, having heard that AI makes things up. Formulas usually get the fewest votes, on the grounds that "if it calculates, it is right".
[Key point] Do not comment yet. After the slide on formulas without error messages, ask again whether more people would choose formulas.""")

    # Spreadsheet demonstration
    sl = d.content("No error message, yet a session is missing", """
[Activity] Read only the table on the left and ask: is the total of 65 right? Give 20 seconds.
[Expected answers] Some will work out 95 in their heads; some will say the fourth session cannot be counted because it was not filled in. Both are fair. The point is that the formula told you neither.
[Talk] SUM simply skips text and blanks in its range, with no error. "about 30" is text, so the whole session disappears.
[Live demo] Type the four rows into Excel so participants see the total really is 65.
[Bridge] Next, how to find this beforehand, before a manager asks.""")
    rows = [["Session", "Attendance"], ["Session 1", "40"], ["Session 2", "about 30"], ["Session 3", "25"], ["Session 4", ""], ["Total   =SUM(B2:B5)", "65"]]
    for i, (a, b) in sorted(enumerate(rows), key=lambda r: r[0] in (2, 4)):      # red outlines drawn last so neighbors do not cover them
        y = TOP + i * 0.76
        for x, w, v, al in ((L, 3.7, a, PP_ALIGN.LEFT), (L + 3.7, 2.2, b, PP_ALIGN.RIGHT)):
            s = d.box(sl, x, y, w, 0.76, TEAL if i == 0 else WHITE, "cell")
            s.line.color.theme_color, s.line.width = MIST, Pt(1)
            bad = i in (2, 4) and x > L
            if bad:
                s.line.color.theme_color, s.line.width = RED, Pt(2.5)
            color = WHITE if i == 0 else RED if bad else TEAL if i == 5 else TEXT
            d.fill_text(s.text_frame, v or " ", 20, color, bold=i in (0, 5) or bad, align=al, anchor=MSO_ANCHOR.MIDDLE, line=1.0, pad=0.2)
    d.text(sl, L + 6.6, TOP + 0.05, CW - 6.6, 1.2, ["**Session 2 is skipped**", "\"about 30\" is text, so the sum ignores it."], 22, gap=6)
    d.text(sl, L + 6.6, TOP + 1.55, CW - 6.6, 1.2, ["**Session 4 was not reported**", "A blank raises no warning either."], 22, gap=6)
    d.panel(sl, L + 6.6, TOP + 3.1, CW - 6.6, 1.46, "Running is not being right", "Real report data is never clean.", size=20, head_size=24)

    d.table("Clean data hides problems, so test with bad data", ["Test row", "How it happens in practice", "What to look for"], [
        ["Blank", "The unit has not reported yet", "Can you tell data is missing?"],
        ["Text", "Typed \"about 30\" or \"pending\"", "Counted, skipped or flagged?"],
        ["Zero", "No meals, or a default value", "What shows when dividing by 0?"],
        ["Too many cases", "Numerator above denominator", "Can a rate exceed 100%?"],
        ["Duplicate row", "A unit reported twice", "Is it added twice?"],
        ["Truly 0", "No one ill, and reported so", "Distinct from \"not reported\"?"],
    ], [1.5, 2.0, 1.9], """
[Talk] No need to read every row. Ask participants to pick one and say whether it has occurred in their own data.
[Key point] Write down what each row should show first, then paste in the formula and compare. In the reverse order it is easy to find reasons for whatever appears.
[Exercise] Participants then do "Three formulas: which one will hurt you?" on the web page, about 6 minutes.
[Reference answers] The three formulas give identical results on clean data. Formula A =C2/B2 returns error codes for a blank, text or a denominator of 0, ugly but impossible to miss, and shows 125% for the referees (15 ÷ 12). Formula B =IFERROR(C2/B2,0) is the most dangerous: Beipu Elementary with 4 ill, Dongyu Senior High with 5 and the volunteers with 3 all show 0.0%, and a manager may decide to send no one. Formula C flags "To be confirmed" and "Numerator exceeds denominator" and is the one to use. Only the 0% at Xigang Elementary means that truly no one fell ill.""",
            bottom="Write down what each row should show before you paste in the formula", size=18)

    sl = d.steps("Set three requirements before it calculates", [
        ("Compute with code", "Ask for the code and the number of rows read; check the count first"),
        ("Ask what the data looks like", "Report rows, blanks and implausible values before calculating"),
        ("Keep exceptions visible", "List problem rows separately; no silent imputing or deleting"),
    ], """
[Talk] The first point is the one most often missed. The same answer may come from running code or from reading and estimating, and the text does not show which.
[Example] The file has 148 rows and it says it read 120. Stop and find out why: hidden rows, a second worksheet or a file that is too long.
[Question] Besides reading the code, how else can you confirm? Expected answer: recalculate a small section by hand and see whether it matches.
[Bridge] The next slide turns these three requirements into a template you can paste.""")
    d.text(sl, L, TOP + 4.1, CW, 0.6, "148 rows in the file but 120 read? Stop and find out why", 22, bold=True)

    d.prompt("Data analysis: check first, then calculate", [
        "This is de-identified report data. **Do not analyze yet.** Check with code:",
        "1. Rows, column names, blanks per column",
        "2. Inconsistent types (e.g. text among numbers), with row numbers",
        "3. Duplicates and implausible values (negatives, future dates)",
        "4. What each column means; **which is the denominator**",
        "**Wait for my confirmation before calculating.** Then:",
        "・List problem rows; do not impute or delete",
        "・Attach the code",
        "・Show numerator and denominator for each percentage",
    ], [
        ("Do not analyze yet", "Otherwise it concludes at once, problems and all."),
        ("Row numbers", "Go back and see what the cell says."),
        ("The denominator", "Each choice gives a different attack rate."),
        ("Wait for confirmation", "This is your checkpoint. Do not skip it."),
    ], """
[Activity] The template is in Unit 1 of Module 4 on the course site and can be copied. Ask participants to think of a report sheet they compile every week.
[Question] Why ask specifically about the denominator in point 4? Expected answer: choose the wrong one of meals served, competitors or total enrollment and the conclusion changes.
[Reminder] De-identify before uploading, and confirm the tool is cleared for that level of data. This was covered in Module 1.""", size=16)

    d.chart("How would you read the right side of this curve?", ["10/17", "10/18", "10/19", "10/20", "10/21", "10/22"], [("Cases", [4, 31, 28, 12, 4, 2])], [
        "**Qingyu County**, by onset date, data to 10/22, 81 cases.",
        "The chief: \"It has dropped. Can we say it is subsiding?\"",
        "Take one minute:",
        "Which bars would you draw a conclusion from?",
        "What else do you need to know?",
    ], """
[Activity] Stay on this slide and ask participants to write an answer. Do not reveal anything yet. About 2 minutes.
[Expected answers] Some will say it is subsiding because the drop is obvious; some will ask when the data stop and how long reporting takes. The latter is the subject of the next two slides.
[For the instructor] Time passes between onset, care seeking and reporting, so the bars for the last two or three days run low and cannot yet be read as a trend. Return here after the after-school example and ask participants to revise their answers.
[Reminder] Do not give the figures filled in after 10/22. Participants see them by dragging the cut-off date in the online exercise.""", stacked=False, axis="Onset date")

    # Timeline
    sl = d.content("Ill on day 4, on the chart only on day 7", """
[Talk] Use a different, small event so that participants cannot simply guess the exercise answer. A teacher at a Songgang Township after-school program developed diarrhea on the evening of day 4, rested at home, saw a doctor on day 6, and on day 7 the clinic reported the case and it was added to the line list.
[Question] Is she on a chart drawn on day 5? On a chart drawn on day 7, which day is she counted under?
[Expected answers] Not on day 5. From day 7 she is added back to the bar for day 4. Make this clear: with onset-date counting, newly arriving cases are added to past dates.
[Extra] Ask how many days reporting usually lags in participants' own work, and whether weekends make it longer.""", src=CLASSROOM)
    y = TOP + 1.05
    w = CW / 4
    line(sl, L, y, L + 3 * w, y, RED, 4)
    line(sl, L + 3 * w, y, L + CW, y, MIST, 4)
    for i, (a, b, c) in enumerate([("Day 4", "Diarrhea starts", "Onset date"), ("Day 5", "Rests at home", "First chart drawn"), ("Day 6", "Goes to a clinic", "Care-seeking date"), ("Day 7", "Reported and listed", "Report date")]):
        x = L + i * w
        d.box(sl, x, y - 0.14, 0.28, 0.28, RED if i in (0, 3) else TEAL, "node")
        d.text(sl, x, y - 0.95, w - 0.2, 0.6, a, 28, TEAL, bold=True, line=1.0)
        d.text(sl, x, y + 0.35, w - 0.15, 0.5, b, 20, bold=True, line=1.0)
        d.text(sl, x, y + 0.85, w - 0.2, 0.5, c, 18, MUTED, line=1.0)
    d.panel(sl, L, 4.75, (CW - 0.4) / 2, 1.75, "The chart on day 5", "The day 4 bar {{does not include her}}. She is ill but not yet counted.", size=20)
    d.panel(sl, L + (CW + 0.4) / 2, 4.75, (CW - 0.4) / 2, 1.75, "Charts from day 7 on", "She is added back to day 4. So {{past bars grow taller}}.", size=20)

    d.chart("2 cases seen on day 5 became 9 a week later", ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"],
            [("Known on day 5", [3, 14, 12, 5, 2]), ("Added a week later", [0, 0, 1, 6, 7])], [
        "On day 5 the chart seemed to {{fall from 14 cases to 2}}.",
        "A week later, days 3 to 5 show 13, 11 and 9: a far slower fall.",
        "**The further right, the more gets added.** Later cases have had less time to be reported.",
        "AI sees only shorter bars, not that data are still arriving.",
    ], """
[Activity] Cover the red first and ask participants to describe the trend, then explain that the red was added later. The chart data can be edited in PowerPoint to change figures live.
[Exercise] Participants then do "Is the outbreak subsiding?", about 6 minutes. Remind them to drag the data cut-off date after answering.
[Reference answers] All the figures in the AI caption match the chart, and the 94% fall is correct, but "fell rapidly", "clearly subsided" and "control measures are working" do not hold. Suggested rewrite: cases after 10/20 may be undercounted due to reporting delay; the trend cannot yet be judged. Deleting only "expected to end in the coming days" is not enough; saying the outbreak is still growing is another overreach. With data to 10/29, 10/21 fills in from 4 cases to 14, and the total is 123.""", axis="Onset date", src=CLASSROOM)

    d.table("Tell it four things before it describes a chart", ["What to tell", "Why", "For the after-school outbreak"], [
        ["Which date is counted", "Onset date and report date give two different charts", "By onset date"],
        ["Cut-off and delay", "Only then does it know which days are incomplete", "Day 5 at 18:00; reports lag about 3 days"],
        ["Any rule changes", "A broader definition or active screening changes the curve", "From day 3, absent pupils are asked about symptoms"],
        ["What not to infer", "It is very good at finding reasons for changes", "No causes, effectiveness or forecasts"],
    ], [1.2, 1.9, 1.7], """
[Talk] None of these four is on the chart, so AI cannot know them. This is where disease control expertise comes in.
[Question] In the data you handle, why are Monday report counts often higher? Expected answer: weekend care seeking and reporting are delayed and arrive together on Monday.
[Reminder] Paste the values, not just the image. Finally, ask for one more line: "This chart cannot answer...". The full template is "Write a chart caption" in Unit 4 of the web page.""", src=CLASSROOM)

    d.review("An article can be found and still not say this",
             ["Two weeks after posters,", "handwashing: 40% up to 45%.", "Week eight: back to 40%."],
             ["Posters {{raise handwashing by 45%}} among pupils.", "(Shen Yu-An et al., 2022)"],
             ["**Meaning of the number**  45% is the rate afterwards. The real gain is 5 points.", "**Conditions**  The effect was seen only early on. The draft omits this, so readers assume it lasts."], """
[Activity] Show only the two boxes and give participants 30 seconds to find two problems, then give the explanation below.
[Talk] The paper and figures in this example were made up for class. The point: author, year and title can all be found, and the statement is still wrong.
[Question] Would checking only the DOI reveal it? Expected answer: no. You see it only by opening the source passage.
[Bridge] Besides "does it say this", ask one more thing: is the paper still valid? See the next slide.""", heads=("Source passage", "AI's background note"), src="Fictional teaching reference: Shen Yu-An et al. (2022), \"Short-term effects of school handwashing posters\"")

    # Three checks
    sl = d.content("A citation must pass three checks", """
[Talk] The order of the three checks is easy to remember, but when time is short you must choose. For any sentence that affects a decision, at least see the source passage.
[Exercise] Participants then do "Five citations that all look real", about 8 minutes. Each check costs about 2 minutes of exercise time; they decide what to check and how much.
[Reference answers] 1. Harlow 2021, shedding after symptoms resolve: use. 2. Okafor 2019, hand rub reduces transmission by 78%: discard; the study was about influenza, and 78% is the share of attendees who used the hand rub. 3. Lindqvist and Tan 2023, handwashing station density: discard; the paper does not exist. 4. Marchetti 2022, average attack rate of 34%: revise then use; 34% is the maximum, the median is 12%, range 4% to 34%. 5. Petrov 2020, single spraying: discard; retracted in 2022.
[Debrief] The second would pass a DOI check, and the fifth would pass a reading of the source. Read the source passage first, then check for retractions and corrections.""")
    w, g = 3.55, 0.59
    for i, (a, b, c) in enumerate([
        ("Exists", "Is there such a paper?", "Search the DOI or title yourself in PubMed or the journal site"),
        ("Supports", "Does the source say this?", "Find the passage; check population, meaning and conditions"),
        ("Still valid", "Does it still hold?", "Check for retractions and corrections, and that a guideline is current")]):
        x = L + i * (w + g)
        d.panel(sl, x, TOP, w, 2.95, a, [f"**{b}**", c], size=19, head_size=30)
        if i:
            line(sl, x - g + 0.08, TOP + 1.47, x - 0.08, TOP + 1.47, RED, 3.5, arrow=True)
    d.text(sl, L, TOP + 3.3, CW, 0.5, "AI can help with the second check if you give it the full text", 22, TEAL, bold=True)
    d.text(sl, L, TOP + 3.8, CW, 0.9, "\"From this full text, quote verbatim the passage that supports this statement. If no passage directly supports it, say so.\"", 20)

    d.table("Checklist for the day before you report", ["Item", "Confirm before sending", "Keep at hand"], [
        ["Formulas and calculations", "□ Tested with blank, text, zero, numerator above denominator\n□ Row count matches the file; one section recalculated", "Test rows and code"],
        ["Charts and captions", "□ Date basis and data cut-off stated\n□ Incomplete dates not used to claim a trend or effect", "Raw values at cut-off"],
        ["References", "□ Each source opened and the supporting passage found\n□ Retractions checked; guideline is the latest", "Passage, page and date checked"],
    ], [1.2, 3.1, 1.25], """
[Activity] Participants can photograph this or download the PDF. Give 3 minutes to tick through their most recent report. Which item can they not answer now?
[Key point] The right column is for answering "where is this from". With these at hand, you can produce them within a minute when a manager asks.
[Question] How long does all six take? If there is time for only two, which do you keep? There is no standard answer; ask participants to give reasons and consider which decision an error would affect.""", size=17)

    d.ask("On your unit's latest trend chart,\nis the rightmost bar complete?", "Pairs, three minutes. Say which date the chart is counted by, and how many days the data usually take to fill in.", """
[Facilitation] Ask for a concrete chart such as the weekly report trend, a dashboard or slides for management. About 5 minutes.
[Follow-up] Does the chart state its data cut-off? Do viewers know the last few days will still change?
[Wrap-up] Ask one or two groups to share something that can be changed now, such as shading incomplete dates lighter or adding a note.""")

    d.closing("Practices to take with you", [
        ("Test with bad data", "Write what should appear, then paste and compare"),
        ("Check, then calculate", "Rows, blanks, odd values, denominator: confirm first"),
        ("Ask where data is from", "Which date, up to when, how many days behind"),
        ("Read the source", "Exists, supports, still valid: all three, or not used"),
    ], "Exercises and module check: Module 4 on the course site. Tomorrow a new tool that does things on its own awaits.", """
[Wrap-up] Return to the opening question: if the Deputy Director-General now asked "where is this from", which could you answer with confidence?
[Module check] The common idea in the four questions is to ask where the data came from. Reference answers: first ask for the calculation steps, the denominator and the number at each school; ask to see the code run and the row count, then spot-check; a person judges what it means for Taiwan and what must be decided now; the title should describe only the relationship seen and note uncontrolled factors.
[Next] After the check, go to Module 5 on AI agent permissions and controls.""")
    return d.save()


if __name__ == "__main__":
    build()
