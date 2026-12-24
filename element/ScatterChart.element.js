/* ScatterChart from Okkernoot, https://okkernoot.dev/lib/#/c/ScatterChart. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ScatterChart.css");

const HTML = `
  <div style="padding: 22px 28px; width: 100%; max-width: 696px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-h2" style="font-size: 16px; margin-bottom: 2px">Pricier classes are just as full</div>
    <div class="cf-meta" style="margin-bottom: 14px">Price per class and occupancy, 24 classes</div>
    <div class="cf-chart" style="max-width: 640px">
      <svg id="sc" viewBox="0 0 640 270" width="100%" role="img" aria-label="Price against occupancy"></svg>
      <div class="cf-ctip" id="sct"></div>
    </div>
  </div>
`;

customElements.define("okk-scatter-chart", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ScatterChart";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var N = [
          "Vinyasa Tue",
          "Vinyasa Thu",
          "Yin Sun",
          "Yin Tue",
          "Hatha Wed",
          "Hatha Fri",
          "Meditation Thu",
          "Breathwork Fri",
          "Power Sat",
          "Flow Mon",
          "Yin Wed",
          "Hatha Sat",
          "Vinyasa Sat",
          "Restorative Sun",
          "Morning flow Mon",
          "Morning flow Wed",
          "Lunch yoga Tue",
          "Lunch yoga Thu",
          "Evening flow Mon",
          "Evening flow Fri",
          "Mobility Sat",
          "Pregnancy Tue",
          "Seniors Wed",
          "Workshop Sun",
        ],
        s = query("#sc"),
        tip = query("#sct"),
        seed = 11;
      function r() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      }
      var P = N.map(function (n, i) {
        var x = 12 + r() * 16,
          y = Math.min(98, 52 + x * 1.1 + (r() - 0.5) * 28);
        if (n === "Workshop Sun") {
          x = 35;
          y = 96;
        }
        if (n === "Lunch yoga Tue") {
          x = 14;
          y = 41;
        }
        return [n, x, y];
      });
      var phone = matchMedia("(max-width: 480px)"),
        W;
      function draw() {
        W = phone.matches ? 360 : 640;
        s.setAttribute("viewBox", "0 0 " + W + " 270");
        var X = function (v) {
            return 40 + ((v - 10) / 28) * (W - 60);
          },
          Y = function (v) {
            return 240 - ((v - 30) / 70) * 220;
          },
          h =
            '<line x1="40" y1="240" x2="' +
            (W - 20) +
            '" y2="240" stroke="var(--line)"/><line x1="40" y1="20" x2="40" y2="240" stroke="var(--line)"/>';
        [10, 20, 30].forEach(function (v) {
          h += '<text x="' + X(v) + '" y="258" text-anchor="middle">$' + v + "</text>";
        });
        [40, 70, 100].forEach(function (v) {
          h += '<text x="32" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + "%</text>";
        });
        var n = P.length,
          mx = 0,
          my = 0,
          sxy = 0,
          sxx = 0;
        P.forEach(function (p) {
          mx += p[1];
          my += p[2];
        });
        mx /= n;
        my /= n;
        P.forEach(function (p) {
          sxy += (p[1] - mx) * (p[2] - my);
          sxx += (p[1] - mx) * (p[1] - mx);
        });
        var b = sxy / sxx,
          a = my - b * mx;
        h +=
          '<line x1="' +
          X(10) +
          '" y1="' +
          Y(a + b * 10) +
          '" x2="' +
          X(38) +
          '" y2="' +
          Y(Math.min(100, a + b * 38)) +
          '" stroke="var(--ink-faint)" stroke-dasharray="4 4"/>';
        P.forEach(function (p) {
          var odd = p[0] === "Workshop Sun" || p[0] === "Lunch yoga Tue";
          h +=
            '<circle cx="' +
            X(p[1]) +
            '" cy="' +
            Y(p[2]) +
            '" r="' +
            (odd ? 5 : 4.5) +
            '" fill="' +
            (odd ? "var(--chart-mark)" : "var(--ink-strong)") +
            '" fill-opacity="' +
            (odd ? 1 : 0.7) +
            '" data-n="' +
            p[0] +
            '" data-x="' +
            p[1].toFixed(2) +
            '" data-y="' +
            Math.round(p[2]) +
            '" style="cursor:pointer"/>' +
            (odd
              ? '<text x="' +
                (X(p[1]) + (p[1] > 30 ? -10 : 10)) +
                '" y="' +
                (Y(p[2]) + 4) +
                '" text-anchor="' +
                (p[1] > 30 ? "end" : "start") +
                '" style="fill:var(--ink-strong);font-size:12px">' +
                p[0] +
                "</text>"
              : "");
        });
        s.innerHTML = h;
      }
      draw();
      phone.addEventListener("change", draw);
      s.addEventListener("mouseover", function (e) {
        var c = e.target.closest("circle");
        if (!c) {
          tip.classList.remove("on");
          return;
        }
        var bb = s.getBoundingClientRect(),
          cb = c.getBoundingClientRect();
        tip.innerHTML =
          "<b>" + c.dataset.n + "</b> $" + (+c.dataset.x).toFixed(2) + ", " + c.dataset.y + "% full";
        /* It stays inside the chart: at the sides it moves along, at the top it goes under the dot. */
        var half = tip.offsetWidth / 2,
          up = cb.top - bb.top;
        tip.style.left = Math.max(half, Math.min(bb.width - half, cb.left - bb.left + cb.width / 2)) + "px";
        tip.style.top = up + "px";
        tip.classList.toggle("is-under", up < tip.offsetHeight + 12);
        tip.classList.add("on");
      });
      s.addEventListener("mouseleave", function () {
        tip.classList.remove("on");
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
