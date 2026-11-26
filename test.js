(function () {
  "use strict";
  var D = window.QUIZ_DATA;
  var S = window.QuizScoring;
  var R = S.roleKeys(D);            // the four role keys, data.js order
  var X = S.trapKey(D);
  var C = S.crossedKey(D);
  var gap = D.rules.pureGap;
  var limit = D.rules.starLimit;
  var results = [];

  function t(name, fn) {
    try {
      var detail = fn();
      results.push({ name: name, ok: true, detail: detail || "" });
    } catch (e) {
      results.push({ name: name, ok: false, detail: e.message });
    }
  }
  function eq(actual, expected, what) {
    var a = JSON.stringify(actual), b = JSON.stringify(expected);
    if (a !== b) throw new Error((what || "value") + ": expected " + b + ", got " + a);
  }
  function tally(scores) {
    var out = S.emptyTally(D);
    Object.keys(scores).forEach(function (k) { out[k] = scores[k]; });
    return out;
  }
  function jobs(r) { return r.options.map(function (o) { return o.job; }); }
  function job(a, b) { return S.jobFor(a, b, D); }

  // Shapes not involved in a case get low scores so they cannot interfere.
  var a = R[0], b = R[1], c = R[2], d = R[3];

  t("Clear single-shape win (gap of " + gap + ")", function () {
    var tl = {}; tl[b] = 6 + gap; tl[c] = 6; tl[d] = 5; tl[a] = 2; tl[X] = 1;
    var r = S.score(tally(tl), D);
    eq(r.kind, "single", "kind");
    eq(jobs(r), [job(b, b)], "job");
    eq(r.seat, [b], "seat");
    return "Got " + jobs(r)[0];
  });

  t("Gap of " + (gap - 1) + " is a pair, not a single", function () {
    var tl = {}; tl[b] = 5 + gap; tl[c] = 6; tl[d] = 5; tl[a] = 3; tl[X] = 1;
    var r = S.score(tally(tl), D);
    eq(r.kind, "pair", "kind");
    eq(jobs(r), [job(b, c)], "job");
    return "Got " + jobs(r)[0];
  });

  t("Pair result (gap of 1)", function () {
    var tl = {}; tl[b] = 9; tl[c] = 8; tl[d] = 6; tl[a] = 4; tl[X] = 1;
    var r = S.score(tally(tl), D);
    eq(r.kind, "pair", "kind");
    eq(jobs(r), [job(b, c)], "job");
    eq(r.seat, [b], "seat");
    return "Got " + jobs(r)[0];
  });

  t("Tie for second offers both jobs", function () {
    var tl = {}; tl[d] = 9; tl[a] = 7; tl[c] = 7; tl[b] = 4; tl[X] = 1;
    var r = S.score(tally(tl), D);
    eq(r.kind, "choice", "kind");
    eq(jobs(r).slice().sort(), [job(d, a), job(d, c)].sort(), "jobs");
    eq(r.seat, [d], "seat");
    return "Choice: " + jobs(r).join(" or ");
  });

  t(limit + " or more stars cross out the triangle", function () {
    var others = R.filter(function (k) { return k !== C; });
    var tl = {}; tl[C] = 12; tl[others[0]] = 6; tl[others[1]] = 5; tl[others[2]] = 2; tl[X] = limit;
    var r = S.score(tally(tl), D);
    eq(r.ignored, true, "ignored");
    eq(r.ranked.indexOf(C), -1, "triangle left out of ranking");
    eq(jobs(r), [job(others[0], others[1])], "job");
    eq(r.seat, [others[0]], "seat");
    return "Triangle " + tl[C] + " ignored, got " + jobs(r)[0];
  });

  t((limit - 1) + " stars keep the triangle", function () {
    var others = R.filter(function (k) { return k !== C; });
    var tl = {}; tl[C] = 12; tl[others[0]] = 6; tl[others[1]] = 5; tl[others[2]] = 3; tl[X] = limit - 1;
    var r = S.score(tally(tl), D);
    eq(r.ignored, false, "ignored");
    eq(jobs(r), [job(C, C)], "job");
    return "Got " + jobs(r)[0];
  });

  t("Tie for top gives the pair for those two", function () {
    var tl = {}; tl[a] = 8; tl[c] = 8; tl[b] = 5; tl[d] = 5; tl[X] = 2;
    var r = S.score(tally(tl), D);
    eq(r.kind, "pair", "kind");
    eq(jobs(r), [job(a, c)], "job");
    eq(r.seat.slice().sort(), [a, c].sort(), "seat");
    return "Got " + jobs(r)[0] + ", seat tied";
  });

  t("Tally counts answers from the question bank", function () {
    var answers = D.questions.map(function () { return "a"; });
    var tl = S.tallyAnswers(answers, D);
    var total = Object.keys(tl).reduce(function (s, k) { return s + tl[k]; }, 0);
    eq(total, D.questions.length, "total");
    return "All A: " + JSON.stringify(tl);
  });

  // ---------- Question bank ----------

  t("There are 28 questions", function () {
    eq(D.questions.length, 28, "questions");
  });

  t("Each role shape appears 13 times and the star 4 times", function () {
    var count = S.emptyTally(D);
    D.questions.forEach(function (q) { count[q.aScore] += 1; count[q.bScore] += 1; });
    R.forEach(function (k) { eq(count[k], 13, D.roles[k].shape); });
    eq(count[X], 4, D.roles[X].shape);
    return JSON.stringify(count);
  });

  t("No question scores the same shape on both sides", function () {
    D.questions.forEach(function (q, i) {
      if (q.aScore === q.bScore) throw new Error("Question " + (i + 1) + " has " + q.aScore + " twice");
      if (!D.roles[q.aScore] || !D.roles[q.bScore]) throw new Error("Question " + (i + 1) + " uses an unknown shape");
    });
  });

  t("Every shape pair has a job and every job is in jobOrder", function () {
    R.forEach(function (x, i) {
      R.slice(i).forEach(function (y) {
        if (!job(x, y)) throw new Error("No job for " + x + y);
      });
    });
    var all = Object.keys(D.jobs).map(function (k) { return D.jobs[k]; }).sort();
    eq(D.jobOrder.slice().sort(), all, "jobOrder");
    return all.length + " jobs";
  });

  // ---------- Output ----------

  var fails = results.filter(function (r) { return !r.ok; }).length;
  var summary = document.getElementById("summary");
  summary.textContent = fails ? fails + " of " + results.length + " failed" : "All " + results.length + " tests passed";
  summary.className = fails ? "some-fail" : "all-pass";
  document.getElementById("results").innerHTML = results.map(function (r) {
    var e = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
    return '<li class="' + (r.ok ? "pass" : "fail") + '"><span class="tag">' + (r.ok ? "PASS" : "FAIL") + "</span> " +
      e(r.name) + (r.detail ? '<span class="detail">' + e(r.detail) + "</span>" : "") + "</li>";
  }).join("");
  window.TEST_RESULTS = { total: results.length, fails: fails };
})();
