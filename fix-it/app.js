// Fix It print pack. Builds A4 sheets from FIXIT_DATA (and FIXIT_TEACHER for the teacher part).
(function () {
  "use strict";

  var F = window.FIXIT_DATA;
  var Q = window.QUIZ_DATA;
  var ROLES = ["T", "O", "S", "D"];
  var part = new URLSearchParams(window.location.search).get("part");
  var root = document.getElementById("pack");

  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var SHAPES = {
    triangle: '<polygon points="12,2.5 22.5,21 1.5,21" />',
    circle: '<circle cx="12" cy="12" r="10" />',
    square: '<rect x="2.5" y="2.5" width="19" height="19" />',
    diamond: '<polygon points="12,1.5 22.5,12 12,22.5 1.5,12" />'
  };

  function shape(k, cls) {
    var r = Q.roles[k];
    var label = r.shape.charAt(0).toUpperCase() + r.shape.slice(1) + ": " + r.name;
    return '<svg class="shape ' + (cls || "") + '" viewBox="0 0 24 24" role="img" aria-label="' + esc(label) +
      '" style="fill:#' + r.color + '">' + SHAPES[r.shape] + "</svg>";
  }

  function seatTag(k) {
    return '<span class="seat-tag">' + shape(k) + "<span>" + esc(Q.roles[k].name) + "</span></span>";
  }

  function sheet(title, body, cls, eyebrow) {
    return '<section class="sheet ' + (cls || "") + '">' +
      '<header class="sheet-head"><span class="sheet-brand">' + esc(F.title) + " · " + esc(F.biz) + "</span>" +
      (eyebrow ? '<span class="sheet-eyebrow">' + esc(eyebrow) + "</span>" : "") + "</header>" +
      (title ? "<h2>" + esc(title) + "</h2>" : "") + body + "</section>";
  }

  function lines(n, cls) {
    var out = "";
    for (var i = 0; i < n; i++) out += '<span class="line ' + (cls || "") + '"></span>';
    return '<div class="lines">' + out + "</div>";
  }

  function blankTable(head, rows, cls) {
    var r = "";
    for (var i = 0; i < rows; i++) r += "<tr>" + head.map(function () { return "<td></td>"; }).join("") + "</tr>";
    return '<table class="write ' + (cls || "") + '"><thead><tr>' +
      head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + r + "</tbody></table>";
  }

  // ---------- Team pack ----------

  function teamPack() {
    var out = [];

    out.push('<section class="sheet sheet-cover">' +
      '<header class="cover-band"><p class="cover-kicker">T Level Management and Administration</p>' +
      "<h1>" + esc(F.title) + '</h1><p class="cover-sub">' + esc(F.subtitle) + "</p></header>" +
      '<div class="cover-body"><h2>' + esc(F.biz) + ' <span class="place">' + esc(F.place) + "</span></h2>" +
      '<ul class="facts">' + F.facts.map(function (f) {
        return '<li><span class="fact-n">' + esc(f[0]) + "</span><span>" + esc(f[1]) + "</span></li>";
      }).join("") + "</ul>" +
      "<p>" + esc(F.about) + "</p>" +
      "<h3>What happened</h3>" + F.story.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      "<h3>The evidence</h3>" +
      '<table class="data"><thead><tr>' + F.evidence.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") +
      "</tr></thead><tbody>" + F.evidence.rows.map(function (r) {
        return "<tr><th>" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>";
      }).join("") + "</tbody></table>" +
      '<blockquote class="brief"><p>"' + esc(F.brief.text) + '"</p><footer>' + esc(F.brief.from) + "</footer></blockquote>" +
      "</div></section>");

    out.push(sheet("Your seats", '<ul class="seats">' + ROLES.map(function (k) {
      return '<li style="--c:#' + Q.roles[k].color + '">' + '<div class="seat-name">' + shape(k, "shape-l") +
        "<strong>" + esc(Q.roles[k].name) + '</strong></div><p>' + esc(F.seats[k]) + "</p>" +
        '<p class="seat-who">Name: <span class="fill"></span></p></li>';
    }).join("") + '</ul><p class="note">' + esc(F.seatsNote) + "</p>" +
      "<h2>The money</h2>" +
      '<div class="cols"><div><h3>Already spent</h3><table class="data money">' + F.money.spent.map(function (r) {
        return "<tr><th>" + esc(r[0]) + '</th><td class="num">' + esc(r[1]) + "</td></tr>";
      }).join("") + "</table>" +
      '<p class="budget">Budget from today: <strong>£12,000</strong> · Time: <strong>12 weeks</strong></p></div>' +
      "<div><h3>Questions for Finance &amp; Quality</h3><ol>" + F.money.questions.map(function (q) {
        return "<li>" + esc(q) + "</li>";
      }).join("") + "</ol></div></div>" +
      "<h3>What you can buy (costs from today)</h3>" +
      '<table class="data money">' + F.money.options.map(function (g) {
        return '<tr class="group"><th colspan="3">' + esc(g.group) + "</th></tr>" + g.items.map(function (i) {
          return '<tr><td class="code">' + esc(i[0]) + "</td><td>" + esc(i[1]) + '</td><td class="num">' + esc(i[2]) + "</td></tr>";
        }).join("");
      }).join("") + "</table>", "", "Team pack"));

    // Toolbox over two pages: groups fill the first page up to nine tools.
    var pages = [[], []], count = 0;
    F.tools.forEach(function (g) {
      var target = (pages[1].length || count + g.items.length > 9) ? 1 : 0;
      pages[target].push(g);
      if (target === 0) count += g.items.length;
    });
    pages.forEach(function (groups, n) {
      out.push(sheet("Toolbox " + (n + 1) + " of 2", '<p class="rule">' + esc(F.toolRule) + "</p>" +
        '<table class="tools"><thead><tr><th>Tool</th><th>What it is</th><th>Use it when</th><th>Watch out</th></tr></thead>' +
        groups.map(function (g) {
          var head = g.seat === "all" ? '<span class="seat-tag">Any seat</span>' : seatTag(g.seat);
          return '<tbody><tr class="group"><th colspan="4">' + head + "</th></tr>" + g.items.map(function (t) {
            return '<tr><th class="tool-name"><span class="tick" aria-hidden="true"></span>' + esc(t[0]) + "</th><td>" +
              esc(t[1]) + "</td><td>" + esc(t[2]) + "</td><td>" + esc(t[3]) + "</td></tr>";
          }).join("") + "</tbody>";
        }).join("") + "</table>", "", "Team pack"));
    });

    var M = F.stakeMap;
    out.push(sheet("Stakeholder map", "<p>" + esc(M.intro) + "</p>" +
      '<div class="smap"><div class="smap-y">Power <span>Low to high</span></div><div class="smap-grid">' +
      M.boxes.map(function (b) {
        return '<div class="smap-box"><p class="smap-title">' + esc(b[0]) + '</p><p class="smap-sub">' + esc(b[1]) + "</p></div>";
      }).join("") + '</div><div class="smap-x">Interest <span>Low to high</span></div></div>' +
      '<p class="label">' + esc(M.question) + "</p>" + lines(3), "", "Team pack"));

    var P = F.planning;
    var weeks = "";
    for (var w = 1; w <= P.weeks; w++) weeks += "<th>" + w + "</th>";
    var ganttRows = "";
    for (var g = 0; g < P.ganttRows; g++) {
      ganttRows += '<tr><td class="task"></td>' + new Array(P.weeks + 1).join("<td></td>") + "</tr>";
    }

    out.push(sheet("Planning sheet 1: decide", "<h3>1. " + esc(P.causesQ) + "</h3>" +
      '<ol class="write-list">' + [1, 2, 3].map(function () { return '<li><span class="line"></span></li>'; }).join("") + "</ol>" +
      "<h3>2. " + esc(P.decisionQ) + "</h3>" +
      '<ul class="ticks">' + P.decisionOptions.map(function (o) {
        return '<li><span class="box" aria-hidden="true"></span>' + esc(o) + "</li>";
      }).join("") + "</ul>" +
      '<p class="label">In one sentence:</p>' + lines(2) +
      "<h3>3. Our tools</h3>" + blankTable(P.toolsHead, P.toolsRows, "tools-write") +
      '<p class="label">' + esc(P.notChosenQ) + "</p>" + lines(2) +
      "<h3>4. Stakeholder log</h3>" + blankTable(P.logHead, P.logRows, "log"), "", "Team pack"));

    out.push(sheet("Planning sheet 2: plan", "<h3>5. Our package (must fit £12,000)</h3>" +
      '<table class="write package"><thead><tr><th>' + esc(P.packageHead[0]) + "</th><th>" + esc(P.packageHead[1]) +
      "</th></tr></thead><tbody>" + new Array(P.packageRows + 1).join("<tr><td></td><td></td></tr>") +
      '</tbody><tfoot><tr><th>Total</th><td></td></tr></tfoot></table>' +
      '<p class="label">What it saves every 12 weeks, with working:</p>' + lines(3) +
      "<h3>6. Our 12 weeks to Easter</h3>" +
      '<p class="small">Shade the weeks for each task. Circle the critical path.</p>' +
      '<table class="write gantt"><thead><tr><th class="task">Task</th>' + weeks + "</tr></thead><tbody>" +
      ganttRows + "</tbody></table>" +
      "<h3>7. How we will know it is working by Easter</h3>" + lines(3), "", "Team pack"));

    out.push(sheet("Your pitch", "<p>" + esc(F.pitch.intro) + "</p>" +
      '<ul class="pitch">' + ROLES.map(function (k) {
        return '<li style="--c:#' + Q.roles[k].color + '"><div class="seat-name">' + shape(k, "shape-l") +
          "<strong>" + esc(Q.roles[k].name) + "</strong></div><p>" + esc(F.pitch.parts[k]) + "</p>" + lines(3) + "</li>";
      }).join("") + "</ul>" +
      "<h3>Your pitch must answer</h3><ul>" + F.pitch.must.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>" +
      '<p class="label">Why this is the best solution, in one sentence:</p>' + lines(2), "", "Team pack"));

    return out.join("");
  }

  // ---------- Cards ----------

  function cardHtml(c, i) {
    var k = c.seat;
    var covers = k === "D" ? '<span class="covers">Team of three: Operations</span>' : "";
    return '<article class="card" style="--c:#' + Q.roles[k].color + '">' +
      '<header class="card-top"><span class="card-n">' + (i + 1) + "</span>" +
      '<span class="card-to">' + shape(k) + '<span>Hand to <strong>' + esc(Q.roles[k].name) + "</strong>" + covers + "</span></span></header>" +
      '<p class="card-who">' + esc(c.who) + '</p><p class="card-job">' + esc(c.job) + "</p>" +
      '<p class="card-text">"' + esc(c.text) + '"</p>' +
      '<footer class="card-foot"><span class="pi">Power: <strong>' + esc(c.power) + "</strong></span>" +
      '<span class="pi">Interest: <strong>' + esc(c.interest) + "</strong></span>" +
      '<span class="card-do">' + esc(F.cardFooter) + "</span></footer></article>";
  }

  function cards() {
    var out = [];
    for (var p = 0; p < F.cards.length; p += 6) {
      out.push('<section class="sheet sheet-cards"><div class="card-grid">' +
        F.cards.slice(p, p + 6).map(function (c, j) { return cardHtml(c, p + j); }).join("") + "</div></section>");
    }
    return out.join("");
  }

  // ---------- Teacher notes ----------

  function teacher() {
    var T = window.FIXIT_TEACHER;
    var out = [];
    out.push(sheet("Teacher notes", '<p class="lead">' + esc(T.aim) + "</p><ul>" +
      T.links.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" +
      '<div class="cols"><div><h3>Print</h3><table class="data">' + T.print.map(function (p) {
        return "<tr><th>" + esc(p[0]) + "</th><td>" + esc(p[1]) + "</td></tr>";
      }).join("") + "</table></div><div><h3>Set up</h3><ul>" + T.setup.map(function (s) {
        return "<li>" + esc(s) + "</li>";
      }).join("") + "</ul></div></div>" +
      "<h3>How it runs</h3><ol class=\"flow\">" + T.flow.map(function (f) {
        return "<li><strong>" + esc(f[0]) + ".</strong> " + esc(f[1]) + "</li>";
      }).join("") + "</ol>" +
      "<h3>The real causes</h3><ul>" + T.causes.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +
      "<h3>What a strong answer looks like</h3><ul>" + T.strong.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>",
      "teacher", "Teacher only"));

    var half = Math.ceil(T.cardMap.length / 2);
    [T.cardMap.slice(0, half), T.cardMap.slice(half)].forEach(function (rows, n) {
      out.push(sheet("Card map " + (n + 1) + " of 2", '<table class="data cardmap"><thead><tr><th>Card</th><th>Who</th><th>Seat</th><th>P / I</th>' +
        "<th>What it tests</th><th>Points to</th><th>Clashes with</th></tr></thead><tbody>" +
        rows.map(function (r) {
          var c = F.cards[r[0] - 1];
          return '<tr><td class="num">' + r[0] + "</td><td>" + esc(c.who) + "</td><td>" + shape(c.seat) + "</td><td>" +
            esc(c.power.charAt(0) + " / " + c.interest.charAt(0)) + "</td><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) +
            "</td><td>" + esc(r[3]) + "</td></tr>";
        }).join("") + "</tbody></table>" + (n === 0 ? '<p class="small">P / I: power and interest as printed on the card. H is high, L is low.</p>' : ""),
        "teacher", "Teacher only"));
    });

    var judgeRows = "";
    for (var i = 0; i < 4; i++) judgeRows += "<tr><td></td>" + T.criteria.map(function () { return "<td></td>"; }).join("") + "<td></td></tr>";
    out.push(sheet("Numbers and judging", "<h3>A sample package</h3>" +
      '<div class="cols"><div><table class="data money">' + T.sample.items.map(function (r) {
        return "<tr><th>" + esc(r[0]) + '</th><td class="num">' + esc(r[1]) + "</td></tr>";
      }).join("") + '<tr class="total"><th>Total</th><td class="num">' + esc(T.sample.total) + "</td></tr></table></div>" +
      "<div><ul>" + T.sample.working.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul>" +
      '<p class="small">' + esc(T.sample.note) + "</p></div></div>" +
      "<h3>Board questions (one per team)</h3><ol>" + T.boardQs.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ol>" +
      "<h3>Judging: score each 1 to 4</h3>" +
      '<table class="write judge"><thead><tr><th>Team</th>' + T.criteria.map(function (c) {
        return "<th>" + esc(c) + "</th>";
      }).join("") + "<th>Total</th></tr></thead><tbody>" + judgeRows + "</tbody></table>", "teacher", "Teacher only"));
    return out.join("");
  }

  // ---------- Landing ----------

  function landing() {
    return '<section class="landing"><p class="cover-kicker">T Level Management and Administration</p>' +
      "<h1>" + esc(F.title) + "</h1><p>" + esc(F.subtitle) + "</p>" +
      '<ul class="parts">' +
      '<li><a href="pdf/team-pack.pdf">Team pack (PDF)</a> <span>1 per team</span> · <a href="?part=team">view</a></li>' +
      '<li><a href="pdf/stakeholder-cards.pdf">Stakeholder cards (PDF)</a> <span>1 set, cut up</span> · <a href="?part=cards">view</a></li>' +
      '<li><a href="pdf/teacher-notes.pdf">Teacher notes (PDF)</a> <span>1 copy</span> · <a href="?part=teacher">view</a></li>' +
      '</ul><p><a href="../index.html">Back to the quiz</a></p></section>';
  }

  function render() {
    var html;
    if (part === "team") html = teamPack();
    else if (part === "cards") html = cards();
    else if (part === "teacher") html = teacher();
    else html = landing();
    document.body.classList.toggle("is-pack", !!part && part !== "landing");
    root.innerHTML = html;
    document.title = F.title + (part ? " · " + part : "");
    document.body.setAttribute("data-ready", "1");
  }

  if (part === "teacher") {
    var s = document.createElement("script");
    s.src = "teacher-data.js";
    s.onload = render;
    document.head.appendChild(s);
  } else {
    render();
  }
})();
