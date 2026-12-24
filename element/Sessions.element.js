/* Sessions from Okkernoot, https://okkernoot.dev/lib/#/c/Sessions. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Sessions.css");

const HTML = `
  <div style="padding: 22px 28px; width: 100%; max-width: 680px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-set-h">
      <div class="cf-h1">Devices</div>
      <button data-part="sign-out-everywhere" class="cf-btn" type="button" id="sso">Sign out everywhere else</button>
    </div>
    <div id="ssl">
      <div class="cf-device">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="11" rx="2"></rect>
          <path d="M1.5 19h21"></path>
        </svg>
        <div>
          <b>MacBook, Chrome<span class="cf-tag cf-tag--blue">This device</span></b>
          <small>Utrecht, Netherlands, active now</small>
        </div>
      </div>
      <div class="cf-device" data-x>
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="7" y="2.5" width="10" height="19" rx="2.5"></rect>
          <path d="M11 18.5h2"></path>
        </svg>
        <div><b>iPhone, Safari</b><small>Utrecht, Netherlands, 2 hours ago</small></div>
        <button
          data-part="sign-out"
          class="cf-btn cf-btn--text"
          type="button"
          style="font-weight: 400; color: var(--ink-muted)"
        >Sign out</button>
      </div>
      <div class="cf-device" data-x>
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="12" rx="2"></rect>
          <path d="M8 20h8M12 16v4"></path>
        </svg>
        <div><b>Windows, Edge</b><small>Amsterdam, Netherlands, 3 days ago</small></div>
        <button
          data-part="sign-out"
          class="cf-btn cf-btn--text"
          type="button"
          style="font-weight: 400; color: var(--ink-muted)"
        >Sign out</button>
      </div>
      <div class="cf-device" data-x>
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="5" y="2.5" width="14" height="19" rx="2.5"></rect>
          <path d="M11 18.5h2"></path>
        </svg>
        <div><b>iPad, Safari</b><small>Lisbon, Portugal, 12 days ago</small></div>
        <button
          data-part="sign-out"
          class="cf-btn cf-btn--text"
          type="button"
          style="font-weight: 400; color: var(--ink-muted)"
        >Sign out</button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-sessions", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Sessions";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var L = query("#ssl");
      function out(r) {
        r.remove();
      }
      L.addEventListener("click", function (e) {
        var b = e.target.closest(".cf-btn");
        if (b)
          ContentFirst.smooth(function () {
            out(b.closest(".cf-device"));
          }, ".cf-device");
      });
      query("#sso").onclick = function () {
        ContentFirst.smooth(function () {
          L.querySelectorAll("[data-x]").forEach(out);
        }, ".cf-device");
        this.disabled = true;
        this.textContent = "Signed out everywhere else";
      };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
