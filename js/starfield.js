/* A quiet twinkling starfield. Capped at 30fps, pauses when hidden, static for reduced motion. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function Starfield(canvas, opts) {
    this.opts = opts || {}; this.meteors = []; this.nextMeteor = 3000; this.lastT = 0;
    this.c = canvas; this.ctx = canvas.getContext("2d");
    this.stars = []; this.running = false; this.last = 0; this.raf = 0;
    var self = this;
    this.resize = function () { self.size(); self.draw(0); };
    window.addEventListener("resize", this.resize);
    this.size();
    this.draw(0);
  }

  Starfield.prototype.size = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = this.c.clientWidth || window.innerWidth, h = this.c.clientHeight || window.innerHeight;
    this.c.width = Math.round(w * dpr); this.c.height = Math.round(h * dpr);
    this.w = w; this.h = h; this.dpr = dpr;
    var n = Math.min(260, Math.round((w * h) / 7000));
    this.stars = [];
    for (var i = 0; i < n; i++) {
      var tint = Math.random();
      this.stars.push({
        x: Math.random() * w, y: Math.random() * h,
        r: 0.4 + Math.pow(Math.random(), 3) * 1.6,
        p: Math.random() * 6.28, s: 0.4 + Math.random() * 1.4,
        rgb: tint < 0.14 ? "201,86,111" : tint < 0.24 ? "170,120,180" : "239,232,229"
      });
    }
  };

  Starfield.prototype.draw = function (t) {
    var c = this.ctx, k = t / 1000;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, this.w, this.h);
    for (var i = 0; i < this.stars.length; i++) {
      var s = this.stars[i];
      var a = reduce.matches ? 0.7 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(k * s.s + s.p));
      c.fillStyle = "rgba(" + s.rgb + "," + a.toFixed(2) + ")";
      c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.2832); c.fill();
    }
    if (this.opts.meteors && t > 0 && !reduce.matches) this.drawMeteors(c, t);
  };

  Starfield.prototype.drawMeteors = function (c, t) {
    var dt = Math.min((t - this.lastT) / 1000, 0.1); this.lastT = t;
    if (t > this.nextMeteor) {
      var sp = 520 + Math.random() * 260;
      this.meteors.push({ x: this.w * (0.35 + Math.random() * 0.65), y: Math.random() * this.h * 0.4, vx: -sp, vy: sp * 0.45, life: 0 });
      this.nextMeteor = t + 6000 + Math.random() * 9000;
    }
    for (var i = this.meteors.length - 1; i >= 0; i--) {
      var m = this.meteors[i]; m.life += dt; m.x += m.vx * dt; m.y += m.vy * dt;
      if (m.life > 1.1) { this.meteors.splice(i, 1); continue; }
      var a = Math.sin(Math.min(1, m.life / 1.1) * Math.PI), tx = m.x - m.vx * 0.09, ty = m.y - m.vy * 0.09;
      var gr = c.createLinearGradient(m.x, m.y, tx, ty);
      gr.addColorStop(0, "rgba(255,243,239," + (0.9 * a).toFixed(2) + ")"); gr.addColorStop(0.4, "rgba(201,86,111," + (0.4 * a).toFixed(2) + ")"); gr.addColorStop(1, "rgba(201,86,111,0)");
      c.strokeStyle = gr; c.lineWidth = 1.8; c.lineCap = "round"; c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(tx, ty); c.stroke();
    }
  };

  Starfield.prototype.loop = function (t) {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.loop.bind(this));
    if (t - this.last < 33) return; // ~30fps
    this.last = t;
    this.draw(t);
  };
  Starfield.prototype.start = function () {
    if (this.running || reduce.matches) return;
    this.running = true; this.raf = requestAnimationFrame(this.loop.bind(this));
  };
  Starfield.prototype.stop = function () { this.running = false; cancelAnimationFrame(this.raf); };

  window.AP = window.AP || {};
  window.AP.Starfield = Starfield;
})();
