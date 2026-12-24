/* PricingDuo from Okkernoot, https://okkernoot.dev/lib/#/c/PricingDuo. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "PricingDuo.css");

const HTML = `
  <section class="cf-k cf-kd x-p2">
    <article>
      <h3>Business</h3>
      <p>For a company with one account</p>
      <ul>
        <li>Virtual cards</li>
        <li>Spending overview</li>
        <li>Current account</li>
        <li>Accounting link</li>
        <li>Cancel monthly</li>
      </ul>
      <div class="x-p2__o">
        <b>€39<small>per month</small></b>
        <a data-part="choose" class="cf-kbtn cf-kbtn--ink" href="#choose">Choose<svg class="cf-i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
      </div>
    </article>
    <article>
      <h3>Unlimited</h3>
      <p>For several companies, teams and countries</p>
      <ul>
        <li>Everything in Business</li>
        <li>Cards per team</li>
        <li>Report per company</li>
        <li>Named contact</li>
        <li>Help with switching</li>
        <li>Permissions per role</li>
        <li>Custom integrations</li>
        <li>Accounts in four currencies</li>
      </ul>
      <div class="x-p2__o">
        <b>€59<small>per month</small></b>
        <a data-part="choose" class="cf-kbtn cf-kbtn--white" href="#choose">Choose<svg class="cf-i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></a>
      </div>
    </article>
  </section>
`;

customElements.define("okk-pricing-duo", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "PricingDuo";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
