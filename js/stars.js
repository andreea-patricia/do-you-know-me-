/* Stars (instead of hearts). Saved only in the visitor's own browser. */
(function () {
  "use strict";
  var KEY = "ap-stars";
  var ids = [];
  try { ids = JSON.parse(localStorage.getItem(KEY) || "[]"); if (!Array.isArray(ids)) ids = []; } catch (e) { ids = []; }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) { /* private mode: keep in memory */ } }
  function notify() { document.dispatchEvent(new CustomEvent("stars:change", { detail: { ids: ids.slice() } })); }

  window.AP = window.AP || {};
  window.AP.stars = {
    has: function (id) { return ids.indexOf(id) !== -1; },
    all: function () { return ids.slice(); },
    count: function () { return ids.length; },
    toggle: function (id) {
      var i = ids.indexOf(id);
      if (i === -1) ids.push(id); else ids.splice(i, 1);
      save(); notify();
      return i === -1;
    }
  };
})();
