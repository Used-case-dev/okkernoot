/* Profile from Okkernoot, https://okkernoot.dev/lib/#/c/Profile. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Profile.css");

const HTML = `
  <div class="cf-col" style="gap: 4px; width: 100%; max-width: 300px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-profile">
      <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""></span>
      <div>
        <div class="cf-profile__name">Nora</div>
        <div class="cf-profile__mail">nora@studionorth.com</div>
      </div>
      <span class="cf-tag">Pro</span>
    </div>
    <div class="cf-profile">
      <span class="cf-av cf-av--chrome"></span>
      <div>
        <div class="cf-profile__name">Guest</div>
        <div class="cf-profile__mail">Not signed in</div>
      </div>
    </div>
    <div class="cf-profile">
      <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt=""></span>
      <div>
        <div class="cf-profile__name">Studio account</div>
        <div class="cf-profile__mail">team@studionorth.com</div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-profile", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
