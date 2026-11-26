// Scoring for the quiz. Pure functions: all questions, jobs and rules come from QUIZ_DATA.
(function () {
  "use strict";

  // Role keys that can lead to a job, in data.js order. The status trap is the one key
  // that no job uses, so it is worked out from the job keys rather than named here.
  function roleKeys(data) {
    var used = {};
    Object.keys(data.jobs).forEach(function (k) {
      used[k.charAt(0)] = true;
      used[k.charAt(1)] = true;
    });
    return Object.keys(data.roles).filter(function (k) { return used[k]; });
  }

  function trapKey(data) {
    var roles = roleKeys(data);
    return Object.keys(data.roles).filter(function (k) { return roles.indexOf(k) === -1; })[0];
  }

  // The role whose score is ignored when the star limit is hit (the triangle, per rules.note).
  function crossedKey(data) {
    var roles = roleKeys(data);
    var tri = roles.filter(function (k) { return data.roles[k].shape === "triangle"; })[0];
    return tri || roles[0];
  }

  function emptyTally(data) {
    var t = {};
    Object.keys(data.roles).forEach(function (k) { t[k] = 0; });
    return t;
  }

  // answers: array of "a" | "b" | null, one per question.
  function tallyAnswers(answers, data) {
    var t = emptyTally(data);
    data.questions.forEach(function (q, i) {
      if (answers[i] === "a") t[q.aScore] += 1;
      else if (answers[i] === "b") t[q.bScore] += 1;
    });
    return t;
  }

  function jobFor(a, b, data) {
    return data.jobs[a + b] || data.jobs[b + a] || null;
  }

  function pairsOf(keys) {
    var out = [];
    for (var i = 0; i < keys.length; i++) {
      for (var j = i + 1; j < keys.length; j++) out.push([keys[i], keys[j]]);
    }
    return out;
  }

  // Returns the full result for a tally.
  //   kind: "single" | "pair" | "choice"
  //   options: [{ job, shapes: [k, k] }] (one option unless kind is "choice")
  //   seat: role keys for the team seat (more than one only if tied at the top)
  function score(tally, data) {
    var rules = data.rules;
    var order = roleKeys(data);
    var trap = trapKey(data);
    var crossed = crossedKey(data);
    var stars = tally[trap] || 0;
    var ignored = stars >= rules.starLimit;

    var pool = order.filter(function (k) { return !(ignored && k === crossed); });
    var ranked = pool.slice().sort(function (a, b) {
      return (tally[b] - tally[a]) || (order.indexOf(a) - order.indexOf(b));
    });

    var topScore = tally[ranked[0]];
    var tiedTop = ranked.filter(function (k) { return tally[k] === topScore; });
    var options;
    var kind;
    var seat;

    if (tiedTop.length >= 2) {
      options = pairsOf(tiedTop).map(function (p) { return { job: jobFor(p[0], p[1], data), shapes: p }; });
      kind = options.length > 1 ? "choice" : "pair";
      seat = tiedTop;
    } else {
      var top = ranked[0];
      var secondScore = tally[ranked[1]];
      seat = [top];
      if (topScore - secondScore >= rules.pureGap) {
        kind = "single";
        options = [{ job: jobFor(top, top, data), shapes: [top, ranked[1]] }];
      } else {
        var seconds = ranked.filter(function (k) { return k !== top && tally[k] === secondScore; });
        options = seconds.map(function (k) { return { job: jobFor(top, k, data), shapes: [top, k] }; });
        kind = options.length > 1 ? "choice" : "pair";
      }
    }

    return {
      tally: tally,
      stars: stars,
      trapKey: trap,
      crossedKey: crossed,
      ignored: ignored,
      ranked: ranked,
      kind: kind,
      options: options,
      seat: seat
    };
  }

  window.QuizScoring = {
    roleKeys: roleKeys,
    trapKey: trapKey,
    crossedKey: crossedKey,
    emptyTally: emptyTally,
    tallyAnswers: tallyAnswers,
    jobFor: jobFor,
    score: score
  };
})();
