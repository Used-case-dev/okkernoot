// @ts-nocheck
"use client";
/* ButtonGroup from Okkernoot, https://okkernoot.dev/lib/#/c/ButtonGroup. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ButtonGroup.css";

export function ButtonGroup() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var sb = query("#sb"),
      main = sb.querySelector("button span"),
      more = sb.querySelectorAll("button")[1],
      m = sb.querySelector(".cf-menu");
    function open(o) {
      m.hidden = !o;
      more.setAttribute("aria-expanded", o);
    }
    more.onclick = function (e) {
      e.stopPropagation();
      open(m.hidden);
    };
    m.addEventListener("click", function (e) {
      var it = e.target.closest("[data-a]");
      if (it) {
        main.textContent = it.dataset.a;
        open(false);
      }
    });
    sb.querySelector("button").onclick = function () {
      var t = main.textContent;
      main.textContent = t === "Schedule" ? "Scheduled" : t === "Save draft" ? "Kept" : "Published";
      setTimeout(function () {
        main.textContent = t;
      }, 1400);
    };
    onPage(document, "click", function (e) {
      if (!sb.contains(e.target)) open(false);
    });
    var bg = query("#bg"),
      w = query("#bgw"),
      M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      d = new Date(2026, 11, 21);
    function draw() {
      var e = new Date(d);
      e.setDate(e.getDate() + 6);
      w.textContent = M[d.getMonth()] + " " + d.getDate() + " to " + (d.getMonth() === e.getMonth() ? "" : M[e.getMonth()] + " ") + e.getDate();
    }
    bg.addEventListener("click", function (e) {
      var b = e.target.closest("[data-d]");
      if (!b) return;
      if (+b.dataset.d === 0) d = new Date(2026, 11, 21);
      else d.setDate(d.getDate() + +b.dataset.d);
      draw();
    });
    draw();
    var c = query("#cpb");
    c.onclick = function () {
      try {
        navigator.clipboard.writeText("https://studionorth.okkernoot.dev/r/january");
      } catch (x) {}
      c.classList.add("is-done");
      setTimeout(function () {
        c.classList.remove("is-done");
      }, 1400);
    };
  }), []);
  return (
    <div className="okk" data-okk="ButtonGroup" ref={root}>
      <div
        style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "flex-start", width: "100%", maxWidth: "460px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 3.5vw, 16px)" }}>
          <span className="cf-meta" style={{ width: "clamp(60px, 18vw, 90px)" }}>Split</span>
          <div className="cf-splitbtn" id="sb">
            <button data-part="publish" type="button"><span>Publish</span></button>
            <button
              data-part="more-options"
              type="button"
              aria-label="More options"
              aria-haspopup="menu"
              aria-expanded="false"
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="cf-menu" hidden style={{ width: "230px" }}>
              <div data-part="menu-item" className="cf-menu__item" data-a="Publish">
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
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>Publish now
              </div>
              <div data-part="menu-item" className="cf-menu__item" data-a="Schedule">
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
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="M12 7.5V12l3 2" />
                </svg>Schedule
              </div>
              <div data-part="menu-item" className="cf-menu__item" data-a="Save draft">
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
                  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                  <path d="M14 3v5h5" />
                </svg>Keep as draft
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 3.5vw, 16px)" }}>
          <span className="cf-meta" style={{ width: "clamp(60px, 18vw, 90px)" }}>Together</span>
          <div className="cf-btngroup" id="bg">
            <button
              data-part="previous-week"
              className="cf-ib"
              type="button"
              aria-label="Previous week"
              data-d="-7"
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m14 6-6 6 6 6" />
              </svg>
            </button>
            <button data-part="today" type="button" data-d="0">Today</button>
            <button data-part="next-week" className="cf-ib" type="button" aria-label="Next week" data-d="7">
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m10 6 6 6-6 6" />
              </svg>
            </button>
          </div>
          <span className="cf-item__s" id="bgw" style={{ whiteSpace: "nowrap" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 3.5vw, 16px)" }}>
          <span className="cf-meta" style={{ width: "clamp(60px, 18vw, 90px)" }}>Copy</span>
          <button
            data-part="copy-link-copied"
            className="cf-btn cf-btn--soft cf-copybtn"
            type="button"
            id="cpb"
          >
            <span>
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"
                />
              </svg>Copy link
            </span>
            <span>
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>Copied
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
