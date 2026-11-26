// Where Would You Rather Be? Question bank, scoring and job grid. Edit content here only.
window.QUIZ_DATA = {
  "title": "Where Would You Rather Be?",
  "thinkPrompts": [
    "Where would you rather be right now?",
    "What would you rather be doing?",
    "Who would be there with you?",
    "In five years, what job would you rather have?"
  ],
  "roles": {
    "T": {
      "name": "Coordinator",
      "shape": "triangle",
      "color": "E4572E",
      "meaning": "You read people, calm things down and make the call.",
      "does": "Keeps the team on task, settles arguments, makes the final call",
      "never": "Cannot write any of the plan. Must ask everyone before deciding"
    },
    "O": {
      "name": "Operations",
      "shape": "circle",
      "color": "17A398",
      "meaning": "You like systems, plans and things running on time.",
      "does": "Builds the timeline, bookings checklist and who-does-what",
      "never": "Cannot present the pitch alone. Cannot change the budget"
    },
    "S": {
      "name": "Customer & Comms",
      "shape": "square",
      "color": "2E86DE",
      "meaning": "You like talking, persuading and dealing with customers.",
      "does": "Writes the invite, speaks to the 'customer' (teacher), leads the pitch",
      "never": "Cannot promise anything Operations or Finance has not checked"
    },
    "D": {
      "name": "Finance & Quality",
      "shape": "diamond",
      "color": "6C4AB6",
      "meaning": "You like numbers, detail and spotting what is wrong.",
      "does": "Owns the budget, checks every cost, signs off that the plan is legal and safe",
      "never": "Cannot overrule the Coordinator. In a team of three, Operations takes this job"
    },
    "X": {
      "name": "Status trap",
      "shape": "star",
      "color": "E9B44C"
    }
  },
  "questions": [
    {
      "a": "Talk two friends round after a big fall-out",
      "aScore": "T",
      "b": "Sort the group's travel plans so nobody gets lost",
      "bScore": "O"
    },
    {
      "a": "Sell 50 raffle tickets to strangers in one day",
      "aScore": "S",
      "b": "Count the takings and make sure nothing is missing",
      "bScore": "D"
    },
    {
      "a": "Be the one everyone calls 'the boss'",
      "aScore": "X",
      "b": "Be the one everyone trusts to get it right",
      "bScore": "D"
    },
    {
      "a": "Plan a full week's staff rota for a shop",
      "aScore": "O",
      "b": "Stand up and pitch an idea to a room of adults",
      "bScore": "S"
    },
    {
      "a": "Pick between two good ideas, then tell the person who lost",
      "aScore": "T",
      "b": "Spot the mistake in a spreadsheet nobody else noticed",
      "bScore": "D"
    },
    {
      "a": "Have a team that would follow you anywhere",
      "aScore": "T",
      "b": "Have the biggest office in the building",
      "bScore": "X"
    },
    {
      "a": "Make a TikTok that gets a business noticed",
      "aScore": "S",
      "b": "Set up a filing system so nothing ever gets lost",
      "bScore": "O"
    },
    {
      "a": "Work out if a price rise would make or lose money",
      "aScore": "D",
      "b": "Deal with an angry customer face to face",
      "bScore": "S"
    },
    {
      "a": "Check in on a teammate who has gone quiet",
      "aScore": "T",
      "b": "Finish the boring paperwork so the team can relax",
      "bScore": "O"
    },
    {
      "a": "Earn the most, even if nobody likes working with you",
      "aScore": "X",
      "b": "Earn a bit less, but customers love dealing with you",
      "bScore": "S"
    },
    {
      "a": "Ring a company you've never heard of and get a meeting",
      "aScore": "S",
      "b": "Write up the meeting notes and send the action list",
      "bScore": "O"
    },
    {
      "a": "Keep the budget for a class trip",
      "aScore": "D",
      "b": "Get the whole group to agree where to go",
      "bScore": "T"
    },
    {
      "a": "Book the venue, transport and food for an event",
      "aScore": "O",
      "b": "Compare three quotes and pick the best value",
      "bScore": "D"
    },
    {
      "a": "Be the one who makes the event actually happen",
      "aScore": "O",
      "b": "Be the face on the poster",
      "bScore": "X"
    },
    {
      "a": "Convince a customer to pay extra for the premium version",
      "aScore": "S",
      "b": "Help a new starter who is struggling",
      "bScore": "T"
    },
    {
      "a": "Find out why the business lost money last month",
      "aScore": "D",
      "b": "Write the post announcing a new product",
      "bScore": "S"
    },
    {
      "a": "Run the team meeting and keep everyone on track",
      "aScore": "T",
      "b": "Turn the meeting into a to-do list with deadlines",
      "bScore": "O"
    },
    {
      "a": "Keep the stock room perfectly organised",
      "aScore": "O",
      "b": "Serve customers on the shop floor",
      "bScore": "S"
    },
    {
      "a": "Work out which trip gives the best value",
      "aScore": "D",
      "b": "Decide who gets the last place on the trip",
      "bScore": "T"
    },
    {
      "a": "Win back a customer who is about to leave",
      "aScore": "S",
      "b": "Sort out an argument between two staff",
      "bScore": "T"
    },
    {
      "a": "Make a timeline for a big project",
      "aScore": "O",
      "b": "Keep the project on budget",
      "bScore": "D"
    },
    {
      "a": "Build a checklist so a mistake can't happen again",
      "aScore": "O",
      "b": "Tell a teammate their work isn't good enough",
      "bScore": "T"
    },
    {
      "a": "Dig into the sales data to find out who is buying",
      "aScore": "D",
      "b": "Design an advert to reach them",
      "bScore": "S"
    },
    {
      "a": "Interview someone for a job",
      "aScore": "T",
      "b": "Show visitors round and make them want to come back",
      "bScore": "S"
    },
    {
      "a": "Check the invoices add up",
      "aScore": "D",
      "b": "Organise the office so everything has a place",
      "bScore": "O"
    },
    {
      "a": "Give the team bad news about cuts",
      "aScore": "T",
      "b": "Work out exactly where the cuts should come from",
      "bScore": "D"
    },
    {
      "a": "Run a stall at an open evening and get people talking",
      "aScore": "S",
      "b": "Coach a younger student who is struggling",
      "bScore": "T"
    },
    {
      "a": "Set up a booking system for a new service",
      "aScore": "O",
      "b": "Spot the worst-selling product from the figures",
      "bScore": "D"
    }
  ],
  "jobs": {
    "TT": "Team Leader",
    "OO": "Office Administrator",
    "SS": "Sales Executive",
    "DD": "Finance Assistant",
    "TO": "Operations Manager",
    "TS": "HR Assistant",
    "TD": "CEO / Managing Director",
    "OS": "Customer Service Adviser",
    "OD": "Project Coordinator",
    "SD": "Marketing Assistant"
  },
  "jobOrder": [
    "CEO / Managing Director",
    "Team Leader",
    "Operations Manager",
    "Project Coordinator",
    "Customer Service Adviser",
    "Office Administrator",
    "Finance Assistant",
    "HR Assistant",
    "Sales Executive",
    "Marketing Assistant"
  ],
  "rules": {
    "pureGap": 4,
    "starLimit": 3,
    "note": "3 or more stars: ignore the triangle score. Top shape beats second by 4 or more: single-shape job. Otherwise: job for the top two shapes. Tie for second: the student picks, the teacher can overrule. Team seat comes from the top shape."
  }
};
