/* ButtonKinds from Okkernoot, https://okkernoot.dev/lib/#/c/ButtonKinds. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ButtonKinds.css");

const HTML = `
  <div class="x-bk"><button data-part="save-changes" type="button">Save changes</button> <button data-part="preview" type="button" class="soft">Preview</button> <button data-part="share" type="button" class="line">Share</button> <button data-part="read-the-rest" type="button" class="text">Read the rest</button> <button data-part="press-me" type="button" class="key">Press me</button> <button data-part="turn" type="button" class="rim">Turn it on</button> <button data-part="order-now" type="button" class="sq">Order now</button> <button data-part="get-ticket" type="button" class="cut">Get a ticket</button> <button data-part="start" type="button" class="ico">Start<i>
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
    </i></button> <button data-part="book-table-tonight" type="button" class="two">Book a table<small>Tonight at 19:30</small></button> <button data-part="call" type="button" class="face"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="">Call Emma</button> <button data-part="begin" type="button" class="big">Begin</button></div>
`;

customElements.define("okk-button-kinds", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ButtonKinds";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
