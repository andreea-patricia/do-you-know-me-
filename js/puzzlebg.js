/* The puzzle room's background: drifting chalk dust that joins up near your finger or cursor, and a burst of sparks when you tap an empty bit of the wall. */
(function () {
  "use strict";
  var room = document.getElementById("puzzle"), cv = document.getElementById("puzzleBg");
  if (!room || !cv) return;
  var ctx = cv.getContext("2d"), reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var down = false, W = 0, H = 0, dpr = 1, dots = [], sparks = [], ptr = { x: -999, y: -999, on: false }, running = false, last = 0, visible = false;

  function size() {
    var r = room.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    var n = Math.round(Math.min(140, Math.max(40, W * H / 11000)));
    dots = [];
    for (var i = 0; i < n; i++) dots.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 12, vy: (Math.random() - 0.5) * 12, r: 0.8 + Math.random() * 1.8, a: 0.25 + Math.random() * 0.5, e: Math.random() > 0.8, p: Math.random() > 0.86 });
    draw(0);
  }

  function draw(dt) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var i, j, d, o;
    for (i = 0; i < dots.length; i++) {
      d = dots[i];
      if (dt) {
        var dx = d.x - ptr.x, dy = d.y - ptr.y, dist = Math.hypot(dx, dy);
        if (ptr.on && down && dist < 260 && dist > 4) { var g = (1 - dist / 260) * 420 * dt; d.vx -= dx / dist * g + dy / dist * g * 0.8; d.vy -= dy / dist * g - dx / dist * g * 0.8; }
        else if (ptr.on && dist < 130 && dist > 0.1) { var f = (1 - dist / 130) * 260 * dt; d.vx += dx / dist * f; d.vy += dy / dist * f; }
        d.vx *= 1 - 1.2 * dt; d.vy *= 1 - 1.2 * dt;
        d.x += d.vx * dt + Math.sin((d.y + performance.now() / 900) / 60) * 3 * dt; d.y += d.vy * dt - 2 * dt;
        if (d.x < -10) d.x = W + 10; if (d.x > W + 10) d.x = -10;
        if (d.y < -10) d.y = H + 10; if (d.y > H + 10) d.y = -10;
      }
      ctx.fillStyle = d.e ? "rgba(201,86,111," + d.a + ")" : d.p ? "rgba(150,90,156," + d.a + ")" : "rgba(239,232,229," + d.a * 0.7 + ")";
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
    }
    ctx.lineWidth = 1;
    for (i = 0; i < dots.length; i++) for (j = i + 1; j < dots.length; j++) { // faint constellations between neighbours
      var ex = dots[i].x - dots[j].x, ey = dots[i].y - dots[j].y, ed = ex * ex + ey * ey;
      if (ed < 4900) { ctx.strokeStyle = "rgba(239,232,229," + (1 - ed / 4900) * 0.16 + ")"; ctx.beginPath(); ctx.moveTo(dots[i].x, dots[i].y); ctx.lineTo(dots[j].x, dots[j].y); ctx.stroke(); }
    }
    if (ptr.on) { // thin threads from the cursor to the nearest dust
      ctx.lineWidth = 1;
      for (i = 0; i < dots.length; i++) {
        d = dots[i]; var q = Math.hypot(d.x - ptr.x, d.y - ptr.y);
        if (q < 150) { ctx.strokeStyle = "rgba(201,86,111," + (1 - q / 150) * 0.55 + ")"; ctx.beginPath(); ctx.moveTo(ptr.x, ptr.y); ctx.lineTo(d.x, d.y); ctx.stroke(); }
      }
    }
    for (i = sparks.length - 1; i >= 0; i--) {
      o = sparks[i]; o.life -= dt; if (o.life <= 0) { sparks.splice(i, 1); continue; }
      o.x += o.vx * dt; o.y += o.vy * dt; o.vy += 120 * dt; o.vx *= 1 - 1.5 * dt;
      var al = Math.min(1, o.life / 0.5);
      ctx.fillStyle = (o.e ? "rgba(201,86,111," : "rgba(239,232,229,") + al + ")";
      ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot += dt * 3);
      ctx.beginPath(); for (j = 0; j < 5; j++) { var a1 = j * 1.2566 - 1.5708, a2 = a1 + 0.6283; ctx.lineTo(Math.cos(a1) * o.s, Math.sin(a1) * o.s); ctx.lineTo(Math.cos(a2) * o.s * 0.45, Math.sin(a2) * o.s * 0.45); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
  }

  function loop(t) {
    if (!running) return;
    var dt = (t - last) / 1000;
    if (dt >= 0.032) { last = t; draw(Math.min(dt, 0.06)); } // about 30fps
    requestAnimationFrame(loop);
  }
  function start() { if (running || reduce.matches) return; running = true; last = performance.now(); requestAnimationFrame(loop); }
  function stop() { running = false; }

  function local(e) { var r = room.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function onBare(e) { return !(e.target.closest && e.target.closest("button, a, .piece, .slot, .frame, .traybox, .puzzle__tools, .slip")); }
  room.addEventListener("pointermove", function (e) { var p = local(e); ptr.x = p.x; ptr.y = p.y; ptr.on = true; });
  room.addEventListener("pointerleave", function () { ptr.on = false; });
  room.addEventListener("pointerup", function (e) { down = false; if (e.pointerType !== "mouse") ptr.on = false; });
  room.addEventListener("pointercancel", function () { down = false; ptr.on = false; });
  room.addEventListener("pointerdown", function (e) {
    var p = local(e); ptr.x = p.x; ptr.y = p.y; ptr.on = true;
    if (!onBare(e)) return;
    down = true;
    if (window.AP && AP.sound) AP.sound.click("star");
    for (var k = 0; k < 16; k++) { var a = Math.random() * 6.283, v = 60 + Math.random() * 150; sparks.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, s: 4 + Math.random() * 5, life: 0.9 + Math.random() * 0.8, rot: Math.random() * 6, e: Math.random() > 0.55 }); }
    if (reduce.matches) draw(0.016);
  });

  window.addEventListener("resize", size);
  if (window.ResizeObserver) new ResizeObserver(size).observe(room);
  new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); else stop(); }, { threshold: 0 }).observe(room);
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else if (visible) start(); });
  size();
})();
