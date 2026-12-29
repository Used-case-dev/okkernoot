/* PaymentDone from Okkernoot, https://okkernoot.dev/lib/#/c/PaymentDone. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "PaymentDone.css");

const HTML = `
  <div class="cf-mid" style="min-height: 800px">
    <div class="cf-ph" id="pd">
      <div class="cf-ph__s" style="align-items: center; text-align: center; padding-bottom: 32px">
        <div class="cf-phn__s" aria-hidden="true">
          <span>9:41</span>
          <svg viewBox="0 0 78 13" fill="currentColor">
            <path
              d="M1 8.5h2.600a.8.8 0 0 1 .8.8v2.400a.8.8 0 0 1-.8.8H1a.8.8 0 0 1-.8-.8V9.300a.8.8 0 0 1 .8-.8zM6.300 6h2.600a.8.8 0 0 1 .8.8v4.900a.8.8 0 0 1-.8.8H6.300a.8.8 0 0 1-.8-.8V6.800a.8.8 0 0 1 .8-.8zM11.700 3.300h2.600a.8.8 0 0 1 .8.8v7.600a.8.8 0 0 1-.8.8h-2.600a.8.8 0 0 1-.8-.8V4.100a.8.8 0 0 1 .8-.8zM17 .5h2.600a.8.8 0 0 1 .8.8v10.400a.8.8 0 0 1-.8.8H17a.8.8 0 0 1-.8-.8V1.300a.8.8 0 0 1 .8-.8zM34.500 2.600c2.300 0 4.400.9 6 2.400l1.200-1.200A10.300 10.300 0 0 0 34.500.9c-2.800 0-5.300 1.100-7.200 2.900l1.200 1.200c1.600-1.500 3.700-2.400 6-2.400zm0 3.900c1.200 0 2.400.5 3.200 1.300l1.200-1.200a6.300 6.300 0 0 0-8.800 0l1.200 1.200c.8-.8 2-1.300 3.200-1.300zm0 3.900c-.7 0-1.200.3-1.600.7l1.600 1.600 1.600-1.600c-.4-.4-.9-.7-1.600-.7z"
            ></path>
            <rect
              x="50.500"
              y="1"
              width="22"
              height="11"
              rx="3.300"
              fill="none"
              stroke="currentColor"
              opacity=".4"
            ></rect>
            <rect x="52" y="2.500" width="19" height="8" rx="2"></rect>
            <path d="M74 4.700v3.600c.8-.3 1.300-1 1.300-1.800s-.5-1.500-1.300-1.800z" opacity=".5"></path>
          </svg>
        </div>
        <i class="cf-phn__h" aria-hidden="true"></i>
        <button
          data-part="paid"
          class="cf-gbtn cf-okc"
          type="button"
          aria-label="Paid"
          style="margin-top: 70px"
        >
          <svg
            viewBox="0 0 24 24"
            width="42"
            height="42"
            fill="none"
            stroke="currentColor"
            stroke-width=".8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path pathLength="1" d="m5 12.5 4.5 4.5L19 7.5"></path>
          </svg>
        </button>
        <div class="amt" style="margin-top: 22px">$36.75</div>
        <p style="margin: 4px 0 28px; max-width: 230px">Sent to Emma Jansen. She sees it right away.</p>
        <div class="cf-receipt" style="text-align: left">
          <dl>
            <dt>For</dt>
            <dd>Dinner on Saturday</dd>
            <dt>From</dt>
            <dd>Everyday 4417</dd>
            <dt>When</dt>
            <dd>Today, 21:14</dd>
            <dt>Number</dt>
            <dd class="cf-mono">QQ-20418</dd>
          </dl>
        </div>
        <div style="width: 100%; display: grid; gap: 8px; margin-top: auto">
          <button
            data-part="share-receipt"
            class="cf-btn cf-btn--soft"
            type="button"
            data-do="copy:https://studionorth.com/r/QQ-20418"
          >Share receipt</button>
          <button
            data-part="done"
            class="cf-btn cf-btn--primary"
            type="button"
            data-do="toast:Back to your home screen"
          >Done</button>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-payment-done", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "PaymentDone";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      query("#pd .cf-okc").addEventListener("click", function () {
        var n = this.cloneNode(true),
          o = this;
        n.addEventListener("click", function () {
          n.style.animation = "none";
          n.offsetWidth;
          n.style.animation = "";
          var p = n.querySelector("path");
          p.style.animation = "none";
          p.getBoundingClientRect();
          p.style.animation = "";
        });
        o.replaceWith(n);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
