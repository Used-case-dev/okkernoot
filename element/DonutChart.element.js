/* DonutChart from Okkernoot, https://okkernoot.dev/lib/#/c/DonutChart. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "DonutChart.css");

const HTML = `
  <div style="padding: 24px 28px; width: 100%; max-width: 488px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-meta" style="margin-bottom: 12px">Revenue by kind, December</div>
    <div class="cf-donut" id="dn">
      <svg viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="Revenue by kind"></svg>
      <div class="cf-donut__l"></div>
    </div>
  </div>
`;

customElements.define("okk-donut-chart", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "DonutChart";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var D = [
          ["Class cards", 5240, "var(--ink-strong)"],
          ["Plans", 4180, "var(--ink-muted)"],
          ["Single classes", 2110, "var(--chart-amber)"],
          ["Workshops", 950, "var(--chart-green)"],
        ],
        tot = D.reduce(function (a, b) {
          return a + b[1];
        }, 0);
      var w = query("#dn"),
        s = w.querySelector("svg"),
        L = w.querySelector(".cf-donut__l"),
        R = 78,
        a0 = -Math.PI / 2,
        gap = 0.025,
        eur = function (n) {
          return "$" + n.toLocaleString("en-US");
        };
      function arc(a, b) {
        var x0 = 100 + R * Math.cos(a),
          y0 = 100 + R * Math.sin(a),
          x1 = 100 + R * Math.cos(b),
          y1 = 100 + R * Math.sin(b);
        return "M" + x0 + " " + y0 + "A" + R + " " + R + " 0 " + (b - a > Math.PI ? 1 : 0) + " 1 " + x1 + " " + y1;
      }
      var h = "";
      D.forEach(function (d) {
        var a = a0 + gap,
          b = a0 + (d[1] / tot) * Math.PI * 2 - gap;
        h +=
          '<path d="' +
          arc(a, b) +
          '" fill="none" stroke="' +
          d[2] +
          '" stroke-width="16" stroke-linecap="round" data-v="' +
          d[1] +
          '" data-n="' +
          d[0] +
          '" style="stroke-dasharray:600;stroke-dashoffset:600;animation:cf-draw 1s var(--ease-out) forwards"/>';
        a0 += (d[1] / tot) * Math.PI * 2;
      });
      s.innerHTML =
        h +
        '<text class="cf-donut__c" x="100" y="104" text-anchor="middle">' +
        eur(tot) +
        '</text><text x="100" y="126" text-anchor="middle" id="dnl" style="font:400 12px var(--font-sans);fill:var(--ink-muted)">total</text>';
      L.innerHTML = D.map(function (d) {
        return '<div style="--c:' + d[2] + '"><i></i>' + d[0] + "<span>" + eur(d[1]) + "</span></div>";
      }).join("");
      var c = s.querySelector(".cf-donut__c"),
        l = s.querySelector("#dnl");
      s.addEventListener("mouseover", function (e) {
        var p = e.target.closest("path");
        if (!p) return;
        c.textContent = eur(+p.dataset.v);
        l.textContent = p.dataset.n.toLowerCase() + ", " + Math.round((p.dataset.v / tot) * 100) + "%";
      });
      s.addEventListener("mouseleave", function () {
        c.textContent = eur(tot);
        l.textContent = "total";
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
