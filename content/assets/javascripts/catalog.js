/* Device catalog: text filter + category chips. Re-runs on every instant navigation. */
document$.subscribe(function () {
  document.querySelectorAll("[data-catalog]").forEach(function (root) {
    if (root.dataset.ready) return;
    root.dataset.ready = "1";

    var input = root.querySelector("[data-catalog-search]");
    var buttons = root.querySelectorAll(".catalog-filter");
    var cards = root.querySelectorAll(".device-card");
    var count = root.querySelector("[data-catalog-count]");
    var empty = root.querySelector("[data-catalog-empty]");
    var category = "all";

    function update() {
      var terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      var shown = 0;
      cards.forEach(function (card) {
        var ok = (category === "all" || card.dataset.category === category) &&
          terms.every(function (t) { return card.dataset.search.indexOf(t) !== -1; });
        card.hidden = !ok;
        if (ok) shown++;
      });
      count.textContent = shown === cards.length
        ? cards.length + " devices"
        : shown + " of " + cards.length + " devices";
      empty.hidden = shown !== 0;
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        category = btn.dataset.filter;
        buttons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        update();
      });
    });
    input.addEventListener("input", update);

    // preselect a category from the URL, e.g. /docs/sensors/?category=energy
    var wanted = new URLSearchParams(location.search).get("category");
    var preset = wanted && root.querySelector('.catalog-filter[data-filter="' + wanted + '"]');
    if (preset) {
      preset.click();
    } else {
      update();
    }

    // sticky bar: sit right below the header, add a shadow once it is stuck
    var bar = root.querySelector("[data-catalog-bar]");
    var header = document.querySelector(".md-header");
    if (bar && header) {
      var onScroll = function () {
        if (!document.body.contains(bar)) {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
          return;
        }
        var top = header.getBoundingClientRect().height;
        root.style.setProperty("--catalog-top", top + "px");
        bar.classList.toggle("is-stuck", bar.getBoundingClientRect().top <= top + 1 &&
          root.getBoundingClientRect().top < top);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      onScroll();
    }
  });
});
