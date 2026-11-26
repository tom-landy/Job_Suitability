// Managing Change task content. Edit names and scenarios here only.
window.TASK_DATA = {
  "roles": {
    "T": {
      "name": "Coordinator",
      "shape": "triangle",
      "models": "Kotter's 8 steps or Lewin's 3 stages. McKinsey 7S.",
      "job": "Choose the change model, make the calls on resistance, sign off the plan."
    },
    "O": {
      "name": "Operations",
      "shape": "circle",
      "models": "Gantt chart and critical path. PRINCE2, Agile or Scrum.",
      "job": "Build the rollout plan and pick the project method."
    },
    "S": {
      "name": "Customer & Comms",
      "shape": "square",
      "models": "ADKAR. Nudge theory. Kübler-Ross change curve.",
      "job": "Write the announcement and plan how to win people over."
    },
    "D": {
      "name": "Finance & Quality",
      "shape": "diamond",
      "models": "Cost of change. Kaizen, TQM or Six Sigma.",
      "job": "Prove the numbers work and set how success is measured."
    }
  },
  "classes": {
    "a": {
      "label": "Group A",
      "teams": {
        "salt-and-crumb": {
          "T": "Toni",
          "O": "Pearl",
          "S": "Leme"
        },
        "swift-coast": {
          "T": "Alfie",
          "O": "Chloe",
          "S": "Luke"
        },
        "level-up": {
          "T": "Jonah",
          "O": "Arthur C",
          "S": "Brei"
        },
        "harbourside": {
          "T": "Lawrence",
          "O": "Adrian",
          "S": "George",
          "D": "Arthur G"
        },
        "seafront-cycles": {
          "T": "Ollie",
          "O": "Oscar H",
          "S": "Poppy",
          "D": "Ben"
        }
      }
    },
    "b": {
      "label": "Group B",
      "teams": {
        "salt-and-crumb": {
          "T": "Ezra",
          "O": "Henry",
          "S": "Oscar A"
        },
        "swift-coast": {
          "T": "Art",
          "O": "Jamie",
          "S": "Samer"
        },
        "level-up": {
          "T": "Cruze",
          "O": "Finn",
          "S": "Amburs"
        },
        "harbourside": {
          "T": "Frank",
          "O": "Zane",
          "S": "Lyle",
          "D": "Albert"
        }
      }
    }
  },
  "businesses": [
    {
      "slug": "salt-and-crumb",
      "short": false,
      "biz": "Salt & Crumb",
      "tagline": "Bakery café. Three sites on the Sussex coast.",
      "style": {
        "head": "Bookman Old Style",
        "body": "Calibri",
        "radius": 0.14,
        "coverBg": "3E2723",
        "coverTitle": "FFF8EE",
        "coverBody": "E8C9A0",
        "bg": "FFFFFF",
        "title": "3E2723",
        "text": "4E3B33",
        "soft": "8A7468",
        "panel": "F6EEE4",
        "T": "C0392B",
        "O": "7A9E7E",
        "S": "D9822B",
        "D": "6B4E9B",
        "accent": "D9822B"
      },
      "stats": [
        [
          "3",
          "sites"
        ],
        [
          "22",
          "staff"
        ],
        [
          "£640k",
          "turnover a year"
        ],
        [
          "-£3k",
          "Eastbourne every month"
        ]
      ],
      "about": "Fresh bread, pastries and coffee in Bexhill, Hastings and Eastbourne. Busy weekends, quiet weekdays. Eastbourne has lost money for 14 months.",
      "change": [
        "Close the Eastbourne café",
        "Launch click-and-collect ordering on an app",
        "Start supplying bread to local hotels"
      ],
      "drivers": [
        "Energy bills up 40% in two years",
        "Flour and butter prices rising",
        "Weekday footfall down",
        "Customers expect to order on their phone"
      ],
      "swot": {
        "S": "Loyal regulars, award-winning sourdough",
        "W": "No online ordering, one site losing money",
        "O": "Hotels along the coast buy bread in bulk",
        "Th": "Supermarket bakeries and a national café chain"
      },
      "tasks": [
        [
          "A",
          "Tell staff and consult",
          2,
          "-"
        ],
        [
          "B",
          "Choose an app supplier",
          2,
          "-"
        ],
        [
          "C",
          "Build and test the app",
          6,
          "B"
        ],
        [
          "D",
          "Win hotel contracts",
          4,
          "A"
        ],
        [
          "E",
          "Buy and fit out a delivery van",
          3,
          "D"
        ],
        [
          "F",
          "Close Eastbourne",
          2,
          "A"
        ],
        [
          "G",
          "Launch the app",
          1,
          "C, F"
        ],
        [
          "H",
          "First hotel deliveries",
          1,
          "E"
        ]
      ],
      "critical": "A, D, E, H: 10 weeks",
      "costs": [
        [
          "App build",
          "£8,000"
        ],
        [
          "Delivery van",
          "£12,000"
        ],
        [
          "Eastbourne lease break",
          "£6,000"
        ],
        [
          "Redundancy (3 staff)",
          "£4,500"
        ]
      ],
      "costTotal": "£30,500",
      "gains": [
        "Stops the £3,000 a month Eastbourne loss",
        "Target: 5 hotels at £1,200 a month each"
      ],
      "cards": [
        {
          "who": "T",
          "name": "Margaret, Eastbourne manager",
          "text": "11 years at Salt & Crumb. You offered her a job in Hastings. She said no, and she's telling the other staff the business is finished."
        },
        {
          "who": "S",
          "name": "The regulars",
          "text": "A petition to keep Eastbourne open has 400 signatures. The local paper wants a comment from you by tomorrow morning."
        },
        {
          "who": "O",
          "name": "Head baker",
          "text": "\"App orders mean we bake for a screen, not for people.\" Two bakers say they will walk if the app goes live."
        }
      ],
      "boardQ": "Why close a site instead of cutting hours at all three?"
    },
    {
      "slug": "swift-coast",
      "short": false,
      "biz": "Swift Coast Couriers",
      "tagline": "Same-day delivery across East Sussex.",
      "style": {
        "head": "Arial",
        "body": "Arial",
        "radius": 0,
        "coverBg": "1F2328",
        "coverTitle": "FFFFFF",
        "coverBody": "F4D000",
        "bg": "FFFFFF",
        "title": "1F2328",
        "text": "2E3338",
        "soft": "6B7178",
        "panel": "F1F2F3",
        "T": "FF6B1A",
        "O": "4A90D9",
        "S": "0E8A6E",
        "D": "5B4FC4",
        "accent": "F4D000"
      },
      "stats": [
        [
          "30",
          "vans"
        ],
        [
          "45",
          "staff (38 drivers)"
        ],
        [
          "£2.1m",
          "turnover a year"
        ],
        [
          "£310k",
          "fuel a year"
        ]
      ],
      "about": "Parcels and pallets for local shops, garden centres and online sellers. Drivers work five 8-hour shifts. No live tracking, routes planned by hand each morning.",
      "change": [
        "GPS trackers and route software in every van",
        "Live delivery tracking for customers",
        "Move drivers from five 8-hour shifts to four 10-hour shifts"
      ],
      "drivers": [
        "Fuel costs rising every quarter",
        "Customers want live tracking",
        "Amazon and national couriers undercutting prices",
        "Routes planned on paper waste miles"
      ],
      "swot": {
        "S": "Experienced local drivers who know every road",
        "W": "No tracking, routes planned by hand",
        "O": "Online sellers want a local same-day courier",
        "Th": "National couriers with cheaper prices and apps"
      },
      "tasks": [
        [
          "A",
          "Consult drivers",
          3,
          "-"
        ],
        [
          "B",
          "Choose route software",
          2,
          "-"
        ],
        [
          "C",
          "Fit trackers to vans",
          2,
          "B"
        ],
        [
          "D",
          "Train drivers on the app",
          2,
          "A, C"
        ],
        [
          "E",
          "Design the new rota",
          2,
          "A"
        ],
        [
          "F",
          "Trial with 5 vans",
          3,
          "D, E"
        ],
        [
          "G",
          "Full rollout",
          2,
          "F"
        ]
      ],
      "critical": "B, C, D, F, G: 11 weeks",
      "costs": [
        [
          "Trackers (30 x £150)",
          "£4,500"
        ],
        [
          "Route software, first year",
          "£18,000"
        ],
        [
          "Driver training",
          "£3,000"
        ]
      ],
      "costTotal": "£25,500",
      "gains": [
        "12% fuel saving on £310k: £37,200 a year",
        "Live tracking to win online sellers"
      ],
      "cards": [
        {
          "who": "T",
          "name": "Senior driver, 19 years",
          "text": "\"Tracking is spying.\" Twelve drivers say they won't switch the app on from day one, and the others are watching what you do."
        },
        {
          "who": "S",
          "name": "Driver and single parent",
          "text": "Does the school run every day. A 10-hour shift is impossible. She says she'll resign if the rota goes ahead."
        },
        {
          "who": "O",
          "name": "Coastal Garden Centres",
          "text": "Your biggest client: 18% of turnover. One missed delivery during the rollout and they move to another courier."
        }
      ],
      "boardQ": "The fuel saving is £37,200 a year. Is it worth losing drivers over?"
    },
    {
      "slug": "level-up",
      "short": false,
      "biz": "Level Up Arena",
      "tagline": "Gaming and esports venue, Hastings.",
      "style": {
        "head": "Courier New",
        "body": "Calibri",
        "radius": 0.06,
        "dark": true,
        "coverBg": "07070F",
        "coverTitle": "FFFFFF",
        "coverBody": "00E5FF",
        "bg": "12122A",
        "title": "FFFFFF",
        "text": "D9D9EA",
        "soft": "8C8CB0",
        "panel": "1E1E40",
        "T": "FF2E88",
        "O": "00E5FF",
        "S": "B6FF3B",
        "D": "FFB020",
        "accent": "FF2E88"
      },
      "stats": [
        [
          "400",
          "members"
        ],
        [
          "12",
          "staff"
        ],
        [
          "£15",
          "a month membership"
        ],
        [
          "250",
          "Respawn members"
        ]
      ],
      "about": "PCs, consoles and a weekly esports league. Respawn, a rival venue in Eastbourne with 8 staff, is up for sale. A national gaming chain opens in Hastings next year.",
      "change": [
        "Buy and merge with Respawn",
        "One brand, one booking system across both venues",
        "One combined league for all members"
      ],
      "drivers": [
        "A national chain opening nearby",
        "Respawn's owner wants out",
        "Members want bigger tournaments",
        "Two small venues can't afford new kit alone"
      ],
      "swot": {
        "S": "Busy league nights and a loyal community",
        "W": "Old booking system, one venue only",
        "O": "Respawn's 250 members and Eastbourne location",
        "Th": "National chain with newer kit and lower prices"
      },
      "tasks": [
        [
          "A",
          "Agree the deal with Respawn",
          2,
          "-"
        ],
        [
          "B",
          "Pick the new name and brand",
          2,
          "A"
        ],
        [
          "C",
          "Set up the new booking system",
          5,
          "A"
        ],
        [
          "D",
          "Merge the member lists",
          2,
          "C"
        ],
        [
          "E",
          "Restructure the staff",
          3,
          "A"
        ],
        [
          "F",
          "Combined league launch night",
          1,
          "B, D, E"
        ]
      ],
      "critical": "A, C, D, F: 10 weeks",
      "costs": [
        [
          "Rebrand",
          "£5,000"
        ],
        [
          "Booking system",
          "£7,000"
        ],
        [
          "New kit",
          "£10,000"
        ],
        [
          "Staff restructure",
          "£3,000"
        ]
      ],
      "costTotal": "£25,000",
      "gains": [
        "650 members x £15: £9,750 a month",
        "Big enough to compete with the chain"
      ],
      "cards": [
        {
          "who": "T",
          "name": "Respawn's founder",
          "text": "\"Keep the Respawn name in Eastbourne, or the deal's off.\" He built it from nothing and won't see it disappear."
        },
        {
          "who": "S",
          "name": "Respawn's members",
          "text": "'Boycott Level Up' is all over their Discord. 90 members say they'll cancel the day the merger is announced."
        },
        {
          "who": "O",
          "name": "The booking system",
          "text": "It fails testing two weeks before launch night. The supplier says a fix will take three weeks."
        }
      ],
      "boardQ": "Why merge instead of just competing with Respawn?"
    },
    {
      "slug": "harbourside",
      "short": false,
      "biz": "Harbourside Fitness",
      "tagline": "Gym and pool. Two sites.",
      "style": {
        "head": "Calibri",
        "body": "Calibri",
        "radius": 0.3,
        "coverBg": "00454D",
        "coverTitle": "FFFFFF",
        "coverBody": "83C5BE",
        "bg": "FFFFFF",
        "title": "00454D",
        "text": "24434A",
        "soft": "5E7F85",
        "panel": "EAF5F4",
        "T": "FF6F59",
        "O": "1B9AAA",
        "S": "E9A23B",
        "D": "7B5EA7",
        "accent": "FF6F59"
      },
      "stats": [
        [
          "1,800",
          "members"
        ],
        [
          "26",
          "staff"
        ],
        [
          "£38",
          "a month membership"
        ],
        [
          "-£8k",
          "every month"
        ]
      ],
      "about": "Two gyms with classes, one with a pool. Reception staffed 6am to 10pm. Members are leaving for budget gyms that charge £20 a month and open 24/7.",
      "change": [
        "24/7 entry through an app",
        "Cut reception staff from 8 to 3",
        "Close the pool"
      ],
      "drivers": [
        "Budget gyms at £20 a month",
        "Members want 24/7 access",
        "Pool costs £4,000 a month to run",
        "Losing £8,000 a month"
      ],
      "swot": {
        "S": "Good classes, friendly staff, the only pool in town",
        "W": "Expensive, closed at night, high staff costs",
        "O": "Night-shift and early workers want 24/7",
        "Th": "Budget gym chains moving into the area"
      },
      "tasks": [
        [
          "A",
          "Consult staff",
          4,
          "-"
        ],
        [
          "B",
          "Choose the entry system",
          2,
          "-"
        ],
        [
          "C",
          "Install gates and cameras",
          3,
          "B"
        ],
        [
          "D",
          "Get insurance approval",
          2,
          "C"
        ],
        [
          "E",
          "Tell members, app sign-up",
          3,
          "B"
        ],
        [
          "F",
          "Pool decision and notice",
          2,
          "-"
        ],
        [
          "G",
          "Go live 24/7",
          1,
          "A, D, E"
        ]
      ],
      "critical": "B, C, D, G: 8 weeks",
      "costs": [
        [
          "App entry system",
          "£25,000"
        ],
        [
          "Gates",
          "£15,000"
        ],
        [
          "Redundancy (5 staff)",
          "£12,000"
        ]
      ],
      "costTotal": "£52,000",
      "gains": [
        "5 receptionists x £22,000: £110,000 a year",
        "Pool closure: £48,000 a year"
      ],
      "cards": [
        {
          "who": "S",
          "name": "Receptionist, 14 years",
          "text": "One of the five at risk. She's asked HR for a meeting today and says she's speaking to a solicitor."
        },
        {
          "who": "D",
          "name": "The over-60s swim club",
          "text": "140 members, all paying £38 a month. They'll cancel together if the pool closes. Is closing it still worth it?"
        },
        {
          "who": "O",
          "name": "The insurer",
          "text": "Won't cover the gym unstaffed from 11pm to 6am unless you add panic alarms and more cameras: £9,000."
        },
        {
          "who": "T",
          "name": "The staff",
          "text": "A letter signed by 15 staff says they have no confidence in management. Classes are starting to be cancelled."
        }
      ],
      "boardQ": "Why not just cut the price to £30 and keep everything?"
    },
    {
      "slug": "seafront-cycles",
      "short": true,
      "biz": "Seafront Cycles",
      "tagline": "Bike hire and repairs on Bexhill seafront.",
      "style": {
        "head": "Arial",
        "body": "Calibri",
        "radius": 0.1,
        "coverBg": "14213D",
        "coverTitle": "FFFFFF",
        "coverBody": "FCA311",
        "bg": "FFFFFF",
        "title": "14213D",
        "text": "2B3A55",
        "soft": "6C7A93",
        "panel": "EEF2F7",
        "T": "E63946",
        "O": "2EC4B6",
        "S": "FCA311",
        "D": "7B5EA7",
        "accent": "FCA311"
      },
      "stats": [
        [
          "60",
          "hire bikes"
        ],
        [
          "9",
          "staff"
        ],
        [
          "£280k",
          "turnover a year"
        ],
        [
          "1",
          "hire desk, 9am to 5pm"
        ]
      ],
      "about": "Tourists and locals hire bikes from one desk in the shop. Queues in summer, empty in winter. A council e-scooter scheme starts on the seafront next spring.",
      "change": [
        "Six app-unlocked docking stations along the seafront",
        "Close the hire desk",
        "Retrain two desk staff as mechanics"
      ],
      "drivers": [
        "Council e-scooters launching next spring",
        "Tourists expect to hire on an app",
        "Summer queues lose customers",
        "Desk staff cost money when it is quiet"
      ],
      "tasks": [
        [
          "A",
          "Consult staff",
          2,
          "-"
        ],
        [
          "B",
          "Get council permission",
          4,
          "-"
        ],
        [
          "C",
          "Install the docks",
          3,
          "B"
        ],
        [
          "D",
          "Retrain desk staff",
          2,
          "A"
        ],
        [
          "E",
          "Launch",
          1,
          "C, D"
        ]
      ],
      "critical": "B, C, E: 8 weeks",
      "costs": [
        [
          "Docks (6 x £4,000)",
          "£24,000"
        ],
        [
          "App, first year",
          "£6,000"
        ],
        [
          "Retraining",
          "£2,000"
        ]
      ],
      "costTotal": "£32,000",
      "gains": [
        "Extra hire income: £3,000 a month",
        "Desk staff savings: £1,800 a month"
      ],
      "cards": [
        {
          "who": "S",
          "name": "Hire desk, 8 years",
          "text": "\"I'm a people person, not a mechanic.\" She says customers come for a chat as much as a bike, and she'll leave rather than retrain."
        },
        {
          "who": "O",
          "name": "The council",
          "text": "Two of your six dock sites block the promenade. Approval is delayed four weeks unless you move them."
        }
      ],
      "boardQ": "Why not wait and see if the council scooters actually arrive?"
    }
  ]
};
