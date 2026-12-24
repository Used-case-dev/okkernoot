/* Avatar from Okkernoot, https://okkernoot.dev/lib/#/c/Avatar. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Avatar.css");

const HTML = `
  <div class="cf-shw">
    <div class="cf-shw__r">Size <div>
        <span class="cf-face" style="--s: 28px"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma"></span>
        <span class="cf-face" style="--s: 40px"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma"></span>
        <span class="cf-face" style="--s: 56px"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma"></span>
        <span class="cf-face" style="--s: 84px"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma"></span>
      </div></div>
    <div class="cf-shw__r">Who <div>
        <span class="cf-face" style="--s: 56px"><img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt="Arjun"></span>
        <span class="cf-face" style="--s: 56px" role="img" aria-label="Nora Klein">NK</span>
        <span class="cf-face cf-face--sq" style="--s: 56px">
          <img src="https://okkernoot.dev/lib/media/art/dune.jpg" alt="Studio North">
        </span>
        <span
          class="cf-face cf-face--sq"
          style="--s: 56px; background: #111113; color: #fff"
          role="img"
          aria-label="Harbor"
        >H</span>
      </div></div>
    <div class="cf-shw__r">State <div>
        <span class="cf-face" style="--s: 56px"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="Lina, online"><i></i></span>
        <span class="cf-face" style="--s: 56px"><img src="https://okkernoot.dev/lib/media/photos/head-david.jpg" alt="David, busy"><i style="--dot: var(--danger)"></i></span>
        <span class="cf-face" style="--s: 56px"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="Sanne, from Slack"><i class="b"><img src="https://okkernoot.dev/lib/media/brands-color/slack.svg" width="14" height="14" alt=""></i></span>
        <span class="cf-face cf-face--ring" style="--s: 56px; margin-left: 6px">
          <img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="Joris, has a new story">
        </span>
      </div></div>
    <div class="cf-shw__r">Together <div>
        <span class="cf-crowd" style="--s: 48px"><span class="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma"></span><span class="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt="Arjun"></span><span class="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="Lina"></span><span class="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-david.jpg" alt="David"></span><span class="cf-face">+8</span></span>
      </div></div>
  </div>
`;

customElements.define("okk-avatar", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Avatar";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
