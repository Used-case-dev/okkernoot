// @ts-nocheck
"use client";
/* Alert from Okkernoot, https://okkernoot.dev/lib/#/c/Alert. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Alert.css";

export function Alert() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    query("#al").addEventListener("click", function (e) {
      var x = e.target.closest("[data-x]");
      if (!x) return;
      var a = x.closest(".cf-alert");
      ContentFirst.smooth(function () {
        a.remove();
      }, ".cf-alert");
    });
  }), []);
  return (
    <div className="okk" data-okk="Alert" ref={root}>
      <div
        style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "10px", width: "100%", maxWidth: "640px", margin: "0 auto", boxSizing: "border-box" }}
        id="al"
      >
        <div className="cf-alert" role="status">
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
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 11v5M12 8h.01" />
          </svg>
          <div><b>Your trial has 5 days left.</b>{" "}Pick a plan to keep your schedule.</div>
          <button
            data-part="pick-plan"
            className="cf-btn cf-btn--soft"
            type="button"
            data-do="toast:Opens the plans"
          >
            Pick a plan
          </button>
        </div>
        <div className="cf-alert cf-alert--ok" role="status">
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
            <circle cx="12" cy="12" r="8.5" />
            <path d="m8.5 12 2.5 2.5 4.5-5" />
          </svg>
          <div><b>Domain connected.</b>{" "}lightroom.com now works with https.</div>
          <button
            data-part="close"
            className="cf-ib"
            type="button"
            data-tip="Close"
            data-tip-align="end"
            aria-label="Close"
            data-x=""
          >
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="cf-alert cf-alert--warn" role="status">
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
            <path d="M12 4 2.8 19.5h18.4z" />
            <path d="M12 10v4M12 17h.01" />
          </svg>
          <div><b>Your storage is 90% full.</b>{" "}New uploads stop at 10 GB.</div>
          <button
            data-part="make-room"
            className="cf-btn cf-btn--soft"
            type="button"
            data-do="toast:Opens your files"
          >
            Make room
          </button>
        </div>
        <div className="cf-alert cf-alert--error" role="alert">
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
            <circle cx="12" cy="12" r="8.5" />
            <path d="m9 9 6 6M15 9l-6 6" />
          </svg>
          <div><b>Payment failed.</b>{" "}Your card has expired. We try again in 3 days.</div>
          <button
            data-part="change-card"
            className="cf-btn cf-btn--soft"
            type="button"
            data-do="toast:Opens your payment details"
          >
            Change card
          </button>
        </div>
      </div>
    </div>
  );
}
