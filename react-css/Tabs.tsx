// @ts-nocheck
"use client";
/* Tabs from Okkernoot, https://okkernoot.dev/lib/#/c/Tabs. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Tabs.css";

export function Tabs() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-tabline").forEach(function (t) {
      var bar = t.querySelector(".cf-tabline__bar"),
        last = null;
      function place(anim) {
        var on = t.querySelector('[aria-selected="true"]');
        if (!on) return;
        var L = on.offsetLeft,
          R = t.clientWidth - on.offsetLeft - on.offsetWidth;
        if (anim && last !== null && L !== last) {
          var lead = "220ms var(--ease-out)",
            trail = "420ms var(--ease-out) 60ms";
          bar.style.transition =
            L > last ? "--pil-r " + lead + ", --pil-l " + trail : "--pil-l " + lead + ", --pil-r " + trail;
        } else {
          bar.style.transition = "none";
        }
        bar.style.setProperty("--pil-l", L + "px");
        bar.style.setProperty("--pil-r", R + "px");
        last = L;
      }
      t.addEventListener("click", function (e) {
        var b = e.target.closest("[role=tab]");
        if (!b) return;
        t.querySelectorAll("[role=tab]").forEach(function (x) {
          x.setAttribute("aria-selected", x === b);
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
        }).observe(t);
      } catch (e) {}
    });
  }), []);
  return (
    <div className="okk" data-okk="Tabs" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "312px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-tabline" role="tablist">
          <span className="cf-tabline__bar cf-tabline__bar--k" />
          <button data-part="tab" role="tab" aria-selected="true">Overview</button>
          <button data-part="tab" role="tab" aria-selected="false">Activity</button>
          <button data-part="tab" role="tab" aria-selected="false">Files</button>
          <button data-part="tab" role="tab" aria-selected="false">Settings</button>
        </div>
      </div>
    </div>
  );
}
