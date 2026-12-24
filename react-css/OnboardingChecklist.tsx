// @ts-nocheck
"use client";
/* OnboardingChecklist from Okkernoot, https://okkernoot.dev/lib/#/c/OnboardingChecklist. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./OnboardingChecklist.css";

export function OnboardingChecklist() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#ob"),
      its = w.querySelectorAll(".cf-checklist__item"),
      ring = w.querySelectorAll("circle")[1],
      s = w.querySelector(".cf-checklist__head small");
    function draw() {
      var n = w.querySelectorAll(".cf-checklist__item.is-done").length;
      ring.style.strokeDashoffset = 94.2 * (1 - n / its.length);
      s.textContent = n === its.length ? "Done. You can close this list." : n + " of " + its.length + " done";
    }
    w.addEventListener("click", function (e) {
      var it = e.target.closest(".cf-checklist__item");
      if (it && e.target.closest(".dot,.cf-btn")) {
        it.classList.toggle("is-done", e.target.closest(".cf-btn") ? true : !it.classList.contains("is-done"));
        draw();
      }
      if (e.target.closest(".cf-checklist__head .cf-ib")) ContentFirst.remove(w, "Checklist hidden");
    });
    requestAnimationFrame(draw);
  }), []);
  return (
    <div className="okk" data-okk="OnboardingChecklist" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "436px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-checklist" id="ob">
          <div className="cf-checklist__head">
            <svg className="cf-checklist__ring" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="15" stroke="var(--surface-hover)" />
              <circle cx="18" cy="18" r="15" strokeDasharray="94.2" strokeDashoffset="94.2" />
            </svg>
            <div>
              <b>Get started</b>
              <small />
            </div>
            <button
              data-part="hide"
              className="cf-ib"
              type="button"
              data-tip="Hide"
              data-tip-align="end"
              aria-label="Hide"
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
          <div className="cf-checklist__item is-done">
            <button data-part="ready" className="dot" type="button" aria-label="Ready">
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5 9-10" />
              </svg>
            </button>
            <span>Make an account</span>
          </div>
          <div className="cf-checklist__item is-done">
            <button data-part="ready" className="dot" type="button" aria-label="Ready">
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5 9-10" />
              </svg>
            </button>
            <span>Add your first class</span>
            <button data-part="add" className="cf-btn" type="button">Add</button>
          </div>
          <div className="cf-checklist__item">
            <button data-part="ready" className="dot" type="button" aria-label="Ready">
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5 9-10" />
              </svg>
            </button>
            <span>Fill in the schedule</span>
            <button data-part="fill" className="cf-btn" type="button">Fill in</button>
          </div>
          <div className="cf-checklist__item">
            <button data-part="ready" className="dot" type="button" aria-label="Ready">
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5 9-10" />
              </svg>
            </button>
            <span>Turn on payments</span>
            <button data-part="turn" className="cf-btn" type="button">Turn on</button>
          </div>
          <div className="cf-checklist__item">
            <button data-part="ready" className="dot" type="button" aria-label="Ready">
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5 9-10" />
              </svg>
            </button>
            <span>Invite a colleague</span>
            <button data-part="invite" className="cf-btn" type="button">Invite</button>
          </div>
        </div>
      </div>
    </div>
  );
}
