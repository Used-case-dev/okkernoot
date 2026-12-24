/* ReferralCard from Okkernoot, https://okkernoot.dev/lib/#/c/ReferralCard. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ReferralCard.css");

const HTML = `
  <div class="cf-sbx cf-refc" id="rf" style="max-width: 640px">
    <div>
      <h2>A month for them, a month for you</h2>
      <p aria-live="polite">Lina and Joris came through you. That is two months free.</p>
      <div class="cf-refl">
        <input data-part="your-link" readonly value="okkernoot.dev/with/emma" aria-label="Your link">
        <button data-part="copy" class="cf-b cf-b--main" type="button">Copy</button>
      </div>
    </div>
    <div aria-hidden="true">
      <span class="cf-face on"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt=""></span>
      <span class="cf-face on"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt=""></span>
      <span class="cf-face">
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14"></path>
        </svg>
      </span>
    </div>
  </div>
`;

customElements.define("okk-referral-card", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ReferralCard";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#rf"),
        b = w.querySelector("button"),
        i = w.querySelector("input"),
        t;
      i.onclick = function () {
        i.select();
      };
      b.onclick = function () {
        try {
          navigator.clipboard.writeText("https://" + i.value).catch(function () {});
        } catch (e) {}
        b.textContent = "Copied";
        clearTimeout(t);
        t = setTimeout(function () {
          b.textContent = "Copy";
        }, 1600);
      };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
