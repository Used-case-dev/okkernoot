/* Rings from Okkernoot, https://okkernoot.dev/lib/#/c/Rings. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Rings.css");

const HTML = `
  <div
    class="cf-row"
    style="gap: clamp(12px, 3vw, 36px); padding: 32px clamp(16px, 5vw, 32px); width: 100%; max-width: 424px; margin: 0 auto; box-sizing: border-box"
  >
    <div style="display: flex; flex-direction: column; align-items: center; gap: 8px">
      <div class="cf-ring">
        <svg width="96" height="96">
          <circle class="bg" cx="48" cy="48" r="44"></circle>
          <circle class="fg" cx="48" cy="48" r="44" style="stroke-dashoffset: 61; animation-delay: 0ms"></circle>
        </svg>
        <b>78%</b>
      </div>
      <span class="cf-sub" style="font-size: 13px">Set up</span>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 8px">
      <div class="cf-ring">
        <svg width="96" height="96">
          <circle class="bg" cx="48" cy="48" r="44"></circle>
          <circle class="fg" cx="48" cy="48" r="44" style="stroke-dashoffset: 152; animation-delay: 150ms"></circle>
        </svg>
        <b>45%</b>
      </div>
      <span class="cf-sub" style="font-size: 13px">Connected</span>
    </div>
    <div style="display: flex; flex-direction: column; align-items: center; gap: 8px">
      <div class="cf-ring">
        <svg width="96" height="96">
          <circle class="bg" cx="48" cy="48" r="44"></circle>
          <circle class="fg" cx="48" cy="48" r="44" style="stroke-dashoffset: 243; animation-delay: 300ms"></circle>
        </svg>
        <b>12%</b>
      </div>
      <span class="cf-sub" style="font-size: 13px">Live</span>
    </div>
  </div>
`;

customElements.define("okk-rings", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Rings";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
