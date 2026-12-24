/* DeployList from Okkernoot, https://okkernoot.dev/lib/#/c/DeployList. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "DeployList.css");

const HTML = `
  <div style="padding: 20px 28px; width: 100%; max-width: 640px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; align-items: center; margin-bottom: 6px">
      <h2 class="cf-h2" style="margin-right: auto">Deploys</h2>
      <div class="cf-seg" role="group">
        <button data-part="production" aria-pressed="true">Production</button>
        <button data-part="preview" aria-pressed="false">Preview</button>
      </div>
    </div>
    <div class="cf-list">
      <div class="cf-deploy">
        <span class="cf-tag cf-tag--dot cf-tag--green">Ready</span>
        <div class="cf-deploy__msg">
          <div>Sign in animation and onboarding</div>
          <div class="cf-mono">a1f3c9e · main</div>
        </div>
        <span class="cf-mono">2 min</span>
      </div>
      <div class="cf-deploy">
        <span class="cf-tag cf-tag--dot cf-tag--orange">Building</span>
        <div class="cf-deploy__msg">
          <div>Calendar: week view</div>
          <div class="cf-mono">7bd20f4 · feat/calendar</div>
        </div>
        <span class="cf-mono">now</span>
      </div>
      <div class="cf-deploy">
        <span class="cf-tag cf-tag--dot cf-tag--red">Failed</span>
        <div class="cf-deploy__msg">
          <div>Update tokens</div>
          <div class="cf-mono">c09e11a · fix/tokens</div>
        </div>
        <span class="cf-mono">1 hour</span>
      </div>
      <div class="cf-deploy">
        <span class="cf-tag cf-tag--dot cf-tag--green">Ready</span>
        <div class="cf-deploy__msg">
          <div>Toast when archiving</div>
          <div class="cf-mono">5e88b30 · main</div>
        </div>
        <span class="cf-mono">yesterday</span>
      </div>
    </div>
    <div class="cf-meta" style="margin-top: 22px">API key</div>
    <div class="cf-key">
      <code>sk_live_••••••••••••3f9a</code>
      <button data-part="copy" class="cf-ib" data-tip="Copy" aria-label="Copy" data-do="copy:code">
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
      <span class="cf-item__s" style="margin-left: auto">Made on November 12</span>
    </div>
  </div>
`;

customElements.define("okk-deploy-list", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "DeployList";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      queryAll(".cf-seg").forEach(function (seg) {
        var pill = document.createElement("span");
        pill.className = "cf-seg__pill cf-seg__pill--k";
        seg.prepend(pill);
        var last = null;
        function place(anim) {
          var on = seg.querySelector('[aria-pressed="true"]');
          if (!on) return;
          var L = on.offsetLeft,
            R = seg.clientWidth - on.offsetLeft - on.offsetWidth;
          if (anim && last !== null && L !== last) {
            var lead = "240ms var(--ease-out)",
              trail = "400ms var(--ease-out) 50ms";
            pill.style.transition =
              L > last ? "--pil-r " + lead + ", --pil-l " + trail : "--pil-l " + lead + ", --pil-r " + trail;
          } else {
            pill.style.transition = "none";
          }
          pill.style.setProperty("--pil-l", L + "px");
          pill.style.setProperty("--pil-r", R + "px");
          last = L;
        }
        seg.addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          seg.querySelectorAll("button").forEach(function (x) {
            x.setAttribute("aria-pressed", x === b);
          });
          place(true);
        });
        (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
          place(false);
        });
        place(false);
        try {
          new ResizeObserver(function () {
            place(false);
          }).observe(seg);
        } catch (e) {}
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
