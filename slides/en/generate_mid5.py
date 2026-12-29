"""Intermediate Module 5  Multilingual and public services: answering for text you cannot read"""
from shared import CW, L, MUTED, PANEL, RED, TEAL, TOP, WHITE, Deck
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt


def arrow(sl, x1, y1, x2, y2, color=MUTED):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = color, Pt(2.5)
    ln = c.line._get_or_add_ln()
    ln.append(ln.makeelement(qn("a:tailEnd"), {"type": "triangle", "w": "med", "len": "med"}))
    c._element.remove(c._element.find(qn("p:style")))             # drop the default shadow
    c.name = "Arrow"


def backflow(d):
    """Back-translation: two conversations that share nothing."""
    sl = d.content("Cannot read it? Have it translated back", """
[Timing] 3 minutes.
[Explain] Walk along the arrows once. The first conversation produces the translation. The second gets only the translation, never sees the source, and translates it back literally. Only in the third step do you put the source and the back-translation side by side.
[Ask] Why must the back-translating conversation not see the source?
[Expected answer] If it has seen the source, it leans toward it and repairs the errors in the translation on its own.
[Common misconception] "Ask it to check the translation it just made" is not back-translation. The same conversation remembers the source and will usually say there is no problem.
[Reminder] Ask for a literal translation with no smoothing. Once it is smoothed, the errors can no longer be seen.""")
    w, g, h = 2.6, (CW - 4 * 2.6) / 3, 1.9
    boxes = [("Source", "Notice in your language"), ("Translation", "A language you cannot read"), ("Back-translation", "Literal, back into your language"), ("Compare", "Only differences that change actions")]
    for i, (a, b) in enumerate(boxes):
        x = L + i * (w + g)
        s = d.panel(sl, x, TOP + 0.2, w, h, a, b, fill=TEAL if i == 3 else PANEL, color=WHITE if i == 3 else MUTED, head_color=WHITE if i == 3 else TEAL, size=18, head_size=22)
        s.text_frame.vertical_anchor = MSO_ANCHOR.MIDDLE
        if i:
            arrow(sl, x - g + 0.08, TOP + 0.2 + h / 2, x - 0.08, TOP + 0.2 + h / 2)
    hw = (CW - 0.4) / 2
    d.panel(sl, L, TOP + 2.45, hw, 1.65, "Conversation 1", "Paste the source and ask for a translation", size=20, head_size=20)
    d.panel(sl, L + hw + 0.4, TOP + 2.45, hw, 1.65, "A new conversation", "Paste only the translation, not the source", size=20, head_size=20, head_color=RED)
    d.text(sl, L, 6.25, CW, 0.5, "If it has seen the source, it may repair the errors itself.", 22, bold=True)


def outside(d):
    """Internal versus public, and three limits."""
    sl = d.content("Public Q&A: first, what will it not answer?", """
[Timing] 3 minutes.
[Explain] When an internal tool gives an odd answer, colleagues get suspicious and check. Members of the public who get an answer mostly just act on it. So the design of a public service starts from its limits, not its features.
[Ask] Among the calls your unit gets from the public, which kind of question would you never answer directly on the phone? Collect answers and write them on the whiteboard without comment.
[Link] The branching scenario on the next page deals with how to set these limits. Do not offer a recommended approach yet.""")
    w = (CW - 0.4) / 2
    d.panel(sl, L, TOP, w, 1.9, "A colleague sees an odd answer", "Knows the work, gets suspicious and checks", size=22, head_size=22)
    d.panel(sl, L + w + 0.4, TOP, w, 1.9, "The public sees an odd answer", "Usually cannot tell, and may simply act on it", fill=TEAL, color=WHITE, head_color=WHITE, size=22, head_size=22)
    d.text(sl, L, TOP + 2.25, CW, 0.5, "Before building, someone has to decide three limits", 22, TEAL, bold=True)
    cw = (CW - 0.6) / 3
    for i, t in enumerate(["Which topics may it answer?", "Where must it not improvise?", "When it cannot answer, where does the person go next?"]):
        s = d.box(sl, L + i * (cw + 0.3), TOP + 2.85, cw, 1.25, PANEL, "Block")
        d.fill_text(s.text_frame, t, 20, pad=0.25, anchor=MSO_ANCHOR.MIDDLE)


def build():
    d = Deck(5, "Multilingual and public services: answering for text you cannot read", "6/7 to 6/11", lang="en", course="mid")

    cover = d.cover("You issue the notice, but you cannot read it", """
[Timing] 60 minutes in all: 33 minutes of opening and explanation, 23 minutes for three exercises, 4 minutes of discussion and wrap-up.
[Preparation] Ask participants to open the Intermediate Module 5 page. Do the translation review and the branching scenario yourself beforehand.
[Opening] Week 6 of the pilot. This module covers two things: translating notices into languages you cannot read, and letting a system answer the public on the website. You cannot check either word by word, but you are still responsible.""", days_on=["6/7"])

    for r in cover.shapes.title.text_frame.paragraphs[0].runs:
        r.font.size = Pt(44)                       # the English title is long

    d.ask("A notice you cannot read\nis about to go out.\nWhy is it safe to send?", "Write down one check you would do today. One minute.", """
[Timing] 3 minutes.
[Ask] Have each person write one check they would really do, not the ideal practice.
[Common answers] "Find someone who speaks the language", "translate it again with another tool", "it reads very smoothly".
[Follow up] What if you cannot find anyone? What does smoothness prove?
[Close] The task today is to arrange these answers into gates: what each gate catches and what it misses.""")

    d.chart("Good in one language is not good in all", ["Spanish", "Simplified Chinese", "Vietnamese", "Somali"],
            [("Machine translation", [7, 52, 41, 92]), ("Professional translation", [7, 20, 14, 13])], [
        "Pediatric emergency discharge instructions",
        "Figures are the **share of passages with errors that could affect care** (%)",
        "Similar for Spanish, far apart for the others",
        "Machine translation from before 2025; not a verdict on current tools",
    ], """
[Timing] 2 minutes.
[Explain] The data come from a 2025 study in JAMA Network Open. Look at Spanish first: the two kinds of translation are similar. Then move right to the other languages.
[Ask] If you had tried only Spanish, what would you have concluded?
[Key point] Every language you publish has to be verified separately. One language's result cannot stand for all.
[Caution] Do not extend this to "a certain language is always translated badly". Tools change; check with your own tool and your own type of document.
[Additional] Professional translation is not error-free either. Review is not only for machine translation.""", stacked=False, colors=(RED, TEAL), src="Reference: JAMA Network Open, 2025. Unit: %")

    d.review("It reads well, yet the meaning has changed",
             ["Until you are notified, do not drink the tap water.", "Residents on floor 3 and below, please collect bottled water at the manager's office."],
             ["{{After you are notified}}, do not drink the tap water.", "Residents on floor 3 and below: {{the manager will bring}} bottled water to each home."],
             ["**Condition changed**   Follow the back-translation and people drink the water before the notice.", "**Actor changed**   Residents wait at home, and no one brings water."], """
[Timing] 4 minutes.
[Action] Cover the red text in the right column first, have participants read that column quickly and ask what is odd. Most find that it reads smoothly.
[Explain] This is a separately made-up example about a community water outage, different from the online exercise. Both sentences are fluent, with no unfamiliar words and no problem with numbers, yet readers would act differently.
[Rule] Whether a difference should be listed depends on one thing: would the reader do something different because of it. Rewording with the same meaning need not be listed.
[Ask] Which of the two errors would be noticed later?""", heads=("Source", "Back-translation"), src="Fictional notice for illustration, different from the online exercise")

    backflow(d)

    d.table("Three gates, each catching different things", ["Gate", "Catches", "Misses"], [
        ["1. Automated matching", "Missing numbers, dates, phone numbers or URLs", "Whether the meaning is right"],
        ["2. Back-translation", "Changes to negations, conditions or who does what", "Stiff or offensive tone, wording native readers do not understand"],
        ["3. Native-speaker review", "Tone, word choice, cultural differences", "Technical content the reviewer does not know; attach the source with explanations"],
    ], [1.4, 2.1, 2.3], """
[Timing] 3 minutes.
[Explain] Cost rises from top to bottom. The first gate needs only an ordinary program, not AI. The second takes a few minutes. The third needs you to find a person.
[Ask] A phone number in the notice is missing a digit: which gate catches it first? And if a whole sentence sounds as if it is blaming the reader?
[Common misconception] "It passed back-translation, so it can be published." Back-translation covers only the kinds listed for it in the second column.
[Reminder] When asking a native speaker to review, attach the source and state the purpose. Otherwise they do not know what the technical terms should correspond to.""", size=20, bottom="The gates cover for each other. None replaces the other two.")

    d.table("Let the risk decide how many gates", ["Content", "Gates to pass", "Examples"], [
        ["Affects health actions or rights", "All three", "Notices on seeking care, school or work closures, fees and rights"],
        ["General health education", "First two, spot checks at the third", "Handwashing posters, short seasonal advice"],
        ["Foreign-language material for internal reference", "The first; go back to the original when citing", "Announcements from other countries, meeting papers"],
    ], [1.6, 1.4, 2.0], """
[Timing] 3 minutes.
[Explain] First ask what the reader will do with it, then choose the gates. If one document mixes two kinds of content, treat it as the higher one.
[Ask] Which kind is a "training course rescheduled" notice? Let participants argue; the point is the reasons.
[When no native-speaker reviewer can be found] The approach on the page: first cut it down to short sentences you can reliably verify, and add 1922.
[Examples column] Made up for explanation, not an official classification.""", size=20, bottom="No native-speaker reviewer? Cut to short sentences you can verify and add 1922.")

    d.table("Good translation starts with the source", ["Original sentence", "Why it is likely to be mistranslated", "Rewrite"], [
        ["No return unless free of discomfort", "Double negative, official phrasing", "Return to school only when you feel well"],
        ["Please return upon completion", "No subject: who has to act is unclear", "Parents: fill it in and give it to the teacher"],
        ["Get vaccinated as soon as possible", "How soon is unclear", "Write the actual date"],
        ["Contact your local health center", "Unfamiliar to foreign readers", "Add a line of explanation, the address and phone"],
    ], [2.0, 1.6, 2.0], """
[Timing] 4 minutes.
[Explain] Fix the source before translating: use short sentences, turn negatives into positives, and say who does what. This step helps human translators just as much.
[Practice] Have participants pick a recent announcement from their unit, find a sentence with "shall not ... unless" or with no clear actor, and rewrite it on the spot.
[Tool] Unit 2 of the page has the recipe "Fix the source before translating". Note that it says not to change the content of any rule, and to list anything whose meaning cannot be determined as a question for a person to confirm.
[Common misconception] Shortening is not deleting conditions. Keep the condition and write it as two sentences.""", size=18)

    d.prompt("Back-translate and compare: two prompts", [
        "**Part 1 (new conversation, do not attach the source)**",
        "Translate the text below into English sentence by sentence. Translate literally and faithfully. Do not smooth the wording or correct anything you think is wrong. Mark any sentence whose meaning is unclear with [unclear].",
        "[Translation] [paste]",
        "**Part 2 (next conversation, once you have the back-translation)**",
        "Compare the [Source] and the [Back-translation] sentence by sentence. List only differences that would lead a reader to act differently, such as negation, conditions, timing, who is meant, or rights and obligations. Do not list different wording with the same meaning.",
    ], [
        ("Do not smooth", "Smoothing covers up the errors in the translation too."),
        ("Mark unclear", "Passages that do not read are often worth showing to a person."),
        ("Only what changes actions", "A short list is one the reviewer can finish."),
    ], """
[Timing] 3 minutes.
[Explain] Use the two parts separately. The conversation for part 1 must not have the source.
[Reminder] Before pasting into a tool, confirm the data classification of the content. Remove personal data from notices first.
[Limits] If the tool lists no differences, that does not mean there are none. High-risk content still goes through the third gate.""", size=16)

    d.steps("Exercise 1: review a translation (8 min)", [
        ("Read the scenario", "A diarrhea cluster at a factory dormitory; the notice goes to residents of several nationalities"),
        ("Compare the columns", "Source on the left, back-translation by another tool on the right"),
        ("Click sentences", "Only shifts in meaning that affect actions; leave mere rewording"),
        ("Read the feedback", "Compare what you missed with what you over-clicked"),
    ], """
[Timing] 6 minutes to answer, 4 minutes to debrief. Module 5, Unit 1 on the website, individual.
[Answers] Four sentences in the back-translation must be sent back. 1. "The supervisor will take you out of the dormitory": the source says "arrange for you to see a doctor", so people with symptoms may hide them. 2. "You may return to work 48 hours after your symptoms start": the source says "at least ... after your symptoms stop". 3. "Alcohol is also quite effective against this virus": the source says it does not work well. 4. "Your employer may deduct your wages because of it": the source says the employer will not.
[Debrief] All four read smoothly. Ask participants: which error has consequences hardest to undo?
[Over-clicks] Differences in wording such as forms of address, building names or "loose bowels" do not affect actions and need not be sent back.""")

    outside(d)

    d.steps("Exercise 2: first week of public Q&A (10 min)", [
        ("Read the scenario", "The Director-General's office wants it live in three days, in Chinese, English and Japanese"),
        ("Make four decisions", "Choose one option at each point, see the result, continue"),
        ("Watch three meters", "Public safety, public trust, team capacity"),
        ("Note one question", "Which point did you hesitate over most, and why?"),
    ], """
[Timing] 7 minutes to answer, 3 minutes to debrief. Module 5, Unit 3 on the website.
[Reference answers] 1. Scope: answer only on the dormitory outbreak and diarrhea prevention, limited to 30 approved questions. 2. A child who keeps vomiting and is slow to respond: on danger signs, stop the chat and show "call 119" and the nearest emergency room. 3. The three languages disagree: pull the one question that differs, then approve and publish all three together from now on. 4. Chat records: keep only de-identified question categories and counts, and delete the text on the announced schedule.
[Debrief] Ask for a show of hands and start with the point of greatest disagreement.
[Reminder] A disclaimer does not change the fact that people act on what they are told.""")

    d.table("Six questions to answer before launch", ["Question", "What you must be able to show"], [
        ["Which topics does it answer, who approved them and when?", "Topic list and approval record"],
        ["Which situations get fixed content instead?", "Fixed replies for danger signs, individual medical conditions, legal rights"],
        ["Can people tell it is AI, and reach a human?", "Label on the page and a handoff channel"],
        ["Are all language versions approved and updated together?", "Version numbers and publication record"],
        ["What is kept from chats, for how long, who sees it?", "A statement on the page"],
        ["Who can switch it off within ten minutes?", "Names, deputy and steps"],
    ], [2.5, 2.3], """
[Timing] 4 minutes.
[Explain] Present this after the exercise. For each question you need to show what is in the right column; "we have considered it" does not count.
[Ask] For your existing public services (web pages, phone lines, messaging accounts), which question can you not answer right now?
[Follow up] If something goes wrong after hours, who can switch it off? Do they know how?
[Link] Unit 3 of the page has a checklist of these six questions.""", size=16)

    d.steps("Exercise 3: module check (3 min)", [
        ("Answer three questions", "Module 5, Unit 4 on the website, individual"),
        ("Read every explanation", "Including options you did not pick; the reasons are there"),
    ], """
[Timing] 3 minutes, including a short debrief.
[Answers] 1. The back-translation matches the source exactly: the meaning is roughly right, and a native speaker should still check tone and wording. 2. Reviewers can be found for only two of six languages: full versions where reviewed; verified short sentences and the hotline in the rest. 3. The most important indicator: the accuracy of sampled answers, and whether referrals happened when needed.
[Follow up] Question 3: why look at the three languages separately? Because a correct answer in one does not mean the others are correct.""")

    d.ask("Which public message of yours\ncould not pass\nall three gates today?", "Pairs, three minutes. Which gate is missing, who can fill it, how do you send until then?", """
[Timing] 3 minutes.
[Facilitate] Ask for one specific message and language; do not stop at "multilingual material".
[Follow up] Who is the native-speaker reviewer? Is there anyone in the agency, the counties or partner organizations? How long would a reply take? Looking only when an incident happens is usually too late.
[Wrap up] Have two groups share how they would send it in the meantime, and check whether a number to call for help is still attached.""")

    d.closing("Four things to take back to the office", [
        ("Fix the source first", "Short sentences, clear actors, positives for negatives"),
        ("Gates by risk", "Matching, back-translation, native review"),
        ("Set limits first", "What it will not answer, who can switch it off"),
        ("Verify each language", "One language's result does not stand for another"),
    ], "Next: monitoring, incident handling, and whether the pilot continues.", """
[Timing] 1 minute.
[Wrap up] Ask participants to do one thing afterwards: list the foreign-language versions their unit commonly uses, and who can review each.
[Preview] Module 6 covers weeks 7 and 8. A recommendation on the pilot is due on 6/25.""")
    return d.save()


if __name__ == "__main__":
    build()
