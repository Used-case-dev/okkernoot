/* ButtonKinds from Okkernoot, https://okkernoot.dev/lib/#/c/ButtonKinds. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ButtonKinds.css");

const HTML = `
  <div class="x-bk"><button type="button">Save changes</button> <button type="button" class="soft">Preview</button> <button type="button" class="line">Share</button> <button type="button" class="text">Read the rest</button> <button type="button" class="key">Press me</button> <button type="button" class="rim">Turn it on</button> <button type="button" class="sq">Order now</button> <button type="button" class="cut">Get a ticket</button> <button type="button" class="ico">Start<i>
        <svg
          class="ok-arrow-right"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
          overflow="visible"
          aria-hidden="true"
        >
          <path d="M4 12h15M13 6l6 6-6 6" class="o" style="--m:3px 0"></path>
        </svg>
    </i></button> <button type="button" class="two">Book a table<small>Tonight at 19:30</small></button> <button type="button" class="face"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="">Call Emma</button> <button type="button" class="big">Begin</button></div>
`;

customElements.define("okk-button-kinds", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
