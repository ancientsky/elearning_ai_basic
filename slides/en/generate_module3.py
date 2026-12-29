"""Module 3  Documents: from first draft to sign-off"""
from pptx.enum.text import MSO_ANCHOR

from shared import CW, L, MIST, MUTED, PANEL, RED, TEAL, TOP, WHITE, Deck


def build():
    d = Deck(3, "Documents: from first draft to sign-off", "10/20 (Tue) to 10/21 (Wed)", lang="en")

    d.cover("AI drafted it in two minutes. Would you sign it?", """
[Timing] About 60 minutes in total: 25 minutes of talk, 25 minutes of online exercises, 10 minutes of discussion.
[Preparation] Ask participants to open the Module 3 page. The three exercises (official letter, minutes, public communication) are all on the web page. The slides use separate small examples so that exercise answers are not given away.
[Opening] Set the scene: it is the evening of Oct 20 (Tue) and the test results came in this afternoon. Between now and tomorrow, three things will leave your desk: an official letter, a set of minutes and a series of public messages.
[Link] The phone call or message at the top of the web page depends on the Module 1 check results. Ask one or two participants to read out the one they see.""")

    d.ask("A draft letter lands on your desk.\nThe format is perfect. Sign it?", "The chief says: \"I've checked the format. You confirm the content.\" What needs confirming?", """
[Question] Ask participants to write down three things they would confirm, then have two or three share them. About 3 minutes.
[Common answers] Recipient, typos, standard phrasing, attachments.
[Key point] Sort the answers into two groups on the whiteboard: things AI already does well, and things only the officer in charge knows. Most answers will fall in the first group. The next slide addresses this.""")

    d.compare("AI knows the format. You know the agency",
              ("AI usually does well", ["Dividing into Subject, Background, Actions", "Official phrasing and courtesy", "Consistent tone, no typos", "Turning scattered points into full sentences"]),
              ("Only the officer in charge knows", ["Whether we **have the authority** to require this", "Whether the cited **basis** really exists", "**What the number counts**, and as of when", "Why the **deadline** is that day"]), """
[Talk] Go back to the whiteboard and match the earlier answers to the two columns.
[Key point] Review effort belongs in the right column. The better the left column looks, the easier it is to skip the right one.
[Question] Which of the four items on the right do you most often forget to tell AI?""", bottom="When drafting costs no time, the work shifts to review")

    d.review("A fridge inventory letter: what cannot go out",
             ["Only inventory; no new budget", "42 registered, 5 out of service", "Review meeting on 11/20 (Fri)", "Retention rule: not provided"],
             ["Subject: fridge inventory.", "Background: {{42 fridges in use}}.", "Action 1: {{replace old units}}.", "Action 2: follow {{Guideline 7}}."],
             ["**Right number, bad noun**\nOnly 37 are in use.", "**Beyond the brief**\nNo one decided that.", "**Unknown basis**\nThe text is not on hand."], """
[Activity] First ask participants to look only at the two boxes and say within 30 seconds which paragraph cannot go out. Then go through the explanation below.
[Talk] 42 minus 5 is 37. The number was copied correctly; the error is in the words "in use". Checking figures alone will not catch this kind of error. Check the noun with it.
[Question] If Action 1 went out, what would the recipient phone to ask? Expected answer: where the money comes from and what the basis is.
[Note] This is a separate example. Do not say in advance what is wrong with the letter on the web page.""", heads=("Officer's information", "Letter drafted by AI"), src="Demonstration case. Units, figures and rules are fictional")

    d.table("Decide paragraph by paragraph", ["Action", "When to use it", "Fridge inventory letter"], [
        ["Keep", "You can state the basis, and it serves this purpose", "Subject: matter and request are both clear"],
        ["Revise", "Right direction, but a figure, noun or deadline needs correcting", "Background: 42 registered, 37 in use"],
        ["Delete", "No one asked for it, or it is not ours to require", "Action 1: replacement is a separate matter"],
        ["Verify", "Looks plausible, but you do not have the original text", "Action 2: find the point itself, then decide"],
    ], [0.6, 1.9, 1.9], """
[Talk] Use the same fridge inventory letter to show the decision process paragraph by paragraph. The point is to decide on every paragraph, not to read the whole letter and say "roughly fine".
[Question] What if you cannot find it after "Verify"? Expected answer: delete it and cite the real origin of the matter. Removing only the number and leaving a vague basis is not enough.
[Exercise] Participants then do "AI drafted this letter. Would you sign it?" on the web page, about 8 minutes. Do not debrief yet; do it after the deadline slide.""", size=18, src="Demonstration case. Units, figures and rules are fictional",
            bottom="Decide on every paragraph. Do not wait for the end and say \"roughly fine\"")

    # Deadline timeline
    sl = d.content("Work the deadline back from your next step", """
[Talk] Go from right to left: the meeting is on 11/20, printing is on 11/19, compiling is on 11/17, so replies must all be in by close of business on 11/16.
[Key point] "By the end of November" sounds reasonable, but the meeting is over on 11/20. AI does not know what you do next, so it can only pick a common phrase. The letter exercise has a similar deadline problem; compare in the debrief.
[Letter exercise debrief] Suggested handling of the six paragraphs:
Subject: do not require a suspension of business. The source is still under investigation and this agency does not impose penalties. Change to "Regarding control of the diarrhea cluster linked to the county joint sports games in your jurisdiction, for your attention and reply".
Background 1: check the reference number in the document system. No such letter exists, so cite your Bureau's Oct 19 report instead.
Background 2: the 69 people are symptomatic, not confirmed. Change to "69 people symptomatic; 8 specimens submitted, 6 positive for norovirus GII".
Action 1: food handlers return at least 48 hours after symptoms resolve. The draft's 24 hours is wrong.
Action 2: case data goes through the communicable disease reporting system, not by email, encrypted or not.
Action 3: the meeting is at 14:00 on 10/23 (Fri), so change to "Please reply by 17:00 on Oct 22 (Thu)".
[Follow-up] Does any of the six paragraphs have a grammar problem? No. The problems are all in authority, basis, what the numbers count and timing.""", src="Demonstration case. All dates are fictional")
    stops = [("11/16 (Mon)", "All in by 17:00", "The letter's deadline", RED), ("11/17 (Tue)", "Compile replies", "Chase gaps that day", TEAL),
             ("11/19 (Thu)", "Print materials", "No more changes", TEAL), ("11/20 (Fri)", "Review meeting", "Start from here", TEAL)]
    cw = CW / 4
    d.box(sl, L, TOP + 0.47, CW, 0.06, MIST, "timeline")
    for i, (day, what, why, c) in enumerate(stops):
        x = L + i * cw
        d.box(sl, x, TOP + 0.35, 0.3, 0.3, c, "node")
        d.text(sl, x, TOP + 0.95, cw - 0.2, 0.6, day, 28, c, bold=True, line=1.0)
        d.text(sl, x, TOP + 1.6, cw - 0.2, 0.9, [what, why], 20, gap=4)
    w = (CW - 0.4) / 2
    d.panel(sl, L, 4.85, w, 1.6, "What AI writes without the information", "Please reply by the end of November", head_color=MUTED, head_size=20)
    d.panel(sl, L + w + 0.4, 4.85, w, 1.6, "What it writes once you have told it", "Please reply by 17:00 on 11/16 (Mon)", fill=TEAL, color=WHITE, head_color=WHITE, head_size=20)

    d.prompt("Ask for a check sheet with the draft", [
        "Please draft an official letter.",
        "**[To]**　　**[What we need them to do]**",
        "**[Why now]** e.g. meeting on 11/20, replies compiled beforehand",
        "**[Basis you may cite]** use only these items; do not add any",
        "**[Current data]** with cut-off time",
        "1. Under Actions, include only what our agency has authority to require. List anything that may exceed it separately to alert me.",
        "2. State deadlines as a specific date and time.",
        "3. Mark anything needed that I have not provided as [TBD].",
        "After the draft, attach a check sheet for the officer: every figure, date, reference number and statute, and which part of my input it came from.",
    ], [
        ("State the next step", "Only then can a deadline be worked out."),
        ("List the basis", "With a list, it need not supply a plausible reference number."),
        ("Ask it to flag authority", "It may judge wrongly, but you get one more chance to stop and look."),
        ("Check sheet", "Open the source for each row. AI wrote it, so it can err."),
    ], size=16, notes="""
[Talk] The full template is in Unit 1 of the web page and can be copied. Here, explain only what each part is for.
[Question] The check sheet is also produced by AI. Can you trust it? Expected answer: it tells you where to look, but it cannot look for you.
[Activity] If time allows, ask participants to write "why now" for a letter on their desk in one sentence, about 2 minutes.""")

    d.review("The more official the minutes, the more to trace",
             ["Outreach: Move training online?", "Chair: Some could be considered. Talk next time.", "Training: We'll draft handouts by next Wednesday."],
             ["Decision: {{training goes online}}.", "Action: {{Outreach}} does handouts.", "Deadline: {{final}} by {{11/13}}."],
             ["**Idea became decision**\nThe Chair only said \"could\".", "**Wrong unit**\nTraining writes the handouts.", "**Date and task changed**\nA first draft, due 11/11."], """
[Talk] This is a volunteer training planning meeting.
[Activity] Ask three participants to read the Outreach, Chair and Training lines, then ask the room: did anyone just make a decision?
[Talk] The meeting is on 11/5 (Thu), so next Wednesday is 11/11. Spoken dates have to be converted, and then checked against a calendar.
[Question] If these minutes went out as they are, who would be affected first? Expected answer: Outreach gets chased for handouts it does not owe, and moving online is treated as settled.
[Note] This is a separate example. Do not hint at which items in the web page transcript are wrong.""", heads=("Transcript (Thu 11/5)", "Minutes produced by AI"), src="Demonstration case. Units, dates and dialogue are fictional")

    # Three questions
    sl = d.content("Ask three questions of every item", """
[Talk] The questions come in order. If you cannot find who said it, there is no need to ask the other two; delete the item.
[Exercise] Participants do "Did the meeting decide this, or did the AI think it did?" on the web page, about 8 minutes.
[Debrief] Reference judgments for the eight items:
Supported: 8 specimens and 6 positive; list to be agreed before noon on 10/22; the Health Bureau is the single voice for public statements.
Overstated: two-day suspension recorded as a decision (it was the Education Department's question, and the Chair said not to head that way for now); Taiwan CDC responsible for the graphic (the words were "You draft it first. We can help look it over."); food results released on 10/23 (the words were "The earliest we'd have results is the day after tomorrow").
Contradicts the record: meeting confirmed the boxed meals caused it (the Chair said we can't say that yet); the organizer will announce a compensation plan (it only relayed a reporter's question).
[Key point] Three common distortions: a question becomes a decision, help becomes responsibility, the earliest date becomes a firm one.
[Reminder] Tell participants before recording or transcribing, and use an agency-approved tool.""")
    qs = [("Who said it?", ["Find the person and the sentence", "Unit name matches the original words", "**No source sentence: delete it**"]),
          ("Decided or suggested?", ["Who has the authority to decide?", "Did that person clearly agree?", "**No conclusion: move to To be confirmed**"]),
          ("Which day is it due?", ["Turn spoken words into a date", "Then check it against a calendar", "**No deadline given: write \"TBD\"**"])]
    w = (CW - 0.6) / 3
    for i, (q, body) in enumerate(qs):
        x = L + i * (w + 0.3)
        s = d.box(sl, x, TOP, w, 0.85, TEAL, "question")
        d.fill_text(s.text_frame, f"{i + 1}  {q}", 19, WHITE, bold=True, anchor=MSO_ANCHOR.MIDDLE, pad=0.2, line=1.0)
        s = d.box(sl, x, TOP + 0.85, w, 2.85, PANEL, "test")
        d.fill_text(s.text_frame, body, 18, pad=0.22, gap=14)
    d.text(sl, L, 5.85, CW, 0.6, "Only items that pass all three stay under Decided", 24, bold=True)

    d.prompt("Have AI keep the original words", [
        "Please turn the transcript into minutes in four sections:",
        "**1. Decided**: items the Chair or someone with authority explicitly agreed to. For each, give \"speaker + exact words\".",
        "**2. To be confirmed**: items raised without a clear conclusion.",
        "**3. Actions**: task, responsible unit, deadline. Actual dates, with the original words.",
        "**4. Main points from each unit**",
        "\"Could be considered\" or \"talk next time\" is not a decision. Put it under To be confirmed.",
        "Do not write anything you cannot support with a quotation.",
        "Meeting date: [fill in]　Chair: [fill in]",
        "[Transcript] (remove case information first)",
    ], [
        ("A \"To be confirmed\" section", "Without it, vague remarks become decisions."),
        ("Speaker + exact words", "Checking goes from replaying audio to comparing sentences."),
        ("Give the meeting date", "Only then can it convert \"tomorrow\" or \"next Wednesday\"."),
        ("Remove case details", "Transcripts often hold names, schools and symptoms."),
    ], size=16, notes="""
[Talk] The full template is in Unit 2 of the web page. Compared with the common "please write up these minutes", it adds a place for vague remarks and requires the original words.
[Question] Could the quoted sentence also be made up? Expected answer: possibly, so search the transcript for it. This takes a few seconds.
[Extension] When an unfamiliar notetaker shows up in an online meeting, ask the host to confirm where it came from first. This appears in the module check, so do not give the answer yet.""")

    d.chart("Within 33 hours, one count had three values", ["10/19 08:00", "10/19 17:00", "10/20 17:00"], [("Cumulative symptomatic", [47, 63, 69])], [
        "**Cumulative number of people with symptoms**",
        "All three figures are correct. They differ in time.",
        "AI uses only the one you give it, and will not tell you it is out of date.",
        "Ask before you speak: {{Is this still true now? Who can confirm it?}}",
    ], """
[Talk] 10/19 08:00 to 10/20 17:00 is 33 hours. Any figure quoted in public needs its cut-off time and a statement of what it counts.
[Question] A reporter calls at nine in the morning and all you have is yesterday's 17:00 figure. What do you do? Let participants describe their approach without comment, and return to it after the exercise.
[Bridge] Information is never complete, but you still have to speak. The next slide is about how.""", stacked=False, src="Exercise data: Qingyu County joint sports games diarrhea cluster, cumulative symptomatic")

    # Four sentences
    sl = d.content("Four sentences for incomplete information", """
[Talk] Asking AI to fill in these four items is safer than asking it for "a post to reassure the public". The item you cannot fill in is what you need to go and ask about.
[Compare] "We apologize for the inconvenience" is not wrong, but a parent still does not know whether to set out this afternoon.
[Question] Which sentence is hardest to write? Most will say the second. Follow up: if you leave it out, what will readers think?
[Activity] Ask participants to use the four sentences for a sudden incident their own unit has handled, about 4 minutes. No AI needed.""", src="Demonstration case. The event and figures are fictional")
    d.text(sl, L, TOP - 0.15, CW, 0.5, "Example: a vaccine truck breaks down. The draft says only \"We apologize for the inconvenience\"", 18, MUTED)
    rows = [("What we know", "Truck failed at 14:10; 3 vaccination sites affected this afternoon", "Time and source"),
            ("What we don't yet know", "Whether vaccine temperature went out of range; checking now", "Saying it stops guessing"),
            ("What we are doing", "Backup truck dispatched; next update here at 18:00", "Set the next update"),
            ("What you can do now", "If booked this afternoon, wait for a text before leaving", "One doable action")]
    for i, (a, b, c) in enumerate(rows):
        y = TOP + 0.55 + i * 1.03
        s = d.box(sl, L, y, 3.1, 0.88, RED if i == 1 else TEAL, "frame")
        d.fill_text(s.text_frame, a, 18, WHITE, bold=True, anchor=MSO_ANCHOR.MIDDLE, pad=0.18, line=1.0)
        s = d.box(sl, L + 3.1, y, CW - 3.1, 0.88, PANEL, "example")
        d.text(sl, L + 3.35, y, 5.5, 0.88, b, 18, anchor=MSO_ANCHOR.MIDDLE, line=1.1)
        d.text(sl, L + 9.1, y, CW - 9.2, 0.88, c, 16, MUTED, anchor=MSO_ANCHOR.MIDDLE, line=1.1)

    sl = d.steps("Before release, read it as three people", [
        ("A worried parent", "Which sentence would alarm me more, or leave me not knowing what to do?"),
        ("A reporter seeking gaps", "Which sentence may clash with public information?"),
        ("A named business", "Which sentence may lack sufficient basis?"),
    ], """
[Talk] AI can play these three roles; the template is "Pre-release stress test" in Unit 4 of the web page. Require it to quote a sentence for every problem, and to say so if it finds none.
[Exercise] Participants do "After the message goes out" on the web page, about 9 minutes.
[Debrief] The stronger choice at each point:
Reporter calls: call the Health Bureau to confirm this morning's status while AI prepares the structure of the statement.
Social post: restructure into known, unknown, what we are doing and what parents can do, and replace the alcohol line. For norovirus, wash hands with soap and water.
Lab results: add a timestamped update to the original post, then publish a new post. Do not silently edit the old one.
Private message: persistent vomiting, no urine for hours and listlessness are warning signs of dehydration. Tell the parent to take the child to a doctor now and have on-duty medical staff take over.
Wrong graphic: issue a correction stating what was wrong and what is right, and notify the outlets that quoted it. Do not blame AI.
[Key point] AI suits preparing and rewriting. Confirmation, correction and judgment about people stay in your own hands.""")
    d.panel(sl, L, 5.5, CW, 1.25, "How to brief AI to play these three", "No praise, no rewriting. Quote the sentence for each problem; if there is none, say so.", size=18, head_size=20)

    d.ask("In your unit's drafts, who confirmed\nwhat when it says \"confirmed\"?", "Groups of three, five minutes. Pick a document you often issue and write one column to add to its review sheet.", """
[Facilitation] Ask for concrete documents such as letters, minutes, graphics or social posts.
[Expected answers] Figures and nouns checked against source, and by whom; who has read the original text of the basis; decisions with the exact words attached; which meeting the deadline serves.
[Follow-up] Who fills in this column? Do they have time to open the source? If the person filling it in does not look, the column is only one more signature.
[Wrap-up] Ask each group to leave one line that could go straight into a review sheet.""")

    d.closing("Practices to take with you", [
        ("Decide by paragraph", "Keep, revise, delete or verify: pick one for each"),
        ("Work back the deadline", "Count back from your next step; write date and time"),
        ("Return to the words", "Who said it, decided or suggested, which day"),
        ("Four sentences", "Know, don't yet know, doing, what you can do"),
    ], "Module check: see Module 3 on the course site. On Thursday morning, the reports and charts are yours.", """
[Wrap-up] Ask participants to finish the module check, four questions: disclosing AI use, an unknown notetaker in a meeting, checking translations, and triaging many replies.
[Reference answers] Disclose appropriately, with the officer in charge owning the content; ask the host to confirm the source and remove it if unapproved; back-translate first, then have someone with the language confirm key instructions; sort first, spot-check routine queries and read rights or distress cases one by one.
[Next] Module 4 is the data work on 10/22 (Thu), which uses the case line list built up over these days.""")
    return d.save()


if __name__ == "__main__":
    build()
