"""Advanced Module 6, Agency-wide governance and decisions: put limited attention in the right place"""
from shared import CW, L, MUTED, PANEL, RED, TEAL, TEXT, TOP, WHITE, Deck
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Inches, Pt


def arrow(sl, x1, y1, x2, y2, color=MUTED):
    c = sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
    c.line.color.theme_color, c.line.width = color, Pt(2.5)
    ln = c.line._get_or_add_ln()
    ln.append(ln.makeelement(qn("a:tailEnd"), {"type": "triangle", "w": "med", "len": "med"}))
    c._element.remove(c._element.find(qn("p:style")))
    c.name = "Arrow"


def block(d, sl, x, y, w, h, lines, fill=PANEL, color=TEXT, size=20, align=PP_ALIGN.CENTER):
    s = d.box(sl, x, y, w, h, fill, "Block")
    d.fill_text(s.text_frame, lines, size, color, pad=0.14, gap=8, align=align, anchor=MSO_ANCHOR.MIDDLE)
    return s


def depths(d):
    """Three depths of review."""
    sl = d.content("Vary review depth to fit the staff time", """
[Time] 3 minutes.
[Explain] Different depths mean different work and different person-days. The figures are those set in the web exercise. A system can also be stopped.
[Ask] How many person-days would a full review of all ten systems take?
[Expected answer] 100 person-days, while the exercise has only 50.
[Common misconception] Registering everything is fairer. Registration only records that a system exists; no one has looked at how it fails.""")
    rows = [("Register only", 1, "Record purpose, users and types of data", PANEL), ("Light review", 3, "Read documents and how it is used; set rules of use", PANEL), ("Full review", 10, "Test it, including shutdown, fallback, bias and hard questions", TEAL)]
    for i, (a, n, b, fill) in enumerate(rows):
        y = TOP + i * 1.45
        d.text(sl, L, y + 0.1, 2.4, 0.5, a, 26, bold=True)
        d.box(sl, L + 2.6, y + 0.08, 0.42 * n, 0.6, TEAL, "Bar")
        d.text(sl, L + 2.75 + 0.42 * n, y + 0.14, 2.6, 0.45, f"{n} person-day{'s' if n > 1 else ''}", 22, TEAL, bold=True)
        d.text(sl, L + 2.6, y + 0.8, CW - 2.6, 0.45, b, 20, MUTED)


def fields(d):
    """The nine fields of the system card."""
    sl = d.content("A one-page system card answers nine questions", """
[Time] 3 minutes.
[Explain] The first three say what it is and whom it can reach; the middle three say how far it can go and how to stop it; the last three say who looks after it from now on.
[Ask] For a system you are using now, which field can you not fill in?
[Common misconception] The vendor supplies the card. The vendor knows how the system is built, but only the agency knows whom an error affects and who deputizes.""")
    w, g = (CW - 0.6) / 3, 0.3
    cols = [("What it is", ["System and purpose", "Who is affected when wrong", "Which capabilities it has"]),
            ("How far, and how to stop", ["Highest level of autonomy", "How to stop it", "Automatic step-down conditions"]),
            ("Who looks after it", ["Fallback during an outage", "When models are updated", "Owner and deputy"])]
    for i, (head, items) in enumerate(cols):
        x = L + i * (w + g)
        block(d, sl, x, TOP, w, 0.7, [f"**{head}**"], TEAL, WHITE, 20)
        for j, t in enumerate(items):
            block(d, sl, x, TOP + 0.9 + j * 1.0, w, 0.82, [t], PANEL, TEXT, 18)
    d.text(sl, L, TOP + 4.1, CW, 0.5, "Put it in the review documents, or post it at the duty desk.", 20)


def twelve_weeks(d):
    """What each module leaves behind."""
    sl = d.content("After twelve weeks: the documents you hold", """
[Time] 3 minutes.
[Explain] One sentence each, left to right. When the Deputy Director-General asks whether it can go into service, the answer should point to these documents.
[Ask] Which of these does your unit already have? Which has never been done?
[Key point] Models and vendors will change later; these documents carry over.""")
    items = [("Module 1", "Architecture\nand authority\ntables"), ("Module 2", "Tool notes\nand memory\nlist"), ("Module 3", "Test data\nfor the\ncode"), ("Module 4", "Test\nquestions,\nred team\nrecords"), ("Module 5", "Response\ncard, alert\nsettings"), ("Module 6", "Inventory\nand system\ncard")]
    g = 0.14
    w = (CW - 5 * g) / 6
    for i, (a, b) in enumerate(items):
        x = L + i * (w + g)
        block(d, sl, x, TOP + 0.7, w, 2.3, [f"**{a}**", b.replace("\n", " ")], TEAL if i == 5 else PANEL, WHITE if i == 5 else TEXT, 18)
    arrow(sl, L, TOP + 3.2, L + CW, TOP + 3.2)
    d.text(sl, L, TOP + 3.35, 3, 0.4, "9/6", 18, MUTED)
    d.text(sl, L + CW - 4, TOP + 3.35, 4, 0.4, "11/26 go-live review", 18, RED, bold=True, align=PP_ALIGN.RIGHT)
    d.text(sl, L, TOP + 0.05, CW, 0.5, "Before advising on go-live, take stock of the evidence in hand", 22)


def build():
    d = Deck(6, "Agency-wide governance and decisions: put limited attention in the right place", "11/15 to 11/26", lang="en", course="adv")

    sl = d.cover("Ten systems, and staff to review only a few", """
[Timing] 60 minutes in all: 22 of opening and explanation, 30 of exercises, 8 of discussion and wrap-up. Participants take the final assessment after class.
[Preparation] Ask participants to open the Advanced Module 6 page. Work through the review allocation, contract review and final exercise yourself once beforehand.
[Opening] Weeks 11 to 12. Besides Signal Desk, other AI is in use across the agency. On November 26 you must say whether Signal Desk can go into service.""", days_on=["11/15"])
    for para in sl.shapes.title.text_frame.paragraphs:
        for r in para.runs:
            r.font.size = Pt(34)

    d.ask("How many AI systems are in use\nin the agency now?\nWhere would you look it up?", "Write down a number and one place where it can be checked. One minute.", """
[Time] 2 minutes.
[Ask] Collect answers first, without comment.
[Common answers] The IT unit's list, procurement records, don't know.
[Follow-up] Are personal accounts, browser extensions and features bundled into software on that list?""")

    d.compare("The point of an inventory is to make use visible",
              ("Easy to miss", ["Tools signed in with personal accounts", "Browser extensions people installed", "AI features added to existing software"]),
              ("What makes people willing to report", ["Say first what the inventory is for", "Thank people when they report", "When acting, ask what they were trying to solve"]), """
[Time] 3 minutes.
[Explain] Unit 1 of the web page: in the first inventory, the divisions reported ten items, three of which the IT unit had not known about. Thank the colleagues who wrote them down first, or no one will next time.
[Ask] If reporting is met with an immediate order to stop, what happens at the next inventory?""", bottom="The first list returned usually holds more than the IT unit knew.")

    d.table("What the inventory asks", ["Column", "What to write"], [
        ["Name and purpose", "Which task it does"],
        ["Who uses it, and who is affected", "The two are often not the same people"],
        ["Rights, health or subsidies", "Whether it affects any individual"],
        ["Types of data and accounts", "Any personal data; agency or personal account"],
        ["Route to object", "Whether an affected person can find out and object"],
        ["Suggested depth of review", "With one reason; if information is missing, \"to be asked\""],
    ], [1.5, 3.0], """
[Time] 3 minutes.
[Explain] The columns come from the "AI use inventory" template in Unit 2 of the web page. Depth depends on where it is used and whom it affects, and is not raised just because newer technology is used.
[Ask] When "who uses it" and "who is affected" differ, who will notice an error?""", size=18)

    depths(d)

    d.table("Example: three reports, three depths of review", ["Reported use", "Who is affected", "When wrong", "Suggested"], [
        ["First draft of the wastewater sampling roster, revised by the officer before release", "Sampling staff", "Visible, and fixed on the spot", "Register only"],
        ["Classifying problem reports from quarantine hotels to set handling order", "Guests and hotels", "Possibly handled late; guests do not know why", "Light review"],
        ["Suggesting home isolation days from traveler data", "The traveler", "Affects movement and work; the basis may be unknown to them", "Full review"],
    ], [2.6, 1.1, 2.0, 1.0], """
[Time] 3 minutes.
[Explain] A separate example written for this class. Ask first who is affected, whether an error can be undone, and whether the person can find out.
[Activity] Have participants change one condition of the second item so that the depth changes. For example, the classification directly decides who gets no handling.
[Ask] All three may use the same model. Why does the depth differ?""", size=18, src="The three uses are a separate teaching example, unrelated to the web exercise")

    d.table("Laws and guidance: where they stand", ["Document", "What bears on the inventory", "Status"], [
        ["Artificial Intelligence Basic Act", "Article 19: government bodies using AI in their work are to assess the risks, plan responses, and set rules of use or internal control mechanisms", "In force since January 14, 2026"],
        ["AI Risk Classification Framework", "Three main categories and 20 subcategories, including overreliance and agents acting beyond their authority. Applied in four steps: inventory, identify, assess, respond", "Ministry of Digital Affairs, version 1.0, July 2026"],
        ["Guidelines on Protecting Workers’ Rights in Employers’ Use of AI", "Important decisions such as hiring and appraisal should ultimately be made by a person, with the employer responsible. A compilation of existing law, not new law", "Ministry of Labor and Ministry of Digital Affairs, December 2026"],
    ], [1.8, 3.6, 1.6], """
[Time] 3 minutes.
[Explain] The risk classification framework does not label each application "high" or "low". Each agency judges that according to its own use.
[Reminder] For the legal text, rely on the Laws and Regulations Database and check for amendments before citing it. Where the agency has its own rules, follow them.""", size=16, src="Checked December 2026. For legal text, rely on the Laws and Regulations Database")

    d.steps("Exercise 1: ten systems, 50 person-days (8 min)", [
        ("Read ten entries", "Purpose, who uses it, what it touches"),
        ("Decide each one", "Register only, light review, full review or stop use"),
        ("Stay under the cap", "Submit only with 50 person-days or fewer"),
        ("See one year later", "Compare outcomes, then allocate again"),
    ], """
[Time] 5 minutes to work, 3 to discuss. Module 6, Unit 1 of the web page.
[Answers] Full review, four items: Signal Desk, first screening of subsidy applications, screening résumés of contract staff, public Q&A on disease control, 40 person-days in all. Light review: meeting transcripts and summaries, help writing analysis code. Register only: poster artwork, polishing English letters, report format conversion. Stop use: the browser agent a colleague installed. 49 person-days in all.
[Discuss] The test is where it is used and whom it affects, not how new the technology is. When stopping the browser agent, also ask what the colleague was trying to solve.""")

    d.compare("A contract is read when something goes wrong",
              ("Wording that settles nothing", ["The Contractor may adjust meal delivery times as appropriate,", "notify the Agency where necessary,", "with related costs to be agreed."]),
              ("Wording you can check", ["To change delivery times, the Contractor shall notify the Agency in writing by 15:00 the day before,", "and act only with the Agency's consent.", "No extra fee for the change."]), """
[Time] 3 minutes.
[Explain] A separate, non-AI clause written for this class. "May", "where necessary" and "to be agreed" do not say who, when, or what counts as done.
[Ask] If the vendor on the left changes the time at short notice without telling you, is that a breach?
[Key point] Read each clause asking: if a past problem happened again, would this clause help?
[Reminder] After the first pass, the procurement and legal units still confirm.""", bottom="If a past problem happened again, would this clause help?")

    d.steps("Exercise 2: review the contract (7 minutes)", [
        ("Read the background", "Five facts at the top of the screen"),
        ("Decide clause by clause", "Six clauses concern AI; choose a response to each"),
        ("Submit comments", "Each clause explains what happens later"),
        ("Review again", "Revise and resubmit"),
    ], """
[Time] 5 minutes to work, 2 to discuss. Module 6, Unit 2 of the web page.
[Answers] Clause 3, updates: 14 days' notice and a test environment before updating, with the Agency's consent. Clause 5, data: no training or other use; delete at contract end and provide proof. Clause 7, logs: saved in real time to a location the Agency designates, unalterable by the Contractor. Clause 9, liability: separate content judgments from system faults; the Contractor owns faults, with a notice deadline. Clause 11, transition: rules, questions, memory and logs are the Agency's, in common formats, at no extra fee. Clause 12, quality: monthly tests on the Agency's questions; two misses in a row require a timely fix.
[Tool] The "Contract clause review" template in the same unit. Remove vendor names and amounts before pasting.""")

    fields(d)

    d.steps("Exercise 3: write your own system card (8 min)", [
        ("Pick a system", "One in use, or planned"),
        ("Fill nine fields", "Write what is true, including what is undecided"),
        ("Check the panel", "Think through each point and decide on changes"),
        ("Take one page", "Copy it and show your deputy"),
    ], """
[Time] 6 minutes to work, 2 to swap and read in pairs. Module 6, Unit 3 of the web page.
[Facilitate] Those with no system in use write up Signal Desk from Modules 1 to 5.
[Discuss] Look at two fields only: how to stop it, and owner and deputy.
[Reminder] Do not enter personal data, confidential content or personal phone numbers.""")

    d.steps("Exercise 4: the last five days (10 minutes)", [
        ("Read the opening", "Earlier exercise results change the opening message"),
        ("Make five decisions", "11/22 to 11/26, one matter comes to you each day"),
        ("Watch three measures", "Public and data safety, trust, capacity to sustain it"),
        ("Prepare one sentence", "Your advice to the Deputy Director-General, with evidence"),
    ], """
[Time] 7 minutes to work, 3 to discuss. Module 6, Unit 4 of the web page.
[Suggested answers] 11/22: add it to today's brief, disable that memory entry, then check every expiry date. 11/23: put the new model in the test environment first and run your own questions. 11/24: notify the duty officer automatically at night with the evidence, and a person contacts the school. 11/25: produce the brief by hand once a month, and keep new staff off the system for their first month. 11/26: go live, with people still sending anything outside, and set conditions for stepping down.
[Discuss] Start with the day on which the class was most divided.""")

    d.ask("Under what conditions would you\nturn the system back to manual\nyourself?", "Groups of three, four minutes. State which figure you watch, what level, and who decides.", """
[Time] 4 minutes.
[Facilitate] All three must be concrete. "When quality drops" does not count.
[Follow-up] When the person who decides is on leave, who deputizes?
[Wrap-up] Ask two groups to share, and see whether another group could apply their condition.""")

    twelve_weeks(d)

    d.closing("Practices to take back to the office", [
        ("Inventory first", "Thank those who report, and the list grows fuller"),
        ("Set depth by impact", "Look at where it is used and whom it affects"),
        ("Test contracts on incidents", "If a past problem recurred, would a clause help"),
        ("One card per system", "Reread quarterly; update owner and deputy"),
    ], "Final assessment: Unit 5 of the web page. 10 of 20 questions, 80% to pass.", """
[Time] 2 minutes. The assessment is not done in class.
[Reminder] Records are stored only in the computer and browser used. Completing all six modules and passing the assessment earns a certificate of completion.
[Last line] The exercise is fictional. The system on your card is real.""")
    return d.save()


if __name__ == "__main__":
    build()
