/* Invoice from Okkernoot, https://okkernoot.dev/lib/#/c/Invoice. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Invoice.css");

const HTML = `
  <div style="padding: 28px; display: flex; flex-direction: column; align-items: center; gap: 16px">
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; width: min(720px, 100%)">
      <span class="cf-status cf-status--orange" style="margin-right: auto">Open, due January 4</span>
      <button data-part="download-pdf" class="cf-btn" type="button" data-do="busy:Downloaded">Download PDF</button>
      <button data-part="send" class="cf-btn cf-btn--primary" type="button" data-do="busy:Sent">Send</button>
    </div>
    <article class="cf-invoice">
      <div class="cf-invoice__top">
        <div>
          <span class="cf-wordmark" style="margin: 0"><b>Studio North</b><i></i></span>
          <h2>Invoice</h2>
        </div>
        <dl class="cf-invoice__meta">
          <dt>Number</dt>
          <dd>2026-118</dd>
          <dt>Date</dt>
          <dd>December 21, 2026</dd>
          <dt>Due</dt>
          <dd>January 4, 2027</dd>
        </dl>
      </div>
      <div class="cf-invoice__to">
        <div><small>To</small>Light Room<br>Oudegracht 112<br>3511 AW Utrecht</div>
        <div><small>From</small>Studio North<br>Reg. 12345678<br>VAT NL001234567B01</div>
      </div>
      <table>
        <tbody>
          <tr>
            <th>Description</th>
            <th class="r">Quantity</th>
            <th class="r">Price</th>
            <th class="r">Amount</th>
          </tr>
          <tr>
            <td>New website<small>Design and build, 5 pages</small></td>
            <td class="r">1</td>
            <td class="r">$2,400.00</td>
            <td class="r">$2,400.00</td>
          </tr>
          <tr>
            <td>Photography<small>Half a day in the studio</small></td>
            <td class="r">1</td>
            <td class="r">$450.00</td>
            <td class="r">$450.00</td>
          </tr>
          <tr>
            <td>Texts<small>Per page</small></td>
            <td class="r">5</td>
            <td class="r">$85.00</td>
            <td class="r">$425.00</td>
          </tr>
        </tbody>
      </table>
      <div class="cf-invoice__sum">
        <span>Subtotal</span>
        <span>$3,275.00</span>
        <span>VAT 21%</span>
        <span>$687.75</span>
        <span class="tot">Total</span>
        <span class="tot">$3,962.75</span>
      </div>
      <div class="cf-invoice__foot">Pay within 14 days with the link in the mail, or by bank transfer with number 2026-118.</div>
    </article>
  </div>
`;

customElements.define("okk-invoice", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Invoice";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
