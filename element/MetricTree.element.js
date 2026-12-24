/* MetricTree from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTree. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MetricTree.css");

const HTML = `
  <div class="cf-mtr" id="mt">
    <div class="cf-mtr__t"><strong></strong><span aria-live="polite"></span></div>
    <svg viewBox="0 0 900 64" preserveAspectRatio="none" aria-hidden="true">
      <path
        vector-effect="non-scaling-stroke"
        d="M450 8V26Q450 38 438 38H162Q150 38 150 50V64M450 8V64M450 8V26Q450 38 462 38H738Q750 38 750 50V64"
      ></path>
    </svg>
    <div class="cf-mtr__g"></div>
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
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#mt"),
        g = w.querySelector(".cf-mtr__g"),
        big = w.querySelector(".cf-mtr__t strong"),
        s = w.querySelector(".cf-mtr__t span"),
        B = [
          [4200, 2500, 7000, 100, "Visitors", "people a month"],
          [3.2, 1, 7, 0.1, "Buy something", "out of 100 people"],
          [38, 20, 70, 1, "Spend", "dollars each time"],
        ],
        V = B.map(function (b) {
          return b[0];
        }),
        shown = 0,
        raf;
      function f(i, v) {
        return i === 0 ? v.toLocaleString("en-US") : i === 1 ? v.toFixed(1) + "%" : "$" + v;
      }
      function tot(v) {
        return ((v[0] * v[1]) / 100) * v[2];
      }
      g.innerHTML = B.map(function (b, i) {
        return (
          "<div><b>" +
          b[4] +
          '</b><strong></strong><small></small><input data-part=slider class="cf-slider" type="range" min="' +
          b[1] +
          '" max="' +
          b[2] +
          '" step="' +
          b[3] +
          '" value="' +
          b[0] +
          '" aria-label="' +
          b[4] +
          '"></div>'
        );
      }).join("");
      function draw(q) {
        V.forEach(function (v, i) {
          var e = g.children[i],
            n = e.querySelector("input"),
            p = (v / B[i][0] - 1) * 100;
          e.querySelector("strong").textContent = f(i, v);
          e.querySelector("small").textContent =
            Math.abs(p) < 0.5 ? B[i][5] : (p > 0 ? "+" : "") + Math.round(p) + "% from now";
          n.style.setProperty("--v", ((v - B[i][1]) / (B[i][2] - B[i][1])) * 100);
        });
        var t = tot(V),
          o = tot(
            B.map(function (b) {
              return b[0];
            }),
          ),
          d = t - o;
        s.textContent =
          Math.abs(d) < 1
            ? "a month. Pull at one of the three"
            : (d > 0
                ? "$" + Math.round(d).toLocaleString("en-US") + " more"
                : "$" + Math.round(-d).toLocaleString("en-US") + " less") + " than now, every month";
        cancelAnimationFrame(raf);
        var a = shown || t;
        (function go() {
          a += (t - a) * 0.25;
          if (Math.abs(t - a) < 1) a = t;
          shown = a;
          big.textContent = "$" + Math.round(a).toLocaleString("en-US");
          if (a !== t) raf = requestAnimationFrame(go);
        })();
      }
      g.oninput = function (e) {
        V[[].indexOf.call(g.children, e.target.parentNode)] = +e.target.value;
        draw();
      };
      g.ondblclick = function (e) {
        if (e.target.matches("input")) {
          var i = [].indexOf.call(g.children, e.target.parentNode);
          V[i] = B[i][0];
          e.target.value = V[i];
          draw();
        }
      };
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
