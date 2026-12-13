(function () {
  "use strict";
  var AP = window.AP, D = AP.data, NS = "http://www.w3.org/2000/svg";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (id) { return document.getElementById(id); };

  var body = document.body, entry = $("entry"), header = $("top"), main = $("main"), galaxy = $("galaxy");
  var stage = $("stage"), synSvg = $("synapses"), ringsSvg = $("rings"), linesSvg = $("lines"), planetsEl = $("planets"), sun = $("sun");
  var panel = $("panel"), backdrop = $("backdrop");

  var entryStars = new AP.Starfield($("entryStars"));
  var galaxyStars = new AP.Starfield($("galaxyStars"), { meteors: true });

  /* ---------- Entry: type the line ---------- */
  var LINE = "hey, have you heard?";
  var typedEl = entry.querySelector(".entry__typed");

  function startEntry() {
    entryStars.start();
    if (reduce.matches) { typedEl.textContent = LINE; entry.classList.add("is-static"); return; }
    var i = 0;
    (function next() {
      typedEl.textContent = LINE.slice(0, ++i);
      if (i >= LINE.length) { setTimeout(function () { entry.classList.add("is-typed"); }, 350); return; }
      var ch = LINE.charAt(i - 1);
      setTimeout(next, ch === "," ? 520 : 70 + Math.random() * 70);
    })();
  }

  function setInert(el, v) { if (el) { if (v) el.setAttribute("inert", ""); else el.removeAttribute("inert"); } }
  setInert(galaxy, true); setInert(header, true); setInert($("puzzle"), true); setInert($("piano"), true); setInert($("sketch"), true); setInert($("books"), true);

  $("enterBtn").addEventListener("click", function () {
    AP.sound.click();
    body.classList.remove("is-entry");
    setInert(galaxy, false); setInert(header, false); setInert($("puzzle"), false); setInert($("piano"), false); setInert($("sketch"), false); setInert($("books"), false);
    galaxyStars.size(); galaxyStars.draw(0); galaxyStars.start();
    layout();
    setTimeout(function () { entryStars.stop(); }, 1200);
    galaxy.setAttribute("tabindex", "-1"); galaxy.focus({ preventScroll: true });
  });

  /* ---------- Layout: orbits ---------- */
  var L = null, u = 1, planets = [];

  function layout() {
    var portrait = window.innerWidth / window.innerHeight < 0.9;
    var cfg = portrait ? D.ringFactors.portrait : D.ringFactors.landscape;
    L = { cfg: cfg, portrait: portrait };
    stage.classList.toggle("is-portrait", portrait);
    stage.style.setProperty("--aspect", (cfg.W / cfg.H).toFixed(4));
    u = (stage.clientWidth || 800) / cfg.W;
    stage.style.setProperty("--u", u.toFixed(4) + "px");

    ringsSvg.setAttribute("viewBox", "0 0 " + cfg.W + " " + cfg.H);
    linesSvg.setAttribute("viewBox", "0 0 " + cfg.W + " " + cfg.H);
    synSvg.setAttribute("viewBox", "0 0 " + cfg.W + " " + cfg.H);
    AP.drawBrain($("brain"));
    ringsSvg.innerHTML = '<defs><filter id="wobble" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter></defs>';
    var g = document.createElementNS(NS, "g"); g.setAttribute("filter", "url(#wobble)");
    cfg.f.forEach(function (f) {
      var e = document.createElementNS(NS, "ellipse");
      e.setAttribute("cx", cfg.W / 2); e.setAttribute("cy", cfg.H / 2);
      e.setAttribute("rx", f * cfg.a); e.setAttribute("ry", f * cfg.b);
      e.setAttribute("transform", "rotate(" + cfg.tilt + " " + cfg.W / 2 + " " + cfg.H / 2 + ")");
      g.appendChild(e);
    });
    ringsSvg.appendChild(g);
    place(0, true);
  }

  var T = 0, speed = 0, target = 1, hovering = false, panelOpen = false;
  function ringPos(p, t) {
    var cfg = L.cfg, f = cfg.f[p.ring];
    var ang = p.phase + t * D.ringSpeeds[p.ring];
    var x = Math.cos(ang) * cfg.a * f, y = Math.sin(ang) * cfg.b * f;
    var th = cfg.tilt * Math.PI / 180, c = Math.cos(th), s = Math.sin(th);
    return [(cfg.W / 2 + x * c - y * s) * u, (cfg.H / 2 + x * s + y * c) * u];
  }
  function separate() {
    var r = planets.map(function (p) { return Math.max(23, p.data.size * u / 2); });
    for (var it = 0; it < 4; it++) for (var i = 0; i < planets.length; i++) for (var j = i + 1; j < planets.length; j++) {
      var a = planets[i], b = planets[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
      var min = (r[i] + r[j]) * 1.12 + 8;
      if (d < min) { var k = (min - d) / 2 / d; a.x -= dx * k; a.y -= dy * k; b.x += dx * k; b.y += dy * k; }
    }
  }
  function place() {
    var i, p, xy;
    for (i = 0; i < planets.length; i++) { p = planets[i]; xy = ringPos(p.data, T); p.x = xy[0]; p.y = xy[1]; }
    separate();
    var cx = L.cfg.W / 2, cy = L.cfg.H / 2;
    for (i = 0; i < planets.length; i++) {
      p = planets[i];
      p.el.style.transform = "translate3d(" + p.x.toFixed(1) + "px," + p.y.toFixed(1) + "px,0)";
      // a curved nerve from the star to this planet
      var px = p.x / u, py = p.y / u, dx = px - cx, dy = py - cy, len = Math.sqrt(dx * dx + dy * dy) || 1;
      var off = len * 0.16 * (i % 2 ? 1 : -1) + Math.sin(T * 0.6 + i) * len * 0.025;
      var qx = (cx + px) / 2 - dy / len * off, qy = (cy + py) / 2 + dx / len * off;
      var d = "M" + cx + " " + cy + " Q" + qx.toFixed(1) + " " + qy.toFixed(1) + " " + px.toFixed(1) + " " + py.toFixed(1);
      p.base.setAttribute("d", d); p.pulse.setAttribute("d", d);
    }
    drawConstellation();
  }

  var last = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min((now - last) / 1000, 0.1); last = now;
    if (!L || body.classList.contains("is-entry")) return;
    var tgt = (reduce.matches || hovering || panelOpen) ? 0 : 1;
    speed += (tgt - speed) * Math.min(1, dt * 3);
    if (speed < 0.002 && tgt === 0) return;
    T += dt * speed;
    place();
  }

  /* ---------- Build planets ---------- */
  D.planets.forEach(function (d, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "planet"; b.dataset.id = d.id;
    b.style.setProperty("--size", d.size); b.style.setProperty("--i", i);
    b.style.setProperty("--c1", d.c[0]); b.style.setProperty("--c2", d.c[1]); b.style.setProperty("--c3", d.c[2]);
    b.style.setProperty("--glow", d.glow); b.style.setProperty("--detail", d.detail);
    b.setAttribute("aria-label", d.name + ": " + d.note);
    b.innerHTML = '<span class="planet__body"></span><span class="planet__label">' + d.name + "</span>";
    b.addEventListener("click", function () { openPanel(d, b); });
    b.addEventListener("pointerenter", function () { hovering = true; });
    b.addEventListener("pointerleave", function () { hovering = false; });
    b.addEventListener("focus", function () { hovering = true; });
    b.addEventListener("blur", function () { hovering = false; });
    if (d.saturn) b.classList.add("planet--ring");
    planetsEl.appendChild(b);
    var base = document.createElementNS(NS, "path"); base.setAttribute("class", "syn");
    var pulse = document.createElementNS(NS, "path"); pulse.setAttribute("class", "syn syn--pulse"); pulse.setAttribute("pathLength", "100");
    pulse.style.animationDuration = (3.4 + (i % 5) * 0.9) + "s"; pulse.style.animationDelay = (-i * 0.8) + "s";
    synSvg.appendChild(base); synSvg.appendChild(pulse);
    planets.push({ data: d, el: b, x: 0, y: 0, base: base, pulse: pulse });
    if (AP.stars.has(d.id)) b.classList.add("is-starred");
  });

  /* ---------- Constellation (starred planets joined by a dotted line) ---------- */
  function drawConstellation() {
    var pts = [];
    planets.forEach(function (p) { if (AP.stars.has(p.data.id)) pts.push((p.x / u).toFixed(1) + "," + (p.y / u).toFixed(1)); });
    linesSvg.innerHTML = pts.length > 1 ? '<polyline points="' + pts.join(" ") + '"/>' : "";
  }
  function syncStars() {
    var n = AP.stars.count();
    $("starCount").textContent = n;
    $("constellationBtn").setAttribute("aria-label", "Your stars: " + n);
    planets.forEach(function (p) { p.el.classList.toggle("is-starred", AP.stars.has(p.data.id)); });
    drawConstellation();
  }
  document.addEventListener("stars:change", syncStars);

  var toastEl = null, toastTimer;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("p"); toastEl.className = "toast hand"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("is-on");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 4200);
  }
  $("constellationBtn").addEventListener("click", function () {
    AP.sound.click("star");
    var n = AP.stars.count();
    toast(n ? "You've starred " + n + ". They join up into your own constellation. Only you can see it." : "Star the things you like. They'll join up into your own constellation. Only you can see it.");
  });

  /* ---------- Panel ---------- */
  var current = null, lastFocus = null, sunOpens = 0;
  var panelNote = $("panelNote"), panelTitle = $("panelTitle"), tabsEl = $("panelTabs"), viewEl = $("panelView"), panelOrb = $("panelOrb"), panelStar = $("panelStar");

  function syncPanelStar() {
    var on = current && AP.stars.has(current.id);
    panelStar.setAttribute("aria-pressed", String(!!on));
    $("panelStarLabel").textContent = on ? "Starred" : "Star this";
  }

  function buildTabs(d) {
    var tabs = [{ id: "about", label: "About", html: d.body.map(function (t) { return "<p>" + t + "</p>"; }).join("") + (d.letter ? '<p class="hand">There\'s a small letter in Romanian waiting at the end of this journey.</p>' : "") }];
    if (d.facts && d.facts.length) tabs.push({ id: "facts", label: "Quick facts", html: '<ul class="panel__facts">' + d.facts.map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" });
    if (d.secret && sunOpens >= 3) tabs.push({ id: "secret", label: "Secret", html: '<p class="panel__secret hand">' + d.secret + "</p>" });
    tabsEl.innerHTML = "";
    tabs.forEach(function (t, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "tab"; b.id = "tab-" + t.id; b.textContent = t.label;
      b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "panelView");
      b.addEventListener("click", function () { select(i, true); });
      b.addEventListener("keydown", function (e) {
        var n = tabs.length, to = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i + n - 1) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
        if (to >= 0) { e.preventDefault(); select(to, true); tabsEl.children[to].focus(); }
      });
      tabsEl.appendChild(b);
    });
    function select(i, sound) {
      Array.prototype.forEach.call(tabsEl.children, function (b, k) { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      viewEl.setAttribute("aria-labelledby", "tab-" + tabs[i].id);
      viewEl.innerHTML = tabs[i].html;
      viewEl.style.animation = "none"; void viewEl.offsetWidth; viewEl.style.animation = "";
      if (sound) AP.sound.click();
    }
    select(0, false);
  }

  function openPanel(d, opener) {
    current = d; lastFocus = opener || document.activeElement;
    panelNote.textContent = d.note; panelTitle.textContent = d.title || d.name;
    if (d.secret) sunOpens++;
    buildTabs(d);
    panelOrb.style.setProperty("--orb", d.orb || "radial-gradient(circle at 34% 28%," + d.c[0] + " 0%," + d.c[1] + " 46%," + d.c[2] + " 100%)");
    panelOrb.style.setProperty("--glow", d.glow);
    syncPanelStar();
    AP.sound.click();
    panelOpen = true;
    panel.hidden = false; backdrop.hidden = false;
    setInert(main, true); setInert(header, true);
    body.classList.add("panel-open");
    panel.querySelector('.panel__card').scrollTop = 0;
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      panel.classList.add("is-on"); backdrop.classList.add("is-on");
      $("panelClose").focus({ preventScroll: true });
    }); });
    planets.forEach(function (p) { p.el.classList.toggle("is-open", p.data === d); });
  }

  function closePanel() {
    if (!panelOpen) return;
    panelOpen = false; AP.sound.click("close");
    panel.classList.remove("is-on"); backdrop.classList.remove("is-on");
    setInert(main, false); setInert(header, false);
    body.classList.remove("panel-open");
    planets.forEach(function (p) { p.el.classList.remove("is-open"); });
    setTimeout(function () { if (!panelOpen) { panel.hidden = true; backdrop.hidden = true; } }, reduce.matches ? 0 : 620);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  $("panelClose").addEventListener("click", closePanel);
  backdrop.addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });
  panelStar.addEventListener("click", function () {
    if (!current) return;
    var on = AP.stars.toggle(current.id);
    AP.sound.click("star"); syncPanelStar();
    if (on) toast("Starred. It's joined your constellation.");
  });
  sun.addEventListener("click", function () { openPanel(D.sun, sun); });
  sun.addEventListener("pointerenter", function () { hovering = true; });
  sun.addEventListener("pointerleave", function () { hovering = false; });

  /* ---------- Sound toggle ---------- */
  $("soundBtn").addEventListener("click", function () { AP.sound.toggle(); });

  /* ---------- Corn ---------- */
  var corn = $("corn"), bubble = $("cornBubble"), bubbleTimer, lineIdx = 0;
  var now = new Date(), birthday = now.getMonth() === 1 && now.getDate() === 11;
  if (birthday) corn.classList.add("is-birthday");
  corn.addEventListener("click", function () {
    AP.sound.click("star");
    bubble.textContent = birthday ? "It's my BIRTHDAY today!! Thank you for coming." : D.cornLines[lineIdx++ % D.cornLines.length];
    bubble.hidden = false;
    clearTimeout(bubbleTimer); bubbleTimer = setTimeout(function () { bubble.hidden = true; }, 4500);
  });

  /* ---------- Boot ---------- */
  var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (!body.classList.contains("is-entry")) layout(); }, 120); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) { entryStars.stop(); galaxyStars.stop(); } else { if (body.classList.contains("is-entry")) entryStars.start(); else galaxyStars.start(); } });
  syncStars();
  layout();
  requestAnimationFrame(frame);
  startEntry();
})();
