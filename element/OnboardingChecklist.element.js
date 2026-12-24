/* OnboardingChecklist from Okkernoot, https://okkernoot.dev/lib/#/c/OnboardingChecklist. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "OnboardingChecklist.css");

const HTML = `
  <div style="padding: 28px; width: 100%; max-width: 436px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-checklist" id="ob">
      <div class="cf-checklist__head">
        <svg class="cf-checklist__ring" viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="15" stroke="var(--surface-hover)"></circle>
          <circle cx="18" cy="18" r="15" stroke-dasharray="94.2" stroke-dashoffset="94.2"></circle>
        </svg>
        <div><b>Get started</b><small></small></div>
        <button
          data-part="hide"
          class="cf-ib"
          type="button"
          data-tip="Hide"
          data-tip-align="end"
          aria-label="Hide"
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
      <div class="cf-checklist__item is-done">
        <button data-part="ready" class="dot" type="button" aria-label="Ready">
          <svg
            viewBox="0 0 24 24"
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12 5 5 9-10"></path>
          </svg>
        </button>
        <span>Make an account</span>
      </div>
      <div class="cf-checklist__item is-done">
        <button data-part="ready" class="dot" type="button" aria-label="Ready">
          <svg
            viewBox="0 0 24 24"
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12 5 5 9-10"></path>
          </svg>
        </button>
        <span>Add your first class</span>
        <button data-part="add" class="cf-btn" type="button">Add</button>
      </div>
      <div class="cf-checklist__item">
        <button data-part="ready" class="dot" type="button" aria-label="Ready">
          <svg
            viewBox="0 0 24 24"
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12 5 5 9-10"></path>
          </svg>
        </button>
        <span>Fill in the schedule</span>
        <button data-part="fill" class="cf-btn" type="button">Fill in</button>
      </div>
      <div class="cf-checklist__item">
        <button data-part="ready" class="dot" type="button" aria-label="Ready">
          <svg
            viewBox="0 0 24 24"
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12 5 5 9-10"></path>
          </svg>
        </button>
        <span>Turn on payments</span>
        <button data-part="turn" class="cf-btn" type="button">Turn on</button>
      </div>
      <div class="cf-checklist__item">
        <button data-part="ready" class="dot" type="button" aria-label="Ready">
          <svg
            viewBox="0 0 24 24"
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12 5 5 9-10"></path>
          </svg>
        </button>
        <span>Invite a colleague</span>
        <button data-part="invite" class="cf-btn" type="button">Invite</button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-onboarding-checklist", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "OnboardingChecklist";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#ob"),
        its = w.querySelectorAll(".cf-checklist__item"),
        ring = w.querySelectorAll("circle")[1],
        s = w.querySelector(".cf-checklist__head small");
      function draw() {
        var n = w.querySelectorAll(".cf-checklist__item.is-done").length;
        ring.style.strokeDashoffset = 94.2 * (1 - n / its.length);
        s.textContent = n === its.length ? "Done. You can close this list." : n + " of " + its.length + " done";
      }
      w.addEventListener("click", function (e) {
        var it = e.target.closest(".cf-checklist__item");
        if (it && e.target.closest(".dot,.cf-btn")) {
          it.classList.toggle("is-done", e.target.closest(".cf-btn") ? true : !it.classList.contains("is-done"));
          draw();
        }
        if (e.target.closest(".cf-checklist__head .cf-ib")) ContentFirst.remove(w, "Checklist hidden");
      });
      requestAnimationFrame(draw);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
