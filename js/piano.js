/* The piano: a playable keyboard. Mouse, touch (several fingers, and glide across keys) and the computer keyboard.
   It makes its own sound with the Web Audio API, so it plays even when the site's ambient sound is off. */
(function () {
  "use strict";
  var AP = window.AP, root = document.getElementById("piano");
  if (!root) return;
  var keysEl = document.getElementById("keys"), status = document.getElementById("pianoStatus");
  var hearBtn = document.getElementById("pianoHear"), starBtn = document.getElementById("pianoStar");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var narrow = window.matchMedia("(max-width: 640px)");
  var NAMES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
  var WHITE = [0, 2, 4, 5, 7, 9, 11];

  /* ---------- sound ---------- */
  var ctx = null, out = null, voices = [];
  function audio() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(ctx.destination);
    out = ctx.createGain(); out.gain.value = 0.9; out.connect(comp);
    // a small warm room: noise that fades away
    var len = Math.floor(ctx.sampleRate * 1.7), imp = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var c = 0; c < 2; c++) { var d = imp.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    var conv = ctx.createConvolver(); conv.buffer = imp;
    var wet = ctx.createGain(); wet.gain.value = 0.2;
    out.connect(conv); conv.connect(wet); wet.connect(comp);
    return true;
  }
  function freq(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function start(m, vel) {
    if (!audio()) return null;
    var t = ctx.currentTime, f = freq(m), v = { m: m, nodes: [], t: t };
    var tc = Math.max(0.28, 1.15 - (m - 40) * 0.016); // higher notes die away sooner
    var master = ctx.createGain(); master.gain.value = 0.0001;
    var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(Math.min(11000, f * 9 + 1500), t); lp.frequency.exponentialRampToValueAtTime(Math.min(3200, f * 3 + 700), t + 0.6);
    master.gain.setValueAtTime(0.0001, t); master.gain.linearRampToValueAtTime((vel || 0.8) * 0.3, t + 0.006);
    master.connect(lp); lp.connect(out);
    [[1, 1, "sine"], [2, 0.5, "sine"], [3, 0.24, "sine"], [4, 0.14, "triangle"], [5, 0.07, "sine"], [6, 0.04, "sine"]].forEach(function (p, i) {
      var o = ctx.createOscillator(); o.type = p[2]; o.frequency.value = f * p[0] * (i === 0 ? 1 : 1.0006 * (1 + i * 0.00015)); // a hair out of tune, like strings
      var g = ctx.createGain(); g.gain.setValueAtTime(p[1], t);
      g.gain.setTargetAtTime(p[1] * 0.0001, t + 0.02, tc / (1 + i * 0.55));
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 7); v.nodes.push(o);
    });
    // the hammer: a tiny knock
    var nb = ctx.createBuffer(1, 1200, ctx.sampleRate), nd = nb.getChannelData(0);
    for (var i = 0; i < 1200; i++) nd[i] = (Math.random() * 2 - 1) * (1 - i / 1200);
    var ns = ctx.createBufferSource(); ns.buffer = nb;
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = Math.min(5000, f * 3); bp.Q.value = 0.7;
    var ng = ctx.createGain(); ng.gain.value = 0.18 * (vel || 0.8);
    ns.connect(bp); bp.connect(ng); ng.connect(out); ns.start(t);
    v.master = master;
    voices.push(v);
    if (voices.length > 24) stop(voices[0], true);
    return v;
  }
  function stop(v, fast) {
    if (!v || v.done) return;
    v.done = true;
    var t = ctx.currentTime;
    v.master.gain.cancelScheduledValues(t);
    v.master.gain.setValueAtTime(Math.max(v.master.gain.value, 0.0001), t);
    v.master.gain.setTargetAtTime(0.0001, t, fast ? 0.03 : 0.16); // the felt damper
    setTimeout(function () { v.nodes.forEach(function (o) { try { o.stop(); } catch (e) { /* already stopped */ } }); }, 900);
    var i = voices.indexOf(v); if (i !== -1) voices.splice(i, 1);
  }

  /* ---------- the keys ---------- */
  var keys = {}, startMidi = 60, count = 15, mode = "";
  var LETTERS = { a: 60, w: 61, s: 62, e: 63, d: 64, f: 65, t: 66, g: 67, y: 68, h: 69, u: 70, j: 71, k: 72, o: 73, l: 74, p: 75, ";": 76, "'": 77 };
  var LETTER_OF = {}; Object.keys(LETTERS).forEach(function (k) { LETTER_OF[LETTERS[k]] = k; });

  function build() {
    var m = narrow.matches ? "small" : "big";
    if (m === mode) return; mode = m;
    Object.keys(keys).forEach(function (k) { release(+k); });
    keysEl.innerHTML = ""; keys = {};
    // desktop: C4 to C6 (fifteen white keys). Phones: F4 to F5 (eight white keys), so the keys stay big enough to press.
    startMidi = m === "big" ? 60 : 65; count = m === "big" ? 15 : 8;
    keysEl.style.setProperty("--n", count);
    var w = 0, endMidi = startMidi, seen = 0;
    for (endMidi = startMidi; seen < count; endMidi++) if (WHITE.indexOf(endMidi % 12) !== -1) { seen++; if (seen === count) break; }
    for (var mi = startMidi; mi <= endMidi; mi++) {
      var pc = mi % 12, isWhite = WHITE.indexOf(pc) !== -1;
      var b = document.createElement("button");
      b.type = "button"; b.className = "key" + (isWhite ? "" : " key--black"); b.dataset.m = mi;
      b.setAttribute("aria-label", NAMES[pc] + " " + (Math.floor(mi / 12) - 1));
      b.innerHTML = '<span class="key__k">' + (LETTER_OF[mi] || "") + "</span>";
      if (isWhite) { w++; } else { b.style.left = "calc(100% / " + count + " * " + w + " - 100% / " + count + " * 0.3)"; }
      keysEl.appendChild(b); keys[mi] = b;
    }
    // the black keys sit absolutely inside the flex row, so move them after the whites to keep tab order left to right is not needed; the DOM order is already left to right.
  }

  var down = {}; // midi -> {v, pointers:count}
  function press(mi, vel) {
    if (!keys[mi] || down[mi]) return;
    var v = start(mi, vel);
    if (AP.sound && AP.sound.duck) AP.sound.duck(3500);
    down[mi] = { v: v };
    keys[mi].classList.add("is-down");
    star(keys[mi]);
    var n = Object.keys(down).length;
    if (!played) { played = true; say(""); }
    noteLog(mi);
  }
  function release(mi) {
    var d = down[mi]; if (!d) return;
    stop(d.v);
    delete down[mi];
    if (keys[mi]) keys[mi].classList.remove("is-down");
  }
  function star(el) {
    if (reduce.matches) return;
    var r = el.getBoundingClientRect(), s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "notestar"); s.setAttribute("aria-hidden", "true");
    s.innerHTML = '<path d="M12 2.8l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.7 6.2 20.1l1.5-6.4L2.8 9.4l6.5-.6z" fill="currentColor"/>';
    s.style.left = (r.left + r.width / 2) + "px"; s.style.top = (r.top + 4) + "px";
    s.style.setProperty("--dx", ((Math.random() - 0.5) * 50) + "px");
    document.body.appendChild(s);
    setTimeout(function () { s.remove(); }, 1350);
  }

  var played = false;
  function say(t) { status.textContent = t; }
  say("Go on. Any key.");

  /* a little secret: play the first notes of a famous tune (a hint, not a rule) and the piano notices */
  var log = [], TUNE = [76, 75, 76, 75, 76, 71, 74, 72, 69];
  function noteLog(mi) {
    log.push(mi); log = log.slice(-TUNE.length);
    if (log.join() === TUNE.join()) { log = []; say("You know that one. Beethoven would be proud."); }
  }

  /* ---------- pointers: press, glide across keys, several fingers at once ---------- */
  var ptrs = {};
  function keyAt(x, y) {
    var el = document.elementFromPoint(x, y);
    el = el && el.closest ? el.closest(".key") : null;
    return el && keysEl.contains(el) ? +el.dataset.m : null;
  }
  keysEl.addEventListener("pointerdown", function (e) {
    if (e.button && e.button !== 0) return;
    var mi = keyAt(e.clientX, e.clientY); if (mi === null) return;
    e.preventDefault();
    try { keysEl.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    ptrs[e.pointerId] = mi; press(mi, 0.55 + Math.min(0.4, (e.pressure || 0.5) * 0.5));
  });
  keysEl.addEventListener("pointermove", function (e) {
    if (!(e.pointerId in ptrs)) return;
    var mi = keyAt(e.clientX, e.clientY), cur = ptrs[e.pointerId];
    if (mi === null || mi === cur) return;
    ptrs[e.pointerId] = mi;
    var still = Object.keys(ptrs).some(function (k) { return +k !== e.pointerId && ptrs[k] === cur; });
    if (!still) release(cur);
    press(mi, 0.7);
  });
  function up(e) {
    if (!(e.pointerId in ptrs)) return;
    var cur = ptrs[e.pointerId]; delete ptrs[e.pointerId];
    var still = Object.keys(ptrs).some(function (k) { return ptrs[k] === cur; });
    if (!still) release(cur);
  }
  keysEl.addEventListener("pointerup", up); keysEl.addEventListener("pointercancel", up);
  keysEl.addEventListener("contextmenu", function (e) { e.preventDefault(); });

  /* ---------- the computer keyboard (only while the piano is on screen) ---------- */
  var inView = false;
  new IntersectionObserver(function (en) { inView = en[0].isIntersecting; if (!inView) Object.keys(down).forEach(function (k) { release(+k); }); }, { threshold: 0.2 }).observe(root);
  var held = {};
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var onKey = e.target && e.target.classList && e.target.classList.contains("key");
    if (onKey && (e.key === " " || e.key === "Enter")) { e.preventDefault(); if (!e.repeat) { press(+e.target.dataset.m, 0.8); held[e.code] = +e.target.dataset.m; } return; }
    if (!inView || e.repeat) return;
    var k = e.key.toLowerCase(), mi = LETTERS[k];
    if (mi === undefined || !keys[mi]) return;
    e.preventDefault(); held[e.code] = mi; press(mi, 0.8);
  });
  document.addEventListener("keyup", function (e) {
    if (e.code in held) { var mi = held[e.code]; delete held[e.code]; release(mi); }
  });
  window.addEventListener("blur", function () { Object.keys(down).forEach(function (k) { release(+k); }); });

  /* ---------- "Hear one first" plays a few notes and the keys press themselves ---------- */
  var playing = false;
  hearBtn.addEventListener("click", function () {
    if (playing) return; playing = true; hearBtn.disabled = true; say("Listen.");
    var seq = [[76, 260], [75, 260], [76, 260], [75, 260], [76, 260], [71, 260], [74, 260], [72, 260], [69, 900]];
    if (narrow.matches) { /* all of these fit between F4 and F5 */ }
    var t = 0;
    seq.forEach(function (n) {
      setTimeout(function () { press(n[0], 0.75); setTimeout(function () { release(n[0]); }, Math.max(150, n[1] - 30)); }, t);
      t += n[1];
    });
    setTimeout(function () { playing = false; hearBtn.disabled = false; say("Your turn."); }, t + 400);
  });

  function syncStar() { var on = AP.stars.has("piano"); starBtn.setAttribute("aria-pressed", String(on)); starBtn.querySelector("span").textContent = on ? "Starred" : "Star this room"; }
  starBtn.addEventListener("click", function () { AP.stars.toggle("piano"); if (AP.sound) AP.sound.click("star"); syncStar(); });
  document.addEventListener("stars:change", syncStar);
  syncStar();

  build();
  if (narrow.addEventListener) narrow.addEventListener("change", build); else narrow.addListener(build);
})();
