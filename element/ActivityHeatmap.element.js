/* ActivityHeatmap from Okkernoot, https://okkernoot.dev/lib/#/c/ActivityHeatmap. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ActivityHeatmap.css");

const HTML = `
  <div style="padding: 24px 28px">
    <div class="cf-chart-head">
      <div>
        <div class="cf-meta">Bookings in the past year</div>
        <div class="cf-stat__value" style="font-size: 34px; line-height: 40px" id="hmt"></div>
      </div>
    </div>
    <div class="cf-chart">
      <div class="cf-actwrap" id="hmw">
        <div class="cf-actmonths" id="hmm"></div>
        <div class="cf-actheat" id="hm"></div>
      </div>
      <div class="cf-ctip" id="hmtip"></div>
    </div>
    <div style="display: flex; justify-content: flex-end; margin-top: 10px">
      <div class="cf-actlegend">Less<i style="background: var(--surface-chip)"></i><i style="background: color-mix(in srgb, var(--ink-strong) 18%, var(--surface-chip))"></i><i style="background: color-mix(in srgb, var(--ink-strong) 40%, var(--surface-chip))"></i><i style="background: color-mix(in srgb, var(--ink-strong) 65%, var(--surface-chip))"></i><i style="background: var(--ink-strong)"></i>More</div>
    </div>
  </div>
`;

customElements.define("okk-activity-heatmap", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var el = query("#hm"),
        mm = query("#hmm"),
        tip = query("#hmtip"),
        wrap = query("#hmw"),
        end = new Date(2026, 11, 21),
        start = new Date(end);
      start.setDate(start.getDate() - 363 - ((end.getDay() + 6) % 7));
      var MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        DN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        seed = 7,
        tot = 0,
        h = "",
        months = "",
        lastM = -1,
        col = 0,
        lastC = -9;
      function rnd() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      }
      for (var d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        var wd = (d.getDay() + 6) % 7;
        if (wd === 0) {
          if (d.getMonth() !== lastM && col >= lastC + 3) {
            lastC = col;
            months += '<span style="grid-column:' + (col + 1) + '">' + MN[d.getMonth()] + "</span>";
            lastM = d.getMonth();
          }
          col++;
        }
        var base = wd < 5 ? 3.2 : 1.4,
          sum = d.getMonth() > 5 && d.getMonth() < 8 ? 0.5 : 1,
          n = Math.max(0, Math.round(rnd() * base * 2.2 * sum)),
          l = n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 6 ? 3 : 4;
        tot += n;
        h +=
          '<i data-l="' +
          l +
          '" data-n="' +
          n +
          '" data-d="' +
          DN[d.getDay()] +
          " " +
          d.getDate() +
          " " +
          MN[d.getMonth()] +
          '"></i>';
      }
      el.innerHTML = h;
      mm.innerHTML = months;
      query("#hmt").textContent = tot.toLocaleString("en-US");
      el.addEventListener("mouseover", function (e) {
        var i = e.target.closest("i");
        if (!i) return;
        var r = i.getBoundingClientRect(),
          p = el.closest(".cf-chart").getBoundingClientRect();
        tip.innerHTML = "<b>" + i.dataset.n + (i.dataset.n === "1" ? " booking" : " bookings") + "</b> at " + i.dataset.d;
        tip.style.left = r.left - p.left + r.width / 2 + "px";
        tip.style.top = r.top - p.top + "px";
        tip.classList.add("on");
      });
      el.addEventListener("mouseleave", function () {
        tip.classList.remove("on");
      });
      wrap.scrollLeft = wrap.scrollWidth;
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
