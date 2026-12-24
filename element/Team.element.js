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
    ><svg class="cf-logo" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <path
          d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
        ></path>
      </svg>Team from Google Workspace</button>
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
