/* Opt-in sound. Everything is generated in the browser: a little jazz band that changes mood room by room, plus small click sounds. */
(function () {
  "use strict";
  var ctx = null, master = null, bus = null, on = false, band = null, bandTimer = null, suspendTimer = null, wantMood = "galaxy";

  function build() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);

    // soft echo for bells
    bus = ctx.createGain(); bus.gain.value = 1;
    var delay = ctx.createDelay(2); delay.delayTime.value = 0.42;
    var fb = ctx.createGain(); fb.gain.value = 0.42;
    var wet = ctx.createGain(); wet.gain.value = 0.5;
    bus.connect(master); bus.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(master);

    band = window.AP.jazz.create(ctx, master);
    band.setMood(wantMood);
    return true;
  }

  function setUi(state) {
    var btn = document.getElementById("soundBtn"), label = document.getElementById("soundLabel");
    if (btn) btn.setAttribute("aria-pressed", String(state));
    if (label) label.textContent = state ? "Sound on" : "Sound off";
  }

  var api = {
    isOn: function () { return on; },
    toggle: function () {
      if (!ctx && !build()) return false;
      clearTimeout(suspendTimer);
      on = !on;
      var t = ctx.currentTime;
      if (on) {
        ctx.resume();
        master.gain.cancelScheduledValues(t);
        master.gain.setValueAtTime(master.gain.value, t);
        master.gain.linearRampToValueAtTime(0.5, t + 1.5);
        band.reset(t + 0.2); clearInterval(bandTimer);
        bandTimer = setInterval(function () { band.schedule(ctx.currentTime + 0.4); }, 80);
      } else {
        clearInterval(bandTimer);
        master.gain.cancelScheduledValues(t);
        master.gain.setValueAtTime(master.gain.value, t);
        master.gain.linearRampToValueAtTime(0, t + 1.2);
        suspendTimer = setTimeout(function () { if (!on) ctx.suspend(); }, 1400);
      }
      setUi(on);
      return on;
    },
    mood: function (name) { wantMood = name; if (band) band.setMood(name); },
    duck: function (ms) { // quieten the band for a moment (the piano room does this while you play)
      if (!band || !on) return;
      band.setDuck(0.35, ctx.currentTime); clearTimeout(api._duck);
      api._duck = setTimeout(function () { if (band) band.setDuck(1, ctx.currentTime); }, ms || 3000);
    },
    paper: function (back) { // a soft swish of paper
      if (!on || !ctx) return;
      var t = ctx.currentTime, len = 0.9, buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * len), ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(i / 160));
      var src = ctx.createBufferSource(); src.buffer = buf;
      var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 0.8;
      bp.frequency.setValueAtTime(back ? 4200 : 1500, t); bp.frequency.exponentialRampToValueAtTime(back ? 1500 : 4200, t + 0.7);
      var g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.22, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
      src.connect(bp); bp.connect(g); g.connect(master); src.start(t); src.stop(t + len);
    },
    click: function (kind) {
      if (!on || !ctx) return;
      var t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      var base = kind === "star" ? 880 : kind === "close" ? 330 : 523.25;
      o.type = "sine";
      o.frequency.setValueAtTime(base, t);
      o.frequency.exponentialRampToValueAtTime(base * (kind === "close" ? 0.8 : 1.5), t + 0.14);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.4);
    }
  };

  window.AP = window.AP || {};
  window.AP.sound = api;
})();
