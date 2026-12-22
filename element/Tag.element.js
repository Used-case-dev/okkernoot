/* Tag from Okkernoot, https://okkernoot.dev/lib/#/c/Tag. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Tag.css");

const HTML = `
  <div class="cf-row" style="width: 100%; max-width: 620px; margin: 0 auto; box-sizing: border-box">
    <span class="cf-tag cf-tag--dot">Not started</span>
    <span class="cf-tag cf-tag--dot cf-tag--blue">Doing</span>
    <span class="cf-tag cf-tag--dot cf-tag--green">Ready</span>
    <span class="cf-tag cf-tag--orange">High</span>
    <span class="cf-tag cf-tag--red">Blocked</span>
    <span class="cf-tag">Backend</span>
  </div>
`;

customElements.define("okk-tag", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
