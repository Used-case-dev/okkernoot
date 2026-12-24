// @ts-nocheck
"use client";
/* PricingDuo from Okkernoot, https://okkernoot.dev/lib/#/c/PricingDuo. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./PricingDuo.css";

export function PricingDuo() {
  return (
    <div className="okk" data-okk="PricingDuo">
      <section className="cf-k cf-kd x-p2">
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
          <div className="x-p2__o">
            <b>€39<small>per month</small></b>
            <a data-part="choose" className="cf-kbtn cf-kbtn--ink" href="#choose">
              Choose<svg className="cf-i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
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
          <div className="x-p2__o">
            <b>€59<small>per month</small></b>
            <a data-part="choose" className="cf-kbtn cf-kbtn--white" href="#choose">
              Choose<svg className="cf-i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
          </div>
        </article>
      </section>
    </div>
  );
}
