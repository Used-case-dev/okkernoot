/* Collapsible from Okkernoot, https://okkernoot.dev/lib/#/c/Collapsible. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Collapsible.css");

const HTML = `
  <div class="x-cl">
    <details open>
      <summary data-part="order">Your order<span>$96</span><svg viewBox="0 0 18 18" aria-hidden="true"><path d="m4.500 7 4.500 4.500L13.500 7"></path></svg></summary>
      <dl>
        <dt>Vase, sand</dt>
        <dd>$64</dd>
        <dt>Two cups</dt>
        <dd>$26</dd>
        <dt>Sending it</dt>
        <dd>$6</dd>
        <dt>Together</dt>
        <dd>$96</dd>
      </dl>
    </details>
  </div>
`;

customElements.define("okk-collapsible", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Collapsible";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
