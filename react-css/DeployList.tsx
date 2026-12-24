// @ts-nocheck
"use client";
/* DeployList from Okkernoot, https://okkernoot.dev/lib/#/c/DeployList. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./DeployList.css";

export function DeployList() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-seg").forEach(function (seg) {
      var pill = document.createElement("span");
      pill.className = "cf-seg__pill cf-seg__pill--k";
      seg.prepend(pill);
      var last = null;
      function place(anim) {
        var on = seg.querySelector('[aria-pressed="true"]');
        if (!on) return;
        var L = on.offsetLeft,
          R = seg.clientWidth - on.offsetLeft - on.offsetWidth;
        if (anim && last !== null && L !== last) {
          var lead = "240ms var(--ease-out)",
            trail = "400ms var(--ease-out) 50ms";
          pill.style.transition =
            L > last ? "--pil-r " + lead + ", --pil-l " + trail : "--pil-l " + lead + ", --pil-r " + trail;
        } else {
          pill.style.transition = "none";
        }
        pill.style.setProperty("--pil-l", L + "px");
        pill.style.setProperty("--pil-r", R + "px");
        last = L;
      }
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        seg.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b);
        });
        place(true);
      });
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
        place(false);
      });
      place(false);
      try {
        new ResizeObserver(function () {
          place(false);
        }).observe(seg);
      } catch (e) {}
    });
  }), []);
  return (
    <div className="okk" data-okk="DeployList" ref={root}>
      <div
        style={{ padding: "20px 28px", width: "100%", maxWidth: "640px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: "6px" }}>
          <h2 className="cf-h2" style={{ marginRight: "auto" }}>Deploys</h2>
          <div className="cf-seg" role="group">
            <button data-part="production" aria-pressed="true">Production</button>
            <button data-part="preview" aria-pressed="false">Preview</button>
          </div>
        </div>
        <div className="cf-list">
          <div className="cf-deploy">
            <span className="cf-tag cf-tag--dot cf-tag--green">Ready</span>
            <div className="cf-deploy__msg">
              <div>Sign in animation and onboarding</div>
              <div className="cf-mono">a1f3c9e · main</div>
            </div>
            <span className="cf-mono">2 min</span>
          </div>
          <div className="cf-deploy">
            <span className="cf-tag cf-tag--dot cf-tag--orange">Building</span>
            <div className="cf-deploy__msg">
              <div>Calendar: week view</div>
              <div className="cf-mono">7bd20f4 · feat/calendar</div>
            </div>
            <span className="cf-mono">now</span>
          </div>
          <div className="cf-deploy">
            <span className="cf-tag cf-tag--dot cf-tag--red">Failed</span>
            <div className="cf-deploy__msg">
              <div>Update tokens</div>
              <div className="cf-mono">c09e11a · fix/tokens</div>
            </div>
            <span className="cf-mono">1 hour</span>
          </div>
          <div className="cf-deploy">
            <span className="cf-tag cf-tag--dot cf-tag--green">Ready</span>
            <div className="cf-deploy__msg">
              <div>Toast when archiving</div>
              <div className="cf-mono">5e88b30 · main</div>
            </div>
            <span className="cf-mono">yesterday</span>
          </div>
        </div>
        <div className="cf-meta" style={{ marginTop: "22px" }}>API key</div>
        <div className="cf-key">
          <code>sk_live_••••••••••••3f9a</code>
          <button data-part="copy" className="cf-ib" data-tip="Copy" aria-label="Copy" data-do="copy:code">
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
              <rect x="8" y="8" width="12" height="12" rx="2.5" />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </svg>
          </button>
          <span className="cf-item__s" style={{ marginLeft: "auto" }}>Made on November 12</span>
        </div>
      </div>
    </div>
  );
}
