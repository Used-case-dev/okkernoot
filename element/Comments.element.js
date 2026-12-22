/* Comments from Okkernoot, https://okkernoot.dev/lib/#/c/Comments. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Comments.css");

const HTML = `
  <div class="cf-col" style="gap: 0; width: 100%; max-width: 520px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-comment">
      <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""></span>
      <div>
        <div class="cf-comment__who">Mila<time>2 hours ago</time></div>
        <p>Can the titles be a bit thinner? They still feel heavy in the sidebar.</p>
      </div>
    </div>
    <div class="cf-comment">
      <span class="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span>
      <div>
        <div class="cf-comment__who">Nora<time>1 hour ago</time></div>
        <p>It is on 400 now. Have a look at the new version.</p>
      </div>
    </div>
    <div class="cf-reply" style="box-shadow: 0 -1px 0 var(--line); margin-top: 6px">
      <span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span>
      <input placeholder="Write a comment">
    </div>
  </div>
`;

customElements.define("okk-comments", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
