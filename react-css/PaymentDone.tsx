// @ts-nocheck
"use client";
/* PaymentDone from Okkernoot, https://okkernoot.dev/lib/#/c/PaymentDone. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./PaymentDone.css";

export function PaymentDone() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    query("#pd .cf-okc").addEventListener("click", function () {
      var n = this.cloneNode(true),
        o = this;
      n.addEventListener("click", function () {
        n.style.animation = "none";
        n.offsetWidth;
        n.style.animation = "";
        var p = n.querySelector("path");
        p.style.animation = "none";
        p.getBoundingClientRect();
        p.style.animation = "";
      });
      o.replaceWith(n);
    });
  }), []);
  return (
    <div className="okk" data-okk="PaymentDone" ref={root}>
      <div className="cf-mid" style={{ minHeight: "800px" }}>
        <div className="cf-ph" id="pd">
          <div
            className="cf-ph__s"
            style={{ alignItems: "center", textAlign: "center", paddingBottom: "32px" }}
          >
            <div className="cf-phn__s" aria-hidden="true">
              <span>9:41</span>
              <svg viewBox="0 0 78 13" fill="currentColor">
                <path
                  d="M1 8.5h2.600a.8.8 0 0 1 .8.8v2.400a.8.8 0 0 1-.8.8H1a.8.8 0 0 1-.8-.8V9.300a.8.8 0 0 1 .8-.8zM6.300 6h2.600a.8.8 0 0 1 .8.8v4.900a.8.8 0 0 1-.8.8H6.300a.8.8 0 0 1-.8-.8V6.800a.8.8 0 0 1 .8-.8zM11.700 3.300h2.600a.8.8 0 0 1 .8.8v7.600a.8.8 0 0 1-.8.8h-2.600a.8.8 0 0 1-.8-.8V4.100a.8.8 0 0 1 .8-.8zM17 .5h2.600a.8.8 0 0 1 .8.8v10.400a.8.8 0 0 1-.8.8H17a.8.8 0 0 1-.8-.8V1.300a.8.8 0 0 1 .8-.8zM34.500 2.600c2.300 0 4.400.9 6 2.400l1.200-1.200A10.300 10.300 0 0 0 34.500.9c-2.800 0-5.300 1.100-7.200 2.900l1.200 1.200c1.600-1.500 3.700-2.400 6-2.400zm0 3.900c1.200 0 2.400.5 3.200 1.300l1.200-1.200a6.300 6.300 0 0 0-8.800 0l1.200 1.200c.8-.8 2-1.300 3.200-1.300zm0 3.900c-.7 0-1.200.3-1.600.7l1.600 1.600 1.600-1.600c-.4-.4-.9-.7-1.600-.7z"
                />
                <rect
                  x="50.500"
                  y="1"
                  width="22"
                  height="11"
                  rx="3.300"
                  fill="none"
                  stroke="currentColor"
                  opacity=".4"
                />
                <rect x="52" y="2.500" width="19" height="8" rx="2" />
                <path d="M74 4.700v3.600c.8-.3 1.300-1 1.300-1.800s-.5-1.500-1.300-1.800z" opacity=".5" />
              </svg>
            </div>
            <i className="cf-phn__h" aria-hidden="true" />
            <button
              data-part="paid"
              className="cf-gbtn cf-okc"
              type="button"
              aria-label="Paid"
              style={{ marginTop: "70px" }}
            >
              <svg
                viewBox="0 0 24 24"
                width="42"
                height="42"
                fill="none"
                stroke="currentColor"
                strokeWidth=".8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path pathLength="1" d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </button>
            <div className="amt" style={{ marginTop: "22px" }}>$36.75</div>
            <p style={{ margin: "4px 0 28px", maxWidth: "230px" }}>Sent to Emma Jansen. She sees it right away.</p>
            <div className="cf-receipt" style={{ textAlign: "left" }}>
              <dl>
                <dt>For</dt>
                <dd>Dinner on Saturday</dd>
                <dt>From</dt>
                <dd>Everyday 4417</dd>
                <dt>When</dt>
                <dd>Today, 21:14</dd>
                <dt>Number</dt>
                <dd className="cf-mono">QQ-20418</dd>
              </dl>
            </div>
            <div style={{ width: "100%", display: "grid", gap: "8px", marginTop: "auto" }}>
              <button
                data-part="share-receipt"
                className="cf-btn cf-btn--soft"
                type="button"
                data-do="copy:https://studionorth.com/r/QQ-20418"
              >
                Share receipt
              </button>
              <button
                data-part="done"
                className="cf-btn cf-btn--primary"
                type="button"
                data-do="toast:Back to your home screen"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
