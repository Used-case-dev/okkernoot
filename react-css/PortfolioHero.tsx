// @ts-nocheck
"use client";
/* PortfolioHero from Okkernoot, https://okkernoot.dev/lib/#/c/PortfolioHero. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./PortfolioHero.css";

export function PortfolioHero() {
  return (
    <div className="okk" data-okk="PortfolioHero">
      <section className="cf-pg" style={{ paddingTop: "48px" }}>
        <div className="cf-me">
          <div>
            <span className="cf-me__a">Free from January 12</span>
            <h1>I design the app and the site you launch with</h1>
            <p>Eight years of product design for small teams. You work with me, not with an agency.</p>
            <div className="cf-row2">
              <button
                data-part="plan-call"
                className="cf-lbtn"
                type="button"
                data-do="toast:Opens the calendar"
              >
                Plan a call
              </button>
              <button
                data-part="see-the-work"
                className="cf-lbtn cf-lbtn--soft"
                type="button"
                data-do="toast:Goes to the work"
              >
                See the work
              </button>
            </div>
          </div>
          <img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="Sanne Visser" />
        </div>
      </section>
    </div>
  );
}
