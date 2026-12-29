/* MetricTree from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTree. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MetricTree.css");

const HTML = `
  <div class="x-mx" id="mx">
    <div>
      <div class="x-mx__n">
        <h1 aria-live="polite"></h1>
        <p></p>
        <div class="x-mx__g" aria-hidden="true"><i></i></div>
      </div>
      <svg viewBox="0 0 1180 104" preserveAspectRatio="none" aria-hidden="true"></svg>
      <div class="x-mx__c"></div>
    </div>
  </div>
`;

customElements.define("okk-metric-tree", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "MetricTree";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var w = query("#mx"), pickOne = function (q) { return w.querySelector(q); }, GOAL = 8000;
      /* dot: what one of the hundred dots stands for. The three multiplied make the number on top. */
      var L = [{ n: "Visitors", v: 4200, lo: 500, hi: 10000, st: 50, dot: 100, one: "One dot is 100 people", f: function (v) { return Math.round(v).toLocaleString("en-US"); } }, { n: "Out of 100, who buy", v: 3.2, lo: .5, hi: 10, st: .1, dot: 1, one: "One dot is one person", f: function (v) { return (Math.round(v * 10) / 10).toFixed(1); } }, { n: "What they spend", v: 38, lo: 10, hi: 100, st: 1, dot: 1, one: "One dot is one dollar", f: function (v) { return "$" + Math.round(v); } }];
      L.forEach(function (x) { x.was = x.v; });
      function total() { return L[0].v * L[1].v / 100 * L[2].v; }
      pickOne(".x-mx__c").innerHTML = L.map(function (x, i) { var d = ""; for (var j = 0; j < 100; j++) d += "<i></i>"; return '<section><h2>' + x.n + "<em></em></h2><strong></strong><div class=\"x-mx__d\" aria-hidden=\"true\">" + d + "</div><p>" + x.one + '</p><div class="x-mx__r"><input data-part="pull" type="range" min="' + x.lo + '" max="' + x.hi + '" step="' + x.st + '" data-i="' + i + '" aria-label="' + x.n + '"></div><button data-part="go-to-goal" type="button" data-i="' + i + '"></button></section>'; }).join("");
      var C = [].slice.call(w.querySelectorAll("section"));
      function draw() {
        var T = total(), was = L.reduce(function (a, x) { return a * x.was; }, 1) / 100; pickOne("h1").textContent = "$" + Math.round(T).toLocaleString("en-US");
        pickOne(".x-mx__n p").innerHTML = T >= GOAL ? "<b>a month. That’s more than $8,000.</b>" : "a month. <b>$" + Math.round(GOAL - T).toLocaleString("en-US") + " to go</b> until $8,000"; pickOne(".x-mx__g i").style.setProperty("--p", Math.min(100, T / GOAL * 100));
        pickOne("svg").innerHTML = L.map(function (x, i) { var X = innerWidth > 820 ? C[i].offsetLeft / C[0].parentNode.clientWidth * 1180 + 5 : 0, d = "M" + X + " 104C" + X + " 48 590 60 590 0"; return '<path d="' + d + '" vector-effect="non-scaling-stroke"/><path class="f" style="--g:' + Math.max(9, Math.min(60, 26 * x.was / x.v)).toFixed(1) + '" d="' + d + '" vector-effect="non-scaling-stroke"/>'; }).join("");
        L.forEach(function (x, i) {
          var s = C[i], p = Math.round((x.v / x.was - 1) * 100), need = GOAL / (T / x.v), b = s.querySelector("button"); s.querySelector("strong").textContent = x.f(x.v); s.querySelector("em").textContent = p ? (p > 0 ? "+" : "−") + Math.abs(p) + "%" : "";
          [].forEach.call(s.querySelectorAll(".x-mx__d i"), function (o, j) { o.classList.toggle("on", j < Math.round(x.v / x.dot)); }); var r = s.querySelector("input"); r.value = x.v; r.style.setProperty("--v", (x.v - x.lo) / (x.hi - x.lo) * 100 + "%"); r.setAttribute("aria-valuetext", x.f(x.v));
          b.disabled = T >= GOAL || need > x.hi; b.textContent = T >= GOAL ? "Enough for $8,000" : need > x.hi ? "Not enough on its own" : "With " + x.f(Math.ceil(need / x.st) * x.st) + " you’re there"; x.need = Math.ceil(need / x.st) * x.st;
        });
      }
      w.addEventListener("input", function (e) { var i = e.target.dataset.i; if (i == null) return; L[i].v = +e.target.value; draw(); });
      w.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b || b.disabled) return; var x = L[+b.dataset.i], a = x.v, to = x.need, s = performance.now(); if (matchMedia("(prefers-reduced-motion: reduce)").matches) { x.v = to; draw(); return; } (function go(n) { var k = Math.min(1, (n - s) / 700), q = 1 - Math.pow(1 - k, 3); x.v = k < 1 ? a + (to - a) * q : to; draw(); if (k < 1) requestAnimationFrame(go); })(s); });
      draw(); onPage(window, "resize", draw);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
