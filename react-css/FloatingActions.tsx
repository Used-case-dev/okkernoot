// @ts-nocheck
"use client";
/* FloatingActions from Okkernoot, https://okkernoot.dev/lib/#/c/FloatingActions. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./FloatingActions.css";

export function FloatingActions() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var f = query("#fab"),
      b = f.querySelector(".cf-fab__main");
    function set(o) {
      f.classList.toggle("is-open", o);
      b.setAttribute("aria-expanded", o);
    }
    b.onclick = function () {
      set(!f.classList.contains("is-open"));
    };
    f.querySelectorAll(".cf-fab__acts button").forEach(function (x) {
      x.onclick = function () {
        set(false);
      };
    });
    onPage(document, "keydown", function (e) {
      if (e.key === "Escape") set(false);
    });
  }), []);
  return (
    <div className="okk" data-okk="FloatingActions" ref={root}>
      <div style={{ padding: "20px" }}>
        <div
          style={{ position: "relative", height: "380px", borderRadius: "var(--radius-xl)", background: "var(--surface-sunk)", overflow: "hidden" }}
        >
          <div style={{ padding: "22px 24px" }}>
            <div className="cf-h1" style={{ marginBottom: "10px" }}>Today</div>
            <div className="cf-rows" style={{ maxWidth: "420px" }}>
              <div className="cf-item">
                <div>
                  <div className="cf-item__t">Vinyasa flow</div>
                  <div className="cf-item__s">07:30, 11 of 14 places</div>
                </div>
              </div>
              <div className="cf-item">
                <div>
                  <div className="cf-item__t">Invoice Smith Bakery</div>
                  <div className="cf-item__s">Reminder at 10:00</div>
                </div>
              </div>
              <div className="cf-item">
                <div>
                  <div className="cf-item__t">Yin yoga</div>
                  <div className="cf-item__s">19:00, full</div>
                </div>
              </div>
            </div>
          </div>
          <div className="cf-fab is-open" id="fab">
            <div className="cf-fab__acts">
              <button data-part="upload-photo" type="button">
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
                  <rect x="4" y="5" width="16" height="14" rx="2.5" />
                  <circle cx="9" cy="10" r="1.5" />
                  <path d="m20 16-4.5-4.5L7 19" />
                </svg>Upload photo
              </button>
              <button data-part="plan-class" type="button">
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
                </svg>Plan a class
              </button>
              <button data-part="note" type="button">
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
                  <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3" />
                </svg>Note
              </button>
              <button data-part="task" type="button">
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
                  <path d="m5 12 4 4 10-10" />
                </svg>Task
              </button>
            </div>
            <button
              data-part="add"
              className="cf-fab__main"
              type="button"
              aria-label="Add"
              aria-expanded="true"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
