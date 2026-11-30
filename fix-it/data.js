// Fix It: the follow-on lesson. Scenario, toolbox, money and stakeholder cards. Edit content here only.
// Seat names, shapes and colours come from ../data.js (the quiz) so the seats match.
window.FIXIT_DATA = {
  "title": "Fix It",
  "subtitle": "One hotel. One failed change. Your team decides how to fix it.",
  "biz": "Sandpiper Bay Hotel",
  "place": "Bexhill-on-Sea",
  "facts": [
    ["52", "rooms"],
    ["38", "staff (14 front of house)"],
    ["£2.4m", "turnover a year"],
    ["30", "years family owned"]
  ],
  "about": "A seafront hotel with a restaurant and a function suite for weddings and conferences. Busy all summer, coach tours in winter, fully booked every Easter.",
  "story": [
    "In September the hotel replaced its paper diary and booking spreadsheet with StayDesk, an all-in-one system for online booking, check-in, room status and events. It cost £22,000.",
    "StayDesk went live over one weekend. Staff had one two-hour training session on a Sunday. The night team was not there.",
    "Twelve weeks later, most of the front desk still writes every booking in the old paper diary as well, \"just in case\"."
  ],
  "evidence": {
    "head": ["", "Since September (12 weeks)", "Same 12 weeks last year"],
    "rows": [
      ["Double bookings", "41", "3"],
      ["Average check-in time", "11 minutes", "4 minutes"],
      ["Online review score (out of 5)", "3.9", "4.6"],
      ["Reception sickness days", "32", "20"],
      ["Reception staff who left", "2", "0"],
      ["Bookings made online", "35%", "12% (email form)"],
      ["Reception overtime", "£6,500", "£1,200"],
      ["Refunds and compensation", "£7,400", "£600"]
    ]
  },
  "brief": {
    "from": "Helen Marsh, owner",
    "text": "Easter is 12 weeks away and we are fully booked. I need a plan I can trust. Do we scrap StayDesk, fix it, or replace it? You have £12,000 and 12 weeks. Tell me which management tools you used to work this out, and why your plan is the best one."
  },
  "seats": {
    "T": "Chairs the team and chooses the change model. Hears everyone on each stakeholder card, then makes the final call. Does not write the plan.",
    "O": "Finds the process problems. Builds the 12-week plan and critical path. Picks the project method.",
    "S": "Plans how to win back staff and guests. Keeps the stakeholder log. Leads the pitch.",
    "D": "Builds the package inside £12,000. Works out what it saves. Sets how success is measured by Easter."
  },
  "seatsNote": "Team of three? Operations also takes the Finance & Quality job and its cards.",
  "money": {
    "spent": [
      ["StayDesk system", "£22,000"],
      ["Reception overtime since September", "£6,500"],
      ["Refunds and compensation (41 double bookings, about £180 each)", "£7,400"]
    ],
    "options": [
      {
        "group": "Fix StayDesk",
        "items": [
          ["F1", "Two-day training for all 14 front-of-house staff", "£4,200"],
          ["F2", "Supplier sets StayDesk up properly (group bookings, room status, night check-in)", "£3,500"],
          ["F3", "Two staff champions: bonus and time off the desk to help others", "£1,000"],
          ["F4", "Temporary extra receptionist for 12 weeks", "£5,400"],
          ["F5", "Mystery guest checks, four visits before Easter", "£1,200"],
          ["F6", "Apology offer for guests who were let down (free dinner)", "£1,500"],
          ["F7", "Practice version of StayDesk for training on quiet shifts", "£600"]
        ]
      },
      {
        "group": "Replace StayDesk",
        "items": [
          ["R1", "Switch to a new system, set-up and training included", "£18,000"]
        ]
      },
      {
        "group": "Scrap StayDesk",
        "items": [
          ["S1", "Back to the paper diary and spreadsheet. Online booking stops.", "£800"]
        ]
      }
    ],
    "questions": [
      "Pick a package that fits inside £12,000. What did you leave out, and why?",
      "If double bookings drop back to 3 every 12 weeks, how much refund money does that save?",
      "Does the money already spent change which option is best? Why or why not?"
    ]
  },
  "toolRule": "Pick no more than five tools. Every seat in your team must own at least one. Say why you did not pick at least one other tool.",
  "tools": [
    {
      "seat": "all",
      "items": [
        ["SWOT", "Strengths and weaknesses inside the hotel. Opportunities and threats outside it.", "You need the whole picture before choosing.", "A list is not a decision."],
        ["PESTLE", "Political, Economic, Social, Technological, Legal and Environmental factors outside the business.", "Outside pressures shape the choice, such as the law or Easter demand.", "Most of this problem is inside the hotel."],
        ["Stakeholder map", "Plot each stakeholder by power and interest. High power and high interest: manage closely. High power, low interest: keep satisfied. Low power, high interest: keep informed. Low and low: monitor.", "Stakeholder cards start arriving.", "Low-power people can still wreck a change."]
      ]
    },
    {
      "seat": "T",
      "items": [
        ["Lewin's 3 stages", "Unfreeze (show why the old way has to go), Change (move to the new way with support), Refreeze (lock it in and remove the old way).", "People are stuck between the old way and the new.", "Refreezing too early or too hard."],
        ["Kotter's 8 steps", "Urgency, a guiding team, a vision, communicate it, remove obstacles, quick wins, build on them, make it stick.", "You need people to believe in a big change.", "Eight steps is a lot for 12 weeks."],
        ["McKinsey 7S", "Strategy, Structure, Systems, Shared values, Style, Staff, Skills. All seven have to line up.", "One part changed and the rest did not.", "It diagnoses. It does not plan."]
      ]
    },
    {
      "seat": "O",
      "items": [
        ["Gantt chart and critical path", "Tasks drawn as bars against weeks. The critical path is the chain of tasks that sets the finish date.", "The deadline cannot move.", "Only as good as your time estimates."],
        ["PRINCE2", "Controlled stages, clear roles and a sign-off at the end of each stage.", "A costly, risky project that needs control.", "A lot of paperwork for a small team."],
        ["Agile or Scrum", "Short sprints of one or two weeks. Try it, get feedback, improve, repeat.", "You will learn as you go.", "Needs a fixed end date and someone to set priorities."]
      ]
    },
    {
      "seat": "S",
      "items": [
        ["ADKAR", "Awareness, Desire, Knowledge, Ability, Reinforcement. Each person needs all five to change.", "Some people will not change, and some cannot yet.", "Takes time person by person."],
        ["Nudge theory", "Make the right choice the easy choice: defaults, reminders, praise.", "People know what to do but slip back to old habits.", "Not enough on its own for strong resistance."],
        ["Kübler-Ross change curve", "Shock, denial, anger, bargaining, depression, acceptance.", "Feelings are getting in the way of the change.", "People move at different speeds and can slide back."]
      ]
    },
    {
      "seat": "D",
      "items": [
        ["Cost-benefit", "Compare what each option costs from today with what it saves or brings in.", "Choosing between options.", "Money already spent (sunk cost) should not decide."],
        ["Kaizen", "Lots of small improvements, made all the time by the people who do the job.", "A process has many small faults.", "Slow for a crisis."],
        ["TQM", "Total Quality Management. Everyone owns quality, the customer comes first, results are measured.", "Quality problems spread across the whole hotel.", "A culture change takes a long time."],
        ["Six Sigma (DMAIC)", "Define, Measure, Analyse, Improve, Control. Use data to find the root cause of a repeated error.", "The same mistake keeps happening.", "Needs data and time to analyse it."]
      ]
    }
  ],
  "stakeMap": {
    "intro": "As each card arrives, write its number in the right box. Use the power and interest printed on the card, or argue for a different box. Circle the cards that changed your plan.",
    "boxes": [
      ["Keep satisfied", "High power, low interest"],
      ["Manage closely", "High power, high interest"],
      ["Monitor", "Low power, low interest"],
      ["Keep informed", "Low power, high interest"]
    ],
    "question": "Which low-power stakeholder mattered more than the grid suggests? Why?"
  },
  "planning": {
    "causesQ": "The real problem: what are the three biggest causes? Causes, not symptoms.",
    "decisionQ": "Our decision",
    "decisionOptions": ["Fix StayDesk", "Replace StayDesk", "Scrap StayDesk", "A mix"],
    "toolsHead": ["Tool", "Seat", "What it showed us, and why we chose it"],
    "toolsRows": 5,
    "notChosenQ": "A tool we did not choose, and why:",
    "logHead": ["Card", "Who", "Accept, adapt or reject?", "What changed in our plan"],
    "logRows": 8,
    "packageHead": ["Item", "Cost"],
    "packageRows": 7,
    "weeks": 12,
    "ganttRows": 7
  },
  "pitch": {
    "intro": "Every seat presents its own part. Finish with one sentence: why this is the best solution.",
    "parts": {
      "T": "Our decision in one sentence: fix, replace, scrap or a mix. The change model we used and why it fits.",
      "O": "What was really going wrong. The 12-week plan and the critical path to Easter.",
      "S": "How we win back staff and guests. Which stakeholders changed our mind, and which we said no to.",
      "D": "The package and its cost. What it saves. How we will know it is working by Easter."
    },
    "must": [
      "Why is your plan better than the other two options?",
      "Which tools did you use, and why those and not others?",
      "Name at least two stakeholder cards that changed your plan."
    ],
    "notesLines": 10
  },
  "cardFooter": "Accept, adapt or reject? Coordinator decides. Log it.",
  "cards": [
    { "who": "Helen Marsh", "job": "Owner", "power": "High", "interest": "High", "seat": "T",
      "text": "I paid £22,000 for StayDesk and I will not throw that money away. My dad ran this place on a paper diary. I promised myself I would bring it into this century. Make it work." },
    { "who": "Marcus Doyle", "job": "Head receptionist, 14 years", "power": "Low", "interest": "High", "seat": "S",
      "text": "With the paper diary we had three double bookings a year. Now it's three a week. The system is the problem, not my team. Give us the diary back and let us do our jobs." },
    { "who": "Priya Shah", "job": "Receptionist, joined in August", "power": "Low", "interest": "High", "seat": "S",
      "text": "I never used the paper diary, so I just learned StayDesk. It's fine once you know the shortcuts. Nobody showed the others properly. Two hours on a Sunday is not training." },
    { "who": "Tom Hughes", "job": "Events manager", "power": "High", "interest": "High", "seat": "O",
      "text": "Two weddings had the wrong room set-up because phone bookings never made it into the system. I have eleven weddings booked for spring. Fix group bookings first or I lose them." },
    { "who": "Gary Pike", "job": "Night porter", "power": "Low", "interest": "Low", "seat": "T",
      "text": "Nobody asked the night team anything. We missed the training because we were asleep. After 10pm I still check guests in on a sticky note and type it up in the morning." },
    { "who": "Luca Romano", "job": "Head chef", "power": "Low", "interest": "Low", "seat": "D",
      "text": "Not really my problem. But the breakfast numbers from StayDesk are wrong most mornings, so we either run out or bin food. Last month we binned about £400 worth." },
    { "who": "Jo Adeyemi", "job": "Finance manager", "power": "High", "interest": "High", "seat": "D",
      "text": "Reception overtime is £6,500 since September. If you hire a temporary receptionist, that comes out of the £12,000 too. I don't want feelings. I want the numbers." },
    { "who": "Kemi Okoro", "job": "HR adviser", "power": "High", "interest": "High", "seat": "T",
      "text": "Sickness on reception is up 60% and two people have left. Push this through too fast and we lose more. Recruiting and training a new receptionist costs us about £3,000 each time." },
    { "who": "Rosa Silva", "job": "Housekeeping supervisor", "power": "Low", "interest": "High", "seat": "O",
      "text": "Room status never gets updated, so my team cleans rooms that are already clean and misses ones that aren't. We've started keeping our own list on a whiteboard." },
    { "who": "Ellie Brooks", "job": "Apprentice receptionist, 17", "power": "Low", "interest": "High", "seat": "S",
      "text": "I'm scared of getting it wrong in front of guests. Everyone is stressed, so I don't like to ask. If there was a practice version I could use on quiet shifts, I'd pick it up." },
    { "who": "Dan Mercer", "job": "StayDesk account manager", "power": "High", "interest": "High", "seat": "O",
      "text": "StayDesk works in 300 hotels. Your team skipped most of the training and never set up group bookings. We can run a two-day course for £4,200 and set it up properly for £3,500." },
    { "who": "Anika Rao", "job": "Sales rep, HotelFlow (a rival system)", "power": "Low", "interest": "Low", "seat": "D",
      "text": "Switch to HotelFlow. £18,000 all in, and we guarantee no double bookings. Your staff will love it. Honestly, StayDesk is the problem, not your people." },
    { "who": "Joan Patel", "job": "Regular guest for 8 years", "power": "Low", "interest": "High", "seat": "S",
      "text": "I stay every month when I visit my sister. Last time my room had been given to someone else and I was moved next to the bins. Make it right, or I'll try the chain hotel on the seafront." },
    { "who": "Chloe and Ryan", "job": "Wedding couple, May", "power": "Low", "interest": "High", "seat": "S",
      "text": "We've paid a £4,000 deposit on a £14,000 wedding here. After what happened at our friends' wedding in October, we're thinking about cancelling. What can you promise us?" },
    { "who": "Online review", "job": "Posted last week", "power": "Low", "interest": "Low", "seat": "S",
      "text": "Waited 15 minutes to check in. Two staff staring at a screen, one flicking through a paper diary. Room not ready. Lovely sea view, shame about the chaos. 2 stars." },
    { "who": "Coastways Coach Holidays", "job": "Contracts manager", "power": "High", "interest": "High", "seat": "D",
      "text": "We send you 30% of your winter guests. Two of our groups were double-booked in November. One more mistake and we move our contract to another hotel." },
    { "who": "Bank manager", "job": "Hotel's business bank", "power": "High", "interest": "Low", "seat": "D",
      "text": "The hotel overdraft has grown since September. Before Easter I want to see a plan with clear costs and a date when things improve. I don't need the detail. I need confidence." },
    { "who": "Fire safety officer", "job": "Routine visit", "power": "High", "interest": "Low", "seat": "O",
      "text": "At night you must know exactly who is in every room. If guests are checked in on sticky notes, your fire list is wrong. That needs fixing before anything else." },
    { "who": "Data protection adviser", "job": "From the hotel's insurer", "power": "High", "interest": "Low", "seat": "D",
      "text": "The paper diary sits open on the desk with guests' names, phone numbers and notes in it. That is a data protection risk. Going back to paper could affect your insurance." },
    { "who": "Local tourism partnership", "job": "Bexhill hotels group", "power": "High", "interest": "Low", "seat": "O",
      "text": "Easter is fully booked across the whole town. Double-book a family over Easter and they have nowhere else to go. It will be all over social media by lunchtime." },
    { "who": "Sam Cole", "job": "Deputy manager", "power": "High", "interest": "High", "seat": "T",
      "text": "Just make it compulsory. Take the paper diary away tomorrow and lock it in my office. People will moan for a week, then they'll cope." },
    { "who": "Staff representative", "job": "Elected by the staff", "power": "Low", "interest": "High", "seat": "T",
      "text": "Staff want a say. Give us two weeks to talk it through and we'll back the plan that comes out of it. Force it on us again and you'll get the same result." },
    { "who": "Kieran Walsh", "job": "IT contractor", "power": "Low", "interest": "Low", "seat": "O",
      "text": "I looked at the logs. Most double bookings happen when two people edit the same room at the same time. There's a setting that locks a room while someone edits it. I can switch it on in a day for £300." },
    { "who": "Hannah Lee", "job": "Marketing assistant", "power": "Low", "interest": "High", "seat": "S",
      "text": "Online bookings are 35% of everything now and still growing. Younger guests won't phone. Go back to paper and we turn those bookings away." },
    { "who": "Ben Marsh", "job": "Owner's son, works weekends", "power": "High", "interest": "High", "seat": "T",
      "text": "Mum bought StayDesk because I told her to, and I feel bad. Honestly, I think we should switch to HotelFlow and start again. A fresh start might lift everyone." },
    { "who": "Femi Adebayo", "job": "Restaurant manager", "power": "Low", "interest": "High", "seat": "T",
      "text": "Guests come in to dinner already annoyed from reception, and my team gets the moaning. Morale is low across the whole hotel, not just the front desk." },
    { "who": "Margaret Lowe", "job": "External accountant", "power": "High", "interest": "Low", "seat": "D",
      "text": "The £22,000 is spent whatever you decide. Don't let it make the decision for you. Compare what each option costs from today and what it brings in." },
    { "who": "FairStay Checks", "job": "Mystery guest company", "power": "Low", "interest": "Low", "seat": "D",
      "text": "We can visit four times before Easter for £1,200 and score your check-in, rooms and service. You can't improve what you don't measure." },
    { "who": "Aisha Khan", "job": "Receptionist on maternity leave", "power": "Low", "interest": "High", "seat": "O",
      "text": "I'm back in February and I've never used StayDesk. Will anyone train me, or will I be thrown in on a Saturday like everyone else?" },
    { "who": "Local newspaper", "job": "Reporter", "power": "High", "interest": "Low", "seat": "S",
      "text": "We've had readers' letters about \"chaos at the Sandpiper\". Would the hotel like to comment before we go to print on Friday?" }
  ]
};
