/* FormFields from Okkernoot, https://okkernoot.dev/lib/#/c/FormFields. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "FormFields.css");

const HTML = `
  <div class="cf-col" style="gap: 18px; width: 100%; max-width: 400px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-field"><label>Name</label><input data-part="name" class="cf-input" value="Project framework"></div>
    <div class="cf-field">
      <label>Category</label>
      <button data-part="saas" class="cf-select" data-do="menu:SaaS|Online store|Services|App" data-set>SaaS<svg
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
          <path d="m8 10 4 4 4-4"></path>
        </svg></button>
    </div>
    <div class="cf-field">
      <label>Description</label>
      <textarea data-part="description" class="cf-textarea" placeholder="What is it about?"></textarea>
      <small>One or two sentences is enough.</small>
    </div>
    <div style="display: flex; gap: 20px">
      <label class="cf-check"><input data-part="option" type="checkbox" checked>Public</label>
      <label class="cf-check"><input data-part="option" type="radio" name="r" checked>Monthly</label>
      <label class="cf-check"><input data-part="option" type="radio" name="r">Yearly</label>
    </div>
  </div>
`;

customElements.define("okk-form-fields", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "FormFields";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
