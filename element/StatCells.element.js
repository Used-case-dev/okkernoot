/* StatCells from Okkernoot, https://okkernoot.dev/lib/#/c/StatCells. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "StatCells.css");

const HTML = `
  <section class="x-sc" id="sc">
    <div class="x-sc__t">
      <h2>This month so far</h2>
      <div class="x-sc__p" role="radiogroup" aria-label="Period">
        <button type="button" role="radio" data-part="period" aria-checked="false" data-d="7">7 days</button>
        <button type="button" role="radio" data-part="period" aria-checked="true" data-d="30">30 days</button>
        <button type="button" role="radio" data-part="period" aria-checked="false" data-d="90">90 days</button>
      </div>
    </div>
    <div class="x-sc__g"></div>
  </section>
`;

customElements.define("okk-stat-cells", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "StatCells";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#sc"), g = w.querySelector(".x-sc__g"), days = 30, END = new Date(2026, 11, 27), r = 11, rnd = function () { return (r = (r * 16807) % 2147483647) / 2147483647; },
        euro = function (n) { return "€" + Math.round(n).toLocaleString("en-US"); }, pct = function (n) { return n.toFixed(2) + "%"; }, num = function (n) { return Math.round(n).toLocaleString("en-US"); },
        /* Name, how it is written, whether the days add up or are an average, whether more is good, and ninety days of numbers. */
        S = [["Settled", euro, 1, 1, 21000, .32, .004], ["Payments", num, 1, 1, 640, .26, .0035], ["Refused by the bank", pct, 0, 0, 2.4, .34, -.004], ["Chargebacks", num, 1, 0, 3.2, .9, -.002]].map(function (s) { var l = []; for (var i = 0; i < 180; i++) { var d = new Date(END); d.setDate(d.getDate() - (179 - i)); l.push(Math.max(s[4] * .12, s[4] * (1 + (i - 90) * s[6]) * (1 + (rnd() - .5) * s[5] * 2) * (d.getDay() % 6 ? 1 : .62))); } return { t: s[0], f: s[1], add: s[2], good: s[3], l: l }; });
      function whole(s, l) { var n = l.reduce(function (a, b) { return a + b; }, 0); return s.add ? n : n / l.length; }
      function date(i) { var d = new Date(END); d.setDate(d.getDate() - i); return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }); }
      S.forEach(function (s, k) { var a = document.createElement("article"); a.innerHTML = "<p>" + s.t + "<span></span></p><b></b><small></small><div class='x-sc__b' role='img'></div>"; g.appendChild(a); s.el = a;
        var box = a.querySelector(".x-sc__b"); box.addEventListener("pointermove", function (e) { var i = [].indexOf.call(box.children, e.target); if (i < 0) return; [].forEach.call(box.children, function (x, j) { x.classList.toggle("is-on", j === i); }); show(s, i); }); box.addEventListener("pointerleave", function () { [].forEach.call(box.children, function (x) { x.classList.remove("is-on"); }); show(s); }); });
      function show(s, i) {
        var now = s.l.slice(-days), was = s.l.slice(-days * 2, -days), a = whole(s, now), b = whole(s, was), d = (a - b) / b * 100, step = Math.ceil(days / 30), q = s.el.querySelector.bind(s.el);
        if (i !== undefined) { var part = now.slice(i * step, i * step + step); q("b").textContent = s.f(whole(s, part)); q("p span").textContent = date(days - 1 - i * step); q("small").className = ""; q("small").textContent = step > 1 ? step + " days" : "That day"; return; }
        q("b").textContent = s.f(a); q("p span").textContent = ""; q("small").textContent = (d > 0 ? "+" : "") + d.toFixed(1) + "% on the " + days + " days before"; q("small").className = d > 0 === Boolean(s.good) ? "up" : "down";
      }
      function draw() { S.forEach(function (s) { var now = s.l.slice(-days), step = Math.ceil(days / 30), v = []; for (var i = 0; i < now.length; i += step) v.push(whole(s, now.slice(i, i + step))); var top = Math.max.apply(0, v), box = s.el.querySelector(".x-sc__b"); while (box.children.length > v.length) box.lastChild.remove(); while (box.children.length < v.length) { var e = document.createElement("i"); e.style.setProperty("--v", 0); box.appendChild(e); } box.setAttribute("aria-label", s.t + " per day"); requestAnimationFrame(function () { v.forEach(function (n, i) { box.children[i].style.setProperty("--v", (n / top).toFixed(3)); box.children[i].style.setProperty("--i", i); }); }); show(s); }); w.querySelector("h2").textContent = days === 7 ? "This week so far" : days === 30 ? "This month so far" : "This quarter so far"; }
      w.querySelector(".x-sc__p").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; days = +b.dataset.d; [].forEach.call(this.children, function (x) { x.setAttribute("aria-checked", x === b); }); draw(); };
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
