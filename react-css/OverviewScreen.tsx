// @ts-nocheck
"use client";
/* OverviewScreen from Okkernoot, https://okkernoot.dev/lib/#/c/OverviewScreen. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./OverviewScreen.css";

export function OverviewScreen() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var D = [
        ["23882", "Peter Daniel", "Active", "Civil", "Lina Baker"],
        ["23881", "Ada Johnson", "Waiting", "Criminal", "David Smith"],
        ["23880", "Marc Olsen", "Active", "Civil", "Emma Jansen"],
        ["23876", "Nora Klein", "Closed", "Family", "Lina Baker"],
        ["23871", "Tariq Aziz", "Waiting", "Labor", "Arjun Mehta"],
      ],
      w = query("#ov"),
      t = query("#ovt"),
      q = w.querySelector("input"),
      s = "All";
    function draw() {
      var v = q.value.toLowerCase(),
        r = D.filter(function (d) {
          return (s === "All" || d[2] === s) && d.join(" ").toLowerCase().indexOf(v) > -1;
        });
      t.innerHTML =
        "<thead><tr><th>Case</th><th>Client</th><th>Status</th><th>Kind</th><th>By</th></tr></thead><tbody>" +
        (r
          .map(function (d) {
            return (
              '<tr><td class="cf-mono">' +
              d[0] +
              "</td><td>" +
              d[1] +
              '</td><td><span class="cf-status' +
              (d[2] === "Active" ? " cf-status--green" : d[2] === "Waiting" ? " cf-status--orange" : "") +
              '">' +
              d[2] +
              "</span></td><td>" +
              d[3] +
              "</td><td>" +
              d[4] +
              "</td></tr>"
            );
          })
          .join("") || '<tr><td colspan="5" class="cf-mu">No cases found</td></tr>') +
        "</tbody>";
    }
    q.addEventListener("input", draw);
    w.querySelector(".cf-tabs").onclick = function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      this.querySelectorAll("button").forEach(function (x) {
        x.setAttribute("aria-pressed", x === b);
      });
      s = b.textContent;
      ContentFirst.smooth(draw, ".cf-table tbody tr, .cf-tablewrap");
    };
    w.querySelector("aside").onclick = function (e) {
      var a = e.target.closest("a");
      if (a) {
        this.querySelectorAll("a").forEach(function (x) {
          x.removeAttribute("aria-current");
        });
        a.setAttribute("aria-current", "page");
      }
    };
    draw();
  }), []);
  return (
    <div className="okk" ref={root}>
      <div className="cf-scr" id="ov">
        <aside className="cf-scr__s">
          <b>North Legal</b>
          <a aria-current="page">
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
              <rect x="4.5" y="4.5" width="6" height="6" rx="1.5" />
              <rect x="13.5" y="4.5" width="6" height="6" rx="1.5" />
              <rect x="4.5" y="13.5" width="6" height="6" rx="1.5" />
              <rect x="13.5" y="13.5" width="6" height="6" rx="1.5" />
            </svg>Overview
          </a>
          <a>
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
              <circle cx="9" cy="8.5" r="3.2" />
              <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
              <path d="M16 5.600a3 3 0 0 1 0 5.800M17.5 14.400c1.7.7 2.7 2.3 3 4.6" />
            </svg>Clients
          </a>
          <a>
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
              <path
                d="M4 7a1.5 1.5 0 0 1 1.5-1.500h4L11.5 8h7A1.5 1.5 0 0 1 20 9.500v8a1.5 1.5 0 0 1-1.5 1.500h-13A1.5 1.5 0 0 1 4 17.500z"
              />
            </svg>Cases<small>107</small>
          </a>
          <a>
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
              <path d="M6 3.500h8l4 4v13H6z" />
              <path d="M14 3.500v4h4" />
            </svg>Documents
          </a>
          <a>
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
              <rect x="4" y="5.5" width="16" height="14" rx="2.5" />
              <path d="M8 3.500v4M16 3.500v4M4 10h16" />
            </svg>Calendar
          </a>
          <a>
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
              <rect x="3.5" y="6" width="17" height="12.5" rx="2.5" />
              <path d="M3.5 10.500h17M7 15h3" />
            </svg>Billing
          </a>
          <em>Office</em>
          <a>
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
              <circle cx="12" cy="8.5" r="3.5" />
              <path d="M5 20c.8-3.7 3.5-5.5 7-5.500s6.2 1.8 7 5.5" />
            </svg>Team
          </a>
          <a>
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
              <circle cx="12" cy="12" r="3" />
              <path
                d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
              />
            </svg>Settings
          </a>
          <span className="cf-scr__u">
            <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" />
            <span>Emma Jansen<small>Partner</small></span>
          </span>
        </aside>
        <main className="cf-scr__m">
          <div className="cf-scr__h">
            <h2>Good morning, Emma</h2>
            <button className="cf-btn cf-btn--primary" type="button" data-do="toast:Opens a new case">New case</button>
          </div>
          <div className="cf-ov__k">
            <div>
              <span className="cf-mu">Active cases</span>
              <b>107</b>
              <span className="cf-mu">9 more than in November</span>
            </div>
            <div>
              <span className="cf-mu">Due in 7 days</span>
              <b>11</b>
              <span className="cf-mu">2 without anyone on it</span>
            </div>
            <div>
              <span className="cf-mu">Billed this month</span>
              <b>$28,650</b>
              <span className="cf-mu">$4,100 still open</span>
            </div>
          </div>
          <div className="cf-ov__d">
            <div>
              <h4>Motion to dismiss</h4>
              <dl>
                <dt>Client</dt>
                <dd>Peter Daniel</dd>
                <dt>Court date</dt>
                <dd>January 10</dd>
                <dt>By</dt>
                <dd>Lina Baker</dd>
              </dl>
            </div>
            <div>
              <h4>Statement of defense</h4>
              <dl>
                <dt>Client</dt>
                <dd>Ada Johnson</dd>
                <dt>Court date</dt>
                <dd>January 12</dd>
                <dt>By</dt>
                <dd>David Smith</dd>
              </dl>
            </div>
          </div>
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", marginBottom: "6px" }}
          >
            <div className="cf-tabs" style={{ marginRight: "auto" }}>
              <button type="button" aria-pressed="true">All</button>
              <button type="button" aria-pressed="false">Active</button>
              <button type="button" aria-pressed="false">Waiting</button>
              <button type="button" aria-pressed="false">Closed</button>
            </div>
            <label className="cf-search" style={{ width: "190px" }}>
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                className="cf-input"
                placeholder="Search cases"
                aria-label="Search cases"
                style={{ height: "34px" }}
              />
            </label>
          </div>
          <div className="cf-tablewrap"><table className="cf-table" id="ovt" /></div>
        </main>
      </div>
    </div>
  );
}
