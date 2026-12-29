"""Module 2, The craft of briefing: from four elements to context engineering"""
from shared import (BOTTOM, CW, L, MUTED, PANEL, TEAL, TEXT, TOP, WHITE, Deck)


def build():
    d = Deck(2, "The craft of briefing: from four elements to context engineering", "10/20 (Tue)", lang="en")

    d.cover("Same tool: one person gets a usable draft, another gets empty talk", """
[Timing] About 60 minutes in all: 25 minutes of explanation, 25 of online exercises, 10 of discussion.
[Preparation] Ask participants to open the Module 2 page. These slides use a rescheduled training session as the demonstration, which differs from the online exercises so that no answers are given away.
[Opening] It is the morning of Tuesday 10/20, and last night it was decided that the 23 participating schools will be notified today. Before writing, spend a few minutes on how to brief work.""")

    d.ask("A capable colleague starts today.\nYou ask for a rescheduling notice.\nWhat do you say?", "Write down what you would say. One minute. Forget about AI for now.", """
[Action] Have everyone actually write it down, one minute. Then ask two or three to read it out and write the items they mention on the whiteboard.
[Expected] The new time and place, who it goes to, when it must be sent. Someone often adds "ask me if anything is unclear".
[Key point] We naturally tell a new colleague all this, yet often give AI one sentence. Next we compare the two.""")

    d.review("A one-line brief gets polite, empty text",
             ["Please write a notice about rescheduling a training session."],
             ["Dear colleagues,", "The scheduled training has been {{rescheduled for certain reasons}}. We apologize for any inconvenience.", "For details, {{please contact the organizer}}."],
             ["**Readers ask**   When? Where?", "**Why**   Nobody told it these things."], """
[Action] Show only the right side first and ask: if you received this, what would you do next?
[Expected] Phone the organizer. A notice sent to 40 people can bring 40 phone calls.
[Key point] The problem is not the writing style. Ask participants to say what information is missing, not to judge how well it is written.""", heads=("What you briefed", "What AI wrote"))

    d.table("The four elements still work, with new weights", ["Element", "Weight now", "Adjustment"], [
        ["Role", "Lower", "Mainly affects tone and does not make content correct. One sentence is enough"],
        ["Task", "Higher", "Say what to do, who will read it and what they must decide afterward"],
        ["Format", "Unchanged", "Still important. An example you approve of works better than describing the format"],
        ["Constraints", "Higher", "Explain why not; from the reason it can infer cases you did not write down"],
    ], [1.0, 0.9, 3.6], """
[Explain] Those who took the first version of this course know the four elements well. Affirm that they are a good starting point, then discuss the change in weight.
[Ask] Which one do you usually write the most about? Most say role, which is the one whose weight has fallen.
[Transition] Two things are not covered by the four: material (what it may write from) and what to do when unsure. These address exactly the problems in yesterday's press release.""",
            size=20, bottom="Add two more: which material only, and what to do when unsure")

    sl = d.content("Too little and it guesses; too much and it drifts", """
[Explain] The early focus was on finding a magic phrase. Models are now capable enough that the bottleneck is what they see, hence "context engineering".
[Additional] Research finds that as more content is added, a model's ability to use information accurately declines. This is called context rot. The link is under "Further reading" on the page.
[Ask] Have you ever thrown in a whole folder? How did it go?
[Key point] One test: without this material, would it have to guess? If not, leave it out.""")
    w = (CW - 0.6) / 3
    for i, (h, b, fill, c, hc) in enumerate([
        ("Too little", ["\"Write a rescheduling notice\"", "No date, place or audience. It stays vague or fills gaps."], PANEL, TEXT, MUTED),
        ("Just enough", ["New time and place, recipients, what they do.", "Plus an approved old notice as an example."], TEAL, WHITE, WHITE),
        ("Too much", ["Three years of letters, memos and sign-up forms.", "Versions conflict; key points are diluted."], PANEL, TEXT, MUTED),
    ]):
        d.panel(sl, L + i * (w + 0.3), TOP, w, 3.5, h, b, fill=fill, color=c, head_color=hc, size=20, head_size=26)
    d.text(sl, L, TOP + 3.9, CW, 0.8, "Aim: the least information that leaves it nothing to guess", 28, bold=True)

    d.steps("Six things to think through when you brief", [
        ("Purpose and reader", "Who will read it and what they must decide"),
        ("Material", "Which sources to use, and whether only those"),
        ("Output form", "Length, structure, columns, an example"),
        ("Boundaries and reasons", "What must not be done, and why"),
        ("When unsure", "Flag it, leave it blank or ask me first"),
        ("How you will check", "Tell it, and ask it to include what you need"),
    ], """
[Compare] Set these against the items written on the whiteboard at the start. Usually "when unsure" and "how you will check" are missing.
[Explain] Not every brief needs all six. For a short task, the first two plus "when unsure" are enough.
[Ask] Which one takes longest? Usually purpose and reader, because you first have to work out what you want.""")

    d.review("The same job, briefed clearly",
             ["Readers: 40 registrants, deciding to come",
              "Moved to 11/12 14:00, 2F; no new sign-up; absences by 11/9",
              "A title and four lines. Gaps: [TBD]"],
             ["**[Moved] Training now 11/12**", "11/12 14:00, 2F Training Room",
              "No need to register again", "If you cannot come, reply by 11/9", "Bring your own laptop: {{[TBD]}}"],
             ["**Added**   Reader, material, form, [TBD] rule.", "**Result**   Readers can act; the gap shows."], """
[Action] Ask participants to link each line on the right back to the left: which part of the brief produced it?
[Key point] "Bring your own laptop" is something the organizer forgot to say. Because it is flagged, the organizer can fill it in. Without that sentence, the AI might have decided for them.
[Reminder] AI will not write exactly the same thing each time. The demonstration content is made up; you can run a comparison live with an agency-approved tool.""", heads=("What you briefed", "What AI wrote"))

    d.compare("When you say \"don't\", give the reason", ("A ban only", ["\"Do not name the speaker.\"", "It writes: taught by **the director of infectious diseases at a certain hospital**.", "The name is indeed absent, but everyone can guess who."]),
              ("With the reason", ["\"Do not name the speaker: they have been invited but have not accepted.\"", "It writes: the speaker will be announced once confirmed.", "It also avoids the job title, biography and other things you did not mention."]), """
[Explain] A ban blocks only the wording you thought of; a reason can block the ones you did not.
[Ask] What "don't" do you most often tell AI? What is the reason? Ask participants to add it.
[Exercise] Participants now do "Remove a piece and watch it guess" on the page, about 8 minutes. Ask them to try at least three combinations: role only; material without boundaries; all six on.
[Debrief] The role-only version reads most smoothly and is the least usable. Turning off the role barely changes the content; only a greeting disappears. With material but no boundaries it writes "symptomatic" as "confirmed" and finds a cause for the numbers. Without "when unsure" it invents an officer and a phone number, and 23 schools would call that number today.""",
              bottom="A ban stops what you foresaw; a reason stops what you did not")

    d.prompt("Brief template: replace the brackets", [
        "**Purpose**: [who] will use this [document] to decide [what].",
        "**Material**: use only the content of [material name] below; add no other information.",
        "**Form**: [structure or columns], within [length]. Copy the style of the attached example, not its content.",
        "**Boundaries**: do not [something], because [reason].",
        "**When unsure**: mark anything not provided [TBD]; do not fill it in.",
        "**Check**: list the source of each [figure / date / name] at the end.",
        "First ask me about anything unclear that would change the result.",
        "[Data] (paste, after removing personal data)",
    ], [
        ("Purpose first", "Knowing the use, it decides what goes first"),
        ("Fence the material", "Keeps what it \"already knows\" out"),
        ("Reasons for bounds", "It can infer the cases you left out"),
        ("Let it ask", "Unstated assumptions surface here"),
    ], size=16, notes="""
[Facilitate] Ask participants to save this page. It matches the six-item brief sheet on the course page, written so it can be pasted directly.
[Exercise] Participants now do "Write a brief you could actually hand over" on the page, about 12 minutes: 14 report letters from schools, compiled into one table the chief needs at 15:00. Write first without the template, then compare.
[Debrief] Look at three things. One: did they say the table is for choosing three schools? Two: how is "about five or six" handled? A good approach copies the original wording and marks it to be confirmed. Three: did they separate "not mentioned" from "none"? They mean different things for dispatching staff. The comparison version also asks for letter numbers and totals, which makes checking fast.""")

    d.table("Unhappy with draft one? Four ways to respond", ["Technique", "When to use it", "You can say"], [
        ["Let it ask you first", "You cannot quite say what you want", "Before writing, ask me at most 5 questions and state your assumptions"],
        ["Give examples", "It must match your unit's usual style", "These two lead with the conclusion. Copy the style, not the content"],
        ["Targeted edits", "Mostly usable, a few places to change", "Revise paragraph 2 only; change nothing else. List the sentences you changed"],
        ["Tidy up and restart", "A long chat in which it forgets agreements", "Write a handover summary so someone new to this chat could take over"],
    ], [1.3, 1.5, 2.7], """
[Explain] What the four techniques share is being specific: point to the place, state the standard, give an example.
[Ask] Why don't "more professional" or "smoother" work? Expected: everyone reads "professional" differently, so it only swaps one vagueness for another.
[Additional] Full templates for all four are in the "Revising in rounds" unit on the page and can be copied.""")

    d.prompt("Prompts for starting and for moving on", [
        "**[Before starting: let it ask first]**",
        "I need [a one-page briefing for my supervisor explaining something].",
        "First ask me at most 5 questions, only ones that would change the content. State your assumption for each, and use it if I do not answer.",
        " ",
        "**[Moving to a new chat: ask for a handover summary]**",
        "Write a handover summary: goal and readers; decisions and reasons; rejected approaches; open questions; full latest text.",
    ], [
        ("Limit the number", "Only questions that change the content, not a string of trivia"),
        ("State assumptions", "You know what it will do with what you skip"),
        ("Record rejections", "The new chat does not repeat the dead ends"),
    ], """
[Action] Demonstrate the first one live: ask a participant for a document they need to write soon, paste the topic into an agency-approved tool and see what it asks. About 5 minutes.
[Key point] What it asks is often what we thought did not need saying.
[Reminder] The handover summary is also a chance to check. Read it for drift in its understanding of earlier agreements before taking it to the new chat.""", size=17)

    d.compare("To get criticism, give it a viewpoint first", ("Way one", ["\"Is this good?\"", "\"Anything else to improve?\"", "You will usually get praise plus a few harmless suggestions. Models tend to agree with you."]),
              ("Way two", ["\"You are a colleague who just received this change notice and has three meetings this afternoon.\"", "\"Point out three things that would make you misread the time or have to phone to ask.\""]), """
[Explain] Give it a viewpoint, a task and a number, and it has something to look for.
[Ask] Who is most likely to misread your document? Ask for specific people, such as a school nurse, a front desk volunteer or a colleague on shift.
[Reminder] The three points it raises may not all be right; the responsible officer decides what to adopt.""", bottom="Make the viewpoint specific: who they are and what keeps them busy")

    d.numbers("Still unhappy after four or five rounds? Stop", [("4-5", "rounds and still unhappy: the brief is usually missing key information"), ("3 min", "something you could write yourself in this time"), ("10 min", "spent discussing that same thing with it")],
              "Check which of the six items is missing. If none is, write it yourself.", """
[Explain] The numbers are rules of thumb, not research results; participants should adjust them to their own work.
[Ask] Has there been a time when you went back and forth with AI for ages and ended up rewriting it yourself? Which piece of information was missing?
[Key point] Knowing when not to use it is also part of knowing how to brief.""", hot=0)

    d.ask("Your next routine document:\nwhat do you usually leave out\nwhen you brief it?", "Pairs, five minutes. Write the six items with the template and read them to your partner, who says what they would still have to guess.", """
[Facilitate] Ask participants to choose routine work such as a weekly report, a meeting notice or a reply letter. Use made-up content; do not paste real cases.
[Action] The partner plays a colleague on their first day who may only ask questions and may not add what they know themselves.
[Expected] What is most often missing is what the reader must decide afterward, and how you intend to check the result.
[Wrap up] Invite one or two pairs to say what their partner asked.""")

    d.closing("What to take away today", [
        ("Say who will read it", "What they must decide matters more than a role"),
        ("Give material and bounds", "Use only this material; mark gaps [TBD]"),
        ("Give reasons with bans", "So it can infer the cases you did not write"),
        ("Plan your check first", "Ask it to list what you need to verify"),
    ], "Exercises and module check: Module 2 on the course site. At 17:00 a draft letter will await you.", """
[Wrap up] The skill of briefing does not depend on which model you use. When tools are replaced, this is what you take with you.
[Module check debrief] Key points of the four questions: feedback should name the place and the standard; convey style with two or three selected examples; when a chat gets long, summarize and start again; give reasoning models goals, constraints and priorities without prescribing every step.
[Next] After the module check, go on to Module 3, on official documents, meeting minutes and reply letters.""")
    return d.save()


if __name__ == "__main__":
    build()
