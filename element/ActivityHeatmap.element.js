/* ActivityHeatmap from Okkernoot, https://okkernoot.dev/lib/#/c/ActivityHeatmap. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ActivityHeatmap.css");

const HTML = `
  <div class="x-ah" id="x-ah">
    <div class="x-ah__h" aria-live="polite"><b></b><span></span></div>
    <div class="x-ah__g" role="img"></div>
    <div class="x-ah__m" aria-hidden="true"></div>
  </div>
`;

customElements.define("okk-activity-heatmap", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ActivityHeatmap";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage, repeat }) => {
      var w = query("#x-ah"), b = w.querySelector("b"), t = b.nextElementSibling, g = w.querySelector(".x-ah__g"), m = w.querySelector(".x-ah__m"), day = 864e5, end = new Date(); end.setHours(12, 0, 0, 0); var D = [], old = null, wide = null;
      function rnd(n) { var x = Math.sin(n * 91.7) * 43758.5; return x - Math.floor(x); }
      for (var k = 370; k >= 0; k--) { var d = new Date(end - k * day), q = d.getDay(), n = q === 1 ? 0 : Math.round((6 + (q === 6 ? 13 : q === 0 ? 7 : q === 5 ? 6 : 0) + 6 * Math.sin((d.getMonth() + 9) / 12 * 6.28)) * (.45 + rnd(k) * .95)); if (d.getMonth() === 7 && d.getDate() < 17) n = 0; D.push([d, Math.max(0, n)]); }
      /* A year on a wide screen, the last four months on a phone. */
      function build() { var W = innerWidth > 700; if (W === wide) return; wide = W; var weeks = W ? 53 : 18, last = D.length, first = last - ((weeks - 1) * 7 + ((end.getDay() + 6) % 7) + 1), L = D.slice(Math.max(0, first)), hi = 26, M = [], sum = 0; g.innerHTML = ""; g.style.gridTemplateColumns = "repeat(" + weeks + ", minmax(0, 1fr))"; L.forEach(function (x, i) { var e = document.createElement("i"); e.style.setProperty("--v", x[1] ? (.14 + Math.min(1, x[1] / hi) * .86).toFixed(2) : 0); e.style.setProperty("--d", Math.floor(i / 7) * 2 + i % 7); e.x = x; sum += x[1]; g.append(e); if (i % 7 === 0) { var s = x[0].toLocaleString("en-US", { month: "short" }), z = M[M.length - 1]; if (z && z[0] === s && z[1] < 6) z[1]++; else M.push([s, 1]); } }); m.innerHTML = M.map(function (x) { return '<span style="width:' + x[1] / weeks * 100 + '%">' + (x[1] > 1 ? x[0] : "") + "</span>"; }).join(""); w.total = [sum, W ? "bookings in a year, closed on Monday" : "bookings since " + L[0][0].toLocaleString("en-US", { month: "long" })]; rest(); g.setAttribute("aria-label", w.total.join(" ")); }
      function rest() { if (old) old.className = ""; old = null; b.textContent = w.total[0].toLocaleString("en-US"); t.textContent = w.total[1]; }
      g.onpointermove = g.onpointerdown = function (e) { var i = document.elementFromPoint(e.clientX, e.clientY); if (!i || i.tagName !== "I" || i.parentElement !== g || i === old) return; if (old) old.className = ""; old = i; i.className = "on"; b.textContent = i.x[1] || "Closed"; t.textContent = (i.x[1] ? "bookings on " : "on ") + i.x[0].toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); }; g.onpointerleave = rest; build(); onPage(window, "resize", build);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
