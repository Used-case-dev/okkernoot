/* EmptyState from Okkernoot, https://okkernoot.dev/lib/#/c/EmptyState. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "EmptyState.css");

const HTML = `
  <div class="cf-empty">
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      style="color: var(--ink-faint); margin-bottom: 8px"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h10M4 17h6"></path>
    </svg>
    <div class="cf-h2">No classes yet</div>
    <button class="cf-btn cf-btn--primary" style="margin-top: 12px" data-do="busy:Planned">Plan a class</button>
  </div>
`;

customElements.define("okk-empty-state", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
