/* SaasHero from Okkernoot, https://okkernoot.dev/lib/#/c/SaasHero. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SaasHero.css");

const HTML = `
  <section class="cf-hro">
    <nav class="cf-hro__n">
      <b>Studio North</b>
      <a data-part="product" href="#" data-do="toast:Product">Product</a>
      <a data-part="prices" href="#" data-do="toast:Prices">Prices</a>
      <a data-part="customers" href="#" data-do="toast:Customers">Customers</a>
      <button
        data-part="start-for-free"
        class="cf-lbtn"
        type="button"
        data-do="toast:Your free studio is ready"
      >Start for free</button>
    </nav>
    <div class="cf-hro__t">
      <h1>Your whole team on one schedule</h1>
      <p style="--i: 1">Drag a visit to someone who has time. Their phone knows it before you let go.</p>
      <button
        data-part="try-free"
        class="cf-lbtn"
        style="--i: 2"
        type="button"
        data-do="toast:Your free studio is ready"
      >Try it for free</button>
    </div>
    <div class="cf-hro__s" id="hs">
      <picture>
        <source
          media="(max-width: 520px)"
          srcset="https://okkernoot.dev/lib/media/shots/team-schedule-phone.webp"
        >
        <img
          src="https://okkernoot.dev/lib/media/shots/team-schedule.webp"
          alt="The schedule of a care team: five people, their visits and one that still needs someone"
          style="display: block; width: 100%; height: auto"
        >
      </picture>
    </div>
  </section>
`;

customElements.define("okk-saas-hero", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "SaasHero";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
