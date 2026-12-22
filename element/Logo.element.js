/* Logo from Okkernoot, https://okkernoot.dev/lib/#/c/Logo. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Logo.css");

const HTML = `
  <div style="padding: 28px; display: grid; gap: 28px">
    <div style="display: flex; align-items: center; gap: 40px; flex-wrap: wrap"><span class="cf-wordmark" style="font-size: 46px; color: var(--ink-strong)"><b>northlight</b><i></i></span> <span class="cf-wordmark" style="font-size: 27px; color: var(--ink-strong)"><b>northlight</b><i></i></span> <span class="cf-wordmark" style="font-size: 17px; color: var(--ink-strong)"><b>northlight</b><i></i></span></div>
    <div
      style="
      display: flex;
      align-items: center;
      gap: 40px;
      flex-wrap: wrap;
      padding: 28px;
      border-radius: 16px;
      background: #0b0b0c;
    "
    ><span class="cf-wordmark" style="font-size: 46px; color: #fff"><b>northlight</b><i></i></span> <span class="cf-wordmark" style="font-size: 27px; color: #fff"><b>northlight</b><i></i></span></div>
  </div>
`;

customElements.define("okk-logo", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
