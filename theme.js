// Palette switch (moon, pond, autumn), saved per visitor, and the email link.
(function () {
  var THEMES = ["moon", "pond", "autumn"];
  var root = document.documentElement;
  var box = document.createElement("div");
  box.className = "palette";
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "colour palette");
  box.appendChild(document.createTextNode("palette:"));
  var buttons = THEMES.map(function (t) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = t;
    b.onclick = function () { set(t); };
    box.appendChild(b);
    return b;
  });
  function set(t) {
    root.dataset.theme = t;
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", b.textContent === t); });
    [].forEach.call(document.querySelectorAll("img.hero"), function (h) { h.src = "hero-" + t + ".gif"; });
    try { localStorage.setItem("theme", t); } catch (e) {}
  }
  var start = "moon";
  try { var s = localStorage.getItem("theme"); if (THEMES.indexOf(s) >= 0) start = s; } catch (e) {}
  var links = document.querySelector("nav .links");
  if (links) links.insertAdjacentElement("afterend", box);
  set(start);

  // The address is put together here so it is not sitting in the page for scrapers.
  [].forEach.call(document.querySelectorAll("a.email"), function (a) {
    var addr = a.dataset.u + "@" + a.dataset.d;
    a.href = "mailto:" + addr;
    a.textContent = addr;
  });
})();
