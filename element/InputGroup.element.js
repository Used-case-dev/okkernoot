/* InputGroup from Okkernoot, https://okkernoot.dev/lib/#/c/InputGroup. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "InputGroup.css");

const HTML = `
  <div
    style="
    padding: 20px 28px;
    display: flex;
    flex-direction: column;
    gap: 18px;
    width: 100%;
    max-width: 520px;
    margin: 0 auto;
    box-sizing: border-box;
  "
  >
    <div class="cf-field">
      <label for="igs">Address of your page</label>
      <div class="cf-affix">
        <span>https://</span>
        <input data-part="size" id="igs" value="lightroom" autocomplete="off">
        <span>.okkernoot.dev</span>
      </div>
    </div>
    <div class="cf-field">
      <label for="ige">Invite a colleague</label>
      <div class="cf-affix">
        <input data-part="invite-colleague" id="ige" type="email" placeholder="name@company.com">
        <button data-part="invite" class="cf-btn cf-btn--soft" type="button" id="igb">Invite</button>
      </div>
      <small id="igm">They get a mail with a link that works for 7 days.</small>
    </div>
    <div class="cf-field">
      <label for="igk">Public key</label>
      <div class="cf-affix">
        <input
          data-part="public-key"
          id="igk"
          readonly
          value="pk_live_51Hx8sQ2eZvKYlo2C"
          style="font-family: var(--font-mono); font-size: 13px; color: var(--ink-muted)"
        >
        <button
          data-part="copy"
          class="cf-ib"
          type="button"
          data-tip="Copy"
          data-tip-align="end"
          aria-label="Copy"
          id="igc"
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
            <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
          </svg>
        </button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-input-group", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "InputGroup";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var s = query("#igs");
      s.addEventListener("input", function () {
        s.value = s.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
      });
      var e = query("#ige"),
        b = query("#igb"),
        m = query("#igm");
      b.onclick = function () {
        if (!/^\S+@\S+\.\S+$/.test(e.value)) {
          m.textContent = "Enter a mail address, like name@company.com.";
          e.focus();
          return;
        }
        m.textContent = "Invitation sent to " + e.value + ".";
        e.value = "";
      };
      var c = query("#igc"),
        k = query("#igk"),
        I = c.innerHTML;
      c.onclick = function () {
        try {
          navigator.clipboard.writeText(k.value);
        } catch (x) {}
        c.dataset.tip = "Copied";
        c.classList.add("is-tip");
        c.innerHTML =
          '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
        setTimeout(function () {
          c.dataset.tip = "Copy";
          c.classList.remove("is-tip");
          c.innerHTML = I;
        }, 1400);
      };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
