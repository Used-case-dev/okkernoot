/* ExpandingSearch from Okkernoot, https://okkernoot.dev/lib/#/c/ExpandingSearch. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ExpandingSearch.css");

const HTML = `
  <div style="padding: 28px; width: 100%; max-width: 696px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 6px; max-width: 640px">
      <div class="cf-h1" style="margin-right: auto">Customers</div>
      <div
        style="display: flex; flex: 1 1 auto; min-width: 0; justify-content: flex-end; align-items: center; gap: 6px"
      >
        <div class="cf-xsearch" id="xs">
          <button data-part="search" type="button" aria-label="Search" aria-expanded="false">
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="6.5"></circle>
              <path d="m20 20-4-4"></path>
            </svg>
          </button>
          <input data-part="search" placeholder="Search by name or city" tabindex="-1" aria-label="Search">
          <span class="cf-kbd">⌘K</span>
        </div>
        <button data-part="filter" class="cf-ib" data-tip="Filter" aria-label="Filter">
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M4 6h16M7 12h10M10 18h4"></path>
          </svg>
        </button>
        <button data-part="add-customer" class="cf-btn cf-btn--primary" type="button">Add customer</button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-expanding-search", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ExpandingSearch";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var x = query("#xs"),
        b = x.querySelector("button"),
        i = x.querySelector("input");
      function set(o) {
        x.classList.toggle("is-open", o);
        b.setAttribute("aria-expanded", o);
        i.tabIndex = o ? 0 : -1;
        if (o)
          setTimeout(function () {
            i.focus();
          }, 120);
      }
      b.addEventListener("click", function () {
        set(!x.classList.contains("is-open"));
      });
      i.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          i.value = "";
          set(false);
          b.focus();
        }
      });
      onPage(document, "keydown", function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          set(true);
        }
      });
      onPage(document, "click", function (e) {
        if (!x.contains(e.target) && !i.value) set(false);
      });
      setTimeout(function () {
        x.classList.add("is-open");
      }, 700);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
