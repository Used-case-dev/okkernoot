// @ts-nocheck
"use client";
/* MagicLink from Okkernoot, https://okkernoot.dev/lib/#/c/MagicLink. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./MagicLink.css";

export function MagicLink() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    var r = query("#mlr"),
      n = 30;
    function tick() {
      n--;
      if (n <= 0) {
        r.disabled = false;
        r.textContent = "Send again";
        return;
      }
      r.textContent = "Send again in 0:" + String(n).padStart(2, "0");
      setTimeout(tick, 1000);
    }
    setTimeout(tick, 1000);
    r.onclick = function () {
      r.disabled = true;
      n = 30;
      r.textContent = "Sent";
      setTimeout(tick, 1000);
    };
    queryAll('a[href="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
      });
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div className="cf-magic">
        <span className="cf-magic__mail">
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </span>
        <div className="cf-title">Check your mail</div>
        <p className="cf-sub" style={{ margin: "0" }}>
          We sent a link to{" "}<b style={{ color: "var(--ink-strong)", fontWeight: "500" }}>nora@studionorth.com</b>. It works for 15 minutes.
        </p>
        <div className="cf-magic__acts">
          <a className="cf-btn cf-btn--soft" href="#" data-do="toast:Opens Gmail">
            <img src="https://okkernoot.dev/lib/media/brands/gmail.svg" alt="" />Open Gmail
          </a>
          <button className="cf-btn" type="button" id="mlr" disabled>Send again in 0:30</button>
        </div>
        <p className="cf-item__s" style={{ margin: "8px 0 0" }}>
          Wrong address?{" "}<a className="cf-link" href="#" data-do="toast:Back to sign in">Use another address</a>
        </p>
      </div>
    </div>
  );
}
