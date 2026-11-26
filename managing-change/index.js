(function () {
  "use strict";
  var D = window.TASK_DATA;
  var esc = MC.esc;
  var ROLE_ORDER = ["T", "O", "S", "D"];
  var CLASS_KEY = "mc-class";
  var teacher = MC.param("teacher") === "1";

  var picker = document.getElementById("class-picker");
  var list = document.getElementById("teams");
  var hint = document.getElementById("teams-hint");

  var classKeys = Object.keys(D.classes);

  picker.innerHTML = classKeys.map(function (k) {
    return '<button type="button" class="btn btn-choice" data-class="' + esc(k) +
      '" aria-pressed="false">' + esc(D.classes[k].label) + "</button>";
  }).join("");

  function teamChips(team) {
    return '<ul class="chips">' + ROLE_ORDER.filter(function (r) { return team[r]; }).map(function (r) {
      return '<li class="chip">' + MC.shapeSvg(r, D.roles) +
        '<span class="chip-name">' + esc(team[r]) + '</span>' +
        '<span class="chip-role" style="color: var(--' + r + ')">' + esc(D.roles[r].name) + "</span></li>";
    }).join("") + "</ul>";
  }

  function render(classKey) {
    var cls = D.classes[classKey];
    Array.prototype.forEach.call(picker.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-class") === classKey));
    });
    if (!cls) {
      list.innerHTML = "";
      hint.hidden = false;
      return;
    }
    hint.hidden = true;
    var businesses = D.businesses.filter(function (b) { return cls.teams[b.slug]; });
    list.innerHTML = businesses.map(function (b) {
      var href = "business.html?b=" + encodeURIComponent(b.slug) + "&class=" + encodeURIComponent(classKey) +
        (teacher ? "&teacher=1" : "");
      return '<li class="biz-card" data-slug="' + esc(b.slug) + '">' +
        '<a class="biz-card-head" href="' + esc(href) + '">' +
        '<span class="biz-card-name">' + esc(b.biz) + "</span>" +
        '<span class="biz-card-tag">' + esc(b.tagline) + "</span></a>" +
        '<div class="biz-card-body">' + teamChips(cls.teams[b.slug]) + "</div></li>";
    }).join("");
    businesses.forEach(function (b) {
      MC.applyTheme(list.querySelector('[data-slug="' + b.slug + '"]'), b.style);
    });
  }

  function choose(classKey, push) {
    MC.store.set(CLASS_KEY, classKey);
    if (push) {
      var url = new URL(window.location.href);
      url.searchParams.set("class", classKey);
      window.history.replaceState(null, "", url);
    }
    render(classKey);
  }

  picker.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-class]");
    if (btn) choose(btn.getAttribute("data-class"), true);
  });

  var initial = MC.param("class");
  if (!D.classes[initial]) initial = MC.store.get(CLASS_KEY);
  if (D.classes[initial]) render(initial);
})();
