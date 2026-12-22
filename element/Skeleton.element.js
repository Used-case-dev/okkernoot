/* Skeleton from Okkernoot, https://okkernoot.dev/lib/#/c/Skeleton. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Skeleton.css");

const HTML = `
  <div
    style="padding: 32px; width: 100%; max-width: 626px; margin: 0 auto; box-sizing: border-box"
    aria-busy="true"
    aria-label="Loading"
  >
    <span class="cf-skel cf-skel--title"></span>
    <div style="display: flex; gap: 40px; margin: 28px 0 36px">
      <div class="cf-skel-stack">
        <span class="cf-skel cf-skel--stat"></span>
        <span class="cf-skel" style="width: 70px"></span>
      </div>
      <div class="cf-skel-stack">
        <span class="cf-skel cf-skel--stat"></span>
        <span class="cf-skel" style="width: 90px"></span>
      </div>
      <div class="cf-skel-stack">
        <span class="cf-skel cf-skel--stat"></span>
        <span class="cf-skel" style="width: 60px"></span>
      </div>
    </div>
    <div class="cf-skel-row">
      <span class="cf-skel cf-skel--circle"></span>
      <span class="cf-skel" style="max-width: 260px"></span>
      <span class="cf-skel" style="max-width: 120px"></span>
      <span class="cf-skel cf-skel--pill"></span>
    </div>
    <div class="cf-skel-row">
      <span class="cf-skel cf-skel--circle"></span>
      <span class="cf-skel" style="max-width: 200px"></span>
      <span class="cf-skel" style="max-width: 120px"></span>
      <span class="cf-skel cf-skel--pill"></span>
    </div>
    <div class="cf-skel-row">
      <span class="cf-skel cf-skel--circle"></span>
      <span class="cf-skel" style="max-width: 300px"></span>
      <span class="cf-skel" style="max-width: 120px"></span>
      <span class="cf-skel cf-skel--pill"></span>
    </div>
    <div class="cf-skel-row">
      <span class="cf-skel cf-skel--circle"></span>
      <span class="cf-skel" style="max-width: 180px"></span>
      <span class="cf-skel" style="max-width: 120px"></span>
      <span class="cf-skel cf-skel--pill"></span>
    </div>
    <div class="cf-skel-row">
      <span class="cf-skel cf-skel--circle"></span>
      <span class="cf-skel" style="max-width: 240px"></span>
      <span class="cf-skel" style="max-width: 120px"></span>
      <span class="cf-skel cf-skel--pill"></span>
    </div>
  </div>
`;

customElements.define("okk-skeleton", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
