// Quiz flow. All questions, roles, jobs and rules come from QUIZ_DATA in data.js.
(function () {
  "use strict";

  var D = window.QUIZ_DATA;
  var S = window.QuizScoring;
  var KEY = "wwyrb-progress-v1";
  var teacher = new URLSearchParams(window.location.search).get("teacher") === "1";

  var ROLES = S.roleKeys(D);
  var TRAP = S.trapKey(D);
  var CROSSED = S.crossedKey(D);
  var ALL_SHAPES = ROLES.concat([TRAP]);
  var N = D.questions.length;

  var STEPS = [
    ["tally", "Your shapes"],
    ["stars", "The star trap"],
    ["job", "Your job"],
    ["guess", "Guess against result"],
    ["seat", "Your team seat"],
    ["summary", "Your summary"]
  ];

  var screenEl = document.getElementById("screen");
  document.title = D.title;

  // ---------- Helpers ----------

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  var SHAPES = {
    triangle: '<polygon points="12,2.5 22.5,21 1.5,21" />',
    circle: '<circle cx="12" cy="12" r="10" />',
    square: '<rect x="2.5" y="2.5" width="19" height="19" />',
    diamond: '<polygon points="12,1.5 22.5,12 12,22.5 1.5,12" />',
    star: '<polygon points="12,1.5 15.1,8.3 22.5,9 16.9,14 18.5,21.5 12,17.7 5.5,21.5 7.1,14 1.5,9 8.9,8.3" />'
  };

  function shapeLabel(k) {
    var r = D.roles[k];
    return cap(r.shape) + ": " + r.name;
  }

  function shape(k, cls, label) {
    var r = D.roles[k];
    return '<svg class="shape ' + (cls || "") + '" viewBox="0 0 24 24" role="img" focusable="false" aria-label="' +
      esc(label || shapeLabel(k)) + '" style="fill: var(--' + k + ')">' + (SHAPES[r.shape] || SHAPES.circle) + "</svg>";
  }

  function roleTag(k) {
    return '<span class="role-tag">' + shape(k) + '<span class="role-tag-name" style="color: var(--' + k + ')">' +
      esc(D.roles[k].name) + "</span></span>";
  }

  var store = {
    load: function () {
      try {
        var raw = window.localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    },
    save: function (s) {
      try { window.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* storage blocked */ }
    },
    clear: function () {
      try { window.localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
    }
  };

  // ---------- Colours (WCAG AA against the dark and light surfaces) ----------

  function hexToRgb(hex) {
    var h = hex.replace("#", "");
    return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); });
  }
  function rgbToHex(rgb) {
    return "#" + rgb.map(function (v) {
      var s = Math.round(Math.max(0, Math.min(255, v))).toString(16);
      return s.length === 1 ? "0" + s : s;
    }).join("").toUpperCase();
  }
  function luminance(hex) {
    var c = hexToRgb(hex).map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function ratio(a, b) {
    var l1 = luminance(a), l2 = luminance(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function rgbToHsl(rgb) {
    var r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b), h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h, s, l];
  }
  function hslToRgb(hsl) {
    var h = hsl[0], s = hsl[1], l = hsl[2];
    if (s === 0) return [l * 255, l * 255, l * 255];
    function hue(p, q, t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    return [hue(p, q, h + 1 / 3) * 255, hue(p, q, h) * 255, hue(p, q, h - 1 / 3) * 255];
  }
  function ensureContrast(fg, bgs, target) {
    var hex = "#" + fg.replace("#", "");
    var worst = function (h) { return Math.min.apply(null, bgs.map(function (b) { return ratio(h, b); })); };
    if (worst(hex) >= target) return hex.toUpperCase();
    var step = luminance(bgs[0]) < 0.2 ? 0.01 : -0.01;
    var hsl = rgbToHsl(hexToRgb(hex));
    for (var i = 0; i < 100 && worst(hex) < target; i++) {
      hsl[2] = Math.max(0, Math.min(1, hsl[2] + step));
      hex = rgbToHex(hslToRgb(hsl));
    }
    return hex;
  }

  (function setColours() {
    var css = getComputedStyle(document.documentElement);
    var dark = [css.getPropertyValue("--navy").trim(), css.getPropertyValue("--navy-2").trim()];
    var light = ["#FFFFFF", css.getPropertyValue("--paper-2").trim()];
    Object.keys(D.roles).forEach(function (k) {
      var c = D.roles[k].color;
      document.documentElement.style.setProperty("--" + k + "-dk", ensureContrast(c, dark, 4.5));
      document.documentElement.style.setProperty("--" + k + "-lt", ensureContrast(c, light, 4.5));
    });
    var rules = [".dark {", ".light, .teacher {"];
    var out = rules.map(function (sel, i) {
      return sel + Object.keys(D.roles).map(function (k) {
        return "--" + k + ": var(--" + k + (i === 0 ? "-dk" : "-lt") + ");";
      }).join("") + "}";
    }).join("\n");
    var style = document.createElement("style");
    style.textContent = out;
    document.head.appendChild(style);
  })();

  // ---------- State ----------

  function fresh() {
    return {
      screen: "start",
      name: "",
      think: D.thinkPrompts.map(function () { return ""; }),
      guess: null,
      answers: D.questions.map(function () { return null; }),
      q: 0,
      step: 0,
      pick: null
    };
  }

  function valid(s) {
    return s && typeof s === "object" && Array.isArray(s.answers) && s.answers.length === N &&
      Array.isArray(s.think) && s.think.length === D.thinkPrompts.length &&
      ["start", "think", "q", "result"].indexOf(s.screen) !== -1;
  }

  var state = store.load();
  if (!valid(state)) state = fresh();

  function save() { store.save(state); }

  function go(patch) {
    Object.keys(patch).forEach(function (k) { state[k] = patch[k]; });
    save();
    render(true);
  }

  // ---------- Result ----------

  function result() {
    var r = S.score(S.tallyAnswers(state.answers, D), D);
    var chosen = null;
    if (r.kind === "choice") {
      chosen = r.options.filter(function (o) { return o.job === state.pick; })[0] || null;
    } else {
      chosen = r.options[0];
    }
    r.chosen = chosen;
    return r;
  }

  // ---------- Job grid ----------

  function grid(you, candidates, caption) {
    you = you || [];
    candidates = candidates || [];
    var head = "<tr><td></td>" + ROLES.map(function (k) {
      return '<th scope="col">' + shape(k) + '<span class="grid-head-name">' + esc(D.roles[k].name) + "</span></th>";
    }).join("") + "</tr>";
    var body = ROLES.map(function (rk, i) {
      return '<tr><th scope="row">' + shape(rk) + '<span class="grid-head-name">' + esc(D.roles[rk].name) + "</span></th>" +
        ROLES.map(function (ck, j) {
          if (j < i) return '<td class="cell off"><span class="visually-hidden">Not used</span></td>';
          var job = S.jobFor(rk, ck, D);
          var cls = "cell" + (i === j ? " diag" : "");
          var extra = "";
          if (you.indexOf(job) !== -1) { cls += " is-you"; extra = '<span class="cell-badge">Your job</span>'; }
          else if (candidates.indexOf(job) !== -1) { cls += " is-maybe"; extra = '<span class="cell-badge">Possible</span>'; }
          return '<td class="' + cls + '">' + extra + '<span class="cell-job">' + esc(job) + "</span></td>";
        }).join("") + "</tr>";
    }).join("");
    return '<div class="grid-wrap"><table class="grid"><caption>' + esc(caption || "The ten jobs") +
      '<span class="grid-key">Shaded squares are single-shape jobs.</span></caption>' +
      "<thead>" + head + "</thead><tbody>" + body + "</tbody></table></div>";
  }

  // ---------- Screens ----------

  function startScreen() {
    return '<section class="screen screen-start" aria-labelledby="h">' +
      '<p class="eyebrow">T Level Management and Administration</p>' +
      '<h1 id="h" tabindex="-1">' + esc(D.title) + "</h1>" +
      '<p class="lede">' + N + " quick choices. No right answers. Pick the one you would rather do.</p>" +
      '<form id="start-form" class="start-form" novalidate>' +
      '<label for="name">Your first name</label>' +
      '<input id="name" name="name" type="text" autocomplete="given-name" maxlength="30" required value="' + esc(state.name) + '">' +
      '<p class="small">Your name stays on this computer. It is not sent anywhere.</p>' +
      '<p class="error" id="name-error" hidden>Type your first name to start.</p>' +
      '<button type="submit" class="btn btn-primary btn-big">Start</button></form></section>';
  }

  function thinkScreen() {
    return '<section class="screen screen-think" aria-labelledby="h">' +
      '<p class="eyebrow">Before the questions</p>' +
      '<h1 id="h" tabindex="-1">Think first, ' + esc(state.name) + "</h1>" +
      "<p>Write a few words for each. There are no wrong answers.</p>" +
      '<div class="think">' + D.thinkPrompts.map(function (p, i) {
        return '<div class="field"><label for="think-' + i + '">' + esc(p) + "</label>" +
          '<textarea id="think-' + i + '" data-i="' + i + '" rows="2">' + esc(state.think[i]) + "</textarea></div>";
      }).join("") + "</div>" +
      '<fieldset class="guess"><legend><span class="h2">Guess: which job would you be best at?</span></legend>' +
      '<div class="tiles">' + D.jobOrder.map(function (job, i) {
        return '<label class="tile"><input type="radio" name="guess" value="' + esc(job) + '"' +
          (state.guess === job ? " checked" : "") + '><span>' + esc(job) + "</span></label>";
      }).join("") + "</div></fieldset>" +
      '<div class="actions"><button type="button" class="btn btn-quiet" id="back">Back</button>' +
      '<button type="button" class="btn btn-primary" id="go"' + (state.guess ? "" : " disabled") +
      ' aria-describedby="guess-hint">Start the questions</button></div>' +
      '<p class="hint" id="guess-hint"' + (state.guess ? " hidden" : "") + ">Pick a job to continue.</p></section>";
  }

  function questionScreen() {
    var q = D.questions[state.q];
    var chosen = state.answers[state.q];
    var pct = Math.round((state.q / N) * 100);
    return '<section class="screen screen-q" aria-labelledby="h">' +
      '<div class="q-top" aria-hidden="true"><p class="q-count">Question ' + (state.q + 1) + " of " + N + "</p>" +
      '<div class="bar"><span style="width:' + pct + '%"></span></div></div>' +
      '<h1 id="h" tabindex="-1" class="q-title"><span class="visually-hidden">Question ' + (state.q + 1) + " of " + N +
      ". </span>Would you rather…</h1>" +
      '<div class="choices">' +
      ["a", "b"].map(function (k, i) {
        return (i === 1 ? '<p class="or" aria-hidden="true">or</p>' : "") +
          '<button type="button" class="choice" data-ans="' + k + '" aria-pressed="' + (chosen === k) + '">' +
          '<span class="choice-key" aria-hidden="true">' + k.toUpperCase() + "</span>" +
          '<span class="choice-text"><span class="visually-hidden">' + k.toUpperCase() + ": </span>" + esc(q[k]) + "</span></button>";
      }).join("") + "</div>" +
      '<div class="q-nav"><button type="button" class="btn btn-quiet" id="back"><span aria-hidden="true">←</span> Back</button>' +
      '<p class="kbd-hint">Keys: <kbd>A</kbd> or <kbd>B</kbd> to choose, <kbd>←</kbd> to go back</p></div></section>';
  }

  function tallyTiles(r, strike) {
    return '<ul class="tally">' + ALL_SHAPES.map(function (k) {
      var crossed = strike && r.ignored && k === CROSSED;
      var label = cap(D.roles[k].shape);
      var num = crossed
        ? '<s class="tally-num">' + r.tally[k] + '</s><span class="visually-hidden"> (crossed out)</span>'
        : '<span class="tally-num">' + r.tally[k] + "</span>";
      return '<li class="tally-tile' + (crossed ? " is-crossed" : "") + (k === TRAP ? " is-trap" : "") + '">' +
        shape(k, "shape-xl", label + ": " + r.tally[k] + (crossed ? ", crossed out" : "")) +
        '<span class="tally-label">' + esc(label) + "</span>" + num +
        (k !== TRAP ? '<span class="tally-role" style="color: var(--' + k + ')">' + esc(D.roles[k].name) + "</span>" : "") +
        "</li>";
    }).join("") + "</ul>";
  }

  function starBand(stars) {
    var limit = D.rules.starLimit;
    if (stars >= limit) return 2;
    if (stars === limit - 1) return 1;
    return 0;
  }

  function stepTally(r) {
    return "<p class=\"lede\">Every answer you picked had a hidden shape. Here is how many of each you collected.</p>" +
      tallyTiles(r, false);
  }

  function stepStars(r) {
    var limit = D.rules.starLimit;
    var band = starBand(r.stars);
    var bands = [
      [(limit - 2 > 0 ? "0 to " + (limit - 2) : "0"), "You care about the work."],
      [String(limit - 1), "You want a bit of credit."],
      [limit + " or more", "You want the title more than the job. Your " + D.roles[CROSSED].shape + " score is crossed out."]
    ];
    var picked = D.questions.map(function (q, i) {
      var a = state.answers[i];
      return a && q[a + "Score"] === TRAP ? q[a] : null;
    }).filter(Boolean);
    return '<div class="star-row" aria-hidden="true">' +
      D.questions.filter(function (q) { return q.aScore === TRAP || q.bScore === TRAP; }).map(function (_, i) {
        return shape(TRAP, "shape-xl" + (i < r.stars ? "" : " is-empty"), "");
      }).join("") + "</div>" +
      '<p class="big-line">You picked <strong>' + r.stars + "</strong> " + (r.stars === 1 ? "star" : "stars") + ".</p>" +
      "<p class=\"lede\">Every " + esc(D.roles[TRAP].shape) + " was an answer about looking important, not doing the job.</p>" +
      (picked.length ? '<div class="panel"><h2 class="h3">Your ' + esc(D.roles[TRAP].shape) + " answers</h2><ul>" +
        picked.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" : "") +
      '<ol class="bands">' + bands.map(function (b, i) {
        return '<li class="band' + (i === band ? " is-you" : "") + '"' + (i === band ? ' aria-current="true"' : "") + ">" +
          '<span class="band-n">' + esc(b[0]) + "</span><span>" + esc(b[1]) + "</span>" +
          (i === band ? '<span class="band-you">This is you</span>' : "") + "</li>";
      }).join("") + "</ol>" +
      (r.ignored ? '<div class="crossed">' + shape(CROSSED, "shape-xl") +
        "<p>" + esc(cap(D.roles[CROSSED].shape)) + ' score: <s class="crossed-num">' + r.tally[CROSSED] +
        '</s><span class="visually-hidden"> (crossed out)</span>. It does not count towards your job.</p></div>' : "");
  }

  function stepJob(r) {
    var gap = D.rules.pureGap;
    var why;
    var names = function (keys) { return keys.map(function (k) { return D.roles[k].name; }).join(" and "); };
    if (r.kind === "single") {
      why = "Your top shape beat your second by " + gap + " or more, so you get a single-shape job.";
    } else if (r.kind === "pair") {
      why = "Your top two shapes were " + names(r.options[0].shapes) + ", so you get the job for that pair.";
    } else {
      why = "Two shapes tied, so there are two possible jobs. Pick the one you think fits you better. Your teacher can overrule your choice.";
    }
    var body = (r.ignored ? '<p class="note">Your ' + esc(D.roles[CROSSED].shape) +
      " score is crossed out because you picked " + r.stars + " stars.</p>" : "") +
      "<p class=\"lede\">" + esc(why) + "</p>";
    if (r.kind === "choice") {
      body += '<fieldset class="pick"><legend class="visually-hidden">Pick your job</legend><div class="tiles tiles-wide">' +
        r.options.map(function (o) {
          return '<label class="tile tile-job"><input type="radio" name="pick" value="' + esc(o.job) + '"' +
            (state.pick === o.job ? " checked" : "") + '><span><span class="tile-job-name">' + esc(o.job) + "</span>" +
            '<span class="tile-shapes">' + o.shapes.map(roleTag).join("") + "</span></span></label>";
        }).join("") + "</div></fieldset>";
    } else {
      body += '<p class="job-name">' + esc(r.chosen.job) + "</p>";
    }
    var you = r.chosen ? [r.chosen.job] : [];
    var maybe = r.kind === "choice" && !r.chosen ? r.options.map(function (o) { return o.job; }) : [];
    return body + grid(you, maybe);
  }

  function stepGuess(r) {
    var same = r.chosen && r.chosen.job === state.guess;
    return '<div class="versus"><div class="versus-card"><p class="versus-label">You guessed</p><p class="versus-job">' +
      esc(state.guess || "No guess") + '</p></div><div class="versus-card versus-got"><p class="versus-label">The quiz says</p>' +
      '<p class="versus-job">' + esc(r.chosen ? r.chosen.job : "") + "</p></div></div>" +
      (same ? '<p class="note">They match.</p>' : "") +
      '<p class="big-line">Which one do you believe? Why?</p>';
  }

  function seatCard(k) {
    var role = D.roles[k];
    return '<article class="seat" style="--seat: var(--' + k + ')">' +
      '<div class="seat-head">' + shape(k, "shape-xxl") + '<h2 class="seat-name">' + esc(role.name) + "</h2></div>" +
      '<p class="seat-meaning">' + esc(role.meaning) + "</p>" +
      '<dl class="seat-rules"><div><dt>You do</dt><dd>' + esc(role.does) + "</dd></div>" +
      "<div><dt>You never</dt><dd>" + esc(role.never) + "</dd></div></dl></article>";
  }

  function stepSeat(r) {
    var intro = r.seat.length > 1
      ? "Your top shapes are tied, so your teacher picks your seat from these."
      : "Your seat in the team comes from your top shape.";
    return '<p class="lede">' + esc(intro) + '</p><div class="seats">' + r.seat.map(seatCard).join("") + "</div>";
  }

  function stepSummary(r) {
    var top2 = r.chosen ? r.chosen.shapes : r.ranked.slice(0, 2);
    return '<article class="summary" id="summary-card" aria-label="Summary card">' +
      '<p class="summary-title">' + esc(D.title) + "</p>" +
      '<h2 class="summary-name">' + esc(state.name) + "</h2>" +
      '<p class="summary-job">' + esc(r.chosen ? r.chosen.job : "") + "</p>" +
      '<dl class="summary-rows">' +
      "<div><dt>Top two shapes</dt><dd>" + top2.map(function (k) {
        return roleTag(k) + ' <span class="summary-count">' + r.tally[k] + "</span>";
      }).join("") + "</dd></div>" +
      "<div><dt>Stars</dt><dd>" + shape(TRAP, "", "Stars") + ' <span class="summary-count">' + r.stars + "</span>" +
      (r.ignored ? ' <span class="summary-note">' + esc(cap(D.roles[CROSSED].shape)) + " crossed out</span>" : "") + "</dd></div>" +
      "<div><dt>Team seat</dt><dd>" + r.seat.map(roleTag).join('<span class="summary-or">or</span>') + "</dd></div>" +
      "<div><dt>Guessed</dt><dd>" + esc(state.guess || "") + "</dd></div>" +
      "</dl></article>" +
      '<div class="actions"><button type="button" class="btn btn-quiet-dark" id="print">Print card</button>' +
      '<button type="button" class="btn btn-primary" id="restart">Start again</button></div>' +
      grid(r.chosen ? [r.chosen.job] : [], []);
  }

  function resultScreen() {
    var r = result();
    var step = Math.max(0, Math.min(STEPS.length - 1, state.step));
    var id = STEPS[step][0];
    var body = { tally: stepTally, stars: stepStars, job: stepJob, guess: stepGuess, seat: stepSeat, summary: stepSummary }[id](r);
    var blocked = id === "job" && r.kind === "choice" && !r.chosen;
    var last = step === STEPS.length - 1;
    return '<section class="screen screen-result step-' + id + '" aria-labelledby="h">' +
      '<p class="eyebrow">Result for ' + esc(state.name) + " · Step " + (step + 1) + " of " + STEPS.length + "</p>" +
      '<h1 id="h" tabindex="-1">' + esc(STEPS[step][1]) + "</h1>" + body +
      '<div class="actions step-nav"><button type="button" class="btn btn-quiet-dark" id="back"><span aria-hidden="true">←</span> Back</button>' +
      (last ? "" : '<button type="button" class="btn btn-primary" id="next"' + (blocked ? " disabled" : "") +
        (blocked ? ' aria-describedby="pick-hint"' : "") + '>Next <span aria-hidden="true">→</span></button>') + "</div>" +
      (blocked ? '<p class="hint" id="pick-hint">Pick one of the two jobs to continue.</p>' : "") + "</section>";
  }

  // ---------- Render and events ----------

  function render(moveFocus) {
    var light = state.screen === "think" || state.screen === "q";
    document.body.classList.toggle("light", light);
    document.body.classList.toggle("dark", !light);
    screenEl.innerHTML = { start: startScreen, think: thinkScreen, q: questionScreen, result: resultScreen }[state.screen]();
    bind();
    if (moveFocus) {
      var h = document.getElementById("h");
      if (h) h.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function answer(k) {
    var answers = state.answers.slice();
    answers[state.q] = k;
    if (state.q < N - 1) go({ answers: answers, q: state.q + 1 });
    else go({ answers: answers, screen: "result", step: 0 });
  }

  function back() {
    if (state.screen === "think") go({ screen: "start" });
    else if (state.screen === "q") {
      if (state.q === 0) go({ screen: "think" });
      else go({ q: state.q - 1 });
    } else if (state.screen === "result") {
      if (state.step === 0) go({ screen: "q", q: N - 1 });
      else go({ step: state.step - 1 });
    }
  }

  function restart() {
    if (!window.confirm("Start again? This clears your name, answers and result on this computer.")) return;
    store.clear();
    state = fresh();
    render(true);
  }

  function on(id, ev, fn) {
    var el = document.getElementById(id);
    if (el) el.addEventListener(ev, fn);
  }

  function bind() {
    on("back", "click", back);
    on("start-form", "submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("name").value.trim();
      if (!name) {
        var err = document.getElementById("name-error");
        err.hidden = false;
        document.getElementById("name").setAttribute("aria-describedby", "name-error");
        document.getElementById("name").focus();
        return;
      }
      go({ name: name, screen: "think" });
    });
    Array.prototype.forEach.call(screenEl.querySelectorAll("textarea[data-i]"), function (t) {
      t.addEventListener("input", function () {
        state.think[parseInt(t.getAttribute("data-i"), 10)] = t.value;
        save();
      });
    });
    Array.prototype.forEach.call(screenEl.querySelectorAll('input[name="guess"]'), function (r) {
      r.addEventListener("change", function () {
        state.guess = r.value;
        save();
        document.getElementById("go").disabled = false;
        document.getElementById("guess-hint").hidden = true;
      });
    });
    on("go", "click", function () { if (state.guess) go({ screen: "q" }); });
    Array.prototype.forEach.call(screenEl.querySelectorAll(".choice"), function (b) {
      b.addEventListener("click", function () { answer(b.getAttribute("data-ans")); });
    });
    Array.prototype.forEach.call(screenEl.querySelectorAll('input[name="pick"]'), function (r) {
      r.addEventListener("change", function () {
        state.pick = r.value;
        save();
        render(false);
        var again = screenEl.querySelector('input[name="pick"]:checked');
        if (again) again.focus();
      });
    });
    on("next", "click", function () { go({ step: state.step + 1 }); });
    on("restart", "click", restart);
    on("print", "click", function () { window.print(); });
  }

  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) return;
    if (state.screen === "q") {
      var key = e.key.toLowerCase();
      if (key === "a" || key === "b") { e.preventDefault(); answer(key); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); back(); }
    }
  });

  // ---------- Teacher panel ----------

  function teacherPanel() {
    var keyRows = D.questions.map(function (q, i) {
      return '<tr><th scope="row">' + (i + 1) + "</th>" +
        "<td>" + esc(q.a) + "</td><td>" + roleTag(q.aScore) + "</td>" +
        "<td>" + esc(q.b) + "</td><td>" + roleTag(q.bScore) + "</td></tr>";
    }).join("");
    var allocHead = "<tr><th scope=\"col\">Name</th>" + ROLES.map(function (k) {
      return '<th scope="col" class="alloc-shape">' + shape(k) + '<span class="visually-hidden">' + esc(cap(D.roles[k].shape)) + "</span></th>";
    }).join("") + '<th scope="col" class="alloc-shape">' + shape(TRAP, "", "Stars") + '<span class="visually-hidden">Stars</span></th>' +
      '<th scope="col">Job guessed</th><th scope="col">Job from grid</th><th scope="col">Team seat</th><th scope="col">Team</th></tr>';
    var cols = ROLES.length + 6;
    var allocRows = "";
    for (var i = 0; i < 13; i++) {
      allocRows += "<tr>" + new Array(cols + 1).join("<td></td>") + "</tr>";
    }
    return '<aside class="teacher" id="teacher" aria-labelledby="teacher-h"><div class="wrap">' +
      '<h2 id="teacher-h"><span class="teacher-tag">Teacher</span> Teacher panel</h2>' +
      '<p>Only visible with <code>?teacher=1</code>. Students never see shapes during the questions.</p>' +
      '<section class="t-block t-rules" aria-labelledby="t-rules"><h3 id="t-rules">Scoring rules</h3>' +
      "<p>" + esc(D.rules.note) + "</p>" +
      "<ul><li>Single-shape gap: " + D.rules.pureGap + " or more</li><li>Star limit: " + D.rules.starLimit +
      " or more crosses out the " + esc(D.roles[CROSSED].shape) + "</li></ul></section>" +
      '<section class="t-block t-grid" aria-labelledby="t-grid"><h3 id="t-grid">Job grid</h3>' + grid([], [], "The ten jobs") + "</section>" +
      '<section class="t-block t-key" aria-labelledby="t-key"><h3 id="t-key">Answer key</h3><div class="table-wrap"><table class="key">' +
      '<thead><tr><th scope="col">Q</th><th scope="col">A</th><th scope="col">A shape</th><th scope="col">B</th><th scope="col">B shape</th></tr></thead>' +
      "<tbody>" + keyRows + "</tbody></table></div></section>" +
      '<section class="t-block t-alloc" aria-labelledby="t-alloc"><h3 id="t-alloc">Allocation table</h3>' +
      '<div class="table-wrap"><table class="alloc"><thead>' + allocHead + "</thead><tbody>" + allocRows + "</tbody></table></div>" +
      '<p class="t-print"><button type="button" class="btn btn-primary" id="print-teacher">Print teacher sheets</button></p></section>' +
      "</div></aside>";
  }

  if (teacher) {
    document.body.classList.add("is-teacher");
    var bar = document.createElement("p");
    bar.className = "teacher-bar";
    bar.innerHTML = '<span class="teacher-tag">Teacher mode</span> <a href="#teacher">Go to the teacher panel</a>';
    document.querySelector(".skip").insertAdjacentElement("afterend", bar);
    var holder = document.createElement("div");
    holder.innerHTML = teacherPanel();
    document.body.appendChild(holder.firstChild);
    document.getElementById("print-teacher").addEventListener("click", function () {
      document.body.classList.add("printing-teacher");
      window.print();
    });
    window.addEventListener("afterprint", function () { document.body.classList.remove("printing-teacher"); });
  }

  render(false);
})();
