/* PortfolioHero from Okkernoot, https://okkernoot.dev/lib/#/c/PortfolioHero. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "PortfolioHero.css");

const HTML = `
  <section class="cf-pg" style="padding-top: 48px">
    <div class="cf-me">
      <div>
        <span class="cf-me__a">Free from January 12</span>
        <h1>I design the app and the site you launch with</h1>
        <p>Eight years of product design for small teams. You work with me, not with an agency.</p>
        <div class="cf-row2">
          <button data-part="plan-call" class="cf-lbtn" type="button" data-do="toast:Opens the calendar">Plan a call</button>
          <button
            data-part="see-the-work"
            class="cf-lbtn cf-lbtn--soft"
            type="button"
            data-do="toast:Goes to the work"
          >See the work</button>
        </div>
      </div>
      <img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="Sanne Visser">
    </div>
  </section>
`;

customElements.define("okk-portfolio-hero", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "PortfolioHero";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
