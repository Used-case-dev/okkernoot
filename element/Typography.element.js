/* Typography from Okkernoot, https://okkernoot.dev/lib/#/c/Typography. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Typography.css");

const HTML = `
  <div
    class="cf-col cf-stagger"
    style="gap: 14px; width: 100%; max-width: 487px; margin: 0 auto; box-sizing: border-box"
  >
    <div class="cf-meta">Typography</div>
    <h1 class="cf-display">We grow with<br>our people.</h1>
    <h2 class="cf-title">Project framework</h2>
    <p class="cf-sub">Thin titles, one family, never a serif. The content carries the page.</p>
  </div>
`;

customElements.define("okk-typography", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Typography";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
