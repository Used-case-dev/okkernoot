/* SearchResults from Okkernoot, https://okkernoot.dev/lib/#/c/SearchResults. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SearchResults.css");

const HTML = `
  <div style="padding: 24px 28px; width: 100%; max-width: 600px; margin: 0 auto; box-sizing: border-box">
    <label class="cf-search"><svg
        viewBox="0 0 24 24"
        width="15"
        height="15"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="6.5"></circle>
        <path d="m20 20-4-4"></path>
      </svg><input class="cf-input" value="Photographer for product photos"></label>
    <div class="cf-filters" data-press>
      <button class="cf-filter" aria-pressed="true">Amsterdam</button>
      <button class="cf-filter" aria-pressed="false">This week</button>
      <button class="cf-filter" aria-pressed="false">Under $60</button>
      <button class="cf-filter" aria-pressed="false">With studio</button>
    </div>
    <div class="cf-list">
      <div class="cf-item">
        <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""></span>
        <div>
          <div class="cf-item__t">Mila Jansen</div>
          <div class="cf-item__s">Photographer · Amsterdam · 4.9 out of 5, 120 reviews</div>
        </div>
        <span class="cf-amt">$45 an hour</span>
      </div>
      <div class="cf-item">
        <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt=""></span>
        <div>
          <div class="cf-item__t">Daan Visser</div>
          <div class="cf-item__s">Video maker · Utrecht · 4.8 out of 5, 64 reviews</div>
        </div>
        <span class="cf-amt">$60 an hour</span>
      </div>
      <div class="cf-item">
        <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span>
        <div>
          <div class="cf-item__t">Nora el Amrani</div>
          <div class="cf-item__s">Photographer · Haarlem · 5.0 out of 5, 31 reviews</div>
        </div>
        <span class="cf-amt">$50 an hour</span>
      </div>
    </div>
  </div>
`;

customElements.define("okk-search-results", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      queryAll("[data-press]").forEach(function (g) {
        g.addEventListener("click", function (e) {
          var c = e.target.closest("button");
          if (!c) return;
          c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true");
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
