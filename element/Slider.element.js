/* Slider from Okkernoot, https://okkernoot.dev/lib/#/c/Slider. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Slider.css");

const HTML = `
  <div class="cf-col" style="width: 100%; max-width: 420px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; justify-content: space-between" class="cf-sub">
      <span style="font-size: 13.5px">Original</span>
      <span style="font-size: 13.5px; color: var(--ink-strong)" id="sv">40%</span>
    </div>
    <input
      data-part="slider"
      class="cf-slider"
      id="sl"
      type="range"
      min="0"
      max="100"
      value="40"
      style="--v: 40"
    >
  </div>
`;

customElements.define("okk-slider", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Slider";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var s = query("#sl"),
        v = query("#sv");
      s.addEventListener("input", function () {
        s.style.setProperty("--v", s.value);
        v.textContent = s.value;
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
