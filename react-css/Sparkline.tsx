// @ts-nocheck
"use client";
/* Sparkline from Okkernoot, https://okkernoot.dev/lib/#/c/Sparkline. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Sparkline.css";

export function Sparkline() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var D = [
      ["Bookings", "1.284", "+12%", 0, [30, 34, 31, 38, 36, 41, 39, 44, 43, 47, 46, 52]],
      ["New members", "86", "+4%", 0, [6, 8, 7, 7, 9, 8, 6, 9, 8, 10, 9, 9]],
      ["Cancellations", "9", "+2", 1, [3, 2, 2, 3, 2, 4, 3, 3, 4, 4, 5, 5]],
      ["Occupancy", "78%", "+3%", 0, [70, 71, 69, 73, 72, 74, 75, 74, 76, 77, 76, 78]],
      ["Revenue per member", "$84", "-1%", 1, [86, 87, 85, 86, 84, 85, 85, 84, 83, 85, 84, 84]],
    ];
    var W = 120,
      H = 28;
    function path(v) {
      var mn = Math.min.apply(0, v),
        mx = Math.max.apply(0, v),
        r = mx - mn || 1;
      return v
        .map(function (y, i) {
          return (
            (i ? "L" : "M") +
            ((i / (v.length - 1)) * W).toFixed(1) +
            " " +
            (H - 2 - ((y - mn) / r) * (H - 4)).toFixed(1)
          );
        })
        .join("");
    }
    query("#spr").innerHTML = D.map(function (d) {
      var p = path(d[4]);
      return (
        '<div class="cf-sparkrow"><b>' +
        d[0] +
        '</b><svg viewBox="0 0 ' +
        W +
        " " +
        H +
        '" preserveAspectRatio="none" aria-hidden="true"><path class="a" d="' +
        p +
        "L" +
        W +
        " " +
        H +
        "L0 " +
        H +
        'Z"/><path d="' +
        p +
        '"/></svg><span class="v">' +
        d[1] +
        '</span><span class="d' +
        (d[3] ? " is-down" : "") +
        '">' +
        d[2] +
        "</span></div>"
      );
    }).join("");
  }), []);
  return (
    <div className="okk" data-okk="Sparkline" ref={root}>
      <div
        style={{ padding: "22px 28px", width: "100%", maxWidth: "676px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-meta" style={{ marginBottom: "4px" }}>Last 30 days</div>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <linearGradient id="spf" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--ink-strong)" stopOpacity=".14" />
              <stop offset="1" stopColor="var(--ink-strong)" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        <div className="cf-sparkrows" id="spr" />
      </div>
    </div>
  );
}
