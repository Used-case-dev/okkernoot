/* AiInput from Okkernoot, https://okkernoot.dev/lib/#/c/AiInput. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "AiInput.css");

const HTML = `
  <div style="padding: 32px 28px; max-width: 720px; margin: 0 auto" class="cf-aihome">
    <h2>How can I help, Nora?</h2>
    <div class="cf-aibar">
      <button data-part="add" class="cf-aibar__plus" aria-expanded="true" aria-label="Add">
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14"></path>
        </svg>
      </button>
      <input data-part="ask-question" placeholder="Ask a question">
      <button data-part="think-longer" class="cf-aibar__opt" aria-pressed="false">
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
          <path
            d="M9.5 4A3 3 0 0 0 6.6 7.2 3 3 0 0 0 4.5 12a3 3 0 0 0 2.1 4.8A3 3 0 0 0 12 18V5.5A2 2 0 0 0 9.5 4z"
          ></path>
          <path d="M14.5 4a3 3 0 0 1 2.9 3.2 3 3 0 0 1 2.1 4.8 3 3 0 0 1-2.1 4.8A3 3 0 0 1 12 18"></path>
        </svg>
        <span>Think longer</span>
      </button>
      <button data-part="dictate" class="cf-ib" data-tip="Dictate" aria-label="Dictate" data-do="press">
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
          <rect x="9" y="3" width="6" height="11" rx="3"></rect>
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>
        </svg>
      </button>
      <button data-part="voice" class="cf-aibar__voice" aria-label="Voice" data-do="press">
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M6 10v4M10 7v10M14 9v6M18 11v2"></path>
        </svg>
      </button>
    </div>
    <div class="cf-aimenu">
      <div class="cf-aimenu__row">
        <div data-part="menu-item" class="cf-aimenu__item"><svg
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
            <path
              d="M21 11.5 12.5 20a5 5 0 0 1-7-7L14 4.5a3.3 3.3 0 0 1 4.7 4.7L10.2 17.7a1.7 1.7 0 0 1-2.4-2.4L15.5 7.6"
            ></path>
          </svg>Add photos and files<span>Upload from your computer</span></div>
      </div>
      <div class="cf-aimenu__row">
        <div data-part="menu-item" class="cf-aimenu__item"><svg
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
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          </svg>Add from library<span>Browse your files</span></div>
      </div>
      <div class="cf-aimenu__row">
        <div data-part="menu-item" class="cf-aimenu__item"><svg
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
            <circle cx="9" cy="10" r="1.5"></circle>
            <path d="m20 16-4.5-4.5L7 19"></path>
          </svg>Make an image<span>Describe what you want to see</span></div>
      </div>
      <div class="cf-aimenu__row">
        <div data-part="menu-item" class="cf-aimenu__item"><svg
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
            <circle cx="12" cy="12" r="9"></circle>
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path>
          </svg>Search the web<span>With current sources</span></div>
      </div>
      <div class="cf-aimenu__row">
        <div data-part="menu-item" class="cf-aimenu__item"><svg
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
            <path
              d="M9.5 4A3 3 0 0 0 6.6 7.2 3 3 0 0 0 4.5 12a3 3 0 0 0 2.1 4.8A3 3 0 0 0 12 18V5.5A2 2 0 0 0 9.5 4z"
            ></path>
            <path d="M14.5 4a3 3 0 0 1 2.9 3.2 3 3 0 0 1 2.1 4.8 3 3 0 0 1-2.1 4.8A3 3 0 0 1 12 18"></path>
          </svg>Think<span>For longer answers</span></div>
      </div>
      <div class="cf-aimenu__row">
        <div data-part="menu-item" class="cf-aimenu__item"><svg
            class="cf-logo"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
            ></path>
          </svg>Gmail<span>Read and manage your mail</span></div>
        <button data-part="connect" class="cf-btn" data-do="busy:Connected">Connect</button>
      </div>
      <div class="cf-aimenu__row">
        <div data-part="menu-item" class="cf-aimenu__item"><svg
            class="cf-logo"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
            ></path>
          </svg>GitHub<span>Repositories and pull requests</span></div>
        <button data-part="connect" class="cf-btn" data-do="busy:Connected">Connect</button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-ai-input", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "AiInput";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      queryAll(".cf-aibar__plus").forEach(function (p) {
        var m = p.closest(".cf-aihome").querySelector(".cf-aimenu");
        p.addEventListener("click", function () {
          var o = p.getAttribute("aria-expanded") !== "true";
          p.setAttribute("aria-expanded", o);
          ContentFirst.smooth(function () {
            m.hidden = !o;
          }, ".cf-aihome h2, .cf-aibar, .cf-aimenu");
        });
      });
      queryAll(".cf-aibar__opt").forEach(function (b) {
        b.addEventListener("click", function () {
          b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
