/* BarChart from Okkernoot, https://okkernoot.dev/lib/#/c/BarChart. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "BarChart.css");

const HTML = `
  <div class="x-bc" id="x-bc">
    <b></b>
    <p aria-live="polite"></p>
    <div
      data-part="bar"
      class="x-bc__c"
      tabindex="0"
      role="slider"
      aria-label="Sales per month"
      aria-valuemin="1"
      aria-valuemax="12"
    ></div>
  </div>
`;

customElements.define("okk-bar-chart", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "BarChart";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      /* Point at one month, or pull over several and they add up. */
      var w = query("#x-bc"), n = w.querySelector("b"), p = w.querySelector("p"), c = w.querySelector(".x-bc__c"), M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], V = [4210, 3890, 5120, 5840, 7360, 8140, 9020, 8730, 6480, 5910, 7240, 11380], hi = 11380, a = 11, b = 11, pull = false, at = 0, raf;
      V.forEach(function (v, i) { var d = document.createElement("div"); d.style.setProperty("--h", v / hi); d.style.setProperty("--i", i); d.innerHTML = "<i></i>" + M[i][0]; c.append(d); });
      function put() { var l = Math.min(a, b), h = Math.max(a, b), s = 0; V.forEach(function (v, i) { var on = i >= l && i <= h; c.children[i].className = on ? "on" : ""; if (on) s += v; }); p.textContent = l === h ? M[l] : M[l] + " to " + M[h] + ", " + (h - l + 1) + " months"; c.setAttribute("aria-valuenow", b + 1); c.setAttribute("aria-valuetext", p.textContent + ", $" + s.toLocaleString("en-US")); cancelAnimationFrame(raf); (function go() { at += (s - at) * .26; if (Math.abs(s - at) < 1) at = s; n.textContent = "$" + Math.round(at).toLocaleString("en-US"); if (at !== s) raf = requestAnimationFrame(go); })(); }
      function find(e) { var r = c.getBoundingClientRect(); return Math.max(0, Math.min(11, Math.floor((e.clientX - r.left) / r.width * 12))); }
      c.onpointerdown = function (e) { pull = true; a = b = find(e); c.setPointerCapture(e.pointerId); put(); }; c.onpointermove = function (e) { var i = find(e); if (pull) { if (i !== b) { b = i; put(); } } else if (e.pointerType !== "touch" && (a === b) && i !== a) { a = b = i; put(); } }; c.onpointerup = c.onpointercancel = function () { pull = false; };
      c.onkeydown = function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); b = Math.max(0, Math.min(11, b + d)); if (!e.shiftKey) a = b; put(); }; put();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
