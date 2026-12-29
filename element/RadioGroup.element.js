/* RadioGroup from Okkernoot, https://okkernoot.dev/lib/#/c/RadioGroup. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "RadioGroup.css");

const HTML = `
  <fieldset class="x-rg">
    <legend>When should it arrive?</legend>
    <label><input data-part="when" type="radio" name="rg" value="tomorrow">Tomorrow, before noon<b>$9</b><small>Order before eleven tonight</small></label>
    <label><input data-part="when" type="radio" name="rg" value="week" checked>This week<b>Free</b><small>We send you the hour in the morning</small></label>
    <label><input data-part="when" type="radio" name="rg" value="pick">I’ll pick it up<b>Free</b><small>Canal Street 4, open until six</small></label>
    <label><input data-part="when" type="radio" name="rg" value="today" disabled>Today<b>Full</b></label>
  </fieldset>
`;

customElements.define("okk-radio-group", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "RadioGroup";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
