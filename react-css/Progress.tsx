// @ts-nocheck
"use client";
/* Progress from Okkernoot, https://okkernoot.dev/lib/#/c/Progress. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Progress.css";

export function Progress() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, repeat }) => {
    var rows = query("#pgu").querySelectorAll(".cf-upfile"),
      k = 1,
      p = 38;
    var iv = repeat(function () {
      var r = rows[k];
      if (!r) {
        clearInterval(iv);
        return;
      }
      var s = r.querySelector("small"),
        i = r.querySelector("i");
      p = Math.min(100, p + 7);
      i.style.width = p + "%";
      s.textContent = p + "%";
      if (p >= 100) {
        s.textContent = "Ready";
        r.querySelector(".cf-pbar__track").remove();
        k++;
        p = 0;
      }
    }, 420);
  }), []);
  return (
    <div className="okk" data-okk="Progress" ref={root}>
      <div
        style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "26px", width: "100%", maxWidth: "560px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-pbar">
          <div className="cf-pbar__top">Storage<span>7 of 10 GB</span></div>
          <div className="cf-pbar__track">
            <i style={{ width: "41%" }} />
            <i className="b" style={{ width: "23%" }} />
            <i className="c" style={{ width: "6%" }} />
          </div>
          <div className="cf-pbar__legend">
            <span style={{ "--c": "var(--ink-strong)" }}>Photos 4.1 GB</span>
            <span style={{ "--c": "var(--ink-muted)" }}>Video 2.3 GB</span>
            <span style={{ "--c": "var(--ink-faint)" }}>Other 0.6 GB</span>
          </div>
        </div>
        <div className="cf-pbar cf-pbar--warn">
          <div className="cf-pbar__top">AI credit this month<span>8,420 of 10,000</span></div>
          <div className="cf-pbar__track"><i style={{ width: "84.2%" }} /></div>
          <div className="cf-pbar__legend">Full again on January 1. After that a new question waits until next month.</div>
        </div>
        <div>
          <div className="cf-meta" style={{ marginBottom: "4px" }}>Uploading</div>
          <div className="cf-rows" id="pgu">
            <div className="cf-upfile">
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
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                <path d="M14 3v5h5" />
              </svg>
              <div>
                <b>spring-brief.pdf<small>Ready</small></b>
              </div>
            </div>
            <div className="cf-upfile">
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
                <rect x="4" y="5" width="16" height="14" rx="2.5" />
                <circle cx="9" cy="10" r="1.5" />
                <path d="m20 16-4.5-4.5L7 19" />
              </svg>
              <div>
                <b>morning-room.jpg<small data-p="">38%</small></b>
                <div className="cf-pbar__track"><i style={{ width: "38%" }} /></div>
              </div>
            </div>
            <div className="cf-upfile">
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
                <rect x="3" y="6" width="13" height="12" rx="2.5" />
                <path d="m16 10 5-3v10l-5-3" />
              </svg>
              <div>
                <b>vinyasa-class.mp4<small>Waiting</small></b>
                <div className="cf-pbar__track"><i style={{ width: "0" }} /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
