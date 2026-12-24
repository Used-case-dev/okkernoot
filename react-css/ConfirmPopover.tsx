// @ts-nocheck
"use client";
/* ConfirmPopover from Okkernoot, https://okkernoot.dev/lib/#/c/ConfirmPopover. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ConfirmPopover.css";

export function ConfirmPopover() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var L = query("#cfp"),
      open = L.querySelector(".cf-confirm"),
      T = open.outerHTML;
    function close() {
      L.querySelectorAll(".cf-confirm").forEach(function (c) {
        c.remove();
      });
      L.querySelectorAll(".cf-ib").forEach(function (b) {
        b.removeAttribute("aria-expanded");
        b.dataset.tip = "Revoke";
      });
    }
    L.addEventListener("click", function (e) {
      var y = e.target.closest("[data-yes]"),
        n = e.target.closest("[data-no]"),
        b = e.target.closest(".cf-ib");
      if (n) {
        close();
        return;
      }
      if (y) {
        var r = y.closest(".cf-rowx");
        close();
        r.classList.add("is-gone");
        setTimeout(function () {
          r.remove();
        }, 360);
        return;
      }
      if (b) {
        var was = b.getAttribute("aria-expanded") === "true";
        close();
        if (!was) {
          b.setAttribute("aria-expanded", "true");
          b.removeAttribute("data-tip");
          b.insertAdjacentHTML("afterend", T);
        }
      }
    });
    onPage(document, "click", function (e) {
      if (!L.contains(e.target)) close();
    });
  }), []);
  return (
    <div className="okk" data-okk="ConfirmPopover" ref={root}>
      <div
        style={{ padding: "24px 28px", width: "100%", maxWidth: "560px", margin: "0 auto", boxSizing: "border-box", minHeight: "288px" }}
      >
        <div className="cf-meta" style={{ marginBottom: "6px" }}>Keys</div>
        <div className="cf-rows" id="cfp">
          <div className="cf-rowx">
            <div style={{ flex: "1" }}>
              <div className="cf-item__t">Website</div>
              <div className="cf-item__s" style={{ fontFamily: "var(--font-mono)", fontSize: "12.5px" }}>sk_live_…4f2a</div>
            </div>
            <span className="cf-item__s">used yesterday</span>
            <div style={{ position: "relative" }}>
              <button data-part="revoke" className="cf-ib" type="button" data-tip="Revoke" aria-label="Revoke">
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
          <div className="cf-rowx">
            <div style={{ flex: "1" }}>
              <div className="cf-item__t">Zapier</div>
              <div className="cf-item__s" style={{ fontFamily: "var(--font-mono)", fontSize: "12.5px" }}>sk_live_…9c71</div>
            </div>
            <span className="cf-item__s">never used</span>
            <div style={{ position: "relative" }}>
              <button
                data-part="revoke"
                className="cf-ib"
                type="button"
                aria-label="Revoke"
                aria-expanded="true"
              >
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
              <div className="cf-confirm" role="alertdialog">
                <b>Revoke this key?</b>Whatever uses it stops right away.{" "}<div className="cf-confirm__acts">
                  <button data-part="cancel" className="cf-btn" type="button" data-no="">Cancel</button>
                  <button data-part="revoke" className="cf-btn cf-btn--quietdanger" type="button" data-yes="">Revoke</button>
                </div>
              </div>
            </div>
          </div>
          <div className="cf-rowx">
            <div style={{ flex: "1" }}>
              <div className="cf-item__t">Test</div>
              <div className="cf-item__s" style={{ fontFamily: "var(--font-mono)", fontSize: "12.5px" }}>sk_test_…01be</div>
            </div>
            <span className="cf-item__s">3 days ago</span>
            <div style={{ position: "relative" }}>
              <button data-part="revoke" className="cf-ib" type="button" data-tip="Revoke" aria-label="Revoke">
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
