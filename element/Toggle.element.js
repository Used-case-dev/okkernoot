/* Toggle from Okkernoot, https://okkernoot.dev/lib/#/c/Toggle. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Toggle.css");

const HTML = `
  <div class="cf-row" style="gap: 16px; width: 100%; max-width: 200px; margin: 0 auto; box-sizing: border-box">
    <button class="cf-toggle" role="switch" aria-checked="true" aria-label="Notifications"></button>
    <button class="cf-toggle" role="switch" aria-checked="false" aria-label="Sound"></button>
  </div>
`;

customElements.define("okk-toggle", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      queryAll(".cf-toggle").forEach(function (t) {
        t.addEventListener("click", function () {
          t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
