/* ThankYou from Okkernoot, https://okkernoot.dev/lib/#/c/ThankYou. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ThankYou.css");

const HTML = `
  <div class="cf-mid" style="min-height: 640px">
    <div class="cf-thx">
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="23"></circle>
        <path
          pathLength="1"
          d="m15.500 24.500 6 6L33 18.500"
          stroke="var(--on-action)"
          stroke-width="2.800"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></path>
      </svg>
      <h1>You are in</h1>
      <p>We sent the receipt to sanne@studionorth.com.</p>
      <dl>
        <dt>Studio, one year</dt>
        <dd>$384.00</dd>
        <dt>Order</dt>
        <dd>20481</dd>
        <dt>Renews on</dt>
        <dd>December 22, 2027</dd>
      </dl>
      <button
        data-part="open-your-studio"
        class="cf-b cf-b--main"
        type="button"
        data-do="toast:Opens your studio"
      >Open your studio</button>
      <button
        data-part="download-receipt"
        class="cf-b cf-b--text"
        type="button"
        style="margin-top: 4px"
        data-do="toast:receipt-20481.pdf is saved"
      >Download receipt</button>
    </div>
  </div>
`;

customElements.define("okk-thank-you", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ThankYou";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
