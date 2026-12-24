/* Toast from Okkernoot, https://okkernoot.dev/lib/#/c/Toast. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Toast.css");

const HTML = `
  <div
    style="padding:32px 24px;display:flex;gap:12px;flex-wrap:wrap;width:100%;max-width:320px;margin:0 auto;box-sizing:border-box"
  >
    <div class="cf-toast">Task archived<button data-part="undo" type="button">Undo</button></div>
    <div class="cf-toast" style="animation-delay:.2s">Link copied</div>
  </div>
`;

customElements.define("okk-toast", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Toast";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      query('.cf-toast button').addEventListener('click',function(){this.parentNode.firstChild.data='Task restored';this.remove()});
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
