/* Draws a glowing brain (side view) made of dust, gyri and neurons, behind the star. Drawn once per resize. */
(function () {
  "use strict";

  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function scallop(c, cx, cy, a, b, bumps, phase) {
    c.beginPath();
    for (var i = 0; i <= 360; i++) {
      var th = (i / 360) * 6.2832;
      var r = 1 + 0.03 * Math.abs(Math.sin(th * bumps / 2 + phase)) + 0.012 * Math.sin(th * 5 + 1);
      var x = cx + Math.cos(th) * a * r, y = cy + Math.sin(th) * b * r;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath();
  }

  function inside(x, y, cx, cy, a, b, k) { var dx = (x - cx) / (a * k), dy = (y - cy) / (b * k); return dx * dx + dy * dy < 1; }

  window.AP = window.AP || {};
  window.AP.drawBrain = function (canvas) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    var c = canvas.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);

    var A = Math.min(w * 0.46, h * 0.5 * 1.32), B = A * 0.74;
    var cx = w / 2, cy = h / 2 - B * 0.06;
    var cbx = cx + A * 0.44, cby = cy + B * 0.7, cba = A * 0.34, cbb = B * 0.3; // cerebellum
    var rand = rng(11);

    // inner glow
    var g = c.createRadialGradient(cx, cy, 0, cx, cy, A);
    g.addColorStop(0, "rgba(123,30,43,0.42)"); g.addColorStop(0.35, "rgba(123,30,43,0.3)");
    g.addColorStop(0.65, "rgba(90,47,92,0.1)"); g.addColorStop(0.9, "rgba(90,47,92,0.04)"); g.addColorStop(1, "rgba(90,47,92,0)");
    c.fillStyle = g; scallop(c, cx, cy, A, B, 26, 0.4); c.fill();
    scallop(c, cbx, cby, cba, cbb, 16, 1.2); c.fillStyle = "rgba(90,47,92,0.14)"; c.fill();

    // gyri: wandering folds, clipped to the brain
    c.save();
    scallop(c, cx, cy, A, B, 26, 0.4); c.clip();
    c.lineCap = "round"; c.lineJoin = "round";
    var nodes = [];
    for (var n = 0; n < 150; n++) {
      var x, y, tries = 0;
      do { x = cx + (rand() * 2 - 1) * A; y = cy + (rand() * 2 - 1) * B; tries++; } while (!inside(x, y, cx, cy, A, B, 0.94) && tries < 30);
      var ang = rand() * 6.2832, pts = [[x, y]], steps = 14 + Math.floor(rand() * 16), step = A * 0.022;
      for (var s = 0; s < steps; s++) {
        ang += (rand() - 0.5) * 1.5; x += Math.cos(ang) * step; y += Math.sin(ang) * step;
        if (!inside(x, y, cx, cy, A, B, 0.96)) break;
        pts.push([x, y]);
      }
      if (pts.length < 4) continue;
      c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i < pts.length - 1; i++) c.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
      c.strokeStyle = n % 3 === 0 ? "rgba(201,86,111,0.45)" : "rgba(239,232,229,0.2)";
      c.lineWidth = 1.9; c.stroke();
      if (n % 2 === 0) nodes.push(pts[0]);
    }
    c.restore();

    // neurons joined by faint synapses
    c.lineWidth = 0.8;
    for (var i = 0; i < nodes.length; i++) for (var j = i + 1; j < nodes.length; j++) {
      var dx = nodes[i][0] - nodes[j][0], dy = nodes[i][1] - nodes[j][1];
      if (dx * dx + dy * dy < A * A * 0.03) { c.strokeStyle = "rgba(239,232,229,0.24)"; c.beginPath(); c.moveTo(nodes[i][0], nodes[i][1]); c.lineTo(nodes[j][0], nodes[j][1]); c.stroke(); }
    }
    nodes.forEach(function (p, k) {
      c.beginPath(); c.arc(p[0], p[1], k % 4 === 0 ? 3 : 2, 0, 6.2832);
      c.fillStyle = k % 4 === 0 ? "rgba(255,243,239,0.85)" : "rgba(239,232,229,0.5)";
      c.shadowColor = "rgba(201,86,111,0.9)"; c.shadowBlur = 8; c.fill(); c.shadowBlur = 0;
    });

    // glowing outline: cerebrum, cerebellum, stem
    function outline(fn) {
      c.save(); c.shadowColor = "rgba(201,86,111,0.85)"; c.shadowBlur = 26; c.strokeStyle = "rgba(201,86,111,0.75)"; c.lineWidth = 3.2; fn(); c.stroke(); c.restore();
      c.strokeStyle = "rgba(255,243,239,0.5)"; c.lineWidth = 1.3; fn(); c.stroke();
    }
    outline(function () { scallop(c, cx, cy, A, B, 26, 0.4); });
    outline(function () { scallop(c, cbx, cby, cba, cbb, 16, 1.2); });
    outline(function () {
      c.beginPath(); c.moveTo(cx + A * 0.1, cy + B * 0.86); c.quadraticCurveTo(cx + A * 0.1, cy + B * 1.1, cx + A * 0.17, cy + B * 1.2);
      c.moveTo(cx + A * 0.24, cy + B * 0.88); c.quadraticCurveTo(cx + A * 0.24, cy + B * 1.1, cx + A * 0.29, cy + B * 1.2);
    });
  };
})();
