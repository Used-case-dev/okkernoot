/* MagicLink from Okkernoot, https://okkernoot.dev/lib/#/c/MagicLink. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MagicLink.css");

const HTML = `
  <section class="x-ml" id="x-ml">
    <h1>Look in your mail</h1>
    <p>We sent a link to <b>nora@studionorth.com</b></p>
    <div class="x-ml__m"><i>
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M4 12a8 8 0 0 1 16 0"></path>
          <path d="M4 12h16"></path>
          <path d="M8 16h8"></path>
        </svg>
      </i><span><b>Halfway</b>Your link to come in</span><small>now</small></div>
    <div class="x-ml__o"><a data-part="open-gmail" href="https://mail.google.com" target="_blank" rel="noopener"><img src="https://okkernoot.dev/lib/media/brands-color/gmail.svg" alt="">Open Gmail</a><a data-part="other-mail" href="#"><svg
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5.500" width="18" height="13.500" rx="3.500"></rect>
          <path d="m4 8 8 5.500L20 8"></path>
      </svg>Other mail</a></div>
    <div class="x-ml__r" aria-live="polite"></div>
  </section>
`;

customElements.define("okk-magic-link", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "MagicLink";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      var w = query("#x-ml"), r = w.querySelector(".x-ml__r"), m = w.querySelector(".x-ml__m"), T = 30, t, n;
      function wait() { n = T; r.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><circle cx="10" cy="10" r="8" pathLength="1"/></svg><span></span>'; step(); t = repeat(step, 1000); }
      function step() { r.lastChild.textContent = "Send again in 0:" + String(n).padStart(2, "0"); r.firstChild.style.setProperty("--o", 1 - n / T); if (n-- <= 0) { clearInterval(t); r.innerHTML = '<button data-part=send-it-again type="button">Send it again</button>'; r.firstChild.onclick = function () { T = 60; m.style.animation = "none"; void m.offsetWidth; m.style.animation = ""; wait(); }; } }
      wait();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
