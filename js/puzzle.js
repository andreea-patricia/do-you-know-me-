/* The puzzle room: real jigsaw pieces. Drag, or tap a piece then tap a square.
   Each correct piece flips to the picture behind it and pins a note on the wall. */
(function () {
  "use strict";
  var AP = window.AP, root = document.getElementById("puzzle");
  if (!root || !AP.data.puzzle) return;
  var FACTS = AP.data.puzzle.pieces;
  var board = document.getElementById("board"), tray = document.getElementById("tray");
  var status = document.getElementById("puzzleStatus"), done = document.getElementById("puzzleDone"), frame = root.querySelector(".frame");
  var flipAll = document.getElementById("flipAll"), solveBtn = document.getElementById("solveBtn"), shuffleBtn = document.getElementById("shuffleBtn");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var N = 9, M = 0.24, found = 0, selected = null, drag = null, slots = [], pieces = [], slip = null;
  function say(t) { status.textContent = t; }

  /* ---- jigsaw outlines ----
     Every shared edge is made once, then used by both neighbours (one sees a tab, the other the hole),
     so the pieces always fit. A little random wobble keeps them looking hand-cut. */
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  var SHAPE = [ // [c1t, c1d, c2t, c2d, t, d] along the edge, d = how far out
    [0.40, 0.0, 0.44, 0.04, 0.43, 0.08],
    [0.42, 0.11, 0.33, 0.11, 0.34, 0.17],
    [0.35, 0.23, 0.43, 0.25, 0.50, 0.25],
    [0.57, 0.25, 0.65, 0.23, 0.66, 0.17],
    [0.67, 0.11, 0.58, 0.11, 0.57, 0.08],
    [0.56, 0.04, 0.60, 0.0, 0.65, 0.0]
  ];
  function makeEdge(kind, line, idx) { // kind "h": horizontal line y=line, from x=idx to idx+1. "v": vertical line x=line, y from idx to idx+1.
    var seed = line * 13 + idx * 7 + (kind === "h" ? 1 : 2);
    var s = rnd(seed * 3.3) > 0.5 ? 1 : -1, dt = (rnd(seed) - 0.5) * 0.12, k = 0.9 + rnd(seed + 5) * 0.2;
    function P(t, d) { t += dt; d *= k * s; return kind === "h" ? [idx + t, line + d] : [line + d, idx + t]; }
    function A(t) { return kind === "h" ? [idx + t, line] : [line, idx + t]; }
    var segs = [], prev = A(0);
    function line_(to) { var a = prev; segs.push([[a[0] + (to[0] - a[0]) / 3, a[1] + (to[1] - a[1]) / 3], [a[0] + 2 * (to[0] - a[0]) / 3, a[1] + 2 * (to[1] - a[1]) / 3], to]); prev = to; }
    line_(A(0.36 + dt));
    SHAPE.forEach(function (q) { var e = P(q[4], q[5]); segs.push([P(q[0], q[1]), P(q[2], q[3]), e]); prev = e; });
    line_(A(1));
    return { start: A(0), segs: segs };
  }
  function flat(a, b) { return { start: a, segs: [[[a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3], [a[0] + 2 * (b[0] - a[0]) / 3, a[1] + 2 * (b[1] - a[1]) / 3], b]] }; }
  function reverse(e) {
    var out = [], pts = [e.start]; e.segs.forEach(function (s) { pts.push(s[2]); });
    for (var i = e.segs.length - 1; i >= 0; i--) out.push([e.segs[i][1], e.segs[i][0], pts[i]]);
    return { start: pts[pts.length - 1], segs: out };
  }
  function pathFor(r, c) {
    var top = r === 0 ? flat([c, r], [c + 1, r]) : makeEdge("h", r, c);
    var right = c === 2 ? flat([c + 1, r], [c + 1, r + 1]) : makeEdge("v", c + 1, r);
    var bottom = r === 2 ? flat([c + 1, r + 1], [c, r + 1]) : reverse(makeEdge("h", r + 1, c));
    var left = c === 0 ? flat([c, r + 1], [c, r]) : reverse(makeEdge("v", c, r));
    function n(p) { return ((p[0] - c + M) / (1 + 2 * M)).toFixed(4) + " " + ((p[1] - r + M) / (1 + 2 * M)).toFixed(4); }
    var d = "M" + n(top.start);
    [top, right, bottom, left].forEach(function (e) { e.segs.forEach(function (s) { d += "C" + n(s[0]) + " " + n(s[1]) + " " + n(s[2]); }); });
    return d + "Z";
  }
  var NS = "http://www.w3.org/2000/svg";
  var defs = document.createElementNS(NS, "svg");
  defs.setAttribute("width", "0"); defs.setAttribute("height", "0"); defs.setAttribute("aria-hidden", "true");
  defs.style.position = "absolute";
  for (var q = 0; q < N; q++) {
    var cp = document.createElementNS(NS, "clipPath"); cp.id = "jig" + q; cp.setAttribute("clipPathUnits", "objectBoundingBox");
    var pa = document.createElementNS(NS, "path"); pa.setAttribute("d", pathFor(Math.floor(q / 3), q % 3));
    cp.appendChild(pa); defs.appendChild(cp);
  }
  document.body.appendChild(defs);

  // one clean set of cut lines for the whole board (each interior edge drawn once), plus a faint picture under it
  function edgeD(e) {
    var d = "M" + e.start[0].toFixed(3) + " " + e.start[1].toFixed(3);
    e.segs.forEach(function (s) { d += "C" + s[0][0].toFixed(3) + " " + s[0][1].toFixed(3) + " " + s[1][0].toFixed(3) + " " + s[1][1].toFixed(3) + " " + s[2][0].toFixed(3) + " " + s[2][1].toFixed(3); });
    return d;
  }
  var gd = "";
  for (var gr = 1; gr <= 2; gr++) for (var gc = 0; gc < 3; gc++) gd += edgeD(makeEdge("h", gr, gc));
  for (var gc2 = 1; gc2 <= 2; gc2++) for (var gr2 = 0; gr2 < 3; gr2++) gd += edgeD(makeEdge("v", gc2, gr2));
  var guide = document.createElementNS(NS, "svg");
  guide.setAttribute("class", "board__guide"); guide.setAttribute("viewBox", "0 0 3 3"); guide.setAttribute("preserveAspectRatio", "none"); guide.setAttribute("aria-hidden", "true");
  guide.innerHTML = '<path d="' + gd + '" fill="none" vector-effect="non-scaling-stroke"/>';
  board.appendChild(guide);

  // squares (each can show the shape of the piece that belongs there)
  for (var i = 0; i < N; i++) {
    var s = document.createElement("button");
    s.type = "button"; s.className = "slot"; s.dataset.i = i;
    s.setAttribute("aria-label", "Square " + (i + 1) + " of 9, row " + (Math.floor(i / 3) + 1) + ", column " + (i % 3 + 1));
    s.innerHTML = '<i class="ghost"></i>';
    s.firstChild.style.setProperty("--clip", "url(#jig" + i + ")");
    s.firstChild.style.clipPath = "url(#jig" + i + ")";
    s.firstChild.style.webkitClipPath = "url(#jig" + i + ")";
    s.addEventListener("click", onSlot);
    board.appendChild(s); slots.push(s);
  }
  // pieces
  for (i = 0; i < N; i++) {
    var p = document.createElement("div");
    p.className = "piece"; p.dataset.i = i;
    p.setAttribute("role", "button"); p.tabIndex = 0; p.setAttribute("aria-pressed", "false");
    p.setAttribute("aria-label", "Puzzle piece, row " + (Math.floor(i / 3) + 1) + " column " + (i % 3 + 1) + " of the Eiffel Tower picture");
    p.style.setProperty("--row", Math.floor(i / 3)); p.style.setProperty("--col", i % 3);
    p.style.setProperty("--tilt", ((rnd(i + 40) - 0.5) * 7).toFixed(1) + "deg");
    p.innerHTML = '<span class="piece__in"><span class="piece__face piece__front"></span><span class="piece__face piece__back"></span></span>';
    [].forEach.call(p.querySelectorAll(".piece__face"), function (f) { f.style.clipPath = "url(#jig" + p.dataset.i + ")"; f.style.webkitClipPath = f.style.clipPath; });
    p.addEventListener("pointerdown", onDown);
    p.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleSelect(this); } });
    pieces.push(p);
  }
  function showSlip(i, slot) {
    if (slip) slip.remove();
    var f = frame.getBoundingClientRect(), r = slot.getBoundingClientRect();
    slip = document.createElement("p"); slip.className = "slip"; slip.setAttribute("role", "status");
    slip.style.setProperty("--r", (rnd(i + 9) > 0.5 ? 2.2 : -2.4) + "deg");
    slip.innerHTML = '<span class="slip__n hand">piece ' + found + '</span>' + FACTS[i].long;
    frame.appendChild(slip);
    var w = slip.offsetWidth, h = slip.offsetHeight;
    var left = Math.max(4, Math.min(f.width - w - 4, r.left - f.left + r.width / 2 - w / 2));
    var top = Math.max(4, Math.min(f.height - h - 4, r.top - f.top + r.height / 2 - h / 2));
    slip.style.left = left + "px"; slip.style.top = top + "px";
    var mine = slip; setTimeout(function () { mine.remove(); if (slip === mine) slip = null; }, reduce.matches ? 6000 : 4700);
  }

  function shuffleTray() {
    var rest = pieces.filter(function (p) { return !p.classList.contains("is-placed"); });
    for (var k = rest.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = rest[k]; rest[k] = rest[j]; rest[j] = t; }
    rest.forEach(function (p) { tray.appendChild(p); });
  }
  function burst(el, n) {
    if (reduce.matches) return;
    var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (var k = 0; k < n; k++) {
      var st = document.createElementNS(NS, "svg"); st.setAttribute("viewBox", "0 0 24 24"); st.setAttribute("class", "pop");
      st.innerHTML = '<path d="M12 2.8l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.7 6.2 20.1l1.5-6.4L2.8 9.4l6.5-.6z" fill="currentColor"/>';
      var a = Math.random() * 6.283, d = 40 + Math.random() * 60;
      st.style.left = cx + "px"; st.style.top = cy + "px";
      st.style.setProperty("--dx", Math.cos(a) * d + "px"); st.style.setProperty("--dy", Math.sin(a) * d + "px");
      document.body.appendChild(st);
      setTimeout(function (x) { x.remove(); }, 1000, st);
    }
  }

  function clearSelect() {
    if (selected) { selected.classList.remove("is-selected"); selected.setAttribute("aria-pressed", "false"); }
    selected = null; root.classList.remove("has-selection");
  }
  function toggleSelect(p) {
    if (p.classList.contains("is-placed")) return;
    if (selected === p) { clearSelect(); say(""); return; }
    clearSelect(); selected = p; p.classList.add("is-selected"); p.setAttribute("aria-pressed", "true");
    root.classList.add("has-selection"); say("Now choose a square on the board.");
    AP.sound.click();
  }

  function place(p, slot, quiet) {
    var i = +p.dataset.i;
    p.classList.remove("is-selected", "is-drag"); p.style.transform = "";
    p.classList.add("is-placed", "just-placed"); p.setAttribute("aria-pressed", "true"); p.tabIndex = -1; p.removeAttribute("role");
    slot.appendChild(p); slot.disabled = true;
    slot.setAttribute("aria-label", "Square " + (i + 1) + ", filled");
    found++;
    if (!quiet) {
      AP.sound.click("star"); burst(slot, 9);
      say("Piece " + found + " of " + N + " is home."); showSlip(i, slot);
      requestAnimationFrame(function () { p.classList.add("is-flipped"); });
      setTimeout(function () { if (!root.classList.contains("is-solved")) p.classList.remove("is-flipped"); }, reduce.matches ? 200 : 2200);
    }
    clearSelect();
    if (found === N) complete(!!quiet);
  }

  function tryPlace(p, slot) {
    if (!slot || slot.disabled) return;
    if (+p.dataset.i === +slot.dataset.i) place(p, slot);
    else {
      slot.classList.remove("is-wrong"); void slot.offsetWidth; slot.classList.add("is-wrong");
      say("Not quite. Look at the lines of the tower and try another square.");
      AP.sound.click("close"); clearSelect();
    }
  }
  function onSlot() { if (selected) tryPlace(selected, this); }

  // drag (mouse, pen, touch). The piece grows to board size while you hold it, and snaps to the nearest square when you let go.
  var near = null;
  function setNear(s) { if (near === s) return; if (near) near.classList.remove("is-near"); near = s; if (s) s.classList.add("is-near"); }
  function nearestSlot(cx, cy, w) {
    var best = null, bd = w * 0.8;
    slots.forEach(function (s) {
      if (s.disabled) return;
      var r = s.getBoundingClientRect(), d = Math.hypot(cx - (r.left + r.width / 2), cy - (r.top + r.height / 2));
      if (d < bd) { bd = d; best = s; }
    });
    return best;
  }
  function onDown(e) {
    var p = this;
    if (p.classList.contains("is-placed") || (e.button && e.button !== 0)) return;
    var r = p.getBoundingClientRect(), cell = board.clientWidth / 3, pcw = p.offsetWidth / (1 + 2 * M);
    drag = { p: p, id: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false, c0x: r.left + r.width / 2, c0y: r.top + r.height / 2, s: cell / pcw, cell: cell, cx: 0, cy: 0 };
    drag.ox = e.clientX - drag.c0x; drag.oy = e.clientY - drag.c0y;
    try { p.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    p.addEventListener("pointermove", onMove); p.addEventListener("pointerup", onUp); p.addEventListener("pointercancel", onUp);
  }
  function onMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) { drag.moved = true; drag.p.classList.add("is-drag"); clearSelect(); root.classList.add("has-selection"); }
    if (!drag.moved) return;
    var s = drag.s;
    drag.cx = e.clientX - drag.ox * s; drag.cy = e.clientY - drag.oy * s; // keep the spot you grabbed under your finger
    drag.p.style.transform = "translate(" + (drag.cx - drag.c0x) + "px," + (drag.cy - drag.c0y) + "px) scale(" + s + ") rotate(-2deg)";
    setNear(nearestSlot(drag.cx, drag.cy, drag.cell));
  }
  function onUp(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var p = drag.p, moved = drag.moved, target = near;
    p.removeEventListener("pointermove", onMove); p.removeEventListener("pointerup", onUp); p.removeEventListener("pointercancel", onUp);
    try { p.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    drag = null; setNear(null); root.classList.remove("has-selection");
    if (!moved) { toggleSelect(p); return; }
    p.classList.remove("is-drag"); p.style.transform = "";
    if (target) tryPlace(p, target);
  }

  function complete(quiet) {
    root.classList.add("is-solved");
    setTimeout(function () {
      pieces.forEach(function (p) { p.classList.add("is-flipped"); });
      done.hidden = false; flipAll.hidden = false; solveBtn.hidden = true; shuffleBtn.hidden = true; hintBtn.hidden = true;
      say("Solved. The painting behind the tower is a train carriage.");
      AP.sound.click("star");
      for (var k = 0; k < 4; k++) setTimeout(function () { burst(board, 12); }, k * 220);
    }, quiet ? 400 : 1500);
  }

  shuffleBtn.addEventListener("click", function () { shuffleTray(); say("Shuffled."); AP.sound.click(); });
  solveBtn.addEventListener("click", function () {
    clearSelect();
    pieces.filter(function (p) { return !p.classList.contains("is-placed"); }).forEach(function (p, k) {
      setTimeout(function () { place(p, slots[+p.dataset.i], true); }, reduce.matches ? 0 : k * 150);
    });
    solveBtn.hidden = true; shuffleBtn.hidden = true; hintBtn.hidden = true;
  });
  var showingBack = true;
  flipAll.addEventListener("click", function () {
    showingBack = !showingBack;
    pieces.forEach(function (p) { p.classList.toggle("is-flipped", showingBack); });
    flipAll.textContent = showingBack ? "Show the tower again" : "Show what's behind";
    AP.sound.click();
  });

  var hintBtn = document.getElementById("hintBtn");
  hintBtn.addEventListener("click", function () {
    var rest = pieces.filter(function (p) { return !p.classList.contains("is-placed"); });
    if (!rest.length) return;
    if (!selected) toggleSelect(rest[Math.floor(Math.random() * rest.length)]);
    var sl = slots[+selected.dataset.i];
    sl.classList.remove("is-hint"); void sl.offsetWidth; sl.classList.add("is-hint");
    say("The square that pulses is where it goes.");
    setTimeout(function () { sl.classList.remove("is-hint"); }, 2200);
  });
  var starBtn = document.getElementById("puzzleStar");
  function syncStar() { var on = AP.stars.has("puzzle"); starBtn.setAttribute("aria-pressed", String(on)); starBtn.querySelector("span").textContent = on ? "Starred" : "Star this room"; }
  starBtn.addEventListener("click", function () { AP.stars.toggle("puzzle"); AP.sound.click("star"); syncStar(); });
  document.addEventListener("stars:change", syncStar);
  syncStar();

  shuffleTray();
  say("Nine pieces. Pick one up and drop it near its place on the board.");
})();
