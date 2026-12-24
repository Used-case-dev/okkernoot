/* Input from Okkernoot, https://okkernoot.dev/lib/#/c/Input. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Input.css");

const HTML = `
  <div class="cf-col" style="width: 100%; max-width: 380px; margin: 0 auto; box-sizing: border-box">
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
      </svg><input data-part="search" class="cf-input" aria-label="Search" placeholder="Search"></label>
    <input data-part="mail" class="cf-input" placeholder="Mail">
    <input data-part="input" class="cf-input" value="Nora">
  </div>
`;

customElements.define("okk-input", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Input";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
