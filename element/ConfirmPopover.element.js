/* ConfirmPopover from Okkernoot, https://okkernoot.dev/lib/#/c/ConfirmPopover. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ConfirmPopover.css");

const HTML = `
  <div
    style="padding: 24px 28px; width: 100%; max-width: 560px; margin: 0 auto; box-sizing: border-box; min-height: 288px"
  >
    <div class="cf-meta" style="margin-bottom: 6px">Keys</div>
    <div class="cf-rows" id="cfp">
      <div class="cf-rowx">
        <div style="flex: 1">
          <div class="cf-item__t">Website</div>
          <div class="cf-item__s" style="font-family: var(--font-mono); font-size: 12.5px">sk_live_…4f2a</div>
        </div>
        <span class="cf-item__s">used yesterday</span>
        <div style="position: relative">
          <button data-part="revoke" class="cf-ib" type="button" data-tip="Revoke" aria-label="Revoke">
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
      <div class="cf-rowx">
        <div style="flex: 1">
          <div class="cf-item__t">Zapier</div>
          <div class="cf-item__s" style="font-family: var(--font-mono); font-size: 12.5px">sk_live_…9c71</div>
        </div>
        <span class="cf-item__s">never used</span>
        <div style="position: relative">
          <button data-part="revoke" class="cf-ib" type="button" aria-label="Revoke" aria-expanded="true">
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
          <div class="cf-confirm" role="alertdialog"><b>Revoke this key?</b>Whatever uses it stops right away. <div class="cf-confirm__acts">
              <button data-part="cancel" class="cf-btn" type="button" data-no>Cancel</button>
              <button data-part="revoke" class="cf-btn cf-btn--quietdanger" type="button" data-yes>Revoke</button>
            </div></div>
        </div>
      </div>
      <div class="cf-rowx">
        <div style="flex: 1">
          <div class="cf-item__t">Test</div>
          <div class="cf-item__s" style="font-family: var(--font-mono); font-size: 12.5px">sk_test_…01be</div>
        </div>
        <span class="cf-item__s">3 days ago</span>
        <div style="position: relative">
          <button data-part="revoke" class="cf-ib" type="button" data-tip="Revoke" aria-label="Revoke">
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
  </div>
`;

customElements.define("okk-confirm-popover", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ConfirmPopover";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var L = query("#cfp"),
        open = L.querySelector(".cf-confirm"),
        T = open.outerHTML;
      function close() {
        L.querySelectorAll(".cf-confirm").forEach(function (c) {
          c.remove();
        });
        L.querySelectorAll(".cf-ib").forEach(function (b) {
          b.removeAttribute("aria-expanded");
          b.dataset.tip = "Revoke";
        });
      }
      L.addEventListener("click", function (e) {
        var y = e.target.closest("[data-yes]"),
          n = e.target.closest("[data-no]"),
          b = e.target.closest(".cf-ib");
        if (n) {
          close();
          return;
        }
        if (y) {
          var r = y.closest(".cf-rowx");
          close();
          r.classList.add("is-gone");
          setTimeout(function () {
            r.remove();
          }, 360);
          return;
        }
        if (b) {
          var was = b.getAttribute("aria-expanded") === "true";
          close();
          if (!was) {
            b.setAttribute("aria-expanded", "true");
            b.removeAttribute("data-tip");
            b.insertAdjacentHTML("afterend", T);
          }
        }
      });
      onPage(document, "click", function (e) {
        if (!L.contains(e.target)) close();
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
