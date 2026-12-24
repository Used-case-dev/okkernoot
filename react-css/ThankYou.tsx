// @ts-nocheck
"use client";
/* ThankYou from Okkernoot, https://okkernoot.dev/lib/#/c/ThankYou. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./ThankYou.css";

export function ThankYou() {
  return (
    <div className="okk" data-okk="ThankYou">
      <div className="cf-mid" style={{ minHeight: "640px" }}>
        <div className="cf-thx">
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="23" />
            <path
              pathLength="1"
              d="m15.500 24.500 6 6L33 18.500"
              stroke="var(--on-action)"
              strokeWidth="2.800"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h1>You are in</h1>
          <p>We sent the receipt to sanne@studionorth.com.</p>
          <dl>
            <dt>Studio, one year</dt>
            <dd>$384.00</dd>
            <dt>Order</dt>
            <dd>20481</dd>
            <dt>Renews on</dt>
            <dd>December 22, 2027</dd>
          </dl>
          <button
            data-part="open-your-studio"
            className="cf-b cf-b--main"
            type="button"
            data-do="toast:Opens your studio"
          >
            Open your studio
          </button>
          <button
            data-part="download-receipt"
            className="cf-b cf-b--text"
            type="button"
            style={{ marginTop: "4px" }}
            data-do="toast:receipt-20481.pdf is saved"
          >
            Download receipt
          </button>
        </div>
      </div>
    </div>
  );
}
