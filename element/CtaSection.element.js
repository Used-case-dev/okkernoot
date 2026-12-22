/* CtaSection from Okkernoot, https://okkernoot.dev/lib/#/c/CtaSection. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "CtaSection.css");

const HTML = `
  <div class="cf-cta">
    <div class="cf-title">Your schedule online, today</div>
    <p class="cf-sub">Put your classes in and share the link. Members book and pay themselves.</p>
    <button class="cf-btn cf-btn--primary cf-btn--lg" type="button" data-do="toast:Opens sign up">Start for free</button>
    <div class="cf-cta__facts">
      <span><svg
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m5 12 4 4 10-10"></path>
        </svg>No credit card needed</span>
      <span><svg
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m5 12 4 4 10-10"></path>
        </svg>Cancel any month</span>
      <span><svg
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m5 12 4 4 10-10"></path>
        </svg>Your members stay yours</span>
    </div>
  </div>
`;

customElements.define("okk-cta-section", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
