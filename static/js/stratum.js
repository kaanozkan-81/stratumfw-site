(function () {
  "use strict";
  var header = document.querySelector(".sfw-header"), burger = document.querySelector(".sfw-burger");
  if (header && burger) {
    burger.addEventListener("click", function () {
      burger.setAttribute("aria-expanded", header.classList.toggle("is-open") ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) { burger.click(); burger.focus(); }
    });
  }
  var who = document.querySelector("[data-who]");
  if (who) {
    var picks = who.querySelectorAll("[data-v]"), cases = who.querySelectorAll(".wh-case");
    picks.forEach(function (b, i) {
      b.addEventListener("click", function () {
        picks.forEach(function (x, j) { x.setAttribute("aria-pressed", i === j ? "true" : "false"); });
        cases.forEach(function (c, j) { c.hidden = i !== j; });
      });
    });
  }
  var cx = document.querySelector("[data-central]");
  if (cx) {
    var log = cx.querySelector(".cx-log"), allow = cx.querySelector(".cx-allow input"), ops = cx.querySelectorAll("[data-op]"), timers = [];
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var line = function (text, bad) {
      var li = document.createElement("li");
      li.textContent = text;
      if (bad) li.className = "is-bad";
      log.appendChild(li);
    };
    var run = function (btn) {
      timers.forEach(clearTimeout); timers = [];
      cx.classList.remove("is-cmd", "is-res", "is-done", "is-refused");
      ops.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      log.textContent = "";
      line(btn.dataset.r1);
      void cx.offsetWidth;
      cx.classList.add("is-cmd");
      timers.push(setTimeout(function () {
        var ok = allow.checked;
        cx.classList.remove("is-cmd");
        cx.classList.add("is-res", ok ? "is-done" : "is-refused");
        if (ok) line(btn.dataset.r2); else line(cx.dataset.refused, true);
        if (ok) timers.push(setTimeout(function () { line(btn.dataset.r3); }, calm ? 0 : 1300));
      }, calm ? 0 : 1300));
    };
    ops.forEach(function (b) { b.addEventListener("click", function () { run(b); }); });
    allow.addEventListener("change", function () {
      var on = cx.querySelector('[data-op][aria-pressed="true"]');
      if (on) run(on);
    });
  }
  var box = document.querySelector("[data-layers]");
  if (!box) return;
  var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
  function show(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { show(t); });
    t.addEventListener("keydown", function (e) {
      var k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); show(tabs[(i + k + tabs.length) % tabs.length], true); }
    });
  });
})();
