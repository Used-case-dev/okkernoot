/* Sidebar from Okkernoot, https://okkernoot.dev/lib/#/c/Sidebar. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Sidebar.css");

const HTML = `
  <aside class="cf-sidebar" style="width: 100%; max-width: 230px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-sidebar__top"><svg class="cf-logo" viewBox="0 0 100 100" width="20" height="20" aria-hidden="true">
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(0 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(30 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(60 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(90 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(120 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(150 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(180 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(210 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(240 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(270 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(300 50 50)"
        ></line>
        <line
          x1="50"
          y1="8"
          x2="50"
          y2="24"
          stroke="currentColor"
          stroke-width="9"
          stroke-linecap="round"
          transform="rotate(330 50 50)"
        ></line>
      </svg>Time<button
        data-part="collapse-sidebar"
        class="cf-ib"
        data-tip="Collapse sidebar"
        data-tip-side="bottom"
        aria-label="Collapse sidebar"
        data-do="fold:.cf-sidebar"
      >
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
          <rect x="4" y="5" width="16" height="14" rx="2.5"></rect>
          <path d="M10 5v14"></path>
        </svg>
      </button></div>
    <label class="cf-search" style="margin: 0 2px 10px"><svg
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
      </svg><input
        data-part="search"
        class="cf-input"
        aria-label="Search"
        placeholder="Search"
        style="height: 32px; font-size: 13.5px"
      ></label>
    <a data-part="dashboard" class="cf-nav" aria-current="page"><svg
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
        <path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"></path>
      </svg>Dashboard</a>
    <a data-part="inbox" class="cf-nav"><svg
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
        <path d="M4 13h4l1.5 2.5h5L16 13h4M5.5 6h13L20 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5z"></path>
      </svg>Inbox<span class="cf-nav__n">4</span></a>
    <a data-part="tasks" class="cf-nav"><svg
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
        <path d="m4 7 2 2 3-3M4 15l2 2 3-3M12 8h8M12 16h8"></path>
      </svg>Tasks<span class="cf-nav__n">12</span></a>
    <a data-part="analytics" class="cf-nav"><svg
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
        <path d="M5 20v-8M10 20V5M15 20v-6M20 20V9"></path>
      </svg>Analytics</a>
    <a data-part="documents" class="cf-nav"><svg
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
      </svg>Documents</a>
    <div class="cf-sidebar__label">Projects</div>
    <a data-part="project" class="cf-nav"><span style="width: 17px; display: grid; place-items: center">
        <i style="width: 6px; height: 6px; border-radius: 50%; background: var(--ink-faint)"></i>
      </span>Opening in March</a>
    <a data-part="project" class="cf-nav"><span style="width: 17px; display: grid; place-items: center">
        <i style="width: 6px; height: 6px; border-radius: 50%; background: var(--ink-faint)"></i>
      </span>Harbor Bikes</a>
    <a data-part="project" class="cf-nav"><span style="width: 17px; display: grid; place-items: center">
        <i style="width: 6px; height: 6px; border-radius: 50%; background: var(--ink-faint)"></i>
      </span>Time</a>
    <div class="cf-sidebar__foot">
      <a data-part="settings" class="cf-nav"><svg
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
          <circle cx="12" cy="12" r="3"></circle>
          <path
            d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
          ></path>
        </svg>Settings</a>
      <div data-part="profile" class="cf-profile">
        <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""></span>
        <div>
          <div class="cf-profile__name">Nora</div>
          <div class="cf-profile__mail">nora@studionorth.com</div>
        </div>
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
          <path d="m8 10 4 4 4-4"></path>
        </svg>
      </div>
    </div>
  </aside>
`;

customElements.define("okk-sidebar", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Sidebar";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
