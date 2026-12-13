/* A tiny jazz band that lives in the browser. Nothing is recorded: every note is made with the Web Audio API.
   Upright bass, electric piano, ride cymbal, hi-hat, brushes and a sax-ish lead play chord changes, and each room of the site gets its own mood.
   create(ctx, destination) returns { setMood, setDuck, schedule(untilTime), reset(startTime) }. It can run live or inside an OfflineAudioContext (to test levels). */
(function () {
  "use strict";

  // chord shapes: voicing (stacked up from the middle of the keyboard), chord tones, and a scale to improvise in
  var TYPES = {
    m9:   { voice: [3, 7, 10, 14], tones: [0, 3, 7, 10], scale: [0, 2, 3, 5, 7, 9, 10] },
    m7:   { voice: [3, 7, 10, 14], tones: [0, 3, 7, 10], scale: [0, 2, 3, 5, 7, 9, 10] },
    d13:  { voice: [4, 10, 14, 21], tones: [0, 4, 7, 10], scale: [0, 2, 4, 5, 7, 9, 10] },
    d9:   { voice: [4, 7, 10, 14], tones: [0, 4, 7, 10], scale: [0, 2, 4, 5, 7, 9, 10] },
    maj9: { voice: [4, 7, 11, 14], tones: [0, 4, 7, 11], scale: [0, 2, 4, 5, 7, 9, 11] },
    lyd:  { voice: [4, 7, 11, 18], tones: [0, 4, 7, 11], scale: [0, 2, 4, 6, 7, 9, 11] },
    hdim: { voice: [3, 6, 10, 15], tones: [0, 3, 6, 10], scale: [0, 2, 3, 5, 6, 8, 10] },
    alt:  { voice: [4, 7, 10, 13], tones: [0, 4, 7, 10], scale: [0, 1, 3, 4, 6, 8, 10] }
  };
  // pitch classes: C0 C#1 D2 Eb3 E4 F5 F#6 G7 Ab8 A9 Bb10 B11. A progression is [root, type, bars].
  var MOODS = {
    galaxy: { bpm: 56, swing: 0.58, gain: 0.95, verb: 0.5, bass: "pedal", comp: "whole", ride: 0, hat: 0, brush: 0, lead: 0.55, len: 1.5,
      prog: [[2, "m9", 2], [7, "d13", 1], [0, "maj9", 1], [5, "lyd", 2], [4, "hdim", 1], [9, "alt", 1]] },
    train: { bpm: 118, swing: 0.64, gain: 0.85, verb: 0.2, bass: "walk", comp: "charleston", ride: 0, hat: 1, brush: 1, lead: 0.3, len: 1,
      prog: [[0, "d9", 2], [5, "d9", 2], [0, "d9", 2], [7, "d9", 1], [5, "d9", 1]] },
    puzzle: { bpm: 100, swing: 0.64, gain: 0.9, verb: 0.25, bass: "walk", comp: "charleston", ride: 1, hat: 1, brush: 0, lead: 0.55, len: 1,
      prog: [[0, "maj9", 1], [9, "alt", 1], [2, "m9", 1], [7, "d13", 1]] },
    piano: { bpm: 64, swing: 0.58, gain: 0.5, verb: 0.55, bass: "pedal", comp: "sparse", ride: 0, hat: 0, brush: 0, lead: 0, len: 1.5,
      prog: [[4, "m7", 2], [9, "d9", 2], [2, "m9", 2], [7, "d13", 2]] },
    sketch: { bpm: 84, swing: 0.62, gain: 0.85, verb: 0.35, bass: "walk", comp: "sparse", ride: 1, hat: 0, brush: 0, lead: 0.4, len: 1.2,
      prog: [[5, "maj9", 1], [4, "hdim", 1], [9, "alt", 1], [2, "m9", 1], [7, "d13", 2]] },
    books: { bpm: 66, swing: 0.62, gain: 1, verb: 0.4, bass: "walk", comp: "sparse", ride: 0, hat: 0, brush: 1, lead: 0.85, len: 1.4,
      prog: [[9, "m9", 1], [2, "d9", 1], [7, "maj9", 1], [0, "maj9", 1], [6, "hdim", 1], [11, "alt", 1], [4, "m9", 2]] }
  };
  Object.keys(MOODS).forEach(function (k) {
    var bars = [];
    MOODS[k].prog.forEach(function (p) { for (var i = 0; i < p[2]; i++) bars.push({ r: p[0], t: TYPES[p[1]] }); });
    MOODS[k].bars = bars;
  });

  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function mod(n, m) { return ((n % m) + m) % m; }

  function create(ctx, dest) {
    var mix = ctx.createGain(); mix.gain.value = 0.9;
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 3; comp.knee.value = 12; comp.attack.value = 0.01; comp.release.value = 0.25;
    var verb = ctx.createGain(), wet = ctx.createGain(); wet.gain.value = 0.3;
    var len = Math.floor(ctx.sampleRate * 2.2), imp = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var c = 0; c < 2; c++) { var d = imp.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    var conv = ctx.createConvolver(); conv.buffer = imp;
    mix.connect(comp); comp.connect(dest);
    mix.connect(verb); verb.connect(conv); conv.connect(wet); wet.connect(comp);
    verb.gain.value = 0.5;
    var nbuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), nd = nbuf.getChannelData(0);
    for (i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

    var duck = 1, st = { mood: "galaxy", target: "galaxy", bpm: MOODS.galaxy.bpm, nextT: 0, beat: 0, bar: 0, lastBass: 38, lastLead: 71, started: false };

    function applyMix(t) {
      var M = MOODS[st.mood];
      mix.gain.cancelScheduledValues(t); mix.gain.setTargetAtTime(M.gain * duck * 0.9, t, 0.4);
      verb.gain.cancelScheduledValues(t); verb.gain.setTargetAtTime(M.verb, t, 0.6);
    }

    /* ---- the instruments ---- */
    function noise(t, dur, type, f, q, peak, a, tc) {
      var s = ctx.createBufferSource(); s.buffer = nbuf; s.loop = true;
      var fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setTargetAtTime(0.0001, t + a, tc);
      s.connect(fl); fl.connect(g); g.connect(mix);
      s.start(t, Math.random() * 0.8); s.stop(t + dur);
    }
    function bass(t, m, dur, v) {
      var f = mtof(m), o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
      o.type = "sine"; o.frequency.value = f; o2.type = "triangle"; o2.frequency.value = f;
      var g2 = ctx.createGain(); g2.gain.value = 0.35;
      lp.type = "lowpass"; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(260, t + 0.25); lp.Q.value = 0.7;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.3 * v, t + 0.012); g.gain.setTargetAtTime(0.0001, t + 0.012, Math.max(0.12, dur * 0.4));
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp); lp.connect(mix);
      o.start(t); o2.start(t); o.stop(t + dur + 0.8); o2.stop(t + dur + 0.8);
      noise(t, 0.05, "lowpass", 700, 0.5, 0.05 * v, 0.002, 0.01); // the finger on the string
    }
    function epiano(t, m, dur, v, tc) {
      var f = mtof(m), lp = ctx.createBiquadFilter(), g = ctx.createGain();
      lp.type = "lowpass"; lp.frequency.value = Math.min(4200, f * 6 + 800);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.06 * v, t + 0.004); g.gain.setTargetAtTime(0.0001, t + 0.004, tc);
      lp.connect(g); g.connect(mix);
      [[1, 1, "sine"], [2, 0.28, "sine"], [4.02, 0.07, "sine"]].forEach(function (p, k) {
        var o = ctx.createOscillator(), og = ctx.createGain(); o.type = p[2]; o.frequency.value = f * p[0] * (1 + (Math.random() - 0.5) * 0.002);
        og.gain.setValueAtTime(p[1], t); if (k === 2) og.gain.setTargetAtTime(0.0001, t, 0.12);
        o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + tc * 6);
      });
    }
    function lead(t, m, dur, v) { // a soft, breathy sax
      var f = mtof(m), g = ctx.createGain(), lp = ctx.createBiquadFilter(), bp = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), lg = ctx.createGain();
      lp.type = "lowpass"; lp.frequency.setValueAtTime(900, t); lp.frequency.linearRampToValueAtTime(1900, t + 0.12); lp.frequency.setTargetAtTime(1100, t + dur * 0.6, 0.2);
      bp.type = "peaking"; bp.frequency.value = 1100; bp.gain.value = 5; bp.Q.value = 1;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.05 * v, t + 0.06); g.gain.setValueAtTime(0.05 * v, t + Math.max(0.07, dur - 0.1)); g.gain.setTargetAtTime(0.0001, t + Math.max(0.07, dur - 0.1), 0.09);
      lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.006, t + Math.min(0.5, dur)); lfo.connect(lg);
      [[0, 1, "sawtooth"], [7, 0.8, "sawtooth"], [-1200, 0.4, "sine"]].forEach(function (p) {
        var o = ctx.createOscillator(), og = ctx.createGain(); o.type = p[2]; o.frequency.value = f; o.detune.value = p[0] === 7 ? 7 : p[0] === -1200 ? -1200 : -6;
        og.gain.value = p[1]; lg.connect(o.frequency); o.connect(og); og.connect(bp); o.start(t); o.stop(t + dur + 0.4);
      });
      bp.connect(lp); lp.connect(g); g.connect(mix);
      lfo.start(t); lfo.stop(t + dur + 0.4);
      noise(t, dur, "bandpass", 2600, 0.8, 0.006 * v, 0.05, 0.3); // breath
    }
    function ride(t, v) { noise(t, 0.6, "bandpass", 7200, 1.1, 0.05 * v, 0.002, 0.07); noise(t, 1.2, "highpass", 9500, 0.5, 0.012 * v, 0.002, 0.3); }
    function hat(t, v) { noise(t, 0.12, "highpass", 7500, 0.6, 0.05 * v, 0.001, 0.014); }
    function brush(t, v) { noise(t, 0.3, "bandpass", 4300, 0.5, 0.03 * v, 0.02, 0.07); }

    /* ---- the arrangement, one beat at a time ---- */
    function bassMidi(pc) { return 33 + mod(pc - 33, 12); }
    function nearBass(prev, pcs) {
      var cands = [];
      pcs.forEach(function (pc) { var m = bassMidi(pc); cands.push(m, m + 12); });
      cands = cands.filter(function (m) { return m >= 31 && m <= 48 && m !== prev; });
      cands.sort(function (a, b) { return Math.abs(a - prev) - Math.abs(b - prev); });
      return pick(cands.slice(0, 2));
    }
    function voicing(root, type) {
      var out = [], prev = 56;
      type.voice.forEach(function (o) { var m = prev + 1 + mod(root + o - (prev + 1), 12); out.push(m); prev = m; });
      return out;
    }
    function phrase(t0, b, M, ch, nx) {
      var scale = ch.t.scale.map(function (o) { return mod(ch.r + o, 12); }), tones = ch.t.tones.map(function (o) { return mod(ch.r + o, 12); });
      var notes = []; for (var m = 62; m <= 82; m++) if (scale.indexOf(m % 12) !== -1) notes.push(m);
      var idx = 0, bd = 99; notes.forEach(function (m, k) { var dd = Math.abs(m - st.lastLead); if (dd < bd) { bd = dd; idx = k; } });
      var n = 2 + Math.floor(Math.random() * 4), pos = pick([0, 0, 0.5, 1, 1.5, 2]), list = [];
      for (var k = 0; k < n && pos < 3.6; k++) {
        var d = k === n - 1 ? Math.min(4 - pos, pick([1.5, 2, 2.5]) * M.len) : pick([0.5, 0.5, 1, 1]);
        idx = Math.max(0, Math.min(notes.length - 1, idx + pick([-2, -1, -1, 1, 1, 2])));
        var midi = notes[idx];
        if (k === n - 1) { // land on a chord tone
          var best = midi, bdd = 99; notes.forEach(function (m2) { if (tones.indexOf(m2 % 12) !== -1 && Math.abs(m2 - midi) < bdd) { bdd = Math.abs(m2 - midi); best = m2; } });
          midi = best; idx = notes.indexOf(best);
        }
        list.push([pos, d, midi]); pos += d;
        if (Math.random() < 0.25) pos += 0.5;
      }
      list.forEach(function (x) {
        var whole = Math.floor(x[0]), tt = t0 + (whole + (x[0] % 1 ? M.swing : 0)) * b;
        lead(tt, x[2], x[1] * b * 0.95, 0.65 + Math.random() * 0.3); st.lastLead = x[2];
      });
    }
    function beat(t) {
      var bi = st.beat % 4, M = MOODS[st.mood];
      if (bi === 0 && st.target !== st.mood) { st.mood = st.target; st.bar = 0; M = MOODS[st.mood]; applyMix(t); }
      st.bpm += (M.bpm - st.bpm) * 0.3;
      var b = 60 / st.bpm, ch = M.bars[st.bar % M.bars.length], nx = M.bars[(st.bar + 1) % M.bars.length];
      var pcs = ch.t.tones.map(function (o) { return mod(ch.r + o, 12); });

      if (bi === 0 && M.lead && Math.random() < M.lead) phrase(t, b, M, ch, nx);

      // bass
      if (M.bass === "walk") {
        var m;
        if (bi === 0) m = bassMidi(ch.r);
        else if (bi === 3) { m = bassMidi(nx.r) + pick([-1, 1]); if (m < 31) m += 12; }
        else m = nearBass(st.lastBass, bi === 1 ? ch.t.scale.map(function (o) { return mod(ch.r + o, 12); }) : pcs);
        bass(t, m, b * 0.92, bi === 0 ? 1 : 0.85); st.lastBass = m;
      } else if (bi === 0 || (bi === 2 && Math.random() < 0.55)) {
        var mm = bi === 0 ? bassMidi(ch.r) : bassMidi(ch.r + 7);
        bass(t, mm, b * (bi === 0 ? 2.4 : 1.8), 0.85); st.lastBass = mm;
      }

      // piano chords
      var v = voicing(ch.r, ch.t), tc = M.comp === "whole" ? 1.1 : 0.55;
      function hit(tt, dur, vel) { v.forEach(function (m2, k) { epiano(tt + k * 0.012, m2, dur, vel * (0.85 + Math.random() * 0.3), tc); }); }
      if (M.comp === "charleston") { if (bi === 0) hit(t, b * 1.4, 0.8); if (bi === 1) hit(t + M.swing * b, b * 0.6, 0.65); if (bi === 3 && Math.random() < 0.3) hit(t + M.swing * b, b * 0.5, 0.5); }
      else if (M.comp === "sparse") { if (bi === 0 && Math.random() < 0.9) hit(t, b * 3, 0.75); if (bi === 2 && Math.random() < 0.4) hit(t + M.swing * b, b, 0.55); }
      else if (M.comp === "whole") { if (bi === 0) hit(t, b * 4, 0.75); if (bi === 2 && Math.random() < 0.3) hit(t + M.swing * b, b * 2, 0.5); }

      // drums
      if (M.ride) { ride(t, bi === 0 ? 0.9 : 0.7); if (bi === 1 || bi === 3) ride(t + M.swing * b, 0.5); }
      if (M.hat && (bi === 1 || bi === 3)) hat(t, 0.8);
      if (M.brush) { brush(t, 0.8); brush(t + M.swing * b, 0.5); }

      st.beat++; if (bi === 3) st.bar++;
    }

    return {
      reset: function (t) { st.nextT = t; st.beat = 0; st.bar = 0; st.mood = st.target; st.bpm = MOODS[st.mood].bpm; applyMix(t); },
      schedule: function (until) { while (st.nextT < until) { beat(st.nextT); st.nextT += 60 / st.bpm; } },
      setMood: function (name) { if (MOODS[name]) st.target = name; },
      mood: function () { return st.target; },
      setDuck: function (d, t) { duck = d; mix.gain.cancelScheduledValues(t); mix.gain.setTargetAtTime(MOODS[st.mood].gain * duck * 0.9, t, 0.15); },
      moods: Object.keys(MOODS)
    };
  }

  window.AP = window.AP || {};
  window.AP.jazz = { create: create };
})();
