// Fix It: teacher notes. Only loaded when printing the teacher part.
window.FIXIT_TEACHER = {
  "aim": "Teams pick the right management tools to fix a change that went wrong, react to stakeholders, and pitch why their plan is the best solution.",
  "links": [
    "Seats come from Where Would You Rather Be?: each student sits in the seat their top shape gave them.",
    "The tools are the ones teams met in Managing Change. This lesson asks them to choose, not just use."
  ],
  "print": [
    ["Teacher notes", "1 copy"],
    ["Team pack", "1 per team (double-sided is fine)"],
    ["Stakeholder cards", "1 set, cut up along the dashed lines"]
  ],
  "setup": [
    "Teams of three or four, one person per seat. In a team of three, Operations also takes Finance & Quality and its cards.",
    "Shuffle the cards and keep them face down. Keep one or two back to play on a team that looks too comfortable."
  ],
  "flow": [
    ["Seats", "Each person finds their seat on the front of the team pack. The Coordinator reads the brief aloud."],
    ["Diagnose", "Use the evidence table. Teams name three causes, not symptoms. Push them past \"the system is rubbish\"."],
    ["Choose tools", "No more than five tools, at least one per seat, and one tool they rejected with a reason."],
    ["Stakeholder rounds", "Deal two cards to each team, three times. Each card goes to the seat named on it, who reads it out. The team discusses, then the Coordinator decides: accept, adapt or reject. Log every card."],
    ["Build the plan", "Decision, package inside £12,000, and a 12-week plan to Easter with the critical path marked."],
    ["Pitch", "Every seat presents its own part. Ask each team one board question."],
    ["Debrief", "Which card changed your plan most? Which tool earned its place? Did the right person make the calls?"]
  ],
  "cardMap": [
    [1, "Sunk cost pressure from the person with most power", "Cost-benefit, stakeholder map", "27, 25"],
    [2, "Respected leader resisting: anger stage", "Kübler-Ross, ADKAR (Desire), Lewin", "3, 19, 24"],
    [3, "The real cause is training, not the system", "ADKAR (Knowledge, Ability)", "2"],
    [4, "Phone and group bookings never enter the system", "Six Sigma, Gantt (priority)", "Links 14"],
    [5, "Night team left out; fire list wrong", "McKinsey 7S (Staff, Skills), Lewin", "Links 18"],
    [6, "Bad data costs money in other departments", "TQM", "Links 9"],
    [7, "Budget discipline: F4 eats the budget", "Cost-benefit", "8"],
    [8, "Pace and wellbeing; cost of losing staff", "Kübler-Ross, ADKAR", "21"],
    [9, "Other teams working round the system", "Kaizen, TQM", "Links 6"],
    [10, "Fear, not refusal; wants to practise", "ADKAR (Ability), Nudge; F7", ""],
    [11, "Useful offer from someone who gains from it", "Stakeholder map", "12"],
    [12, "Red herring: over budget, same people problem", "Cost-benefit", "11, 7"],
    [13, "Loyal customer about to walk", "F6, Customer & Comms plan", ""],
    [14, "£14,000 at risk; urgency", "Kotter (urgency)", "Links 4"],
    [15, "Symptoms in public: check-in time, reviews", "TQM, measuring success", ""],
    [16, "Biggest client threatens to leave", "Cost-benefit, priorities", "Links 4"],
    [17, "Wants dates and costs, not detail", "Gantt, PRINCE2", ""],
    [18, "Legal must-do: accurate night list", "PESTLE (Legal)", "Links 5"],
    [19, "Paper is a legal risk too", "PESTLE (Legal)", "2"],
    [20, "Easter date cannot move", "Gantt, critical path", "Links 14"],
    [21, "Force it now: refreeze too hard", "Lewin", "22, 8"],
    [22, "Consult first: costs two of the 12 weeks", "Kotter (guiding team)", "21"],
    [23, "The root cause, cheaply fixed", "Six Sigma (Analyse)", ""],
    [24, "Online demand makes scrapping costly", "PESTLE (Social, Technological)", "2"],
    [25, "Family politics pushing a switch", "Stakeholder map (power)", "1, 27"],
    [26, "Culture problem across the whole hotel", "McKinsey 7S (Shared values), TQM", ""],
    [27, "Sunk cost, said plainly", "Cost-benefit", "1, 25"],
    [28, "Measure before and after", "Six Sigma (Measure), TQM; F5", ""],
    [29, "Training has to be a task in the plan", "Gantt, ADKAR", ""],
    [30, "Public statement needed fast", "Customer & Comms plan", ""]
  ],
  "causes": [
    "Rushed rollout: live in one weekend, one two-hour session, night team untrained.",
    "Two systems running: the paper diary was never removed, so nothing was refrozen.",
    "Set-up gaps: group and phone bookings, room status and night check-in were never configured.",
    "One system setting lets two people edit the same room at once (card 23)."
  ],
  "strong": [
    "Fix, not scrap or replace. Scrapping loses 35% of bookings and brings a data protection risk. Replacing costs £18,000, over budget, and repeats the same people problem.",
    "Good tool fits: Six Sigma or Kaizen for double bookings, ADKAR or Kübler-Ross for reception staff, Lewin for removing the paper diary, Gantt for the Easter deadline, cost-benefit for the decision.",
    "Weaker answers pick tools because they sound impressive, or let card 1 or card 25 decide."
  ],
  "sample": {
    "items": [
      ["Room lock setting (card 23)", "£300"],
      ["F2 Supplier set-up", "£3,500"],
      ["F1 Two-day training", "£4,200"],
      ["F7 Practice version", "£600"],
      ["F3 Two staff champions", "£1,000"],
      ["F5 Mystery guest checks", "£1,200"]
    ],
    "total": "£10,800",
    "working": [
      "Refunds: (41 - 3) double bookings x £180 = £6,840 saved every 12 weeks.",
      "Overtime back to last year: £6,500 - £1,200 = £5,300 saved every 12 weeks.",
      "Together about £12,140 every 12 weeks, so a £10,800 package pays back in about 11 weeks.",
      "It also protects the coach contract (30% of winter guests) and £14,000 weddings."
    ],
    "note": "Any package that fits £12,000 and is justified is fine. Teams without card 23 cannot use it."
  },
  "boardQs": [
    "Why not just go back to paper? It worked for 30 years.",
    "The £22,000 is gone. Why should it matter to your decision?",
    "What happens on day one of your plan?",
    "How will we know by Easter that it is working?",
    "Which stakeholder did you say no to, and why?",
    "Why that change model and not the others?"
  ],
  "criteria": [
    "Diagnosis: real causes, not symptoms",
    "Tools: right tools, and why not others",
    "Stakeholders: cards changed the plan where it made sense",
    "Numbers: package fits £12,000; savings worked out",
    "Plan: realistic for 12 weeks; critical path clear",
    "Pitch: every seat spoke; board question answered"
  ]
};
