/* FloatingActions from Okkernoot, https://okkernoot.dev/lib/#/c/FloatingActions. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "FloatingActions.css");

const HTML = `
  <div style="padding: 20px">
    <div
      style="
      position: relative;
      height: 380px;
      border-radius: var(--radius-xl);
      background: var(--surface-sunk);
      overflow: hidden;
    "
    >
      <div style="padding: 22px 24px">
        <div class="cf-h1" style="margin-bottom: 10px">Today</div>
        <div class="cf-rows" style="max-width: 420px">
          <div class="cf-item">
            <div>
              <div class="cf-item__t">Vinyasa flow</div>
              <div class="cf-item__s">07:30, 11 of 14 places</div>
            </div>
          </div>
          <div class="cf-item">
            <div>
              <div class="cf-item__t">Invoice Smith Bakery</div>
              <div class="cf-item__s">Reminder at 10:00</div>
            </div>
          </div>
          <div class="cf-item">
            <div>
              <div class="cf-item__t">Yin yoga</div>
              <div class="cf-item__s">19:00, full</div>
            </div>
          </div>
        </div>
      </div>
      <div class="cf-fab is-open" id="fab">
        <div class="cf-fab__acts">
          <button data-part="upload-photo" type="button"><svg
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
              <rect x="4" y="5" width="16" height="14" rx="2.5"></rect>
              <circle cx="9" cy="10" r="1.5"></circle>
              <path d="m20 16-4.5-4.5L7 19"></path>
            </svg>Upload photo</button>
          <button data-part="plan-class" type="button"><svg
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
              <rect x="4" y="5" width="16" height="15" rx="2.5"></rect>
              <path d="M8 3v4M16 3v4M4 10h16"></path>
            </svg>Plan a class</button>
          <button data-part="note" type="button"><svg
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
              <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"></path>
            </svg>Note</button>
          <button data-part="task" type="button"><svg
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
              <path d="m5 12 4 4 10-10"></path>
            </svg>Task</button>
        </div>
        <button data-part="add" class="cf-fab__main" type="button" aria-label="Add" aria-expanded="true">
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-floating-actions", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "FloatingActions";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var f = query("#fab"),
        b = f.querySelector(".cf-fab__main");
      function set(o) {
        f.classList.toggle("is-open", o);
        b.setAttribute("aria-expanded", o);
      }
      b.onclick = function () {
        set(!f.classList.contains("is-open"));
      };
      f.querySelectorAll(".cf-fab__acts button").forEach(function (x) {
        x.onclick = function () {
          set(false);
        };
      });
      onPage(document, "keydown", function (e) {
        if (e.key === "Escape") set(false);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
