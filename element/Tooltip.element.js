/* Tooltip from Okkernoot, https://okkernoot.dev/lib/#/c/Tooltip. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Tooltip.css");

const HTML = `
  <div class="cf-tipdemo" style="width: 100%; max-width: 421px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-toolbar">
      <button data-part="bold" class="cf-ib is-tip" type="button" data-tip="Bold ⌘B" aria-label="Bold">
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"></path>
        </svg>
      </button>
      <button data-part="italic" class="cf-ib" type="button" data-tip="Italic ⌘I" aria-label="Italic">
        <svg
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
          <path d="M10 5h8M6 19h8M14 5l-4 14"></path>
        </svg>
      </button>
      <button data-part="link" class="cf-ib" type="button" data-tip="Link ⌘K" aria-label="Link">
        <svg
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
          <path
            d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"
          ></path>
        </svg>
      </button>
      <hr>
      <button data-part="comment" class="cf-ib" type="button" data-tip="Comment" aria-label="Comment">
        <svg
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
          <path d="M5 5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"></path>
        </svg>
      </button>
    </div>
    <span
      class="cf-tip cf-item__s"
      tabindex="0"
      data-tip="Updated every night at 03:00"
      style="text-decoration: underline dotted; text-underline-offset: 3px; cursor: help"
    >Updated 2 hours ago</span>
    <button data-part="settings" class="cf-ib" type="button" data-tip="Settings" aria-label="Settings">
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path>
        <circle cx="16" cy="7" r="2"></circle>
        <circle cx="10" cy="17" r="2"></circle>
      </svg>
    </button>
  </div>
`;

customElements.define("okk-tooltip", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Tooltip";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var first = query(".cf-ib.is-tip");
      query(".cf-tipdemo").addEventListener("mouseover", function () {
        if (first) {
          first.classList.remove("is-tip");
          first = null;
        }
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
