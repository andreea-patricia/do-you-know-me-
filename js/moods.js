/* The music follows you down the page: whichever room is in the middle of the screen sets the mood of the band. */
(function () {
  "use strict";
  var ROOMS = [["galaxy", "galaxy"], ["trainStrip", "train"], ["puzzle", "puzzle"], ["piano", "piano"], ["sketch", "sketch"], ["books", "books"]];
  var els = ROOMS.map(function (r) { return [document.getElementById(r[0]), r[1]]; }).filter(function (r) { return r[0]; });
  var queued = false, current = "";
  function check() {
    queued = false;
    var y = window.innerHeight * 0.5, mood = "galaxy";
    els.forEach(function (r) { var b = r[0].getBoundingClientRect(); if (b.top <= y && b.bottom > y) mood = r[1]; });
    if (mood !== current) { current = mood; window.AP.sound.mood(mood); document.documentElement.dataset.mood = mood; }
  }
  function onScroll() { if (!queued) { queued = true; requestAnimationFrame(check); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  check();
})();
