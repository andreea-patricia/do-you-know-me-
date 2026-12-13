/* Hand-drawn margin doodles for the sketchbook pages, drawn as small SVG pencil sketches. */
(function () {
  "use strict";
  var AP = window.AP = window.AP || {};
  var INK = "#3a2e31";
  function f(n) { return Math.round(n * 10) / 10; }
  function seeded(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function hatch(x1, y1, x2, y2, n, dx, dy, w) { // a run of parallel strokes
    var out = "";
    for (var i = 0; i < n; i++) { var t = n === 1 ? 0 : i / (n - 1); out += "M" + f(x1 + (x2 - x1) * t) + " " + f(y1 + (y2 - y1) * t) + "l" + dx + " " + dy; }
    return '<path d="' + out + '" stroke-width="' + (w || 0.8) + '" opacity=".75"/>';
  }
  function star(cx, cy, R, r, rot) {
    var d = "";
    for (var i = 0; i < 10; i++) { var a = rot + i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r : R; d += (i ? "L" : "M") + f(cx + Math.cos(a) * rr) + " " + f(cy + Math.sin(a) * rr); }
    return d + "Z";
  }
  function lens(x, y, len, ang, wid) { // a leaf shape with a vein and side veins
    var ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len, nx = -Math.sin(ang) * wid, ny = Math.cos(ang) * wid, mx = (x + ex) / 2, my = (y + ey) / 2, out = "";
    out += '<path d="M' + f(x) + " " + f(y) + "Q" + f(mx + nx) + " " + f(my + ny) + " " + f(ex) + " " + f(ey) + "Q" + f(mx - nx) + " " + f(my - ny) + " " + f(x) + " " + f(y) + 'Z"/>';
    out += '<path d="M' + f(x) + " " + f(y) + "L" + f(ex) + " " + f(ey) + '" stroke-width=".7"/>';
    for (var i = 1; i <= 3; i++) { var t = i / 4, px = x + (ex - x) * t, py = y + (ey - y) * t, k = Math.sin(t * Math.PI) * 0.45; out += '<path d="M' + f(px) + " " + f(py) + "l" + f(nx * k + Math.cos(ang) * 3) + " " + f(ny * k + Math.sin(ang) * 3) + "M" + f(px) + " " + f(py) + "l" + f(-nx * k + Math.cos(ang) * 3) + " " + f(-ny * k + Math.sin(ang) * 3) + '" stroke-width=".6"/>'; }
    return out;
  }

  var S = {
    stars: function () {
      var o = '<path d="' + star(34, 40, 22, 9, 0.1) + '"/>' + hatch(24, 38, 44, 50, 6, 3, -4, 0.7);
      o += '<path d="' + star(76, 26, 11, 4.5, -0.2) + '"/><path d="' + star(70, 78, 8, 3.4, 0.4) + '"/>';
      o += '<path d="M60 8v8M56 12h8M88 52v6M85 55h6M14 80v7M10.5 83.5h7" stroke-width=".9"/>';
      return o;
    },
    leaf: function () {
      var o = '<path d="M14 90Q38 70 56 42T90 8" stroke-width="1.3"/>';
      o += lens(30, 78, 26, -0.2, 9) + lens(40, 66, 26, -1.9, 9) + lens(50, 52, 24, -0.15, 8) + lens(58, 41, 24, -2.0, 8) + lens(70, 27, 20, -0.35, 7) + lens(78, 18, 17, -2.2, 6);
      return o;
    },
    pawprints: function () {
      function paw(x, y, r) {
        var o = '<ellipse cx="' + x + '" cy="' + (y + 3 * r) + '" rx="' + 5 * r + '" ry="' + 4 * r + '"/>';
        [[-5, -2], [-1.8, -5.5], [1.8, -5.5], [5, -2]].forEach(function (p) { o += '<ellipse cx="' + f(x + p[0] * r) + '" cy="' + f(y + p[1] * r + 2 * r) + '" rx="' + 1.9 * r + '" ry="' + 2.4 * r + '"/>'; });
        return o + hatch(x - 3 * r, y + 2.4 * r, x + 3 * r, y + 2.4 * r + 1, 3, 2, 3, 0.6);
      }
      return paw(26, 62, 2.2) + paw(62, 36, 2.2) + paw(34, 24, 1.6).replace(/./g, function (c) { return c; });
    },
    plane: function () {
      return '<path d="M8 58L88 22L52 70L44 56Z"/><path d="M88 22L44 56L40 76L52 70" /><path d="M8 58L44 56" /><path d="M44 56L60 40" stroke-width=".7"/>' +
        '<path d="M2 78q12-6 22 0t22 0t22 0" stroke-dasharray="3 4" stroke-width=".9"/>' + hatch(52, 66, 80, 40, 5, 0, 0, 0.5);
    },
    ticket: function () {
      var o = '<path d="M6 24h88v16a6 6 0 0 0 0 12v16H6V52a6 6 0 0 0 0-12Z"/><path d="M68 26v44" stroke-dasharray="3 3"/>';
      o += '<text x="12" y="46" font-family="Andreea Hand,Georgia,serif" font-size="14" fill="' + INK + '" stroke="none">one way</text>';
      o += '<path d="M12 56h40M12 62h28" stroke-width=".8"/><path d="' + star(80, 47, 7, 3, 0) + '"/>';
      return o;
    },
    arrow: function () { return '<path d="M8 80C10 50 40 60 44 36S70 14 84 22" stroke-width="1.5"/><path d="M70 10L86 22L68 34" stroke-width="1.5"/><path d="M10 84q-2-3 0-6" stroke-width=".8"/>'; },
    waves: function () {
      var o = "";
      for (var r = 0; r < 4; r++) { var y = 20 + r * 20, d = "M0 " + y; for (var x = 0; x < 100; x += 20) d += "q5 -10 10 0t10 0"; o += '<path d="' + d + '" stroke-width="' + (r % 2 ? 1 : 1.3) + '" opacity="' + (1 - r * 0.15) + '"/>'; }
      return o + hatch(8, 90, 90, 92, 9, 2, -4, 0.6);
    },
    lighthouse: function () {
      var o = '<path d="M38 92L44 30H58L64 92Z"/><path d="M42 50H60M41 70H61" stroke-width="1.2"/><path d="M44 30L51 18L58 30Z"/><rect x="45" y="22" width="12" height="9"/>';
      o += '<path d="M44 76h14M43 84h16" stroke-width=".7"/>' + hatch(46, 36, 60, 90, 6, 1.5, 5, 0.5);
      o += '<path d="M44 26L8 16M44 28L6 30M58 26L94 16M58 28L96 30" stroke-width=".8" stroke-dasharray="2 3"/>';
      return o;
    },
    lily: function () {
      var o = "", i;
      for (i = 0; i < 6; i++) { var a = i * Math.PI / 3 - 0.5; o += lens(50, 50, 38, a, 9); }
      for (i = 0; i < 6; i++) { var b = i * Math.PI / 3 - 0.2; o += '<path d="M50 50L' + f(50 + Math.cos(b) * 16) + " " + f(50 + Math.sin(b) * 16) + '" stroke-width=".9"/><circle cx="' + f(50 + Math.cos(b) * 17) + '" cy="' + f(50 + Math.sin(b) * 17) + '" r="1.5"/>'; }
      return o + '<circle cx="50" cy="50" r="3"/>';
    },
    steam: function () { return '<path d="M30 90C20 74 40 64 30 48S40 22 30 10"/><path d="M52 90C42 74 62 64 52 48S62 22 52 10" stroke-width="1.2"/><path d="M74 90C64 74 84 64 74 48S84 22 74 10" stroke-width=".9"/>'; },
    orange: function () {
      var o = '<circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="30" stroke-width=".7"/>', i;
      for (i = 0; i < 8; i++) { var a = i * Math.PI / 4; o += '<path d="M50 50L' + f(50 + Math.cos(a) * 30) + " " + f(50 + Math.sin(a) * 30) + '"/>' + hatch(50 + Math.cos(a + 0.4) * 14, 50 + Math.sin(a + 0.4) * 14, 50 + Math.cos(a + 0.4) * 24, 50 + Math.sin(a + 0.4) * 24, 2, 1.5, 1, 0.5); }
      return o + '<path d="M82 24C90 16 96 18 94 8C86 10 82 16 82 24Z"/>';
    },
    bubbles: function () {
      var o = "";
      [[30, 78, 14], [58, 54, 10], [40, 32, 7], [70, 22, 5], [78, 74, 6], [22, 48, 4]].forEach(function (b) { o += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '"/><path d="M' + f(b[0] - b[2] * 0.55) + " " + f(b[1] - b[2] * 0.1) + "a" + f(b[2] * 0.6) + " " + f(b[2] * 0.6) + " 0 0 1 " + f(b[2] * 0.4) + " " + f(-b[2] * 0.5) + '" stroke-width=".7"/>'; });
      return o;
    },
    fish: function () {
      var o = '<ellipse cx="22" cy="50" rx="12" ry="9"/><circle cx="18" cy="48" r="2"/><path d="M34 50H80" stroke-width="1.3"/>', i;
      for (i = 0; i < 7; i++) { var x = 40 + i * 6; o += '<path d="M' + x + " 50q-2 -" + (9 - i) + " 2 -" + (12 - i) + "M" + x + " 50q-2 " + (9 - i) + " 2 " + (12 - i) + '" stroke-width=".9"/>'; }
      return o + '<path d="M80 50L94 36M80 50L94 64M94 36Q90 50 94 64" />' + '<path d="M10 56q4 5 9 4" stroke-width=".7"/>';
    },
    hatch: function () { var o = ""; for (var i = 0; i < 4; i++) o += hatch(10, 20 + i * 18, 70, 12 + i * 18, 8, 12, 14 - i * 1.5, 0.9); return o; },
    note: function () { return ""; }
  };
  AP.doodle = function (name) { return S[name] ? '<svg viewBox="0 0 100 100" fill="none" stroke="' + INK + '" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + S[name]() + "</svg>" : ""; };
})();
