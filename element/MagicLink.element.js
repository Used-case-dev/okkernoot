/* MagicLink from Okkernoot, https://okkernoot.dev/lib/#/c/MagicLink. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MagicLink.css");

const HTML = `
  <div class="cf-magic">
    <span class="cf-magic__mail">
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
        <rect x="3" y="5" width="18" height="14" rx="2.5"></rect>
        <path d="m4 7 8 6 8-6"></path>
      </svg>
    </span>
    <div class="cf-title">Check your mail</div>
    <p class="cf-sub" style="margin: 0">We sent a link to <b style="color: var(--ink-strong); font-weight: 500">nora@studionorth.com</b>. It works for 15 minutes.</p>
    <div class="cf-magic__acts">
      <a class="cf-btn cf-btn--soft" href="#" data-do="toast:Opens Gmail"><img src="https://okkernoot.dev/lib/media/brands/gmail.svg" alt="">Open Gmail</a>
      <button class="cf-btn" type="button" id="mlr" disabled>Send again in 0:30</button>
    </div>
    <p class="cf-item__s" style="margin: 8px 0 0">Wrong address? <a class="cf-link" href="#" data-do="toast:Back to sign in">Use another address</a></p>
  </div>
`;

customElements.define("okk-magic-link", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll }) => {
      var r = query("#mlr"),
        n = 30;
      function tick() {
        n--;
        if (n <= 0) {
          r.disabled = false;
          r.textContent = "Send again";
          return;
        }
        r.textContent = "Send again in 0:" + String(n).padStart(2, "0");
        setTimeout(tick, 1000);
      }
      setTimeout(tick, 1000);
      r.onclick = function () {
        r.disabled = true;
        n = 30;
        r.textContent = "Sent";
        setTimeout(tick, 1000);
      };
      queryAll('a[href="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
