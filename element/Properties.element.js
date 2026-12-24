/* Properties from Okkernoot, https://okkernoot.dev/lib/#/c/Properties. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Properties.css");

const HTML = `
  <div style="padding: 24px; width: 100%; max-width: 319px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-props">
      <div class="cf-prop__k"><svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8" stroke-dasharray="2.5 2.5"></circle>
        </svg>Status</div>
      <div class="cf-prop__v"><span class="cf-tag cf-tag--dot">Not started</span></div>
      <div class="cf-prop__k"><svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="3.5"></circle>
          <path d="M5 20c1-3.8 3.8-5.5 7-5.5s6 1.7 7 5.5"></path>
        </svg>Assigned to</div>
      <div class="cf-prop__v"><span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""></span>Nora</div>
      <div class="cf-prop__k"><svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M6 21V4M6 4h11l-2 4 2 4H6"></path>
        </svg>Priority</div>
      <div class="cf-prop__v is-empty">Empty</div>
      <div class="cf-prop__k"><svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="5" width="16" height="15" rx="2.5"></rect>
          <path d="M8 3v4M16 3v4M4 10h16"></path>
        </svg>End date</div>
      <div class="cf-prop__v">December 12</div>
    </div>
  </div>
`;

customElements.define("okk-properties", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Properties";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
