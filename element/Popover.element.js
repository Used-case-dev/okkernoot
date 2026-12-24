/* Popover from Okkernoot, https://okkernoot.dev/lib/#/c/Popover. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Popover.css");

const HTML = `
  <div
    style="padding: 24px 28px; width: 100%; max-width: 540px; margin: 0 auto; box-sizing: border-box; min-height: 344px"
  >
    <div class="cf-rows" id="pv">
      <div class="cf-taskrow">
        <label class="cf-check"><input data-part="ready" type="checkbox" aria-label="Ready"></label>
        <span>Check the homepage texts</span>
        <small class="cf-due">Today</small>
      </div>
      <div class="cf-taskrow">
        <label class="cf-check"><input data-part="ready" type="checkbox" aria-label="Ready"></label>
        <span>Send the December invoice</span>
        <small class="cf-due"></small>
        <div class="cf-dd" style="width: auto; max-width: none">
          <button
            data-part="pick-deadline"
            class="cf-ib"
            type="button"
            aria-expanded="true"
            aria-label="Pick a deadline"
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
              <rect x="4" y="5" width="16" height="15" rx="2.5"></rect>
              <path d="M8 3v4M16 3v4M4 10h16"></path>
            </svg>
          </button>
          <div class="cf-pop cf-pop--panel" style="left: auto; right: 0; transform-origin: top right">
            <div class="cf-pop__h">Deadline<button
                data-part="clear"
                class="cf-btn cf-btn--text"
                type="button"
                data-d
                style="font-weight: 400; color: var(--ink-muted)"
              >Clear</button></div>
            <div class="cf-quick">
              <button data-part="quick-day" type="button" data-d="Today"><svg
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
                  <circle cx="12" cy="12" r="4"></circle>
                  <path
                    d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"
                  ></path>
                </svg>Today <span>Mon</span></button>
              <button data-part="quick-day" type="button" data-d="Tomorrow"><svg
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
                  <path d="M12 6v6l4 2"></path>
                  <circle cx="12" cy="12" r="8.5"></circle>
                </svg>Tomorrow <span>Tue Dec 22</span></button>
              <button data-part="quick-day" type="button" data-d="28 dec"><svg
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
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>Next week <span>Mon Dec 28</span></button>
              <input
                data-part="date"
                type="date"
                min="2026-12-21"
                aria-label="Date"
                style="
                position: absolute;
                opacity: 0;
                pointer-events: none;
                width: 1px;
                height: 1px;
                right: 20px;
                bottom: 10px;
              "
              >
              <button data-part="pick-date" type="button" data-d="pick"><svg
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
                </svg>Pick a date</button>
            </div>
          </div>
        </div>
      </div>
      <div class="cf-taskrow">
        <label class="cf-check"><input data-part="ready" type="checkbox" aria-label="Ready"></label>
        <span>Share the January schedule</span>
        <small class="cf-due">Jan 2</small>
      </div>
    </div>
  </div>
`;

customElements.define("okk-popover", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Popover";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var w = query("#pv"),
        dd = w.querySelector(".cf-dd"),
        b = dd.querySelector(".cf-ib"),
        p = dd.querySelector(".cf-pop"),
        due = dd.parentNode.querySelector(".cf-due");
      function open(o) {
        p.hidden = !o;
        b.setAttribute("aria-expanded", o);
      }
      b.addEventListener("click", function () {
        open(p.hidden);
      });
      p.addEventListener("click", function (e) {
        var x = e.target.closest("[data-d]");
        if (!x) return;
        if (x.dataset.d === "pick") {
          var di = p.querySelector("input");
          di.onchange = function () {
            var d = new Date(di.value + "T12:00");
            due.textContent =
              d.getDate() +
              " " +
              ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()];
            open(false);
          };
          try {
            di.showPicker();
          } catch (q) {
            di.focus();
          }
          x.setAttribute("aria-pressed", "true");
          return;
        }
        due.textContent = x.dataset.d;
        open(false);
      });
      onPage(document, "click", function (e) {
        if (!dd.contains(e.target)) open(false);
      });
      onPage(document, "keydown", function (e) {
        if (e.key === "Escape") open(false);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
