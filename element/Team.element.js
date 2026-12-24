/* Team from Okkernoot, https://okkernoot.dev/lib/#/c/Team. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Team.css");

const HTML = `
  <div style="padding: 16px 28px; width: 100%; max-width: 560px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; gap: 8px; margin-bottom: 12px">
      <input data-part="mail-address" class="cf-input" placeholder="Mail address">
      <button data-part="invite" class="cf-btn cf-btn--primary" data-do="busy:Invited">Invite</button>
    </div>
    <button
      data-part="team-login"
      class="cf-btn cf-btn--soft"
      style="margin-bottom: 10px"
      data-do="busy:3 people found"
    ><img
        class="cf-logo"
        src="https://okkernoot.dev/lib/media/brands-color/google.svg"
        alt=""
        width="15"
        height="15"
      >Team from Google Workspace</button>
    <div class="cf-list">
      <div class="cf-item">
        <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""></span>
        <div>
          <div class="cf-item__t">Nora</div>
          <div class="cf-item__s">nora@studionorth.com</div>
        </div>
        <button
          data-part="role"
          class="cf-select"
          style="width: auto"
          data-do="menu:Owner|Admin|Member"
          data-set
        >Owner<svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m8 10 4 4 4-4"></path>
          </svg></button>
      </div>
      <div class="cf-item">
        <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span>
        <div>
          <div class="cf-item__t">Mila de Vries</div>
          <div class="cf-item__s">mila@example.com</div>
        </div>
        <button
          data-part="role"
          class="cf-select"
          style="width: auto"
          data-do="menu:Owner|Admin|Member"
          data-set
        >Admin<svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m8 10 4 4 4-4"></path>
          </svg></button>
      </div>
      <div class="cf-item">
        <span class="cf-av cf-av--chrome"></span>
        <div>
          <div class="cf-item__t">Invited</div>
          <div class="cf-item__s">sam@example.com</div>
        </div>
        <button
          data-part="role"
          class="cf-select"
          style="width: auto"
          data-do="menu:Owner|Admin|Member"
          data-set
        >Member<svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m8 10 4 4 4-4"></path>
          </svg></button>
      </div>
    </div>
  </div>
`;

customElements.define("okk-team", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Team";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
