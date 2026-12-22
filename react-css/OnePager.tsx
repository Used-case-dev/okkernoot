// @ts-nocheck
"use client";
/* OnePager from Okkernoot, https://okkernoot.dev/lib/#/c/OnePager. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./OnePager.css";

export function OnePager() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#op"),
      b = w.querySelector(".cf-1pg__t button");
    b.onclick = function () {
      var o = w.classList.toggle("is-notes");
      b.setAttribute("aria-pressed", o);
      b.textContent = o ? "Hide notes" : "Show notes";
    };
  }), []);
  return (
    <div className="okk" ref={root}>
      <div className="cf-1pg" id="op">
        <nav className="cf-hro__n">
          <b>Studio North</b>
          <a href="#" data-do="toast:Product">Product</a>
          <a href="#" data-do="toast:Price">Price</a>
          <button className="cf-lbtn" type="button" data-do="toast:Your free studio is ready">Start for free</button>
        </nav>
        <section className="cf-hro__t">
          <span className="cf-1pg__n">1. The promise, in eight words, and one button</span>
          <h1>Your whole team on one schedule</h1>
          <p style={{ "--i": "1" }}>Drag a visit to someone who has time. Their phone knows it before you let go.</p>
          <button
            className="cf-lbtn"
            style={{ "--i": "2" }}
            type="button"
            data-do="toast:Your free studio is ready"
          >
            Start for free
          </button>
        </section>
        <section style={{ paddingTop: "clamp(36px, 5vw, 60px)" }}>
          <span className="cf-1pg__n">2. The product itself, large</span>
          <div
            className="cf-hro__s"
            style={{ marginTop: "0", borderRadius: "24px", boxShadow: "0 0 0 1px var(--line), 0 40px 80px -50px rgba(10, 10, 11, 0.35)" }}
          >
            <img src="https://okkernoot.dev/lib/media/work/schedule.jpg" alt="The schedule" />
          </div>
        </section>
        <section className="cf-pg" style={{ paddingTop: "70px" }}>
          <span className="cf-1pg__n">3. Three reasons, each with a picture</span>
          <div className="cf-soc">
            <div className="p">
              <img src="https://okkernoot.dev/lib/media/photos/barber.jpg" alt="" />
              <span />
              <strong>Nobody shows up twice</strong>
            </div>
            <div className="w">
              <img src="https://okkernoot.dev/lib/media/photos/living-room.jpg" alt="" />
              <strong>Clients choose their own time</strong>
              <span>At night as well</span>
            </div>
            <div className="n">
              <span>Missed visits</span>
              <div>
                <big>1</big>
                <p>a month. It was nine before the schedule moved to everyone's phone.</p>
              </div>
              <span>Home Care West</span>
            </div>
          </div>
        </section>
        <section>
          <span className="cf-1pg__n">4. One real voice with a face</span>
          <figure className="cf-1pg__q" style={{ margin: "0 auto" }}>
            <blockquote>I used to spend Sunday evening on the schedule. Now I look at it on Monday, with coffee.</blockquote>
            <figcaption>
              <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" />
              <span><b>Emma Jansen</b>Planner at Home Care West</span>
            </figcaption>
          </figure>
        </section>
        <section className="cf-pg" style={{ maxWidth: "760px" }}>
          <span className="cf-1pg__n">5. The price, without a form</span>
          <div className="cf-prc" style={{ margin: "0" }}>
            <div>
              <h3>Start</h3>
              <strong>$0</strong>
              <span>For as long as you want</span>
              <ul>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.500L19 7.5" />
                  </svg>10 bookings a month
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.500L19 7.5" />
                  </svg>Your own page
                </li>
              </ul>
              <button className="cf-lbtn" type="button" data-do="toast:Your free studio is ready">Start for free</button>
            </div>
            <div className="is-pick">
              <h3>Studio</h3>
              <strong>$39</strong>
              <span>per month</span>
              <ul>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.500L19 7.5" />
                  </svg>Unlimited bookings
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12.5 4.5 4.500L19 7.5" />
                  </svg>Payments and invoices
                </li>
              </ul>
              <button className="cf-lbtn" type="button" data-do="toast:14 days for free">Try 14 days</button>
            </div>
          </div>
        </section>
        <section className="cf-1pg__e">
          <span className="cf-1pg__n">6. The promise again, and the same button</span>
          <h2>Take your Sunday evening back</h2>
          <button className="cf-lbtn" type="button" data-do="toast:Your free studio is ready">Start for free</button>
        </section>
        <div className="cf-1pg__t"><button className="cf-frost" type="button" aria-pressed="false">Show notes</button></div>
      </div>
    </div>
  );
}
