/* Todo from Okkernoot, https://okkernoot.dev/lib/#/c/Todo. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Todo.css");

const HTML = `
  <div class="cf-col" style="width: 100%; max-width: 294px; margin: 0 auto; box-sizing: border-box">
    <label class="cf-todo"><input data-part="option" type="checkbox" checked><span>Write down the page framework</span></label>
    <label class="cf-todo"><input data-part="option" type="checkbox"><span>Build components</span></label>
    <label class="cf-todo"><input data-part="option" type="checkbox"><span>Choose animations</span></label>
  </div>
`;

customElements.define("okk-todo", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Todo";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
