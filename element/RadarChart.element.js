/* RadarChart from Okkernoot, https://okkernoot.dev/lib/#/c/RadarChart. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "RadarChart.css");

const HTML = `
  <div class="x-rc" id="x-rc">
    <div class="x-rc__w" role="group" aria-label="Pick a person"></div>
    <h3 aria-live="polite"></h3>
    <svg viewBox="0 0 430 330" role="img"></svg>
  </div>
`;

customElements.define("okk-radar-chart", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "RadarChart";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-rc"), s = w.querySelector("svg"), h = w.querySelector("h3"), g = w.querySelector(".x-rc__w"), K = ["Baking", "Counter", "Planning", "Buying", "Cleaning", "Teaching"], P = [["emma", "Emma bakes and explains it well", [96, 62, 58, 70, 74, 91]], ["arjun", "Arjun is made for the counter", [38, 97, 66, 52, 80, 71]], ["noa", "Noa keeps the week together", [44, 72, 95, 88, 55, 60]], ["willem", "Willem can do a bit of everything", [71, 74, 68, 77, 72, 79]]], C = [215, 166], R = 122, now = [0, 0, 0, 0, 0, 0], v = [0, 0, 0, 0, 0, 0], to = now, raf, last;
      function pt(i, r) { var a = -Math.PI / 2 + i * Math.PI / 3; return [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r]; } function hex(r) { return K.map(function (_, i) { return pt(i, R * r).join(","); }).join(" "); }
      s.innerHTML = '<polygon class="g" points="' + hex(1) + '"/><polygon class="g2" points="' + hex(.75) + '"/><polygon class="g" points="' + hex(.5) + '"/><polygon class="g2" points="' + hex(.25) + '"/><polygon class="s"/>' + K.map(function () { return '<circle r="5.500"/>'; }).join("") + K.map(function (k, i) { var q = pt(i, R + 20), a = i === 0 || i === 3 ? "middle" : i < 3 ? "start" : "end"; return '<text x="' + q[0] + '" y="' + (q[1] + (i === 0 ? -2 : i === 3 ? 12 : 5)) + '" text-anchor="' + a + '">' + k + " <tspan></tspan></text>"; }).join("");
      var poly = s.querySelector(".s"), D = s.querySelectorAll("circle"), T = s.querySelectorAll("tspan");
      function put() { var q = now.map(function (x, i) { return pt(i, R * Math.max(0, x) / 100); }); poly.setAttribute("points", q.map(function (x) { return x.join(","); }).join(" ")); q.forEach(function (x, i) { D[i].setAttribute("cx", x[0]); D[i].setAttribute("cy", x[1]); T[i].textContent = Math.round(now[i]); }); }
      /* Six springs, one per corner, each a little later than the one before. */
      function go(t) { var d = Math.min(32, t - last) / 1000, busy = false; last = t; now.forEach(function (x, i) { v[i] += ((to[i] - x) * (150 - i * 9) - v[i] * 15) * d; now[i] = x + v[i] * d; if (Math.abs(to[i] - now[i]) > .1 || Math.abs(v[i]) > .5) busy = true; }); if (!busy) now = to.slice(); put(); if (busy) raf = requestAnimationFrame(go); }
      function pick(i) { to = P[i][2]; h.textContent = P[i][1]; s.setAttribute("aria-label", K.map(function (k, n) { return k + " " + to[n]; }).join(", ")); [].forEach.call(g.children, function (b, k) { b.setAttribute("aria-pressed", k === i); }); cancelAnimationFrame(raf); if (matchMedia("(prefers-reduced-motion: reduce)").matches) { now = to.slice(); put(); return; } last = performance.now(); raf = requestAnimationFrame(go); }
      P.forEach(function (p, i) { var b = document.createElement("button"); b.dataset.part = "player"; b.type = "button"; b.setAttribute("aria-label", p[1]); b.innerHTML = '<img src="https://okkernoot.dev/lib/media/photos/head-' + p[0] + '.jpg" alt="">'; b.onclick = function () { pick(i); }; g.append(b); }); pick(0);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
