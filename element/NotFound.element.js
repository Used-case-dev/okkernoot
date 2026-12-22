/* NotFound from Okkernoot, https://okkernoot.dev/lib/#/c/NotFound. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "NotFound.css");

const HTML = `
  <div class="cf-404">
    <div class="cf-meta">Page not found</div>
    <div class="cf-title" style="font-size: 34px; line-height: 40px">This page no longer exists</div>
    <p class="cf-sub" style="margin: 0">Maybe it was moved. Search for what you need or go to one of these pages.</p>
    <label class="cf-search"><svg
        viewBox="0 0 24 24"
        width="15"
        height="15"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="6.5"></circle>
        <path d="m20 20-4-4"></path>
      </svg><input class="cf-input" placeholder="Search the site" aria-label="Search the site"></label>
    <div class="cf-404__links"><a>Schedule</a><a>Class card</a><a>Contact</a></div>
  </div>
`;

customElements.define("okk-not-found", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
