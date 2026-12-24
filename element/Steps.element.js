/* Steps from Okkernoot, https://okkernoot.dev/lib/#/c/Steps. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Steps.css");

const HTML = `
  <div class="cf-col" style="width: 100%; max-width: 420px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-meta">Step 2 of 4</div>
    <div class="cf-h2">Choose your apps</div>
    <div class="cf-steps"><i class="on"></i><i class="on"></i><i></i><i></i></div>
  </div>
`;

customElements.define("okk-steps", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Steps";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
