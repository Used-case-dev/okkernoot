/* OverviewList from Okkernoot, https://okkernoot.dev/lib/#/c/OverviewList. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "OverviewList.css");

const HTML = `
  <div style="padding: 20px 28px; width: 100%; max-width: 680px; margin: 0 auto; box-sizing: border-box">
    <div data-part="row" class="cf-orow unread">
      <input data-part="option" type="checkbox">
      <span class="w">Sanne de Vries</span>
      <span class="t">Images for the winter deal <span>· the 4:5 version is in there too</span></span>
      <div class="cf-orow__end">
        <time>10:42</time>
        <div>
          <button
            data-part="archive"
            class="cf-ib"
            data-tip="Archive"
            aria-label="Archive"
            data-do="remove:.cf-orow:Archived"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="4" rx="1"></rect>
              <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"></path>
            </svg>
          </button>
          <button
            data-part="later"
            class="cf-ib"
            data-tip="Later"
            aria-label="Later"
            data-do="remove:.cf-orow:Comes back tomorrow"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="8"></circle>
              <path d="M12 8v4l3 2"></path>
            </svg>
          </button>
          <button
            data-part="delete"
            class="cf-ib"
            data-tip="Delete"
            aria-label="Delete"
            data-do="remove:.cf-orow:Deleted"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
    <div data-part="row" class="cf-orow unread">
      <input data-part="option" type="checkbox">
      <span class="w">Joris Bakker</span>
      <span class="t">Plan for next week <span>· can we call on Tuesday</span></span>
      <div class="cf-orow__end">
        <time>09:15</time>
        <div>
          <button
            data-part="archive"
            class="cf-ib"
            data-tip="Archive"
            aria-label="Archive"
            data-do="remove:.cf-orow:Archived"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="4" rx="1"></rect>
              <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"></path>
            </svg>
          </button>
          <button
            data-part="later"
            class="cf-ib"
            data-tip="Later"
            aria-label="Later"
            data-do="remove:.cf-orow:Comes back tomorrow"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="8"></circle>
              <path d="M12 8v4l3 2"></path>
            </svg>
          </button>
          <button
            data-part="delete"
            class="cf-ib"
            data-tip="Delete"
            aria-label="Delete"
            data-do="remove:.cf-orow:Deleted"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
    <div data-part="row" class="cf-orow">
      <input data-part="option" type="checkbox">
      <span class="w">Lina Haddad</span>
      <span class="t">Invoice November <span>· you will find it attached</span></span>
      <div class="cf-orow__end">
        <time>Yesterday</time>
        <div>
          <button
            data-part="archive"
            class="cf-ib"
            data-tip="Archive"
            aria-label="Archive"
            data-do="remove:.cf-orow:Archived"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="4" rx="1"></rect>
              <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"></path>
            </svg>
          </button>
          <button
            data-part="later"
            class="cf-ib"
            data-tip="Later"
            aria-label="Later"
            data-do="remove:.cf-orow:Comes back tomorrow"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="8"></circle>
              <path d="M12 8v4l3 2"></path>
            </svg>
          </button>
          <button
            data-part="delete"
            class="cf-ib"
            data-tip="Delete"
            aria-label="Delete"
            data-do="remove:.cf-orow:Deleted"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
    <div data-part="row" class="cf-orow">
      <input data-part="option" type="checkbox">
      <span class="w">Mila Jansen</span>
      <span class="t">New texts <span>· three versions of the headline</span></span>
      <div class="cf-orow__end">
        <time>Yesterday</time>
        <div>
          <button
            data-part="archive"
            class="cf-ib"
            data-tip="Archive"
            aria-label="Archive"
            data-do="remove:.cf-orow:Archived"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="4" rx="1"></rect>
              <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"></path>
            </svg>
          </button>
          <button
            data-part="later"
            class="cf-ib"
            data-tip="Later"
            aria-label="Later"
            data-do="remove:.cf-orow:Comes back tomorrow"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="8"></circle>
              <path d="M12 8v4l3 2"></path>
            </svg>
          </button>
          <button
            data-part="delete"
            class="cf-ib"
            data-tip="Delete"
            aria-label="Delete"
            data-do="remove:.cf-orow:Deleted"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
    <div class="cf-optgap" style="margin: 24px 0 0"></div>
    <div class="cf-group">Today</div>
    <div class="cf-frow">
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
        <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"></path>
      </svg>
      <span class="cf-item__t" style="font-weight: 400">Brief winter deal</span>
      <span class="cf-src"><span class="cf-av cf-av--sm" style="width: 18px; height: 18px">
          <img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="">
        </span>Sanne</span>
      <span class="cf-mono">10:20</span>
    </div>
    <div class="cf-frow">
      <img
        class="cf-logo"
        src="https://okkernoot.dev/lib/media/brands-color/figma.svg"
        alt=""
        width="17"
        height="17"
      >
      <span class="cf-item__t" style="font-weight: 400">Images December</span>
      <span class="cf-src"><span class="cf-av cf-av--sm" style="width: 18px; height: 18px">
          <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="">
        </span>Mila</span>
      <span class="cf-mono">09:02</span>
    </div>
    <div class="cf-group">Earlier this week</div>
    <div class="cf-frow">
      <img
        class="cf-logo"
        src="https://okkernoot.dev/lib/media/brands-color/notion.svg"
        alt=""
        width="17"
        height="17"
      >
      <span class="cf-item__t" style="font-weight: 400">Plan Q1</span>
      <span class="cf-src"><span class="cf-av cf-av--sm" style="width: 18px; height: 18px">
          <img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="">
        </span>Joris</span>
      <span class="cf-mono">Mon</span>
    </div>
    <div class="cf-frow">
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
        <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"></path>
      </svg>
      <span class="cf-item__t" style="font-weight: 400">Offer Studio North</span>
      <span class="cf-src"><span class="cf-av cf-av--sm" style="width: 18px; height: 18px">
          <img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="">
        </span>Nora</span>
      <span class="cf-mono">Mon</span>
    </div>
    <div class="cf-frow">
      <img
        class="cf-logo"
        src="https://okkernoot.dev/lib/media/brands-color/figma.svg"
        alt=""
        width="17"
        height="17"
      >
      <span class="cf-item__t" style="font-weight: 400">Logo versions</span>
      <span class="cf-src"><span class="cf-av cf-av--sm" style="width: 18px; height: 18px">
          <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="">
        </span>Mila</span>
      <span class="cf-mono">Sun</span>
    </div>
  </div>
`;

customElements.define("okk-overview-list", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "OverviewList";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      queryAll(".cf-orow input").forEach(function (c) {
        c.addEventListener("click", function (e) {
          e.stopPropagation();
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
