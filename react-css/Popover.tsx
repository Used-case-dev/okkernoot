// @ts-nocheck
"use client";
/* Popover from Okkernoot, https://okkernoot.dev/lib/#/c/Popover. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Popover.css";

export function Popover() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var w = query("#pv"),
      dd = w.querySelector(".cf-dd"),
      b = dd.querySelector(".cf-ib"),
      p = dd.querySelector(".cf-pop"),
      due = dd.parentNode.querySelector(".cf-due");
    function open(o) {
      p.hidden = !o;
      b.setAttribute("aria-expanded", o);
    }
    b.addEventListener("click", function () {
      open(p.hidden);
    });
    p.addEventListener("click", function (e) {
      var x = e.target.closest("[data-d]");
      if (!x) return;
      if (x.dataset.d === "pick") {
        var di = p.querySelector("input");
        di.onchange = function () {
          var d = new Date(di.value + "T12:00");
          due.textContent =
            d.getDate() +
            " " +
            ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()];
          open(false);
        };
        try {
          di.showPicker();
        } catch (q) {
          di.focus();
        }
        x.setAttribute("aria-pressed", "true");
        return;
      }
      due.textContent = x.dataset.d;
      open(false);
    });
    onPage(document, "click", function (e) {
      if (!dd.contains(e.target)) open(false);
    });
    onPage(document, "keydown", function (e) {
      if (e.key === "Escape") open(false);
    });
  }), []);
  return (
    <div className="okk" data-okk="Popover" ref={root}>
      <div
        style={{ padding: "24px 28px", width: "100%", maxWidth: "540px", margin: "0 auto", boxSizing: "border-box", minHeight: "344px" }}
      >
        <div className="cf-rows" id="pv">
          <div className="cf-taskrow">
            <label className="cf-check"><input data-part="ready" type="checkbox" aria-label="Ready" /></label>
            <span>Check the homepage texts</span>
            <small className="cf-due">Today</small>
          </div>
          <div className="cf-taskrow">
            <label className="cf-check"><input data-part="ready" type="checkbox" aria-label="Ready" /></label>
            <span>Send the December invoice</span>
            <small className="cf-due" />
            <div className="cf-dd" style={{ width: "auto", maxWidth: "none" }}>
              <button
                data-part="pick-deadline"
                className="cf-ib"
                type="button"
                aria-expanded="true"
                aria-label="Pick a deadline"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="5" width="16" height="15" rx="2.5" />
                  <path d="M8 3v4M16 3v4M4 10h16" />
                </svg>
              </button>
              <div
                className="cf-pop cf-pop--panel"
                style={{ left: "auto", right: "0", transformOrigin: "top right" }}
              >
                <div className="cf-pop__h">
                  Deadline<button
                    data-part="clear"
                    className="cf-btn cf-btn--text"
                    type="button"
                    data-d=""
                    style={{ fontWeight: "400", color: "var(--ink-muted)" }}
                  >
                    Clear
                  </button>
                </div>
                <div className="cf-quick">
                  <button data-part="quick-day" type="button" data-d="Today">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="4" />
                      <path
                        d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"
                      />
                    </svg>Today{" "}<span>Mon</span>
                  </button>
                  <button data-part="quick-day" type="button" data-d="Tomorrow">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 6v6l4 2" />
                      <circle cx="12" cy="12" r="8.5" />
                    </svg>Tomorrow{" "}<span>Tue Dec 22</span>
                  </button>
                  <button data-part="quick-day" type="button" data-d="28 dec">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>Next week{" "}<span>Mon Dec 28</span>
                  </button>
                  <input
                    data-part="date"
                    type="date"
                    min="2026-12-21"
                    aria-label="Date"
                    style={{ position: "absolute", opacity: "0", pointerEvents: "none", width: "1px", height: "1px", right: "20px", bottom: "10px" }}
                  />
                  <button data-part="pick-date" type="button" data-d="pick">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="4" y="5" width="16" height="15" rx="2.5" />
                      <path d="M8 3v4M16 3v4M4 10h16" />
                    </svg>Pick a date
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="cf-taskrow">
            <label className="cf-check"><input data-part="ready" type="checkbox" aria-label="Ready" /></label>
            <span>Share the January schedule</span>
            <small className="cf-due">Jan 2</small>
          </div>
        </div>
      </div>
    </div>
  );
}
