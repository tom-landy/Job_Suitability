(function () {
  "use strict";
  var D = window.TASK_DATA;
  var esc = MC.esc;
  var ROLE_ORDER = ["T", "O", "S", "D"];
  var app = document.getElementById("app");

  var slug = MC.param("b");
  var classKey = MC.param("class");
  var teacher = MC.param("teacher") === "1";

  var biz = D.businesses.filter(function (b) { return b.slug === slug; })[0];
  var cls = D.classes[classKey];
  var team = biz && cls ? cls.teams[biz.slug] : null;

  var homeHref = "index.html" + (cls ? "?class=" + encodeURIComponent(classKey) : "") +
    (teacher ? (cls ? "&" : "?") + "teacher=1" : "");

  if (!biz || !cls || !team) {
    app.innerHTML =
      '<main id="main" class="wrap missing"><h1>Team not found</h1>' +
      "<p>That link does not match a team. Go back and pick your group and business.</p>" +
      '<p><a class="btn" href="' + esc(homeHref) + '">All teams</a></p></main>';
    return;
  }

  document.title = biz.biz + " | Managing Change";
  MC.applyTheme(document.documentElement, biz.style);
  if (biz.style.dark) document.documentElement.classList.add("theme-dark");

  var roles = D.roles;
  var members = ROLE_ORDER.filter(function (r) { return team[r]; });
  var hasD = !!team.D;
  var coordinator = team.T;

  // ---------- Small builders ----------

  function roleLabel(r) {
    return '<span class="role-name" style="color: var(--' + r + ')">' + esc(roles[r].name) + "</span>";
  }

  function person(r, cls) {
    return '<span class="person ' + (cls || "") + '">' + MC.shapeSvg(r, roles) +
      '<span class="person-text"><span class="person-name">' + esc(team[r]) + "</span> " +
      roleLabel(r) + "</span></span>";
  }

  // Who actually does the work for a role in this team.
  function owner(r) {
    return r === "D" && !hasD ? "O" : r;
  }

  function list(items, cls) {
    return '<ul class="' + (cls || "list") + '">' + items.map(function (i) {
      return "<li>" + esc(i) + "</li>";
    }).join("") + "</ul>";
  }

  function section(id, eyebrow, title, body, extraClass) {
    return '<section class="block ' + (extraClass || "") + '" id="' + id + '" aria-labelledby="' + id + '-h">' +
      (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + "</p>" : "") +
      '<h2 id="' + id + '-h">' + esc(title) + "</h2>" + body + "</section>";
  }

  function coversNote() {
    if (hasD) return "";
    return '<p class="note">No Finance &amp; Quality in this team. ' + esc(team.O) +
      " (Operations) covers that work.</p>";
  }

  // ---------- Header ----------

  var header =
    '<header class="cover"><div class="wrap">' +
    '<p class="cover-top"><a class="back" href="' + esc(homeHref) + '">All teams</a>' +
    '<span class="cover-meta">Managing Change · ' + esc(cls.label) + "</span></p>" +
    "<h1>" + esc(biz.biz) + "</h1>" +
    '<p class="tagline">' + esc(biz.tagline) + "</p>" +
    '<h2 class="visually-hidden">Your team</h2>' +
    '<ul class="chips chips-cover">' + members.map(function (r) {
      return '<li class="chip">' + MC.shapeSvg(r, roles) +
        '<span class="chip-name">' + esc(team[r]) + "</span>" +
        '<span class="chip-role" style="color: var(--' + r + ')">' + esc(roles[r].name) + "</span></li>";
    }).join("") + "</ul></div></header>";

  // ---------- Sections ----------

  var sections = [];
  var nav = [];

  function add(id, navLabel, html) {
    sections.push(html);
    nav.push([id, navLabel]);
  }

  // The business today
  add("today", "The business today", section("today", "", "The business today",
    '<ul class="stats">' + biz.stats.map(function (s) {
      return '<li class="stat"><span class="stat-num">' + esc(s[0]) + '</span><span class="stat-label">' +
        esc(s[1]) + "</span></li>";
    }).join("") + "</ul>" +
    '<p class="lead">' + esc(biz.about) + "</p>"));

  // The change
  add("change", "The change", section("change", "", "The change",
    '<div class="two-col">' +
    '<div class="panel"><h3>What is changing</h3>' + list(biz.change, "list list-strong") + "</div>" +
    '<div class="panel"><h3>Drivers of change</h3>' + list(biz.drivers) + "</div></div>"));

  // Team and models
  add("team", "Your team", section("team", "", "Your team and the models you own",
    '<ul class="role-grid">' + members.map(function (r) {
      var extra = "";
      if (r === "O" && !hasD) {
        extra = '<p class="role-extra"><strong>Also covers Finance &amp; Quality:</strong> ' +
          esc(roles.D.job) + " Models: " + esc(roles.D.models) + "</p>";
      }
      return '<li class="role-card" style="border-color: var(--' + r + ')">' +
        '<h3 class="role-card-head">' + person(r, "person-lg") + "</h3>" +
        '<p class="role-models"><span class="label">Models</span> ' + esc(roles[r].models) + "</p>" +
        '<p class="role-job"><span class="label">Your job</span> ' + esc(roles[r].job) + "</p>" +
        extra + "</li>";
    }).join("") + "</ul>"));

  function taskTable() {
    return '<div class="table-wrap"><table class="tasks">' +
      "<caption>Tasks for the Gantt chart</caption>" +
      '<thead><tr><th scope="col">Task</th><th scope="col">What</th>' +
      '<th scope="col" class="num">Weeks</th><th scope="col">Depends on</th></tr></thead><tbody>' +
      biz.tasks.map(function (t) {
        return '<tr><th scope="row">' + esc(t[0]) + "</th><td>" + esc(t[1]) + '</td><td class="num">' +
          esc(t[2]) + "</td><td>" + (t[3] === "-" ? '<span class="soft">None</span>' : esc(t[3])) + "</td></tr>";
      }).join("") + "</tbody></table></div>" +
      '<p class="task-q">' + person(owner("O")) +
      " Draw the Gantt chart. Which tasks can run at the same time? Which chain of tasks sets the earliest finish? Mark it as the critical path.</p>";
  }

  function moneyBlock() {
    var m = owner("D");
    return '<div class="two-col">' +
      '<div class="panel"><h3>Costs</h3><div class="table-wrap"><table class="costs">' +
      '<caption class="visually-hidden">Costs of the change</caption>' +
      '<thead><tr><th scope="col">Item</th><th scope="col" class="num">Cost</th></tr></thead><tbody>' +
      biz.costs.map(function (c) {
        return '<tr><th scope="row">' + esc(c[0]) + '</th><td class="num">' + esc(c[1]) + "</td></tr>";
      }).join("") +
      '</tbody><tfoot><tr><th scope="row">Total</th><td class="num">' + esc(biz.costTotal) +
      "</td></tr></tfoot></table></div></div>" +
      '<div class="panel"><h3>Gains</h3>' + list(biz.gains) + "</div></div>" +
      '<div class="callout"><p class="callout-who">' + person(m) +
      (m !== "D" ? ' <span class="soft">(covering Finance &amp; Quality)</span>' : "") + "</p>" +
      "<p><strong>Payback:</strong> the change costs " + esc(biz.costTotal) +
      ". How many months until the gains pay that back? Show your working.</p></div>";
  }

  if (!biz.short) {
    // Round 1
    var pestle = [["P", "Political"], ["E", "Economic"], ["S", "Social"], ["T", "Technological"],
      ["L", "Legal"], ["E", "Environmental"]];
    var swotBoxes = [["S", "Strengths", "Inside the business"], ["W", "Weaknesses", "Inside the business"],
      ["O", "Opportunities", "Outside the business"], ["Th", "Threats", "Outside the business"]];
    add("round1", "Round 1", section("round1", "Round 1", "Diagnose",
      "<h3>PESTLE</h3>" +
      '<ul class="pestle">' + pestle.map(function (p) {
        return '<li><span class="pestle-letter">' + p[0] + "</span>" + p[1] + "</li>";
      }).join("") + "</ul>" +
      "<p>Each person brings one external factor. Pick a different letter each and say how it hits the business.</p>" +
      '<ul class="people">' + members.map(function (r) {
        return "<li>" + person(r) + '<span class="blank" aria-hidden="true"></span></li>';
      }).join("") + "</ul>" +
      "<h3>SWOT</h3>" +
      '<p class="instruction">Here is one starter fact for each box. Add at least two more to every box.</p>' +
      '<div class="swot">' + swotBoxes.map(function (s) {
        return '<div class="swot-box"><h4>' + s[1] + ' <span class="soft swot-sub">' + s[2] + "</span></h4>" +
          '<ul class="list"><li>' + esc(biz.swot ? biz.swot[s[0]] : "") + "</li></ul>" +
          '<span class="blank" aria-hidden="true"></span><span class="blank" aria-hidden="true"></span></div>';
      }).join("") + "</div>"));

    // Round 2
    add("round2", "Round 2", section("round2", "Round 2", "Plan",
      "<h3>What each role produces</h3>" +
      '<ul class="produce">' + members.map(function (r) {
        var text = esc(roles[r].job);
        if (r === "O" && !hasD) text += " Also: " + esc(roles.D.job);
        return "<li>" + person(r) + "<span>" + text + "</span></li>";
      }).join("") + "</ul>" +
      "<h3>Task table</h3>" + taskTable() +
      "<h3>The money</h3>" + moneyBlock() + coversNote()));
  } else {
    add("task", "Your task", section("task", "Rounds 1 and 2", "Your task: one plan, one job each",
      "<p>Build one change plan as a team. Each person owns one part of it.</p>" +
      '<ul class="produce">' + members.map(function (r) {
        var text = esc(roles[r].job) + ' <span class="soft">Use: ' + esc(roles[r].models) + "</span>";
        return "<li>" + person(r) + "<span>" + text + "</span></li>";
      }).join("") + "</ul>" + coversNote() +
      "<h3>Task table</h3>" + taskTable()));
    add("numbers", "The numbers", section("numbers", "", "The numbers", moneyBlock()));
  }

  // Round 3: resistance cards
  var cardKey = "mc-cards-" + classKey + "-" + biz.slug;
  var revealed = teacher ? biz.cards.map(function (_, i) { return i; }) : (MC.store.get(cardKey) || []);
  var cardQs = [
    "Where are they on the Kübler-Ross change curve?",
    "Is it resistance to the change, or to how it is being done?",
    "What will you do?"
  ];

  add("round3", "Round 3", section("round3", "Round 3", "Resistance",
    "<p>Reveal one card at a time. The named person responds first. Then " + esc(coordinator) +
    " (Coordinator) makes the call.</p>" +
    (teacher ? "" : '<p><button type="button" class="btn btn-quiet" id="hide-all">Hide all cards</button></p>') +
    '<ol class="cards">' + biz.cards.map(function (c, i) {
      var r = owner(c.who);
      var open = revealed.indexOf(i) !== -1;
      var bodyId = "card-body-" + i;
      return '<li class="card' + (open ? " is-open" : "") + '" data-i="' + i + '" style="--card: var(--' + r + ')">' +
        '<div class="card-top"><h3 class="card-title">Card ' + (i + 1) + "</h3>" +
        (teacher ? "" : '<button type="button" class="btn card-btn" aria-expanded="' + open +
          '" aria-controls="' + bodyId + '">' + (open ? "Hide card" : "Reveal") +
          '<span class="visually-hidden"> card ' + (i + 1) + "</span></button>") +
        "</div>" +
        '<div class="card-body" id="' + bodyId + '"' + (open ? "" : " hidden") + ">" +
        '<p class="card-who">' + esc(c.name) + "</p>" +
        '<p class="card-text">' + esc(c.text) + "</p>" +
        '<p class="card-respond"><span class="label">Responds</span> ' + person(r) +
        (r !== c.who ? ' <span class="soft">(covering ' + esc(roles[c.who].name) + ")</span>" : "") + "</p>" +
        '<p class="card-decide">Then ' + esc(coordinator) + " decides.</p></div>" +
        '<ol class="card-qs">' + cardQs.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") +
        "</ol></li>";
    }).join("") + "</ol>"));

  // Round 4: board pitch
  add("round4", "Round 4", section("round4", "Round 4", "Board pitch",
    "<p>Each person presents their own section.</p>" +
    '<ul class="produce">' + members.map(function (r) {
      var text = esc(roles[r].job);
      if (r === "O" && !hasD) text += " Plus the numbers: " + esc(roles.D.job);
      return "<li>" + person(r) + "<span>" + text + "</span></li>";
    }).join("") + "</ul>" +
    '<figure class="board-q"><figcaption>The board will ask</figcaption><blockquote><p>' +
    esc(biz.boardQ) + "</p></blockquote></figure>"));

  if (!biz.short) {
    add("debrief", "Debrief", section("debrief", "", "Debrief",
      '<ol class="debrief">' +
      "<li>Which card nearly broke your plan?</li>" +
      "<li>Which model was most useful, and which was least useful?</li>" +
      "<li>Did the right person make the final calls?</li></ol>"));
  }

  // ---------- Teacher panel ----------

  var teacherHtml = "";
  if (teacher) {
    teacherHtml = '<aside class="teacher" aria-labelledby="teacher-h"><div class="wrap">' +
      '<h2 id="teacher-h"><span class="teacher-tag">Teacher view</span> Answers</h2>' +
      "<p>Students do not see this panel. All resistance cards are shown revealed.</p>" +
      '<div class="teacher-grid"><div><h3>Critical path</h3><p class="teacher-answer">' +
      esc(biz.critical) + "</p></div>" +
      "<div><h3>Payback</h3>" + paybackHtml() + "</div></div></div></aside>";
  }

  function toNumber(str) {
    var m = String(str).match(/£\s*([\d,]+(?:\.\d+)?)\s*(k|m)?/i);
    if (!m) return null;
    var n = parseFloat(m[1].replace(/,/g, ""));
    if (m[2]) n *= m[2].toLowerCase() === "k" ? 1000 : 1000000;
    return n;
  }

  function money(n) {
    return "£" + Math.round(n).toLocaleString("en-GB");
  }

  // Read monthly (or yearly) gain figures out of the gains text.
  function parseGain(text) {
    var per = /a month/i.test(text) ? "month" : /a year/i.test(text) ? "year" : null;
    if (!per) return null;
    var amounts = text.match(/£\s*[\d,]+(?:\.\d+)?\s*(?:k|m)?/gi);
    if (!amounts) return null;
    var value = toNumber(amounts[amounts.length - 1]);
    var each = text.match(/(\d+)\s+[a-z]+\s+at\s+£[\d,]+\s+a (?:month|year) each/i);
    var step = "";
    if (each) {
      step = each[1] + " x " + money(value) + " = ";
      value *= parseInt(each[1], 10);
    }
    return { text: text, per: per, value: value, step: step };
  }

  function paybackHtml() {
    var total = toNumber(biz.costTotal);
    var gains = biz.gains.map(parseGain).filter(Boolean);
    if (!total || !gains.length) {
      return "<p>The gains do not give a monthly figure, so there is no payback sum to check.</p>";
    }
    var rows = gains.map(function (g) {
      var monthly = g.per === "month" ? g.value : g.value / 12;
      g.monthly = monthly;
      var working = g.per === "month"
        ? g.step + money(g.value) + " a month"
        : g.step + money(g.value) + " a year ÷ 12 = " + money(monthly) + " a month";
      return "<li><span class=\"soft\">" + esc(g.text) + "</span><br>" + esc(working) + "</li>";
    });
    var monthlyTotal = gains.reduce(function (s, g) { return s + g.monthly; }, 0);
    var months = total / monthlyTotal;
    return '<ul class="list">' + rows.join("") + "</ul>" +
      (gains.length > 1 ? "<p>Monthly gain: " + esc(money(monthlyTotal)) + "</p>" : "") +
      '<p class="teacher-answer">' + esc(money(total)) + " ÷ " + esc(money(monthlyTotal)) + " = " +
      esc(months.toFixed(1)) + " months</p>" +
      (gains.some(function (g) { return g.per === "year"; })
        ? '<p class="soft">Yearly gains are divided by 12 to get a monthly figure.</p>' : "");
  }

  // ---------- Assemble ----------

  var navHtml = '<nav class="section-nav" aria-label="Sections"><div class="wrap"><ul>' +
    nav.map(function (n) { return '<li><a href="#' + n[0] + '">' + esc(n[1]) + "</a></li>"; }).join("") +
    "</ul></div></nav>";

  app.innerHTML = header + teacherHtml + navHtml +
    '<main id="main" class="wrap">' + sections.join("") + "</main>";

  // ---------- Card behaviour ----------

  if (!teacher) {
    var cardsEl = app.querySelector(".cards");

    function save() {
      var open = Array.prototype.map.call(cardsEl.querySelectorAll(".card.is-open"), function (el) {
        return parseInt(el.getAttribute("data-i"), 10);
      });
      if (open.length) MC.store.set(cardKey, open);
      else MC.store.remove(cardKey);
    }

    function setOpen(card, open) {
      var btn = card.querySelector(".card-btn");
      var body = card.querySelector(".card-body");
      card.classList.toggle("is-open", open);
      body.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.firstChild.nodeValue = open ? "Hide card" : "Reveal";
    }

    cardsEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".card-btn");
      if (!btn) return;
      var card = btn.closest(".card");
      setOpen(card, !card.classList.contains("is-open"));
      save();
    });

    document.getElementById("hide-all").addEventListener("click", function () {
      Array.prototype.forEach.call(cardsEl.querySelectorAll(".card"), function (c) { setOpen(c, false); });
      save();
    });
  }
})();
