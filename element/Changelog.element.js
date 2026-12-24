/* Changelog from Okkernoot, https://okkernoot.dev/lib/#/c/Changelog. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Changelog.css");

const HTML = `
  <div class="cf-sec" style="padding-top: 32px">
    <div class="cf-sec__h">
      <div class="cf-title">New</div>
      <a data-part="follow-by-mail" class="cf-link" href="#" style="font-size: 14px" data-do="press">Follow by mail</a>
    </div>
    <div class="cf-clog">
      <div class="cf-clog__e">
        <div class="cf-clog__d">December 18, 2026<span class="cf-mono">2.4</span></div>
        <div>
          <h3>Waiting list for full classes</h3>
          <p>When a class is full, members can join the waiting list. If someone cancels, the first one gets the place and a mail.</p>
          <img src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg" alt="">
          <ul>
            <li><span class="cf-tag cf-tag--blue">New</span>Waiting list per class, with a limit you set yourself</li>
            <li><span class="cf-tag cf-tag--green">Better</span>The schedule loads twice as fast on a phone</li>
          </ul>
        </div>
      </div>
      <div class="cf-clog__e">
        <div class="cf-clog__d">December 2, 2026<span class="cf-mono">2.3</span></div>
        <div>
          <h3>Extend class cards in the app</h3>
          <p>Members extend their own card. A week before it ends they get a reminder.</p>
          <ul>
            <li><span class="cf-tag cf-tag--blue">New</span>Reminder a week before the end</li>
            <li><span class="cf-tag">Solved</span>Dates in the wrong language in the confirmation mail</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-changelog", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Changelog";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      queryAll('a[href="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
        });
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
