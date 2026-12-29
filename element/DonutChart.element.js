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
          ["Class cards", 5240, "var(--data)"],
          ["Plans", 4180, "var(--data-2)"],
          ["Single classes", 2110, "var(--data-3)"],
          ["Workshops", 950, "var(--data-4)"],
        ],
        tot = D.reduce(function (a, b) {
          return a + b[1];
        }, 0);
      var w = query("#dn"),
        s = w.querySelector("svg"),
        L = w.querySelector(".cf-donut__l"),
        N = 160,
        k = 0,
        eur = function (n) {
          return "$" + n.toLocaleString("en-US");
        };
      function fan(a, b, r0, r1) {
        for (var q = "", i = a; i < b; i++) {
          var t = (i / N) * Math.PI * 2 - Math.PI / 2,
            c = Math.cos(t),
            s = Math.sin(t);
          q += "M" + (100 + r0 * c).toFixed(2) + " " + (100 + r0 * s).toFixed(2) + "L" + (100 + r1 * c).toFixed(2) + " " + (100 + r1 * s).toFixed(2);
        }
        return q;
      }
      var h = "";
      D.forEach(function (d) {
        var n = Math.round((d[1] / tot) * N);
        h +=
          '<g data-v="' +
          d[1] +
          '" data-n="' +
          d[0] +
          '"><path d="' +
          fan(k, k + n, 66, 92) +
          '" stroke="transparent" stroke-width="5"/><path d="' +
          fan(k, k + n - 1, 68, 90) +
          '" stroke="' +
          d[2] +
          '" stroke-width="1" vector-effect="non-scaling-stroke"/></g>';
        k += n;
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
        var p = e.target.closest("g");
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
