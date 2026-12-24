/* MetricTrio from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTrio. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MetricTrio.css");

const HTML = `
  <div class="x-mt" id="x-mt">
    <div><figure>
        <div class="x-mt__c">
          <svg viewBox="0 0 164 164" aria-hidden="true">
            <circle class="f" cx="82" cy="82" r="78"></circle>
            <circle class="p" cx="82" cy="82" r="29" pathLength="1"></circle>
            <g class="k"></g>
            <line class="h" x1="82" y1="82" x2="82" y2="48" stroke-width="5"></line>
            <line class="m" x1="82" y1="82" x2="82" y2="26" stroke-width="3"></line>
            <circle cx="82" cy="82" r="5" fill="var(--ink-strong)"></circle>
          </svg>
        </div>
      </figure><b>Three hours back, every day</b>The list that took all morning is done when you come in.</div>
    <div><figure><div class="x-mt__p" aria-hidden="true"></div></figure><b>18 of 20 come back</b>Within a month, without a discount or a reminder.</div>
    <div><figure><div class="x-mt__s" aria-hidden="true"></div></figure><b>$14 more per order</b>From $32 to $46, since the matching parts are shown.</div>
  </div>
`;

customElements.define("okk-metric-trio", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "MetricTrio";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-mt"), pickOne = function (s) { return w.querySelector(s); }, H = ["emma","arjun","amara","david","lina","joris","noa","willem"], N = "http://www.w3.org/2000/svg";
      for (var i = 0; i < 12; i++) { var l = document.createElementNS(N, "line"); l.setAttribute("class", "t"); l.setAttribute("x1", 82); l.setAttribute("x2", 82); l.setAttribute("y1", 11); l.setAttribute("y2", i % 3 ? 15 : 19); l.setAttribute("transform", "rotate(" + i * 30 + " 82 82)"); pickOne(".k").append(l); }
      pickOne(".x-mt__p").innerHTML = new Array(20).fill(0).map(function (_, i) { return '<img src="https://okkernoot.dev/lib/media/people/faces/' + String(i + 1).padStart(2, "0") + '.jpg" alt="" style="--i:' + i + '"' + (i === 7 || i === 16 ? ' class="no"' : "") + ">"; }).join("");
      [["$32", 7, 0], ["$46", 11, 1]].forEach(function (c) { var d = document.createElement("div"); d.style.left = c[2] * 92 + "px"; d.style.setProperty("--n", c[1]); for (var k = 0; k < c[1]; k++) d.innerHTML += '<i style="--k:' + k + ";--g:" + c[2] + '"></i>'; d.innerHTML += "<span>" + c[0] + "</span>"; pickOne(".x-mt__s").append(d); });
      var calm = matchMedia("(prefers-reduced-motion: reduce)").matches, h = pickOne(".h"), m = pickOne(".m"), p = pickOne(".p"), run = 0;
      function clock(k) { var q = 9 + 3 * k; h.setAttribute("transform", "rotate(" + q * 30 + " 82 82)"); m.setAttribute("transform", "rotate(" + 3 * k * 360 + " 82 82)"); p.style.transform = "rotate(180deg)"; p.style.setProperty("--s", k * .25); }
      function play() { w.classList.add("is-in"); if (calm) return clock(1); var t0 = 0, id = ++run; requestAnimationFrame(function go(t) { if (id !== run) return; t0 = t0 || t; var k = Math.min(1, (t - t0) / 1900), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; clock(e); if (k < 1) requestAnimationFrame(go); }); }
      clock(0); new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); setTimeout(play, 150); } }).observe(w); pickOne(".x-mt__c").onclick = play;
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
