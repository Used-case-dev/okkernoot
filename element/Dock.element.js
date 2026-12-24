/* Dock from Okkernoot, https://okkernoot.dev/lib/#/c/Dock. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Dock.css");

const HTML = `
  <div class="cf-mid" style="min-height: 300px; align-content: end">
    <nav class="cf-dock" id="dk" aria-label="Apps">
      <button data-part="app" class="cf-gbtn is-open" type="button">
        <img src="https://okkernoot.dev/lib/media/brands-color/notion.svg" width="28" height="28" alt="">
        <span>Notion</span>
      </button>
      <button data-part="app" class="cf-gbtn" type="button">
        <img src="https://okkernoot.dev/lib/media/brands-color/slack.svg" width="28" height="28" alt="">
        <span>Slack</span>
      </button>
      <button data-part="app" class="cf-gbtn is-open" type="button">
        <img src="https://okkernoot.dev/lib/media/brands-color/figma.svg" width="28" height="28" alt="">
        <span>Figma</span>
      </button>
      <button data-part="app" class="cf-gbtn" type="button">
        <img src="https://okkernoot.dev/lib/media/brands-color/linear.svg" width="28" height="28" alt="">
        <span>Linear</span>
      </button>
      <button data-part="app" class="cf-gbtn" type="button">
        <img src="https://okkernoot.dev/lib/media/brands-color/github.svg" width="28" height="28" alt="">
        <span>GitHub</span>
      </button>
      <button data-part="app" class="cf-gbtn" type="button">
        <img src="https://okkernoot.dev/lib/media/brands-color/gmail.svg" width="28" height="28" alt="">
        <span>Gmail</span>
      </button>
      <button data-part="app" class="cf-gbtn" type="button">
        <img src="https://okkernoot.dev/lib/media/brands-color/stripe.svg" width="28" height="28" alt="">
        <span>Stripe</span>
      </button>
      <button data-part="app" class="cf-gbtn" type="button">
        <img src="https://okkernoot.dev/lib/media/brands-color/zoom.svg" width="28" height="28" alt="">
        <span>Zoom</span>
      </button>
    </nav>
  </div>
`;

customElements.define("okk-dock", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Dock";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var d = query("#dk"),
        it = [].slice.call(d.querySelectorAll("button")),
        B = 48,
        M = 78,
        R = 140,
        c = null,
        fine = matchMedia("(hover:hover) and (min-width:521px)");
      function rest() {
        c = it.map(function (b) {
          var r = b.getBoundingClientRect();
          return r.left + r.width / 2;
        });
      }
      function size(x) {
        it.forEach(function (b, i) {
          if (x === null) {
            b.style.removeProperty("--s");
            return;
          }
          var k = Math.max(0, 1 - Math.abs(x - c[i]) / R);
          k = k * k * (3 - 2 * k);
          b.style.setProperty("--s", (B + (M - B) * k).toFixed(1) + "px");
        });
      }
      d.addEventListener("pointerenter", function () {
        if (fine.matches) rest();
      });
      d.addEventListener("pointermove", function (e) {
        if (e.pointerType === "mouse" && fine.matches && c) size(e.clientX);
      });
      d.addEventListener("pointerleave", function () {
        size(null);
      });
      it.forEach(function (b) {
        b.addEventListener("click", function () {
          b.classList.remove("is-hop");
          b.offsetWidth;
          b.classList.add("is-hop", "is-open");
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
