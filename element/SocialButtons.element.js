/* SocialButtons from Okkernoot, https://okkernoot.dev/lib/#/c/SocialButtons. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SocialButtons.css");

const HTML = `
  <div class="x-so">
    <div><button data-part="continue-with-google" type="button" data-do="toast:Google opens"><img src="https://okkernoot.dev/lib/media/brands/google-color.svg" alt="">Continue with Google</button> <button data-part="continue-with-apple" type="button" class="d" data-do="toast:Apple opens"><img src="https://okkernoot.dev/lib/media/brands/apple.svg" alt="">Continue with Apple</button> <button data-part="continue-with-github" type="button" class="m" data-do="toast:GitHub opens"><img src="https://okkernoot.dev/lib/media/brands/github.svg" alt="">Continue with GitHub</button> <button data-part="use-passkey" type="button" data-do="toast:Your passkey opens"><svg
          class="ok-key"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
          overflow="visible"
          aria-hidden="true"
        >
          <circle cx="8" cy="15.5" r="4" class="w" style="transform-origin:8px 15.500px"></circle>
          <path d="M11 12.5 19.5 4M16 7.5l3 3" class="w" style="transform-origin:8px 15.500px"></path>
      </svg>Use a passkey</button></div>
    <div class="r"><button data-part="google" type="button" aria-label="Google" data-tip="Google">
        <img src="https://okkernoot.dev/lib/media/brands/google-color.svg" alt="">
      </button> <button data-part="apple" type="button" class="m" aria-label="Apple" data-tip="Apple">
        <img src="https://okkernoot.dev/lib/media/brands/apple.svg" alt="">
      </button> <button data-part="github" type="button" class="m" aria-label="GitHub" data-tip="GitHub">
        <img src="https://okkernoot.dev/lib/media/brands/github.svg" alt="">
      </button> <button data-part="x" type="button" class="m" aria-label="X" data-tip="X">
        <img src="https://okkernoot.dev/lib/media/brands/x.svg" alt="">
      </button> <button data-part="slack" type="button" aria-label="Slack" data-tip="Slack">
        <img src="https://okkernoot.dev/lib/media/brands-color/slack.svg" alt="">
      </button> <button data-part="email" type="button" aria-label="Email" data-tip="Email">
        <svg
          class="ok-mail"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
          stroke-linejoin="round"
          overflow="visible"
          aria-hidden="true"
        >
          <rect x="3.5" y="5" width="17" height="14" rx="2.8"></rect>
          <path d="M4 7.5l8 6 8-6" class="o" style="--m:0 2px"></path>
        </svg>
      </button></div>
  </div>
`;

customElements.define("okk-social-buttons", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "SocialButtons";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
