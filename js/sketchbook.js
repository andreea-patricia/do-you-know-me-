/* The sketchbook: a spiral-bound book whose pages really turn, with margin doodles, plushies on the desk and a lot of small secrets. */
(function () {
  "use strict";
  var AP = window.AP, book = document.getElementById("book");
  if (!book || !AP.data.sketchbook) return;
  var ART = AP.data.sketchbook, N = ART.length;
  var prevBtn = document.getElementById("prevPage"), nextBtn = document.getElementById("nextPage");
  var countEl = document.getElementById("pageCount"), statusEl = document.getElementById("bookStatus");
  var desk = book.parentNode, room = document.getElementById("sketch");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var leaves = [], cur = 0, busy = false, turnTimes = [];

  function rnd(n) { var x = Math.sin(n * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; }
  function leaf(front, back) {
    var l = document.createElement("div"); l.className = "leaf";
    l.innerHTML = '<div class="leaf__face leaf__front"></div><div class="leaf__face leaf__back"></div>';
    l.firstChild.appendChild(front); if (back) l.lastChild.appendChild(back);
    l.style.zIndex = String(100 - leaves.length);
    book.appendChild(l); leaves.push(l); return l;
  }

  /* ---------- secrets ---------- */
  var TOTAL = 16, found = {};
  try { found = JSON.parse(localStorage.getItem("ap-secrets") || "{}") || {}; } catch (e) { found = {}; }
  var secretEl = document.getElementById("secretCount"), toastEl = null, toastT;
  document.getElementById("secretTotal").textContent = TOTAL;
  function count() { return Object.keys(found).length; }
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("p"); toastEl.className = "toast hand"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("is-on"); }, 3800);
  }
  function secret(id, msg) {
    if (found[id]) { if (msg) toast(msg); return false; }
    found[id] = 1;
    try { localStorage.setItem("ap-secrets", JSON.stringify(found)); } catch (e) { /* private mode */ }
    secretEl.textContent = count();
    AP.sound.click("star");
    toast((msg ? msg + "  " : "") + "Secret " + count() + " of " + TOTAL + ".");
    if (count() === TOTAL) setTimeout(function () { toast("You found every secret. You're my favourite visitor."); partyPals(); }, 4000);
    return true;
  }
  secretEl.textContent = count();

  /* ---------- the book ---------- */
  var cover = el('<button class="cover" type="button" aria-label="Open the sketchbook"><span class="cover__label"><span class="cover__name hand">Andreea-Patricia\'s</span><span class="cover__title hand">sketchbook</span><span class="cover__tap">tap to open</span></span><svg class="cover__star" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 2.8l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.7 6.2 20.1l1.5-6.4L2.8 9.4l6.5-.6z" fill="#efe8e5"/></svg></button>');
  cover.addEventListener("click", function () { if (cur === 0) go(1); });
  leaf(cover);

  var HIDDEN = { 1: { id: "star-a", cls: "hs--a" }, 4: { id: "star-b", cls: "hs--b" }, 8: { id: "star-c", cls: "hs--c" } };
  ART.forEach(function (a, i) {
    var page = el('<div class="page"><div class="doodles"></div><button class="art" type="button" aria-label="Look closer: ' + a.title + '"><img alt="" width="' + a.w + '" height="' + a.h + '" decoding="async"></button><p class="page__cap"><span class="page__text"><span class="page__title hand"></span><span class="page__med"></span></span><span class="page__n hand"></span></p><button class="peel" type="button" tabindex="-1" aria-hidden="true"></button></div>');
    var img = page.querySelector("img"); img.src = a.src; img.alt = a.alt; if (i > 1) img.loading = "lazy";
    page.querySelector(".page__title").textContent = a.title;
    page.querySelector(".page__med").textContent = a.medium;
    page.querySelector(".page__n").textContent = (i + 1) + " / " + N;
    var art = page.querySelector(".art");
    art.style.setProperty("--tilt", ((rnd(i) - 0.5) * 3.2).toFixed(2) + "deg");
    art.addEventListener("click", function () { if (!swiped) openBox(a); });
    page.querySelector(".peel").addEventListener("click", function () { go(1); });
    var dl = page.querySelector(".doodles");
    (a.dd || []).forEach(function (d) {
      var node = document.createElement(d[0] === "note" ? "p" : "div");
      node.className = "doodle" + (d[0] === "note" ? " note hand" : "");
      if (d[0] === "note") { node.textContent = d[1]; node.style.cssText = "left:" + d[2] + "%;top:" + d[3] + "%;rotate:" + d[4] + "deg"; }
      else { node.innerHTML = AP.doodle(d[0]); node.style.cssText = "left:" + d[1] + "%;top:" + d[2] + "%;width:" + (d[3] * 1.35) + "%;rotate:" + d[4] + "deg"; }
      dl.appendChild(node);
    });
    if (HIDDEN[i]) {
      var hs = el('<button class="hs ' + HIDDEN[i].cls + '" type="button" aria-label="A tiny star hidden in the margin"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.7 6.2 20.1l1.5-6.4L2.8 9.4l6.5-.6z"/></svg></button>');
      hs.addEventListener("click", function () {
        if (hs.classList.contains("is-found")) return;
        hs.classList.add("is-found");
        if (!AP.stars.has(HIDDEN[i].id)) AP.stars.toggle(HIDDEN[i].id);
        secret(HIDDEN[i].id, "A hidden star. It's yours now.");
      });
      if (found[HIDDEN[i].id]) hs.classList.add("is-found");
      page.appendChild(hs);
    }
    if (a.src.indexOf("mug-orange") > -1) {
      var st = el('<button class="stain" type="button" aria-label="A ring on the paper, left by a mug"></button>');
      st.addEventListener("click", function () { secret("stain", "That ring is from a mug. I'm very sorry, sketchbook."); });
      page.appendChild(st);
    }
    leaf(page, el('<div></div>'));
  });

  var end = el('<div class="endpage"><p class="hand">That\'s all of them. For now.</p><p>The pages fill up quickly.</p><button class="btn btn--quiet" id="sketchStar" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2.8l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.7 6.2 20.1l1.5-6.4L2.8 9.4l6.5-.6z" fill="currentColor"/></svg><span>Star this room</span></button></div>');
  leaf(end, el('<div></div>'));
  var spiral = document.createElement("div"); spiral.className = "spiral"; spiral.setAttribute("aria-hidden", "true"); book.appendChild(spiral);

  var starBtn = document.getElementById("sketchStar");
  function syncStar() { var on = AP.stars.has("sketchbook"); starBtn.setAttribute("aria-pressed", String(on)); starBtn.querySelector("span").textContent = on ? "Starred" : "Star this room"; }
  starBtn.addEventListener("click", function () { AP.stars.toggle("sketchbook"); AP.sound.click("star"); syncStar(); });
  document.addEventListener("stars:change", syncStar); syncStar();

  function paint() {
    leaves.forEach(function (l, i) {
      if (i === cur) { l.removeAttribute("inert"); l.removeAttribute("aria-hidden"); } else { l.setAttribute("inert", ""); l.setAttribute("aria-hidden", "true"); }
    });
    prevBtn.disabled = cur === 0 || busy;
    nextBtn.disabled = cur === leaves.length - 1 || busy;
    nextBtn.textContent = cur === 0 ? "Open the sketchbook" : cur >= leaves.length - 2 ? "Turn to the end" : "Turn the page";
    countEl.textContent = cur >= 1 && cur <= N ? "page " + cur + " of " + N : "";
    statusEl.textContent = cur === 0 ? "" : cur <= N ? "Page " + cur + " of " + N + ": " + ART[cur - 1].title + ", " + ART[cur - 1].medium + "." : "The last page.";
  }

  function go(dir) {
    if (busy) return;
    var to = cur + dir;
    if (to < 0 || to > leaves.length - 1) return;
    var l = dir > 0 ? leaves[cur] : leaves[to];
    AP.sound.paper(dir < 0);
    var now = Date.now(); turnTimes.push(now); turnTimes = turnTimes.filter(function (t) { return now - t < 7000; });
    if (turnTimes.length >= 5) { secret("impatient", "Easy! You'll tear it."); turnTimes = []; }
    if (reduce.matches) { l.classList.toggle("is-flipped", dir > 0); cur = to; paint(); return; }
    busy = true;
    var under = dir > 0 ? leaves[to] : null;
    if (under) under.classList.add("is-lit");
    if (dir > 0) l.classList.add("is-flipped", "anim-f"); else { l.classList.remove("is-flipped"); l.classList.add("anim-b"); }
    cur = to; paint();
    var finished = false;
    function fin(e) {
      if (finished || (e && e.target !== l)) return; finished = true;
      l.removeEventListener("animationend", fin);
      l.classList.remove("anim-f", "anim-b"); if (under) under.classList.remove("is-lit");
      busy = false; paint();
    }
    l.addEventListener("animationend", fin);
    setTimeout(fin, 1700);
  }
  nextBtn.addEventListener("click", function () { go(1); });
  prevBtn.addEventListener("click", function () { go(-1); });
  room.addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest("dialog")) return;
    if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1);
  });

  var sx = 0, sy = 0, swiped = false, tracking = false;
  book.style.touchAction = "pan-y";
  book.addEventListener("pointerdown", function (e) { sx = e.clientX; sy = e.clientY; tracking = true; swiped = false; });
  book.addEventListener("pointerup", function (e) {
    if (!tracking) return; tracking = false;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = true; go(dx < 0 ? 1 : -1); setTimeout(function () { swiped = false; }, 50); }
  });
  book.addEventListener("pointercancel", function () { tracking = false; });

  var box = document.getElementById("lightbox"), boxImg = document.getElementById("lightboxImg"), boxCap = document.getElementById("lightboxCap");
  function openBox(a) {
    if (!box.showModal) return;
    boxImg.src = a.src; boxImg.alt = a.alt; boxCap.textContent = a.title + ", " + a.medium;
    box.showModal(); AP.sound.click();
  }
  document.getElementById("lightboxClose").addEventListener("click", function () { box.close(); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });

  /* ---------- plushies on the desk ---------- */
  var PALS = [
    { id: "pusheen-2", img: "pusheen-2", w: 560, h: 341, cls: "pal--lie from-l", name: "Pusheen, lying down", line: "Shhh. I'm asleep. This is my sleeping face." },
    { id: "okarun", img: "okarun", w: 465, h: 560, cls: "pal--okarun from-l", name: "Okarun in a cat costume", line: "Yes, it's a cat costume. No, I'm not a femboy >:(" },
    { id: "pusheen-1", img: "pusheen-1", w: 467, h: 560, cls: "pal--p1 from-l", name: "Pusheen", line: "I'm supervising. You're doing great." },
    { id: "pusheen-milk", img: "pusheen-milk", w: 396, h: 560, cls: "pal--milk from-r", name: "Pusheen the milk carton", line: "I am a carton of milk and also a cat." },
    { id: "peach", img: "peach", w: 402, h: 560, cls: "pal--peach from-r", name: "Peach the teddy", line: "Peach has seen every one of these drawings." },
    { id: "monkey", img: "monkey", w: 507, h: 560, cls: "pal--monkey from-r", name: "The monkey", line: "Long arms, short patience. Turn the page." }
  ];
  var palsEl = document.getElementById("pals"), bubble = null, bubbleT, palNodes = {};
  PALS.forEach(function (p, i) {
    var b = document.createElement("button"); b.type = "button"; b.className = "pal " + p.cls; b.setAttribute("aria-label", p.name + ". Tap to say hello.");
    b.style.setProperty("--d", (i * 0.7) + "s");
    b.innerHTML = '<img src="assets/toys/' + p.img + '.webp" alt="" width="' + p.w + '" height="' + p.h + '" loading="lazy" decoding="async">';
    b.addEventListener("click", function () {
      b.classList.remove("is-hop"); void b.offsetWidth; b.classList.add("is-hop", "is-out");
      clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove("is-out"); }, 4200);
      say(b, p.line); secret(p.id, "");
    });
    palsEl.appendChild(b); palNodes[p.id] = b;
  });
  function say(target, text) {
    if (!bubble) { bubble = document.createElement("p"); bubble.className = "bubble hand"; bubble.setAttribute("role", "status"); desk.appendChild(bubble); }
    bubble.textContent = text; bubble.classList.add("is-on");
    var d = desk.getBoundingClientRect(), r = target.getBoundingClientRect(), w = Math.min(240, d.width - 16);
    bubble.style.width = w + "px";
    var left = Math.max(8, Math.min(d.width - w - 8, r.left - d.left + r.width / 2 - w / 2));
    bubble.style.left = left + "px";
    bubble.style.top = Math.max(0, r.top - d.top - bubble.offsetHeight - 10) + "px";
    clearTimeout(bubbleT); bubbleT = setTimeout(function () { bubble.classList.remove("is-on"); }, 3600);
  }
  function partyPals() { Object.keys(palNodes).forEach(function (k, i) { setTimeout(function () { palNodes[k].classList.remove("is-hop"); void palNodes[k].offsetWidth; palNodes[k].classList.add("is-hop"); }, i * 160); }); }

  /* ---------- the pencil, rubber and sharpener ---------- */
  var scrawl = document.getElementById("scrawl");
  document.getElementById("propPencil").addEventListener("click", function () {
    scrawl.classList.remove("is-on"); void scrawl.offsetWidth; scrawl.classList.add("is-on");
    secret("pencil", "");
    clearTimeout(scrawl._t); scrawl._t = setTimeout(function () { scrawl.classList.remove("is-on"); }, 4200);
  });
  /* The rubber: pick it up and rub across the margin doodles on the open page. Each one fades as you scrub it
     and, if you leave them alone for a bit, they all draw themselves back in. A plain tap still rubs everything out. */
  var rubTimer, rubber = document.getElementById("propRubber"), rubDrag = null, rubbed = [], regrowT, rubHint = false;
  function allOut() {
    book.classList.add("is-rubbed"); clearTimeout(rubTimer);
    rubTimer = setTimeout(function () { book.classList.remove("is-rubbed"); }, 3200);
    secret("rubber", "Oops. Rubbed out. Don't worry, they grow back.");
  }
  function crumb(x, y) {
    if (reduce.matches) return;
    var c = document.createElement("span"); c.className = "crumb"; c.setAttribute("aria-hidden", "true");
    c.style.left = (x + (Math.random() - 0.5) * 26) + "px"; c.style.top = (y + (Math.random() - 0.3) * 18) + "px";
    c.style.setProperty("--dx", ((Math.random() - 0.5) * 36) + "px"); c.style.setProperty("--r", Math.round(Math.random() * 300) + "deg");
    document.body.appendChild(c); setTimeout(function () { c.remove(); }, 900);
  }
  function fade(d) { // d._rub goes from 0 (drawn) to 1 (gone)
    var k = Math.min(1, d._rub);
    d.style.opacity = String((d.classList.contains("note") ? 0.85 : 0.8) * (1 - k));
    if (!d.classList.contains("note")) d.style.filter = "url(#rough) blur(" + (k * 2.2).toFixed(2) + "px)";
  }
  function regrow() {
    rubbed.forEach(function (d) { d._rub = 0; d.style.transition = "opacity 1.6s var(--ease), filter 1.6s var(--ease)"; d.style.opacity = ""; d.style.filter = ""; });
    rubbed = [];
  }
  function rubAt(dist) {
    var l = leaves[cur]; if (!l) return;
    var rr = rubber.getBoundingClientRect(), cx = rr.left + rr.width / 2, cy = rr.top + rr.height / 2, hw = rr.width * 0.42, hh = rr.height * 0.42, hit = false;
    [].forEach.call(l.querySelectorAll(".doodle"), function (d) {
      var r = d.getBoundingClientRect();
      if (r.right < cx - hw || r.left > cx + hw || r.bottom < cy - hh || r.top > cy + hh) return;
      hit = true;
      if (d._rub === undefined) d._rub = 0;
      if (d._rub >= 1) return;
      d.style.transition = "opacity 0.12s linear, filter 0.12s linear";
      d._rub += dist / 150; fade(d);
      if (rubbed.indexOf(d) === -1) rubbed.push(d);
      if (d._rub >= 1) { secret("rubber", "Rubbed right out. They'll grow back."); }
    });
    if (hit) { crumb(cx, cy + rr.height * 0.25); clearTimeout(regrowT); regrowT = setTimeout(regrow, 9000); }
  }
  rubber.addEventListener("pointerdown", function (e) {
    if (e.button && e.button !== 0) return;
    rubDrag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY, moved: false };
    try { rubber.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  });
  rubber.addEventListener("pointermove", function (e) {
    if (!rubDrag || e.pointerId !== rubDrag.id) return;
    var dx = e.clientX - rubDrag.sx, dy = e.clientY - rubDrag.sy;
    if (!rubDrag.moved && Math.hypot(dx, dy) > 6) { rubDrag.moved = true; rubber.classList.add("is-held"); }
    if (!rubDrag.moved) return;
    rubber.style.translate = dx + "px " + dy + "px";
    var step = Math.hypot(e.clientX - rubDrag.lx, e.clientY - rubDrag.ly); rubDrag.lx = e.clientX; rubDrag.ly = e.clientY;
    rubAt(step);
  });
  function rubEnd(e) {
    if (!rubDrag || e.pointerId !== rubDrag.id) return;
    var moved = rubDrag.moved; rubDrag = null;
    try { rubber.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    rubber.classList.remove("is-held"); rubber.style.translate = "";
    rubber._swallow = moved; // a drag is not a click
  }
  rubber.addEventListener("pointerup", rubEnd); rubber.addEventListener("pointercancel", rubEnd);
  rubber.addEventListener("click", function () { if (rubber._swallow) { rubber._swallow = false; return; } allOut(); });
  function rubHintOnce() { if (rubHint) return; rubHint = true; say(rubber, "Drag me across the doodles."); }
  rubber.addEventListener("pointerenter", rubHintOnce); rubber.addEventListener("focus", rubHintOnce);
  document.getElementById("propSharp").addEventListener("click", function () {
    var s = document.querySelector(".desk__shavings"); s.classList.remove("is-pop"); void s.offsetWidth; s.classList.add("is-pop");
    secret("sharp", "Sharp. Very sharp.");
  });

  /* ---------- type a word anywhere in this room ---------- */
  var typed = "", inView = false;
  new IntersectionObserver(function (en) { inView = en[0].isIntersecting; }, { threshold: 0.1 }).observe(room);
  document.addEventListener("keydown", function (e) {
    if (!inView || e.key.length !== 1 || e.ctrlKey || e.metaKey) return;
    typed = (typed + e.key.toLowerCase()).slice(-6);
    if (typed.slice(-4) === "corn") { typed = ""; runCorn(); }
    else if (typed.slice(-4) === "meow") { typed = ""; secret("meow", "Meow."); ["pusheen-1", "pusheen-2", "pusheen-milk"].forEach(function (k, i) { setTimeout(function () { var n = palNodes[k]; n.classList.remove("is-hop"); void n.offsetWidth; n.classList.add("is-hop"); }, i * 180); }); }
  });
  function runCorn() {
    if (reduce.matches) { secret("corn", "Corn went past. You missed it. You were typing."); return; }
    var c = document.createElement("span"); c.className = "corn-run"; c.setAttribute("aria-hidden", "true");
    c.innerHTML = '<img src="assets/toys/corn.webp" alt="" width="340" height="560">';
    document.body.appendChild(c);
    c.addEventListener("animationend", function () { c.remove(); });
    secret("corn", "Corn is late for something.");
  }

  paint();
})();
