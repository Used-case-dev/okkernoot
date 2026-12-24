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
        <img
          class="cf-logo"
          src="https://okkernoot.dev/lib/media/brands-color/googlechrome.svg"
          alt=""
          width="24"
          height="24"
        >
        <div>
          <b>MacBook, Chrome<span class="cf-tag cf-tag--blue">This device</span></b>
          <small>Utrecht, Netherlands, active now</small>
        </div>
      </div>
      <div class="cf-device" data-x>
        <img
          class="cf-logo"
          src="https://okkernoot.dev/lib/media/brands-color/safari.svg"
          alt=""
          width="24"
          height="24"
        >
        <div><b>iPhone, Safari</b><small>Utrecht, Netherlands, 2 hours ago</small></div>
        <button
          data-part="sign-out"
          class="cf-btn cf-btn--text"
          type="button"
          style="font-weight: 400; color: var(--ink-muted)"
        >Sign out</button>
      </div>
      <div class="cf-device" data-x>
        <img
          class="cf-logo"
          src="https://okkernoot.dev/lib/media/brands-color/edge.svg"
          alt=""
          width="24"
          height="24"
        >
        <div><b>Windows, Edge</b><small>Amsterdam, Netherlands, 3 days ago</small></div>
        <button
          data-part="sign-out"
          class="cf-btn cf-btn--text"
          type="button"
          style="font-weight: 400; color: var(--ink-muted)"
        >Sign out</button>
      </div>
      <div class="cf-device" data-x>
        <img
          class="cf-logo"
          src="https://okkernoot.dev/lib/media/brands-color/safari.svg"
          alt=""
          width="24"
          height="24"
        >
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
