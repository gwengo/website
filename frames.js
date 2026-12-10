// Click a framed picture to swap in one that is not on the wall yet.
// Only frames that are showing count, so the one in the menu column cycles through every picture.
// Pictures listed in `warm` have a warmer version (name-autumn) that shows with the autumn theme.
(function () {
  var all = [["moonjelly","a moon jellyfish drifting through night water"],["ewer","a silver ewer on a bronze stand floating above a still lake, with its reflection"],["summer","fireflies over a pond with cattails and lilies"],["capital","an engraved column capital floating in a pale sea beside a torn star chart"],["moth","a pale blue butterfly pinned among sparkles"],["locket","a gold eye locket that blinks"]];
  var warm = ["ewer", "capital", "moonjelly", "summer"];
  var root = document.documentElement;
  var frames = [].slice.call(document.querySelectorAll(".frame"));

  function file(name, ext) {
    var autumn = root.dataset.theme === "autumn" && warm.indexOf(name) >= 0;
    return "frames/" + name + (autumn ? "-autumn" : "") + "." + ext;
  }

  function show(f, name) {
    var p = all.find(function (x) { return x[0] === name; });
    if (!p) return;
    f.dataset.pic = name;
    f.querySelector("source").srcset = file(name, "png");
    var img = f.querySelector("img");
    var src = file(name, "gif");
    if (img.getAttribute("src") !== src) img.src = src;
    img.alt = p[1];
  }

  frames.forEach(function (f) {
    show(f, f.dataset.pic);
    f.onclick = function () {
      var up = frames.filter(function (x) { return x.offsetParent !== null; }).map(function (x) { return x.dataset.pic; });
      var i = all.findIndex(function (p) { return p[0] === f.dataset.pic; });
      for (var k = 1; k < all.length; k++) {
        var p = all[(i + k) % all.length];
        if (up.indexOf(p[0]) < 0) { show(f, p[0]); return; }
      }
    };
  });

  // The theme switcher sets data-theme on <html>; swap warm and cool versions to match.
  new MutationObserver(function () {
    frames.forEach(function (f) { show(f, f.dataset.pic); });
  }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
})();
