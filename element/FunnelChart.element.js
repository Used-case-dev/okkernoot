/* FunnelChart from Okkernoot, https://okkernoot.dev/lib/#/c/FunnelChart. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "FunnelChart.css");

const HTML = `
  <div style="padding: 22px 28px; width: 100%; max-width: 696px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-meta" style="margin-bottom: 14px">From visit to member, November</div>
    <div class="cf-funnel" id="fn"></div>
  </div>
`;

customElements.define("okk-funnel-chart", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var D = [
          ["Visitors", 12400],
          ["Sign-up started", 2980],
          ["Account made", 1860],
          ["Trial class booked", 620],
          ["Became a member", 148],
        ],
        mx = D[0][1],
        op = [18, 32, 48, 68, 100],
        h = "";
      D.forEach(function (d, i) {
        if (i)
          h +=
            '<div class="cf-funnel__drop"><span></span><span>' +
            Math.round((d[1] / D[i - 1][1]) * 100) +
            "% goes on</span><span></span></div>";
        h +=
          '<div class="cf-funnel__s"><span>' +
          d[0] +
          '</span><div class="cf-funnel__bar"><i style="width:' +
          Math.max(2, (d[1] / mx) * 100) +
          "%;background:color-mix(in srgb,var(--ink-strong) " +
          op[i] +
          "%,var(--surface-chip));animation-delay:" +
          i * 90 +
          'ms"></i></div><b>' +
          d[1].toLocaleString("en-US") +
          "</b></div>";
      });
      query("#fn").innerHTML = h;
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
