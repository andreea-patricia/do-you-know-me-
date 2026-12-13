/* The bookshelf: one book I'm reading now, and the ones waiting for 2027. Pull a spine out to see it. */
(function () {
  "use strict";
  var AP = window.AP, $ = function (id) { return document.getElementById(id); };
  var shelvesEl = $("shelves"), nowRow = $("nowRow");
  if (!shelvesEl) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var narrow = window.matchMedia("(max-width: 640px)");

  var NOW = { t: "Crime and Punishment", a: "Fyodor Dostoevsky", c: "walnut", s: "reading now" };
  var LIST = [
    ["The Idiot", "Fyodor Dostoevsky", "moss"], ["The Brothers Karamazov", "Fyodor Dostoevsky", "ink"], ["The Master and the Margarita", "Mikhail Bulgakov", "plum"],
    ["Dracula", "Bram Stoker", "slate"], ["The Metamorphosis", "Franz Kafka", "bone"], ["1984", "George Orwell", "walnut"], ["Brave New World", "Aldous Huxley", "moss2"],
    ["The Stranger", "Albert Camus", "slate"], ["No Longer Human", "Osamu Dazai", "plum2"], ["Belinda", "Maria Edgeworth", "bone2"], ["Tender Is the Night", "F. Scott Fitzgerald", "moss3"],
    ["The Secret History", "Donna Tartt", "ink"], ["Oliver Twist", "Charles Dickens", "walnut2"], ["White Nights", "Fyodor Dostoevsky", "plum"]
  ].map(function (b) { return { t: b[0], a: b[1], c: b[2], s: "to read in 2027" }; });

  function rnd(n) { var x = Math.sin(n * 71.3 + 9.1) * 43758.5453; return x - Math.floor(x); }
  function slug(t) { return "book-" + t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  var card = { hint: $("bookHint"), body: $("bookBody"), status: $("bookStatus"), title: $("bookTitle"), by: $("bookBy"), star: $("bookStar") };
  var current = null, out = null;

  function spine(b, i, now) {
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "spine spine--" + b.c + (now ? " spine--now" : "");
    btn.style.setProperty("--w", (now ? 3.9 : 2.8 + rnd(i) * 0.9).toFixed(2) + "rem");
    btn.style.setProperty("--h", (now ? 16.2 : 12 + rnd(i + 20) * 3.4).toFixed(2) + "rem");
    btn.style.setProperty("--lean", now ? "-5deg" : (rnd(i + 50) > 0.93 ? "3deg" : "0deg"));
    btn.setAttribute("aria-label", b.t + ", by " + b.a + ", " + b.s);
    btn.innerHTML = '<span class="spine__t"></span><i class="spine__band spine__band--a"></i><i class="spine__band spine__band--b"></i>' + (now ? '<i class="spine__ribbon"></i>' : "");
    btn.querySelector(".spine__t").textContent = b.t;
    btn.addEventListener("click", function () { choose(b, btn); });
    return btn;
  }

  function choose(b, btn) {
    if (out) out.classList.remove("is-out");
    out = btn; if (btn) btn.classList.add("is-out");
    current = b;
    card.hint.hidden = true; card.body.hidden = false;
    card.status.textContent = b.s; card.title.textContent = b.t; card.by.textContent = b.a ? "by " + b.a : b.note || "";
    card.star.hidden = !b.a;
    syncStar();
    AP.sound.click();
    if (narrow.matches) $("bookCard").scrollIntoView({ block: "nearest", behavior: reduce.matches ? "auto" : "smooth" });
  }
  function syncStar() {
    if (!current || !current.a) return;
    var on = AP.stars.has(slug(current.t));
    card.star.setAttribute("aria-pressed", String(on));
    card.star.querySelector("span").textContent = on ? "Starred" : "Star this book";
  }
  card.star.addEventListener("click", function () { if (!current) return; AP.stars.toggle(slug(current.t)); AP.sound.click("star"); syncStar(); });
  document.addEventListener("stars:change", syncStar);

  /* the shelf with the book I'm reading now */
  nowRow.appendChild(spine(NOW, 99, true));
  $("plushBtn").addEventListener("click", function () {
    choose({ t: "Pusheen", a: "", s: "shelf supervisor", note: "Not a book. Sitting here, supervising. Please do not rearrange the shelves." }, null);
    var p = $("plushBtn"); p.classList.remove("is-hop"); void p.offsetWidth; p.classList.add("is-hop");
  });

  /* the shelves for 2027: two rows on a big screen, three on a phone */
  var layout = "";
  function build() {
    var l = narrow.matches ? "three" : "two"; if (l === layout) return; layout = l;
    var chunks = l === "two" ? [7, 7] : [5, 5, 4], k = 0;
    shelvesEl.innerHTML = ""; out = null;
    chunks.forEach(function (n, r) {
      var shelf = document.createElement("div"); shelf.className = "shelf";
      var row = document.createElement("div"); row.className = "shelf__row";
      if (r === 0) { var tag = document.createElement("p"); tag.className = "shelf__tag hand"; tag.setAttribute("aria-hidden", "true"); tag.textContent = "to read in 2027"; shelf.appendChild(tag); }
      for (var i = 0; i < n; i++, k++) { var b = LIST[k]; row.appendChild(spine(b, k, false)); if (current && current === b) { /* keep the selection after a resize */ } }
      shelf.appendChild(row); shelvesEl.appendChild(shelf);
    });
  }
  build();
  if (narrow.addEventListener) narrow.addEventListener("change", build); else narrow.addListener(build);

  var starBtn = $("booksStar");
  function syncRoom() { var on = AP.stars.has("books"); starBtn.setAttribute("aria-pressed", String(on)); starBtn.querySelector("span").textContent = on ? "Starred" : "Star this room"; }
  starBtn.addEventListener("click", function () { AP.stars.toggle("books"); AP.sound.click("star"); syncRoom(); });
  document.addEventListener("stars:change", syncRoom);
  syncRoom();
})();
