// @ts-nocheck
"use client";
/* Segmented from Okkernoot, https://okkernoot.dev/lib/#/c/Segmented. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Segmented.css";

export function Segmented() {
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
    queryAll(".cf-tabs").forEach(function (t) {
      t.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        t.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b);
        });
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="Segmented" ref={root}>
      <div
        className="cf-col"
        style={{ width: "100%", maxWidth: "380px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-seg" role="group">
          <button data-part="option" aria-pressed="true">Log in</button>
          <button data-part="option" aria-pressed="false">Sign up</button>
        </div>
        <div className="cf-seg" role="group">
          <button data-part="option" aria-pressed="false">List</button>
          <button data-part="option" aria-pressed="true">Cards</button>
          <button data-part="option" aria-pressed="false">Timeline</button>
        </div>
        <div className="cf-tabs" role="group">
          <button data-part="option" aria-pressed="false">Day</button>
          <button data-part="option" aria-pressed="false">Week</button>
          <button data-part="option" aria-pressed="true">Month</button>
        </div>
      </div>
    </div>
  );
}
