/* Stats from Okkernoot, https://okkernoot.dev/lib/#/c/Stats. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Stats.css");

const HTML = `
  <div
    style="padding: 28px 24px; width: 100%; max-width: 786px; margin: 0 auto; box-sizing: border-box"
    class="cf-stats cf-stagger"
  >
    <div class="cf-stat">
      <span class="cf-meta">Users</span>
      <span class="cf-stat__value">1,764</span>
      <span class="cf-stat__delta">+12% this month</span>
    </div>
    <div class="cf-stat">
      <span class="cf-meta">Paying</span>
      <span class="cf-stat__value">57<small>%</small></span>
      <span class="cf-stat__delta">+3%</span>
    </div>
    <div class="cf-stat">
      <span class="cf-meta">Revenue</span>
      <span class="cf-stat__value">$6,856</span>
      <div class="cf-spark">
        <i class="" style="height: 30%"></i>
        <i class="" style="height: 42%"></i>
        <i class="" style="height: 38%"></i>
        <i class="" style="height: 50%"></i>
        <i class="" style="height: 46%"></i>
        <i class="" style="height: 58%"></i>
        <i class="" style="height: 40%"></i>
        <i class="" style="height: 52%"></i>
        <i class="" style="height: 61%"></i>
        <i class="" style="height: 48%"></i>
        <i class="" style="height: 55%"></i>
        <i class="on" style="height: 70%"></i>
        <i class="on" style="height: 64%"></i>
        <i class="on" style="height: 80%"></i>
        <i class="on" style="height: 72%"></i>
        <i class="on" style="height: 95%"></i>
      </div>
    </div>
    <div class="cf-stat">
      <span class="cf-meta">Churn</span>
      <span class="cf-stat__value">2.1<small>%</small></span>
      <span class="cf-stat__delta is-down">+0.4%</span>
    </div>
  </div>
`;

customElements.define("okk-stats", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
