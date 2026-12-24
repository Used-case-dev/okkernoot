/* ProjectGrid from Okkernoot, https://okkernoot.dev/lib/#/c/ProjectGrid. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ProjectGrid.css");

const HTML = `
  <div class="cf-pg">
    <div class="cf-pg__h">
      <h2>Selected work</h2>
      <div class="cf-segs" id="pf" role="radiogroup" aria-label="Kind of work">
        <button data-part="kind-of-work" type="button" role="radio" aria-checked="true" data-f>All</button>
        <button data-part="kind-of-work" type="button" role="radio" aria-checked="false" data-f="product">Product</button>
        <button data-part="kind-of-work" type="button" role="radio" aria-checked="false" data-f="site">Website</button>
        <button data-part="kind-of-work" type="button" role="radio" aria-checked="false" data-f="print">Print</button>
      </div>
    </div>
    <div class="cf-proj" id="pj">
      <a data-part="project" href="#" data-k="product">
        <div><img src="https://okkernoot.dev/lib/media/work/schedule.jpg" alt="Schedule for a home care team"></div>
        <span><b>Home Care West</b>2026</span>
        <p>Schedule for a team of twelve</p>
      </a>
      <a data-part="project" href="#" data-k="product">
        <div><img src="https://okkernoot.dev/lib/media/work/wallet.jpg" alt="Wallet app"></div>
        <span><b>North</b>2026</span>
        <p>Wallet app for iPhone</p>
      </a>
      <a data-part="project" href="#" data-k="print">
        <div><img src="https://okkernoot.dev/lib/media/art/halftone.jpg" alt="Poster"></div>
        <span><b>Sunday</b>2025</span>
        <p>Poster series</p>
      </a>
      <a data-part="project" href="#" data-k="site">
        <div><img src="https://okkernoot.dev/lib/media/work/shop.jpg" alt="Online store"></div>
        <span><b>Globe Lamps</b>2025</span>
        <p>Store with 40 products</p>
      </a>
      <a data-part="project" href="#" data-k="product">
        <div><img src="https://okkernoot.dev/lib/media/work/pass.jpg" alt="Boarding passes"></div>
        <span><b>Sol Air</b>2025</span>
        <p>Boarding passes in one folder</p>
      </a>
      <a data-part="project" href="#" data-k="site">
        <div><img src="https://okkernoot.dev/lib/media/work/globe.jpg" alt="Sales on a globe"></div>
        <span><b>Harbor</b>2024</span>
        <p>Live sales on a globe</p>
      </a>
    </div>
  </div>
`;

customElements.define("okk-project-grid", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ProjectGrid";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll }) => {
      var f = query("#pf"),
        P = [].slice.call(queryAll("#pj a"));
      P.forEach(function (a) {
        a.onclick = function (e) {
          e.preventDefault();
          ContentFirst.toast("Opens " + a.querySelector("b").textContent);
        };
      });
      f.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        [].forEach.call(f.children, function (x) {
          x.setAttribute("aria-checked", x === b);
        });
        var k = b.dataset.f,
          all = [].slice.call(P);
        ContentFirst.smooth(function () {
          all.forEach(function (a) {
            a.hidden = !!k && a.dataset.k !== k;
          });
        }, all);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
