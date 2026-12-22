// @ts-nocheck
"use client";
/* Pricing from Okkernoot, https://okkernoot.dev/lib/#/c/Pricing. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Pricing.css";

export function Pricing() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    var b = queryAll("#pb button"),
      c = queryAll("#pp strong");
    function go(y) {
      b.forEach(function (x, i) {
        x.setAttribute("aria-checked", i === (y ? 1 : 0));
      });
      c.forEach(function (s) {
        var v = "$" + s.dataset[y ? "y" : "m"],
          m = +s.dataset.m,
          n = s.nextElementSibling;
        s.innerHTML =
          '<span class="cf-roll" aria-hidden="true">' +
          v
            .split("")
            .map(function (k, i) {
              return '<span style="--i:' + i + '">' + k + "</span>";
            })
            .join("") +
          '</span><span style="position:absolute;clip-path:inset(50%)">' +
          v +
          "</span>";
        if (m) n.textContent = y ? "per month, you save $" + (m - s.dataset.y) * 12 + " a year" : "per month";
      });
    }
    b[0].onclick = function () {
      go(false);
    };
    b[1].onclick = function () {
      go(true);
    };
    go(false);
  }), []);
  return (
    <div className="okk" ref={root}>
      <section className="cf-pg" style={{ paddingTop: "48px" }}>
        <div style={{ display: "grid", justifyItems: "center", textAlign: "center", gap: "22px" }}>
          <h2>One price for the whole studio</h2>
          <div className="cf-segs" id="pb" role="radiogroup" aria-label="Pay per">
            <button type="button" role="radio" aria-checked="true">Monthly</button>
            <button type="button" role="radio" aria-checked="false">Yearly</button>
          </div>
        </div>
        <div className="cf-prc" id="pp">
          <div>
            <h3>Start</h3>
            <strong data-m="0" data-y="0" />
            <span data-s="">For as long as you want</span>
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
                </svg>One calendar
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
            <strong data-m="39" data-y="32" />
            <span data-s="">per month</span>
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
                </svg>Five teachers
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
                </svg>Your own domain
              </li>
            </ul>
            <button className="cf-lbtn" type="button" data-do="toast:14 days for free">Try 14 days</button>
          </div>
          <div>
            <h3>Team</h3>
            <strong data-m="89" data-y="74" />
            <span data-s="">per month</span>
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
                </svg>Everything in Studio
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
                </svg>More than one location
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
                </svg>Roles and permissions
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
                </svg>We move your data
              </li>
            </ul>
            <button className="cf-lbtn" type="button" data-do="toast:Opens the calendar">Plan a call</button>
          </div>
        </div>
      </section>
    </div>
  );
}
