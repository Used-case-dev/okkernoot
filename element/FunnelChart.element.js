/* FunnelChart from Okkernoot, https://okkernoot.dev/lib/#/c/FunnelChart. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "FunnelChart.css");

const HTML = `
  <div class="x-fc" id="x-fc">
    <div class="x-fc__g"></div>
    <p aria-live="polite"></p>
  </div>
`;

customElements.define("okk-funnel-chart", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "FunnelChart";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-fc"), g = w.firstElementChild, p = w.lastElementChild, S = [["Saw the page", 8420, "8,420 people came by this month"], ["Looked at prices", 3790, "Less than half scrolls down to the prices"], ["Started", 1290, "One in three who saw the prices starts"], ["Paid", 742, "More than half of them stays and pays"]], N = "http://www.w3.org/2000/svg", s = document.createElementNS(N, "svg"), P = [], H = S.map(function (x) { return Math.pow(x[1] / S[0][1], .62); });
      s.setAttribute("viewBox", "0 0 400 100"); s.setAttribute("preserveAspectRatio", "none"); s.setAttribute("aria-hidden", "true");
      S.forEach(function (x, i) { var d = document.createElement("div"); d.innerHTML = "<b>" + x[1].toLocaleString("en-US") + "</b><span>" + x[0] + "</span>"; d.tabIndex = 0; d.style.outline = "0"; d.onpointerenter = d.onfocus = d.onclick = function () { pick(i); }; g.append(d); var q = document.createElementNS(N, "path"); s.append(q); P.push(q); if (i) { var t = document.createElement("em"); t.className = "x-fc__t"; t.style.left = i * 25 + "%"; t.textContent = Math.round(x[1] / S[i - 1][1] * 100) + "%"; g.append(t); } }); g.append(s);
      function draw(k) { P.forEach(function (q, i) { var a = H[i] * 50 * k, b = (i < 3 ? H[i + 1] : H[i] * .96) * 50 * k, x = i * 100 + (i ? .7 : 0), y = x + 100 - (i < 3 ? .7 : 0), m = x + 62; q.setAttribute("d", "M" + x + " " + (50 - a) + "C" + m + " " + (50 - a) + " " + (m - 14) + " " + (50 - b) + " " + y + " " + (50 - b) + "V" + (50 + b) + "C" + (m - 14) + " " + (50 + b) + " " + m + " " + (50 + a) + " " + x + " " + (50 + a) + "Z"); }); }
      function pick(i) { P.forEach(function (q, k) { q.classList.toggle("on", k === i); }); p.textContent = S[i][2]; } pick(0);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) draw(1); else { var t0; requestAnimationFrame(function go(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 1100); draw(1 - Math.pow(1 - k, 4)); if (k < 1) requestAnimationFrame(go); }); }
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
