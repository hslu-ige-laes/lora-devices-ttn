/* Home hero: fake live telemetry. A random sensor "measures" a new value,
   sends a packet along its link to the gateway, the gateway acknowledges. */
document$.subscribe(function () {
  var svg = document.querySelector(".hero-net");
  if (!svg || svg.dataset.live) return;
  svg.dataset.live = "1";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";

  // same order as the nodes / links in overrides/home.html
  var sensors = [
    { value: 612, min: 420, max: 1450, step: 60, fmt: function (v) { return "CO₂ " + Math.round(v) + " ppm"; } },
    { value: 21.4, min: 18.5, max: 26.5, step: 0.3, fmt: function (v) { return v.toFixed(1) + " °C"; } },
    { value: 3.27, min: 0.4, max: 7.5, step: 0.6, fmt: function (v) { return v.toFixed(2) + " kW"; } },
    { value: 0, toggle: ["Door: closed", "Door: open"] },
    { value: 48, min: 30, max: 68, step: 2, fmt: function (v) { return Math.round(v) + " %rH"; } }
  ];

  var nodes = svg.querySelectorAll(".hero-net__node");
  var links = svg.querySelectorAll(".hero-net__links path");
  var gw = svg.querySelector(".hero-net__gw");
  if (nodes.length !== sensors.length || links.length !== sensors.length) return;

  // size each bubble to its text
  function fit(node) {
    var text = node.querySelector("text");
    var rect = node.querySelector("rect");
    var dot = node.querySelector(".dot");
    var w = Math.ceil(text.getComputedTextLength()) + 46;
    rect.setAttribute("x", -w / 2);
    rect.setAttribute("width", w);
    dot.setAttribute("cx", -w / 2 + 18);
    text.setAttribute("x", -w / 2 + 30);
  }

  function next(s) {
    if (s.toggle) {
      s.value = 1 - s.value;
      return s.toggle[s.value];
    }
    var delta = (Math.random() * 2 - 1) * s.step;
    s.value = Math.min(s.max, Math.max(s.min, s.value + delta));
    return s.fmt(s.value);
  }

  function restart(el, cls) {
    el.classList.remove(cls);
    void el.getBoundingClientRect(); // reflow to restart the CSS animation
    el.classList.add(cls);
  }

  function sendPacket(path, done) {
    if (reduced) return done();
    var packet = document.createElementNS(NS, "circle");
    packet.setAttribute("r", "4");
    packet.setAttribute("class", "hero-net__packet");
    svg.insertBefore(packet, gw);
    var len = path.getTotalLength();
    var start = null;
    var duration = 900;
    function frame(ts) {
      if (start === null) start = ts;
      var t = Math.min(1, (ts - start) / duration);
      var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // ease in-out
      var pt = path.getPointAtLength(e * len);
      packet.setAttribute("cx", pt.x);
      packet.setAttribute("cy", pt.y);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        packet.remove();
        done();
      }
    }
    requestAnimationFrame(frame);
  }

  var last = -1;
  function tick() {
    if (!document.body.contains(svg)) return; // left the home page
    if (!document.hidden) {
      var i;
      do { i = Math.floor(Math.random() * sensors.length); } while (i === last);
      last = i;
      var node = nodes[i];
      var text = node.querySelector("text");
      var value = next(sensors[i]);

      text.classList.add("is-changing");
      setTimeout(function () {
        text.textContent = value;
        fit(node);
        text.classList.remove("is-changing");
        restart(node, "is-tx");
        sendPacket(links[i], function () { restart(gw, "is-rx"); });
      }, reduced ? 0 : 220);
    }
    setTimeout(tick, 1300 + Math.random() * 900);
  }

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
    nodes.forEach(fit);
    setTimeout(tick, 1200);
  });
});
