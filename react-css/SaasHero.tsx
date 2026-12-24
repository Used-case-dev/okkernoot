// @ts-nocheck
"use client";
/* SaasHero from Okkernoot, https://okkernoot.dev/lib/#/c/SaasHero. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./SaasHero.css";

export function SaasHero() {
  return (
    <div className="okk" data-okk="SaasHero">
      <section className="cf-hro">
        <nav className="cf-hro__n">
          <b>Studio North</b>
          <a data-part="product" href="#" data-do="toast:Product">Product</a>
          <a data-part="prices" href="#" data-do="toast:Prices">Prices</a>
          <a data-part="customers" href="#" data-do="toast:Customers">Customers</a>
          <button
            data-part="start-for-free"
            className="cf-lbtn"
            type="button"
            data-do="toast:Your free studio is ready"
          >
            Start for free
          </button>
        </nav>
        <div className="cf-hro__t">
          <h1>Your whole team on one schedule</h1>
          <p style={{ "--i": "1" }}>Drag a visit to someone who has time. Their phone knows it before you let go.</p>
          <button
            data-part="try-free"
            className="cf-lbtn"
            style={{ "--i": "2" }}
            type="button"
            data-do="toast:Your free studio is ready"
          >
            Try it for free
          </button>
        </div>
        <div className="cf-hro__s" id="hs">
          <picture>
            <source
              media="(max-width: 520px)"
              srcSet="https://okkernoot.dev/lib/media/shots/team-schedule-phone.webp"
            />
            <img
              src="https://okkernoot.dev/lib/media/shots/team-schedule.webp"
              alt="The schedule of a care team: five people, their visits and one that still needs someone"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </picture>
        </div>
      </section>
    </div>
  );
}
