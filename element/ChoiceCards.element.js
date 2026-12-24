/* ChoiceCards from Okkernoot, https://okkernoot.dev/lib/#/c/ChoiceCards. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ChoiceCards.css");

const HTML = `
  <fieldset class="x-cc" id="x-cc" style="border:0">
    <h2>How do you want it?</h2>
    <div class="x-cc__g" style="--at:1"><i></i> <label><input data-part="option" type="radio" name="how"><img src="https://okkernoot.dev/lib/media/emoji3d/realistic/bicycle.webp" alt=""><span><b>By bike</b>Tonight before nine</span><span>$6</span></label> <label><input data-part="option" type="radio" name="how" checked><img src="https://okkernoot.dev/lib/media/emoji3d/realistic/delivery-van.webp" alt=""><span><b>By van</b>Tomorrow, between ten and twelve</span><span>$3</span></label> <label><input data-part="option" type="radio" name="how"><img src="https://okkernoot.dev/lib/media/emoji3d/realistic/storefront.webp" alt=""><span><b>I come and get it</b>Ready in an hour</span><span>Free</span></label></div>
  </fieldset>
`;

customElements.define("okk-choice-cards", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ChoiceCards";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      (function () { var g = query("#x-cc .x-cc__g"); g.onchange = function (e) { g.style.setProperty("--at", [].indexOf.call(g.querySelectorAll("input"), e.target)); }; })();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
