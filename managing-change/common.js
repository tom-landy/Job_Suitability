// Shared helpers: escaping, URL params, safe storage, role shapes and theme colours.
(function () {
  "use strict";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function param(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  var store = {
    get: function (key) {
      try {
        var raw = window.localStorage.getItem(key);
        return raw == null ? null : JSON.parse(raw);
      } catch (e) {
        return null;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        /* storage blocked or full: the page still works without it */
      }
    },
    remove: function (key) {
      try {
        window.localStorage.removeItem(key);
      } catch (e) {
        /* ignore */
      }
    }
  };

  // ---------- Role shapes ----------

  var SHAPES = {
    triangle: '<polygon points="12,2.5 22.5,21 1.5,21" />',
    circle: '<circle cx="12" cy="12" r="10" />',
    square: '<rect x="2.5" y="2.5" width="19" height="19" />',
    diamond: '<polygon points="12,1.5 22.5,12 12,22.5 1.5,12" />'
  };

  function shapeSvg(roleKey, roles, extraClass) {
    var role = roles[roleKey];
    var shape = role.shape;
    var label = shape.charAt(0).toUpperCase() + shape.slice(1) + ": " + role.name;
    return (
      '<svg class="shape ' + (extraClass || "") + '" viewBox="0 0 24 24" role="img" aria-label="' +
      esc(label) + '" focusable="false" style="fill: var(--' + roleKey + ')">' +
      SHAPES[shape] + "</svg>"
    );
  }

  // ---------- Colour and contrast ----------

  function hexToRgb(hex) {
    var h = hex.replace("#", "");
    if (h.length === 3) h = h.replace(/./g, "$&$&");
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
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var h = 0, s = 0, l = (max + min) / 2;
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
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    var p = 2 * l - q;
    return [hue(p, q, h + 1 / 3) * 255, hue(p, q, h) * 255, hue(p, q, h - 1 / 3) * 255];
  }

  // Shift lightness (keeping hue and saturation) until fg meets the target
  // contrast against every background given.
  function ensureContrast(fg, backgrounds, target) {
    var hex = fg.charAt(0) === "#" ? fg : "#" + fg;
    var bgs = backgrounds.map(function (b) { return b.charAt(0) === "#" ? b : "#" + b; });
    var worst = function (h) {
      return Math.min.apply(null, bgs.map(function (b) { return ratio(h, b); }));
    };
    if (worst(hex) >= target) return hex.toUpperCase();
    var avgBg = bgs.reduce(function (sum, b) { return sum + luminance(b); }, 0) / bgs.length;
    var step = avgBg < 0.2 ? 0.01 : -0.01;
    var hsl = rgbToHsl(hexToRgb(hex));
    for (var i = 0; i < 100; i++) {
      hsl[2] = Math.max(0, Math.min(1, hsl[2] + step));
      hex = rgbToHex(hslToRgb(hsl));
      if (worst(hex) >= target) break;
    }
    return hex;
  }

  var FONT_STACKS = {
    "Bookman Old Style": '"Bookman Old Style", "URW Bookman", "URW Bookman L", Bookman, Georgia, serif',
    "Calibri": 'Calibri, Carlito, "Segoe UI", system-ui, sans-serif',
    "Arial": 'Arial, "Liberation Sans", Helvetica, sans-serif',
    "Courier New": '"Courier New", "Liberation Mono", Courier, monospace'
  };

  function fontStack(name) {
    return FONT_STACKS[name] || '"' + name + '", system-ui, sans-serif';
  }

  // Build the CSS custom properties for one business style object.
  function themeVars(st) {
    var h = function (v) { return "#" + v; };
    var bg = h(st.bg), panel = h(st.panel), cover = h(st.coverBg);
    var surfaces = [bg, panel];
    var v = {};

    v["--bg"] = bg;
    v["--panel"] = panel;
    v["--text"] = ensureContrast(st.text, surfaces, 4.5);
    v["--title"] = ensureContrast(st.title, surfaces, 4.5);
    v["--soft"] = ensureContrast(st.soft, surfaces, 4.5);
    v["--cover-bg"] = cover;
    v["--cover-title"] = ensureContrast(st.coverTitle, [cover], 4.5);
    v["--cover-body"] = ensureContrast(st.coverBody, [cover], 4.5);
    v["--accent-ink"] = ensureContrast(st.accent, surfaces, 4.5);

    // Button: accent fill with whichever of white or near-black reads better on it.
    var accent = h(st.accent);
    var on = ratio(accent, "#FFFFFF") >= ratio(accent, "#111111") ? "#FFFFFF" : "#111111";
    v["--accent"] = ensureContrast(accent, [on], 4.5);
    v["--on-accent"] = on;

    ["T", "O", "S", "D"].forEach(function (k) {
      v["--" + k] = ensureContrast(st[k], surfaces, 4.5);
    });

    v["--font-head"] = fontStack(st.head);
    v["--font-body"] = fontStack(st.body);
    v["--r"] = Math.round((st.radius || 0) * 48) + "px";

    // Print values: always on white paper.
    var pPanel = st.dark ? "#F1F1F4" : panel;
    var pSurf = ["#FFFFFF", pPanel];
    v["--p-panel"] = pPanel;
    v["--p-text"] = st.dark ? "#1A1A1A" : v["--text"];
    v["--p-title"] = st.dark ? "#000000" : v["--title"];
    v["--p-soft"] = ensureContrast(st.soft, pSurf, 4.5);
    v["--p-accent-ink"] = ensureContrast(st.accent, pSurf, 4.5);
    ["T", "O", "S", "D"].forEach(function (k) {
      v["--p-" + k] = ensureContrast(st[k], pSurf, 4.5);
    });

    return v;
  }

  function applyTheme(el, st) {
    var vars = themeVars(st);
    Object.keys(vars).forEach(function (k) { el.style.setProperty(k, vars[k]); });
  }

  window.MC = {
    esc: esc,
    param: param,
    store: store,
    shapeSvg: shapeSvg,
    applyTheme: applyTheme,
    ratio: ratio,
    themeVars: themeVars
  };
})();
