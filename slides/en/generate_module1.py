"""Module 1, Understanding generative AI: capabilities, errors and limits"""
from shared import Deck


def build():
    d = Deck(1, "Understanding generative AI: capabilities, errors and limits", "10/19 (Mon) afternoon", lang="en")

    d.cover("Where can a draft that reads smoothly go wrong?", """
[Timing] About 50 minutes in all: 20 minutes of explanation, 20 of online exercises, 10 of discussion.
[Preparation] Ask participants to open the Module 1 page. These slides are for explanation and discussion; the press release and interview record exercises are on the page.
[Opening] Set the scene directly: it is the afternoon of Monday 10/19, the outbreak list shows 63 symptomatic people, and there are no specimen results yet. Each participant is about to receive a press release written by AI.""")

    d.ask("The press release goes out at 17:30.\nAI drafted it. Look it over and send.", "It is now 17:20. What do you look at when you \"look it over\"?", """
[Ask] Have two or three participants describe the order in which they usually look over a document.
[Common answers] Whether it reads well, typos, format. Do not correct them yet; write the answers on the whiteboard and compare them at the page "check what can hurt first".
[Key point] AI drafts almost never fail on fluency, typos or format, so our usual way of looking misses exactly their problems.""")

    d.table("First update your picture of it", ["Said in 2023", "Where it stands now", "What it means for you"], [
        ["It knows nothing recent", "Most mainstream tools search the web themselves", "Confirm whether it searched this time, and whose pages it found"],
        ["It cannot do arithmetic", "It can write and run code; estimating from numbers still fails", "Ask for the code and you can check"],
        ["It only handles text", "It reads photos, scans and audio, and can generate them", "A photo or a voice no longer proves identity"],
        ["Only a few pages at a time", "You can put in hundreds of pages", "More content, more chance of missed details"],
        ["It answers but does not act", "Agents can edit files, fill in forms and send mail", "An error becomes a thing done wrong, not just wrong text"],
    ], [1.2, 1.7, 1.7], """
[Explain] No need to read every row. Ask which row differs most from participants' picture, and start there.
[Additional] Newer models do make fewer errors, but not zero, and the errors look more real.
[Transition] The last row is the subject of Module 5; touch on it only briefly here.""")

    d.chart("It picks the next word, not a looked-up fact", ["24 to 48 hours", "12 to 48 hours", "10 to 50 hours", "1 to 3 days", "3 to 7 days"], [("Probability (%)", [48, 33, 11, 7, 1])], [
        "Question: **the incubation period of norovirus?**",
        "It writes piece by piece, picking a likely next one.",
        "Agencies' documents use the first four, so answers vary.",
        "The last one is {{wrong}}. Unlikely, but not impossible.",
    ], """
[Explain] These probabilities are illustrative for teaching, not measurements of any product.
[Action] You can switch to the exercise "It is not looking things up. It is choosing the next word" on the page, adjust the randomness (this slide shows randomness 1.0) and have it answer 20 times.
[Key point] You need to specify which source to use for it to say the same thing every time.""", kind="bar", stacked=False, src="Probabilities are illustrative (randomness 1.0), not measurements of any product")

    d.compare("Why doesn't it say \"I don't know\"?", ("Models are scored much like an exam", ["Correct guess: scores", "Wrong guess: zero", "\"I don't know\": zero", "So when unsure it still gives an answer, in the same tone as when it is right."]),
              ("What you can do", ["Tell it plainly: **where the material does not say, write \"not stated in source\"**", "The more obscure and precise a detail, the more suspect: article and document numbers, dates, pages, phones", "Ask it to mark the source location after every figure"]), """
[Explain] This draws on research OpenAI published in September 2025: common training and evaluation methods reward guessing.
[Analogy] Everyone has sat a multiple-choice exam. With no penalty for wrong answers, nobody leaves a blank.
[Transition] "Allow it to say it does not know" is practiced in Module 2.""", src="Reference: OpenAI, Why language models hallucinate (September 2025)")

    d.numbers("This has happened", [("237", "pages in Deloitte Australia's report to the government"), ("440k", "Australian dollars; part refunded, agreed October 2025"), ("3", "checks passed: team, internal review, agency acceptance")],
              "A university researcher found it, not the agency.", """
[Explain] The report cited academic literature that did not exist and a fabricated quote from a judge. It passed a professional team, internal review and agency acceptance without being stopped.
[Ask] If this were the final report of one of our outsourced projects, who would notice, and at which stage?
[Key point] The problem is not that AI was used. Nobody was responsible for verifying item by item. Verification needs a named person.""", src="Reference: October 2025 news reports and the corrected report; links under Resources on the course site")

    d.review("Check: which line of the source says this?",
             ["Health talk held on 9/12", "120 signed up, 86 attended", "Satisfaction survey not yet returned"],
             ["The talk was held on September 12,", "{{with 120 participants}}.", "{{The response was enthusiastic and satisfaction was high}}."],
             ["**Overstated**   Signing up is not attending. AI picked the figure that looked better.", "**No source**   The survey is not back. This is the sentence outcome reports use most."], """
[Action] Show only the two columns first, give participants 30 seconds to find the problems, then discuss the notes.
[Explain] The second problem is the typical one: the sentence is reasonable in itself but has no basis at all.
[Transition] The press release in the online exercise has several problems, of more than these two types. The system does not tell participants how many, and please do not say either.""", heads=("Material from the case officer", "Outcome report written by AI"))

    d.steps("With only ten minutes, check what can hurt first", [
        ("Names and blame", "Who is the source, who is responsible. Get it wrong and someone comes knocking"),
        ("Public instructions", "How to disinfect, days of isolation, when to seek care"),
        ("Figures and units", "Numerator, denominator, cutoff time, and what is being counted"),
        ("Basis", "Articles, document numbers, literature. Seen in the original system, or it does not count"),
        ("Tone and typos", "Leave these to last. AI rarely errs here"),
    ], """
[Compare] Go back to the "look it over" order written on the whiteboard at the start; it is probably the reverse of this page.
[Exercise] Participants now do "This press release goes out in ten minutes" on the page, about 8 minutes.
[Debrief] Afterwards, ask which sentences participants missed. There are six in the reference answer: symptomatic written as confirmed; attack rate with numerator and denominator reversed (63 ÷ 812 is about 7.8%); laboratory confirmation written although results are not back; an exposure under investigation written as the source of infection; advice to disinfect with alcohol (works poorly against norovirus); and an invented WHO guideline. The word "hits" in the headline is not scored and can be discussed separately.""")

    d.numbers("Without the name, still recognizable", [("63", "symptomatic people"), ("8", "add \"a teacher at a junior high school\""), ("1", "then add \"led a team to the championship last week\"")],
              "Personal data is not one field but a combination. Count how many people still fit all the clues together.", """
[Explain] The head counts are rough estimates to show the trend, not a formal risk assessment method.
[Ask] In your interview records, apart from name, national ID number and phone, which fields would let a colleague of the person recognize them?
[Transition] The de-identification exercise on the page asks for two things at once: nobody can tell who it is, and the record is still usable.""")

    d.table("Know the limits before you send", ["Basis", "What concerns you"], [
        ["Executive Yuan reference guidelines on generative AI (2023)", "The responsible officer writes classified documents personally, with no generative AI; do not provide confidential or personal information; the officer makes the final judgment"],
        ["Artificial Intelligence Basic Act (promulgated and in force 2026/1/14)", "Seven principles, including human autonomy, privacy protection, transparency and explainability, and accountability; government use requires risk assessment"],
        ["Personal Data Protection Act, Article 6", "Medical records, treatment and health examinations are special categories; in principle not collected, processed or used, and exceptions must meet statutory conditions"],
        ["AI Risk Classification Framework (Ministry of Digital Affairs, 2026/7)", "Manage risk in four steps: inventory use contexts, identify, assess and respond"],
    ], [1.3, 2.4], """
[Explain] Do not turn this into a law class. Participants need to remember one thing: almost everything handled in disease control is special-category personal data.
[Reminder] This page is a summary, checked in December 2026. The legal texts and agency rules govern. Confirm there have been no amendments before teaching.
[Ask] Which tools does the agency currently approve? Have the list ready before class.""", src="Summary of key points, checked December 2026; legal texts and agency rules govern", size=17)

    d.steps("Three questions before you give it to AI", [
        ("Does the task need this field?", "If not, remove it; no need to debate how sensitive it is"),
        ("Would a colleague of theirs recognize them?", "If so, it is still personal data"),
        ("May this tool receive data at this level?", "If you do not know the answer, the answer is no"),
    ], """
[Exercise] Participants do "How much must go, without making it useless?" on the page, about 8 minutes.
[Debrief] Have participants compare how they handled it. Remove too much and AI cannot summarize the exposure history; remove too little and the person can be recognized. There is no single answer, but each choice needs a reason.
[Reminder] If the wrong data goes in by mistake, report first, then act. Keep the time, tool name and content; do not delete the chat yourself.""")

    d.ask("Which of your documents could you\ncheck this way tomorrow?", "Pairs, three minutes. Name the document and the sentence you would check first.", """
[Facilitate] Ask for specific documents, such as a weekly report, a press release or a reply to a member of the public; "official documents" is too broad.
[Wrap up] Invite one or two pairs to share. Follow up: where is the source for that sentence, and how long would it take to open it?""")

    d.closing("What to take away today", [
        ("Trace every sentence", "Ask which line of the source it comes from, not whether it reads well"),
        ("Check what can hurt first", "Blame, instructions, figures, basis, and wording last"),
        ("Judge the combination", "How many people still fit all the clues together"),
        ("Report mistakes first", "Keep the records so the agency can assess the impact"),
    ], "Exercises and module check: Module 1 on the course site. Tomorrow, 23 schools await your notice.", """
[Wrap up] Remind participants that someone will phone in a later module about sentences missed in the press release exercise.
[Next] After the module check, go on to Module 2, on how to brief work clearly.""")
    return d.save()


if __name__ == "__main__":
    build()
