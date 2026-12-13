/* The games page: the rarest answer, plushie pairs, star catcher. Everything runs in the browser. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var store = {};
  try { store = JSON.parse(localStorage.getItem("ap-games") || "{}") || {}; } catch (e) { store = {}; }
  function save() { try { localStorage.setItem("ap-games", JSON.stringify(store)); } catch (e) { /* private mode */ } }

  /* ---------- picking a game ---------- */
  var picks = [].slice.call(document.querySelectorAll(".picker__btn"));
  var stopStars = function () {};
  function show(name) {
    picks.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.game === name)); });
    ["rare", "pairs", "stars"].forEach(function (g) { $("game-" + g).hidden = g !== name; });
    if (name !== "stars") stopStars();
    if (history.replaceState) history.replaceState(null, "", name === "rare" ? location.pathname : "#" + name);
  }
  picks.forEach(function (b) { b.addEventListener("click", function () { show(b.dataset.game); }); });
  var h = location.hash.replace("#", "");
  if (h === "pairs" || h === "stars") show(h);

  /* =====================================================
     1. The rarest answer
     ===================================================== */
  var QS = window.AP.rare, ROUNDS = 6, order, round, total, answered, cur;
  var ACR = { cpu: 1, gpu: 1, ram: 1, ssd: 1, hdd: 1, psu: 1, nfc: 1, vrm: 1, ice: 1, tgv: 1, hst: 1, sql: 1, php: 1, apl: 1, js: 1, sim: 1, bios: 1, cmos: 1, pcie: 1, pci: 1, nic: 1, asm: 1, pmic: 1, vb: 1, mic: 1, iii: 1, soc: 1, lidar: 0 };
  var SMALL = { of: 1, the: 1, and: 1, de: 1, la: 1, in: 1, to: 1, on: 1, a: 1, an: 1, des: 1, du: 1, at: 1 };
  function pretty(s) {
    return s.split(" ").map(function (w, i) {
      if (ACR[w]) return w.toUpperCase();
      if (i > 0 && SMALL[w]) return w;
      return w.charAt(0).toUpperCase() + w.slice(1);
    }).join(" ");
  }
  function norm(s) {
    s = s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ");
    s = s.replace(/[^a-z0-9+# ]+/g, " ").replace(/\s+/g, " ").trim();
    return s.replace(/^(the|a|an) /, "");
  }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
    return d[m][n];
  }
  function match(q, input) {
    var x = norm(input); if (!x) return null;
    var best = null, bestD = 99;
    q.a.forEach(function (ans) {
      ans.names.forEach(function (nm) {
        var n = norm(nm), d = n === x ? 0 : lev(n, x), lim = n.length >= 12 ? 2 : n.length >= 6 ? 1 : 0;
        if (d <= lim && (d < bestD || (d === bestD && ans.score > best.score))) { best = ans; bestD = d; }
      });
    });
    return best;
  }
  function shuffled(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function words(score) {
    return score === 0 ? "" : score <= 10 ? "Very common." : score <= 30 ? "Common." : score <= 60 ? "Fairly rare." : score <= 85 ? "Rare!" : "Very rare! Brilliant.";
  }

  var misses = 0, MAXMISS = 3;
  var form = $("rareForm"), input = $("rareInput"), goBtn = $("rareGo"), skipBtn = $("rareSkip");
  function startRare() {
    order = shuffled(QS.length).slice(0, ROUNDS); round = 0; total = 0;
    $("rareIntro").hidden = true; $("rareEnd").hidden = true; $("rarePlay").hidden = false;
    ask();
  }
  function ask() {
    cur = QS[order[round]]; answered = false; misses = 0; $("rareTry").textContent = "";
    $("rareCat").textContent = cur.cat;
    $("rareRound").textContent = "Question " + (round + 1) + " of " + ROUNDS;
    $("rareTotal").textContent = total + " points";
    $("rareQ").textContent = cur.q;
    $("rareResult").hidden = true; $("rareBar").style.width = "0";
    input.value = ""; input.disabled = false; goBtn.disabled = false; skipBtn.disabled = false;
    input.focus({ preventScroll: true });
  }
  function reveal(ans, said) {
    answered = true; input.disabled = true; goBtn.disabled = true; skipBtn.disabled = true;
    var pts = ans ? ans.score : 0; total += pts;
    $("rareTotal").textContent = total + " points";
    var says = $("rareSays");
    if (ans) says.innerHTML = "<strong></strong> " + words(pts) + " You get " + pts + " point" + (pts === 1 ? "" : "s") + ".";
    else if (said) says.innerHTML = "<strong></strong> wasn't on my list after three tries, so that's 0. It might still be right: my lists aren't complete.";
    else says.textContent = "Skipped. 0 points.";
    var strong = says.querySelector("strong"); if (strong) strong.textContent = '"' + said.trim() + '"';
    $("rareNum").textContent = pts;
    var rarer = cur.a.filter(function (a) { return a !== ans; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
    $("rareMore").innerHTML = "Rarer answers you could have given: " + rarer.map(function (a) { return "<b>" + pretty(a.names[0]) + "</b> (" + a.score + ")"; }).join(", ") + ".";
    $("rareNext").textContent = round === ROUNDS - 1 ? "See my score" : "Next question";
    $("rareTry").textContent = ""; $("rareResult").hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { $("rareBar").style.width = pts + "%"; }); });
    $("rareNext").focus({ preventScroll: true });
  }
  function finish() {
    $("rarePlay").hidden = true; $("rareEnd").hidden = false;
    var r = total / (ROUNDS * 100);
    $("rareFinal").textContent = total + " out of " + ROUNDS * 100;
    $("rareRank").textContent = r < 0.2 ? "Everyone's favourite answers. Safe, and a bit dull." : r < 0.4 ? "You know the usual suspects." : r < 0.6 ? "Now it's getting interesting." : r < 0.8 ? "Properly well read. Properly well wired." : "Absolutely obscure. I'm impressed.";
    var best = store.rareBest || 0;
    if (total > best) { store.rareBest = total; save(); $("rareBest").textContent = best ? "New best! The old one was " + best + "." : "That's your best so far."; }
    else $("rareBest").textContent = "Your best is " + best + ".";
    $("rareAgain").focus({ preventScroll: true });
  }
  $("rareStart").addEventListener("click", startRare);
  $("rareAgain").addEventListener("click", startRare);
  form.addEventListener("submit", function (e) {
    e.preventDefault(); if (answered) return;
    var v = input.value; if (!norm(v)) { input.focus(); return; }
    var hit = match(cur, v);
    if (hit) { $("rareTry").textContent = ""; reveal(hit, v); return; }
    misses++;
    if (misses >= MAXMISS) { $("rareTry").textContent = ""; reveal(null, v); return; }
    var left = MAXMISS - misses;
    $("rareTry").textContent = 'I don\'t have "' + v.trim() + '" on my list. Try a different answer (' + left + (left === 1 ? " try" : " tries") + " left), or skip.";
    input.focus(); input.select();
  });
  skipBtn.addEventListener("click", function () { if (!answered) reveal(null, ""); });
  $("rareNext").addEventListener("click", function () { round++; if (round >= ROUNDS) finish(); else ask(); });

  /* =====================================================
     2. Plushie pairs
     ===================================================== */
  var FACES = [
    ["assets/toys/corn.webp", "Corn the duck"], ["assets/toys/monkey.webp", "the monkey"], ["assets/toys/okarun.webp", "Okarun"], ["assets/toys/peach.webp", "Peach the teddy"],
    ["assets/toys/pusheen-1.webp", "Pusheen"], ["assets/toys/pusheen-2.webp", "Pusheen lying down"], ["assets/toys/pusheen-milk.webp", "Pusheen the milk carton"], ["assets/art/ink-cat.jpg", "the ink cat", true]
  ];
  var grid = $("pairs"), moves, open, lock, matched;
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.7 6.2 20.1l1.5-6.4L2.8 9.4l6.5-.6z" fill="currentColor"/></svg>';
  function dealPairs() {
    grid.innerHTML = ""; moves = 0; open = []; lock = false; matched = 0;
    $("pairsMoves").textContent = "0 turns"; $("pairsDone").textContent = "";
    $("pairsBest").textContent = store.pairsBest ? "Best: " + store.pairsBest + " turns" : "";
    var deck = [];
    FACES.forEach(function (f, i) { deck.push(i, i); });
    shuffled(deck.length).forEach(function (k) {
      var i = deck[k], f = FACES[i];
      var c = document.createElement("button");
      c.type = "button"; c.className = "card"; c.dataset.i = i;
      c.setAttribute("aria-label", "Card, face down");
      c.innerHTML = '<span class="card__in"><span class="card__f card__back">' + STAR + '</span><span class="card__f card__front"><img alt="" src="' + f[0] + '" width="200" height="250" decoding="async"' + (f[2] ? ' class="is-art"' : "") + "></span></span>";
      c.addEventListener("click", function () { flip(c); });
      grid.appendChild(c);
    });
  }
  function label(c, up) { c.setAttribute("aria-label", up ? FACES[+c.dataset.i][1] + ", face up" : "Card, face down"); }
  function flip(c) {
    if (lock || c.classList.contains("is-up") || c.classList.contains("is-matched")) return;
    c.classList.add("is-up"); label(c, true); open.push(c);
    if (open.length < 2) return;
    moves++; $("pairsMoves").textContent = moves + (moves === 1 ? " turn" : " turns");
    var a = open[0], b = open[1]; open = [];
    if (a.dataset.i === b.dataset.i) {
      [a, b].forEach(function (x) { x.classList.add("is-matched"); x.classList.remove("is-up"); x.setAttribute("aria-label", FACES[+x.dataset.i][1] + ", matched"); });
      if (++matched === FACES.length) {
        var best = store.pairsBest;
        if (!best || moves < best) { store.pairsBest = moves; save(); }
        $("pairsDone").textContent = "All eight pairs in " + moves + " turns." + (!best || moves < best ? " New best!" : "");
        $("pairsBest").textContent = "Best: " + store.pairsBest + " turns";
      }
    } else {
      lock = true;
      setTimeout(function () { [a, b].forEach(function (x) { x.classList.remove("is-up"); label(x, false); }); lock = false; }, reduce.matches ? 500 : 900);
    }
  }
  $("pairsAgain").addEventListener("click", dealPairs);
  dealPairs();

  /* =====================================================
     3. Star catcher
     ===================================================== */
  var cv = $("starsCanvas"), g = cv.getContext("2d"), W = cv.width, H = cv.height;
  var running = false, raf = 0, lastT = 0, items, score, timeLeft, bx, spawnT, keys = { l: false, r: false }, bgStars = [];
  var BW = 96, BY = H - 58;
  for (var i = 0; i < 40; i++) bgStars.push([Math.random() * W, Math.random() * H, Math.random() * 1.4 + 0.4, Math.random() * 0.5 + 0.2]);
  function starPath(x, y, r, rot) {
    g.beginPath();
    for (var k = 0; k < 10; k++) { var a = rot - Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    g.closePath();
  }
  function draw() {
    g.clearRect(0, 0, W, H);
    g.fillStyle = "#efe8e5";
    bgStars.forEach(function (s) { g.globalAlpha = s[3]; g.fillRect(s[0], s[1], s[2], s[2]); });
    g.globalAlpha = 1;
    items.forEach(function (it) {
      if (it.star) { starPath(it.x, it.y, it.r, it.rot); g.fillStyle = "#efe8e5"; g.fill(); g.strokeStyle = "#c9566f"; g.lineWidth = 2; g.stroke(); }
      else {
        g.beginPath();
        for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6, rr = it.r * (k % 2 ? 0.82 : 1.05); g.lineTo(it.x + Math.cos(a + it.rot) * rr, it.y + Math.sin(a + it.rot) * rr); }
        g.closePath(); g.fillStyle = "#2a1530"; g.fill(); g.strokeStyle = "#b78ab9"; g.lineWidth = 2; g.stroke();
        g.fillStyle = "#b78ab9"; g.fillRect(it.x - 5, it.y - 1.5, 10, 3);
      }
    });
    // the tray
    g.fillStyle = "#5b3b2b"; g.beginPath(); g.roundRect ? g.roundRect(bx - BW / 2, BY, BW, 22, [2, 2, 12, 12]) : g.rect(bx - BW / 2, BY, BW, 22); g.fill();
    g.fillStyle = "#8a6247"; g.fillRect(bx - BW / 2 - 4, BY - 3, BW + 8, 6);
  }
  function tick(t) {
    if (!running) return;
    var dt = Math.min(0.05, (t - lastT) / 1000); lastT = t;
    timeLeft -= dt;
    var dir = (keys.r ? 1 : 0) - (keys.l ? 1 : 0); bx = Math.max(BW / 2, Math.min(W - BW / 2, bx + dir * 460 * dt));
    spawnT -= dt;
    var elapsed = 30 - timeLeft;
    if (spawnT <= 0) {
      spawnT = Math.max(0.28, 0.62 - elapsed * 0.01);
      var star = Math.random() > 0.24;
      items.push({ x: 24 + Math.random() * (W - 48), y: -20, r: star ? 17 : 19, v: 150 + elapsed * 5 + Math.random() * 70, star: star, rot: Math.random() * 6, spin: (Math.random() - 0.5) * 3 });
    }
    items = items.filter(function (it) {
      it.y += it.v * dt; it.rot += it.spin * dt;
      if (it.y + it.r >= BY - 3 && it.y - it.r <= BY + 22 && Math.abs(it.x - bx) < BW / 2 + it.r * 0.5) { score += it.star ? 1 : -2; $("starsScore").textContent = score + (Math.abs(score) === 1 ? " point" : " points"); return false; }
      return it.y < H + 30;
    });
    $("starsTime").textContent = Math.max(0, Math.ceil(timeLeft)) + " s";
    draw();
    if (timeLeft <= 0) { end(); return; }
    raf = requestAnimationFrame(tick);
  }
  function end() {
    running = false; cancelAnimationFrame(raf); $("starsGo").disabled = false; $("starsGo").textContent = "Play again";
    var best = store.starsBest || 0, msg = "Time! " + score + (Math.abs(score) === 1 ? " point." : " points.");
    if (score > best) { store.starsBest = score; save(); msg += best ? " New best!" : " That's your first score."; }
    $("starsMsg").textContent = msg; $("starsBest").textContent = "Best: " + (store.starsBest || 0);
  }
  stopStars = function () { if (running) { running = false; cancelAnimationFrame(raf); $("starsGo").disabled = false; $("starsGo").textContent = "Start"; $("starsMsg").textContent = ""; } };
  function startStars() {
    items = []; score = 0; timeLeft = 30; bx = W / 2; spawnT = 0.3; keys.l = keys.r = false;
    $("starsScore").textContent = "0 points"; $("starsMsg").textContent = ""; $("starsGo").disabled = true;
    running = true; lastT = performance.now(); cv.focus({ preventScroll: true });
    raf = requestAnimationFrame(tick);
  }
  $("starsGo").addEventListener("click", startStars);
  function toCanvas(e) { var r = cv.getBoundingClientRect(); return (e.clientX - r.left) / r.width * W; }
  cv.addEventListener("pointermove", function (e) { if (running) bx = Math.max(BW / 2, Math.min(W - BW / 2, toCanvas(e))); });
  cv.addEventListener("pointerdown", function (e) { if (running) { bx = Math.max(BW / 2, Math.min(W - BW / 2, toCanvas(e))); try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } } });
  document.addEventListener("keydown", function (e) {
    if (!running) return;
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") { keys.l = true; e.preventDefault(); }
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") { keys.r = true; e.preventDefault(); }
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keys.l = false;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keys.r = false;
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden) stopStars(); });
  items = []; bx = W / 2; draw();
  $("starsBest").textContent = store.starsBest ? "Best: " + store.starsBest : "";
})();
