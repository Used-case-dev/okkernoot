// @ts-nocheck
"use client";
/* Invoice from Okkernoot, https://okkernoot.dev/lib/#/c/Invoice. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./Invoice.css";

export function Invoice() {
  return (
    <div className="okk" data-okk="Invoice">
      <div
        style={{ padding: "28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}
      >
        <div
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", width: "min(720px, 100%)" }}
        >
          <span className="cf-status cf-status--orange" style={{ marginRight: "auto" }}>Open, due January 4</span>
          <button data-part="download-pdf" className="cf-btn" type="button" data-do="busy:Downloaded">Download PDF</button>
          <button data-part="send" className="cf-btn cf-btn--primary" type="button" data-do="busy:Sent">Send</button>
        </div>
        <article className="cf-invoice">
          <div className="cf-invoice__top">
            <div>
              <span className="cf-wordmark" style={{ margin: "0" }}>
                <b>Studio North</b>
                <i />
              </span>
              <h2>Invoice</h2>
            </div>
            <dl className="cf-invoice__meta">
              <dt>Number</dt>
              <dd>2026-118</dd>
              <dt>Date</dt>
              <dd>December 21, 2026</dd>
              <dt>Due</dt>
              <dd>January 4, 2027</dd>
            </dl>
          </div>
          <div className="cf-invoice__to">
            <div><small>To</small>Light Room<br />Oudegracht 112<br />3511 AW Utrecht</div>
            <div><small>From</small>Studio North<br />Reg. 12345678<br />VAT NL001234567B01</div>
          </div>
          <table>
            <tbody>
              <tr>
                <th>Description</th>
                <th className="r">Quantity</th>
                <th className="r">Price</th>
                <th className="r">Amount</th>
              </tr>
              <tr>
                <td>New website<small>Design and build, 5 pages</small></td>
                <td className="r">1</td>
                <td className="r">$2,400.00</td>
                <td className="r">$2,400.00</td>
              </tr>
              <tr>
                <td>Photography<small>Half a day in the studio</small></td>
                <td className="r">1</td>
                <td className="r">$450.00</td>
                <td className="r">$450.00</td>
              </tr>
              <tr>
                <td>Texts<small>Per page</small></td>
                <td className="r">5</td>
                <td className="r">$85.00</td>
                <td className="r">$425.00</td>
              </tr>
            </tbody>
          </table>
          <div className="cf-invoice__sum">
            <span>Subtotal</span>
            <span>$3,275.00</span>
            <span>VAT 21%</span>
            <span>$687.75</span>
            <span className="tot">Total</span>
            <span className="tot">$3,962.75</span>
          </div>
          <div className="cf-invoice__foot">Pay within 14 days with the link in the mail, or by bank transfer with number 2026-118.</div>
        </article>
      </div>
    </div>
  );
}
