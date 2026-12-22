/* BarChart from Okkernoot, https://okkernoot.dev/lib/#/c/BarChart. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "BarChart.css");

const HTML = `
  <div style="padding: 24px 28px">
    <div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 16px 32px; margin-bottom: 28px">
      <div>
        <div class="cf-meta">Revenue goal</div>
        <div class="cf-stat__value" style="font-size: 40px">$9,776.80</div>
      </div>
      <div style="margin-left: auto; text-align: right">
        <div class="cf-meta">Month</div>
        <div style="font: 300 22px/28px var(--font-sans); color: var(--ink-strong)">$4,500.32</div>
      </div>
      <div style="text-align: right">
        <div class="cf-meta">Week</div>
        <div style="font: 300 22px/28px var(--font-sans); color: var(--ink-strong)">$1,125.70</div>
      </div>
    </div>
    <div id="bars" class="cf-bars"></div>
  </div>
`;

customElements.define("okk-bar-chart", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var el = query("#bars");
      var n = 110;
      for (var i = 0; i < n; i++) {
        var b = document.createElement("i");
        var hi = i >= 78 && i < 88;
        var warm = i >= 40 && i < 52;
        b.className = hi ? "hi" : warm ? "warm" : "";
        b.style.animationDelay = i * 6 + "ms";
        el.appendChild(b);
      }
      [
        [18, "Bronze", "$435.08"],
        [47, "Gold", "$1,841.22"],
        [78, "Platinum", "$4,757.31"],
      ].forEach(function (m) {
        var x = document.createElement("div");
        x.className = "cf-mark";
        x.style.left = (m[0] / n) * 100 + "%";
        x.style.height = "130px";
        x.innerHTML = "<span>" + m[1] + "<b>" + m[2] + "</b></span>";
        el.appendChild(x);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
