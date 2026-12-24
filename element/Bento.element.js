/* Bento from Okkernoot, https://okkernoot.dev/lib/#/c/Bento. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Bento.css");

const HTML = `
  <section class="cf-pg" style="padding-top: 44px">
    <h2 style="max-width: 560px">Everything a studio does before nine</h2>
    <div class="cf-bnt">
      <div class="a">
        <h3>One schedule for everyone</h3>
        <p>Drag a visit to someone who has time.</p>
        <div class="cf-bnt__i"><img src="https://okkernoot.dev/lib/media/work/schedule.jpg" alt="The schedule"></div>
      </div>
      <div class="b">
        <h3>Your team knows it first</h3>
        <p>A message on their phone, not in a group chat.</p>
        <div class="cf-bnt__l">
          <span><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="">Emma is on her way<em>8:12</em></span>
          <span><img src="https://okkernoot.dev/lib/media/photos/head-david.jpg" alt="">David took Mr. Klein<em>8:15</em></span>
          <span><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="">Lina is done<em>8:40</em></span>
        </div>
      </div>
      <div class="c k">
        <h3>Missed visits a month</h3>
        <p>It was nine.</p>
        <div class="cf-bnt__n">1</div>
      </div>
      <div class="c">
        <h3>Works with what you use</h3>
        <p>Connected in one minute.</p>
        <div class="cf-bnt__g">
          <i>
            <img
              src="https://okkernoot.dev/lib/media/brands-color/googlecalendar.svg"
              width="24"
              height="24"
              alt=""
            >
          </i>
          <i><img src="https://okkernoot.dev/lib/media/brands-color/slack.svg" width="24" height="24" alt=""></i>
          <i><img src="https://okkernoot.dev/lib/media/brands-color/stripe.svg" width="24" height="24" alt=""></i>
          <i><img src="https://okkernoot.dev/lib/media/brands-color/gmail.svg" width="24" height="24" alt=""></i>
          <i><img src="https://okkernoot.dev/lib/media/brands-color/notion.svg" width="24" height="24" alt=""></i>
        </div>
      </div>
    </div>
  </section>
`;

customElements.define("okk-bento", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Bento";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
