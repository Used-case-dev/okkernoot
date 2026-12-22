// @ts-nocheck
"use client";
/* StatusTiles from Okkernoot, https://okkernoot.dev/lib/#/c/StatusTiles. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./StatusTiles.css";

export function StatusTiles() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-gtile").forEach(function (t) {
      t.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var r = t.getBoundingClientRect();
        t.style.setProperty("--mx", e.clientX - r.left + "px");
        t.style.setProperty("--my", e.clientY - r.top + "px");
      });
      t.addEventListener("pointerleave", function () {
        t.style.removeProperty("--mx");
        t.style.removeProperty("--my");
      });
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div className="cf-mid" style={{ minHeight: "320px" }}>
        <div className="cf-gtiles">
          <button className="cf-gbtn cf-gtile" type="button" data-do="toast:Opens 12 active agents">
            <span className="cf-gtile__h">
              <i>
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
                  <path d="M4 12h3.5l2.500-6.500 4 13 2.500-6.500H20" />
                </svg>
              </i>Active<br />agents
            </span>
            <span className="cf-gtile__f">
              <b>12</b>
              <span>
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
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </span>
          </button>
          <button className="cf-gbtn cf-gtile" type="button" data-do="toast:Opens 3 approvals">
            <span className="cf-gtile__h">
              <i>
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
                  <path d="M12 3.5 5 6v6c0 4.5 3 7.3 7 8.5 4-1.2 7-4 7-8.500V6z" />
                </svg>
              </i>Waiting for<br />approval
            </span>
            <span className="cf-gtile__f">
              <b>03</b>
              <span>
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
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </span>
          </button>
          <button className="cf-gbtn cf-gtile" type="button" data-do="toast:Opens 1 failed run">
            <span className="cf-gtile__h">
              <i>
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
                  <path d="M6 21V4M6 5h11l-2 3.5 2 3.500H6" />
                </svg>
              </i>Failed<br />today
            </span>
            <span className="cf-gtile__f">
              <b>01</b>
              <span>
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
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
