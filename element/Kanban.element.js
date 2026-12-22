/* Kanban from Okkernoot, https://okkernoot.dev/lib/#/c/Kanban. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Kanban.css");

const HTML = `
  <div style="padding: 24px 28px">
    <div class="cf-board">
      <div class="cf-board__col">
        <div class="cf-board__head">To do <span>2</span></div>
        <div class="cf-task">Make store images <div class="cf-task__foot">
            <span class="cf-tag">Design</span>
            <span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""></span>
          </div></div>
        <div class="cf-task">Set prices <div class="cf-task__foot">
            <span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt=""></span>
          </div></div>
      </div>
      <div class="cf-board__col">
        <div class="cf-board__head">Doing <span>2</span></div>
        <div class="cf-task">okkernoot v3 <div class="cf-task__foot">
            <span class="cf-tag">Design</span>
            <span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span>
          </div></div>
        <div class="cf-task">Sign in animation <div class="cf-task__foot">
            <span class="cf-tag">Time</span>
            <span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span>
          </div></div>
      </div>
      <div class="cf-board__col">
        <div class="cf-board__head">Ready <span>1</span></div>
        <div class="cf-task">GitHub widget <div class="cf-task__foot">
            <span class="cf-tag">Time</span>
            <span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""></span>
          </div></div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-kanban", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
