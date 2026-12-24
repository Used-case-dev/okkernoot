/* AnnouncementBar from Okkernoot, https://okkernoot.dev/lib/#/c/AnnouncementBar. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "AnnouncementBar.css");

const HTML = `
  <div class="cf-announce" id="an">
    <span class="cf-announce__new">New</span>
    <span>Connect your own <img class="cf-lg" src="https://okkernoot.dev/lib/media/brands-color/claude.svg" alt="">Claude to your workspace.</span>
    <a data-part="see-how" href="#an" data-do="toast:Opens the article">See how<svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14M13 6l6 6-6 6"></path>
      </svg></a>
    <button
      data-part="close"
      class="cf-ib"
      type="button"
      data-tip="Close"
      data-tip-side="bottom"
      data-tip-align="end"
      aria-label="Close"
    >
      <svg
        viewBox="0 0 24 24"
        width="15"
        height="15"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path d="M6 6l12 12M18 6 6 18"></path>
      </svg>
    </button>
  </div>
  <div class="cf-navbar">
    <span class="cf-navbar__brand"><span class="cf-wordmark" style="margin: 0"><b>northlight</b><i></i></span></span>
    <div class="cf-navbar__links"><a data-part="product">Product</a><a data-part="library">Library</a><a data-part="price">Price</a></div>
    <div class="cf-navbar__end">
      <button data-part="sign" class="cf-btn" type="button" data-do="toast:Opens sign in">Sign in</button>
      <button data-part="start" class="cf-btn cf-btn--primary" type="button" data-do="toast:Opens the maker">Make your package</button>
    </div>
  </div>
`;

customElements.define("okk-announcement-bar", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "AnnouncementBar";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var a = query("#an");
      a.querySelector("a").addEventListener("click", function (e) {
        e.preventDefault();
      });
      a.querySelector(".cf-ib").onclick = function () {
        a.classList.add("is-gone");
        try {
          localStorage.setItem("cf-announce", "claude");
        } catch (x) {}
      };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
