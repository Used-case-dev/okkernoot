// @ts-nocheck
"use client";
/* Sessions from Okkernoot, https://okkernoot.dev/lib/#/c/Sessions. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Sessions.css";

export function Sessions() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var L = query("#ssl");
    function out(r) {
      r.remove();
    }
    L.addEventListener("click", function (e) {
      var b = e.target.closest(".cf-btn");
      if (b)
        ContentFirst.smooth(function () {
          out(b.closest(".cf-device"));
        }, ".cf-device");
    });
    query("#sso").onclick = function () {
      ContentFirst.smooth(function () {
        L.querySelectorAll("[data-x]").forEach(out);
      }, ".cf-device");
      this.disabled = true;
      this.textContent = "Signed out everywhere else";
    };
  }), []);
  return (
    <div className="okk" data-okk="Sessions" ref={root}>
      <div
        style={{ padding: "22px 28px", width: "100%", maxWidth: "680px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-set-h">
          <div className="cf-h1">Devices</div>
          <button data-part="sign-out-everywhere" className="cf-btn" type="button" id="sso">Sign out everywhere else</button>
        </div>
        <div id="ssl">
          <div className="cf-device">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="11" rx="2" />
              <path d="M1.5 19h21" />
            </svg>
            <div>
              <b>MacBook, Chrome<span className="cf-tag cf-tag--blue">This device</span></b>
              <small>Utrecht, Netherlands, active now</small>
            </div>
          </div>
          <div className="cf-device" data-x="">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
              <path d="M11 18.5h2" />
            </svg>
            <div>
              <b>iPhone, Safari</b>
              <small>Utrecht, Netherlands, 2 hours ago</small>
            </div>
            <button
              data-part="sign-out"
              className="cf-btn cf-btn--text"
              type="button"
              style={{ fontWeight: "400", color: "var(--ink-muted)" }}
            >
              Sign out
            </button>
          </div>
          <div className="cf-device" data-x="">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M8 20h8M12 16v4" />
            </svg>
            <div>
              <b>Windows, Edge</b>
              <small>Amsterdam, Netherlands, 3 days ago</small>
            </div>
            <button
              data-part="sign-out"
              className="cf-btn cf-btn--text"
              type="button"
              style={{ fontWeight: "400", color: "var(--ink-muted)" }}
            >
              Sign out
            </button>
          </div>
          <div className="cf-device" data-x="">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="2.5" width="14" height="19" rx="2.5" />
              <path d="M11 18.5h2" />
            </svg>
            <div>
              <b>iPad, Safari</b>
              <small>Lisbon, Portugal, 12 days ago</small>
            </div>
            <button
              data-part="sign-out"
              className="cf-btn cf-btn--text"
              type="button"
              style={{ fontWeight: "400", color: "var(--ink-muted)" }}
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
