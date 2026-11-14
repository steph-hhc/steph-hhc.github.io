// Glitch transition for links marked data-glitch, and a glitch-in on pages with body[data-glitch-in].
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function overlay(text) {
    var el = document.createElement("div");
    el.className = "glitch-overlay";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<div class="gtext">' + text + "</div>";
    document.body.appendChild(el);
    return el;
  }

  document.querySelectorAll("a[data-glitch]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (reduce || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var el = overlay(link.getAttribute("data-glitch") || "&gt; connecting...");
      document.body.classList.add("glitching");
      setTimeout(function () { el.classList.add("on"); }, 250);
      setTimeout(function () { window.location.href = link.href; }, 900);
    });
  });

  // Reset state if the page is restored from the back/forward cache.
  window.addEventListener("pageshow", function () {
    document.body.classList.remove("glitching");
    document.querySelectorAll(".glitch-overlay").forEach(function (n) { n.remove(); });
    if (document.body.hasAttribute("data-glitch-in") && !reduce) glitchIn();
  });

  function glitchIn() {
    var el = overlay("&gt; DECOY ONLINE_");
    el.classList.add("on");
    setTimeout(function () { el.style.transition = "opacity .35s"; el.style.opacity = "0"; }, 450);
    setTimeout(function () { el.remove(); }, 850);
  }
})();
