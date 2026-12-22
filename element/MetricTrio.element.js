/* MetricTrio from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTrio. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MetricTrio.css");

const HTML = `
  <div class="cf-mid" style="min-height: 340px">
    <div class="cf-metric3">
      <div>Finished tasks<b>85%</b><svg viewBox="0 0 200 90">
          <path class="l" pathLength="1" d="M2 80C30 78 40 16 78 14H198"></path>
          <path d="M2 80C30 78 40 16 78 14H198V90H2Z" fill="var(--ink-strong)" fill-opacity=".06"></path>
          <circle cx="198" cy="14" r="4.5" fill="var(--ink-strong)"></circle>
        </svg>Reached before the end of the month</div>
      <div>New members<b>130%</b><svg viewBox="0 0 200 90">
          <path class="l" pathLength="1" d="M2 74C30 74 34 60 52 62S92 12 118 12s34 56 80 58"></path>
          <circle cx="118" cy="12" r="4.5" fill="var(--ink-strong)"></circle>
        </svg>Best week was the open day</div>
      <div>Return on ads<b>360%</b><svg viewBox="0 0 200 90">
          <path class="l" pathLength="1" d="M2 82C80 80 130 66 196 10"></path>
          <circle cx="196" cy="10" r="4.5" fill="var(--ink-strong)"></circle>
        </svg>For every dollar, $3.60 came back</div>
    </div>
  </div>
`;

customElements.define("okk-metric-trio", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
