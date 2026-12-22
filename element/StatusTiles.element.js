/* StatusTiles from Okkernoot, https://okkernoot.dev/lib/#/c/StatusTiles. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "StatusTiles.css");

const HTML = `
  <div class="cf-mid" style="min-height: 320px">
    <div class="cf-gtiles">
      <button class="cf-gbtn cf-gtile" type="button" data-do="toast:Opens 12 active agents">
        <span class="cf-gtile__h"><i>
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12h3.5l2.500-6.500 4 13 2.500-6.500H20"></path>
            </svg>
          </i>Active<br>agents</span>
        <span class="cf-gtile__f"><b>12</b><span>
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
              <path d="M7 17 17 7M9 7h8v8"></path>
            </svg>
          </span></span>
      </button>
      <button class="cf-gbtn cf-gtile" type="button" data-do="toast:Opens 3 approvals">
        <span class="cf-gtile__h"><i>
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3.5 5 6v6c0 4.5 3 7.3 7 8.5 4-1.2 7-4 7-8.500V6z"></path>
            </svg>
          </i>Waiting for<br>approval</span>
        <span class="cf-gtile__f"><b>03</b><span>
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
              <path d="M7 17 17 7M9 7h8v8"></path>
            </svg>
          </span></span>
      </button>
      <button class="cf-gbtn cf-gtile" type="button" data-do="toast:Opens 1 failed run">
        <span class="cf-gtile__h"><i>
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M6 21V4M6 5h11l-2 3.5 2 3.500H6"></path>
            </svg>
          </i>Failed<br>today</span>
        <span class="cf-gtile__f"><b>01</b><span>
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
              <path d="M7 17 17 7M9 7h8v8"></path>
            </svg>
          </span></span>
      </button>
    </div>
  </div>
`;

customElements.define("okk-status-tiles", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      queryAll(".cf-gtile").forEach(function (t) {
        t.addEventListener("pointermove", function (e) {
          if (e.pointerType !== "mouse") return;
          var r = t.getBoundingClientRect();
          t.style.setProperty("--mx", e.clientX - r.left + "px");
          t.style.setProperty("--my", e.clientY - r.top + "px");
        });
        t.addEventListener("pointerleave", function () {
          t.style.removeProperty("--mx");
          t.style.removeProperty("--my");
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
