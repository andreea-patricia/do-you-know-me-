/* A train that rattles through the gap between two rooms. It runs when you scroll to it; tap it to send it again. */
(function () {
  "use strict";
  var strip = document.getElementById("trainStrip"), train = document.getElementById("train");
  if (!strip || !train) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var visible = false, running = false, timer = 0;

  function run() {
    if (running || reduce.matches) return;
    running = true; strip.classList.remove("is-idle");
    train.classList.remove("is-running"); void train.offsetWidth;
    train.style.setProperty("--dur", (window.innerWidth < 700 ? 7 : 9) + "s");
    train.classList.add("is-running");
  }
  train.addEventListener("animationend", function (e) {
    if (e.animationName !== "pass") return;
    running = false; train.classList.remove("is-running"); strip.classList.add("is-idle");
    clearTimeout(timer);
    if (visible) timer = setTimeout(run, 6000);
  });
  var NS = "http://www.w3.org/2000/svg", smoke = document.getElementById("trainSmoke");
  function puff() { // a thick burst of steam from the chimney
    if (!smoke || reduce.matches) return;
    for (var k = 0; k < 14; k++) {
      setTimeout(function () {
        var c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", "62"); c.setAttribute("cy", "2"); c.setAttribute("r", String(8 + Math.random() * 8));
        c.setAttribute("class", "big" + (Math.random() > 0.55 ? " dark" : ""));
        c.style.setProperty("--dx", (30 + Math.random() * 90) + "px");
        c.style.setProperty("--dy", (-40 - Math.random() * 40) + "px");
        c.style.setProperty("--s", (1.6 + Math.random() * 1.6).toFixed(2));
        c.addEventListener("animationend", function () { c.remove(); });
        smoke.appendChild(c);
      }, k * 90);
    }
  }
  strip.addEventListener("click", function () { if (window.AP && AP.sound) AP.sound.click("star"); puff(); run(); });

  if (reduce.matches) { train.classList.add("is-parked"); return; }
  new IntersectionObserver(function (en) {
    visible = en[0].isIntersecting;
    if (visible) run(); else clearTimeout(timer);
  }, { threshold: 0.35 }).observe(strip);
})();
