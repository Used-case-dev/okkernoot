/* ChoiceCards from Okkernoot, https://okkernoot.dev/lib/#/c/ChoiceCards. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ChoiceCards.css");

const HTML = `
  <div class="cf-col" style="gap: 16px; width: 100%; max-width: 640px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-h2">What are you going to build?</div>
    <div class="cf-choices cf-choices--grid" data-group>
      <div class="cf-choice" role="radio" aria-checked="true">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M5 20v-8M10 20V5M15 20v-6M20 20V9"></path>
        </svg>
        <div>
          <div class="cf-item__t">Web app</div>
          <div class="cf-item__s">Sign in and dashboard</div>
        </div>
      </div>
      <div class="cf-choice" role="radio" aria-checked="false">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"></path>
        </svg>
        <div>
          <div class="cf-item__t">Website</div>
          <div class="cf-item__s">Landing page and blog</div>
        </div>
      </div>
      <div class="cf-choice" role="radio" aria-checked="false">
        <svg class="cf-logo" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path
            d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z"
          ></path>
        </svg>
        <div>
          <div class="cf-item__t">Extension</div>
          <div class="cf-item__s">Next to every page</div>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-choice-cards", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      queryAll("[data-group]").forEach(function (g) {
        g.addEventListener("click", function (e) {
          var c = e.target.closest("[role=radio]");
          if (!c) return;
          [].forEach.call(g.children, function (x) {
            x.setAttribute("aria-checked", x === c);
          });
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
