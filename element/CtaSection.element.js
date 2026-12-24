/* CtaSection from Okkernoot, https://okkernoot.dev/lib/#/c/CtaSection. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "CtaSection.css");

const HTML = `
  <section class="x-ct" id="x-ct">
    <h2>Your shop <span class="s"><img src="https://okkernoot.dev/lib/media/emoji3d/realistic/storefront.webp" alt=""></span> can be open in four minutes <span class="c"><img src="https://okkernoot.dev/lib/media/emoji3d/realistic/alarm-clock.webp" alt=""></span> and the key <span class="k"><img src="https://okkernoot.dev/lib/media/emoji3d/realistic/key.webp" alt=""></span> is yours</h2>
    <div>
      <button data-part="open-my-shop" class="cf-b cf-b--main" type="button">Open my shop</button>
      <span>Free until your tenth order</span>
    </div>
  </section>
`;

customElements.define("okk-cta-section", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "CtaSection";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      (function () { var w = query("#x-ct"), b = w.querySelector("button"); b.onpointerenter = b.onfocus = function () { w.classList.add("go"); }; b.onpointerleave = b.onblur = function () { w.classList.remove("go"); }; })();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
