// @ts-nocheck
"use client";
/* BarChart from Okkernoot, https://okkernoot.dev/lib/#/c/BarChart. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./BarChart.css";

export function BarChart() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var el = query("#bars");
    var n = 110;
    for (var i = 0; i < n; i++) {
      var b = document.createElement("i");
      var hi = i >= 78 && i < 88;
      var warm = i >= 40 && i < 52;
      b.className = hi ? "hi" : warm ? "warm" : "";
      b.style.animationDelay = i * 6 + "ms";
      el.appendChild(b);
    }
    [
      [18, "Bronze", "$435.08"],
      [47, "Gold", "$1,841.22"],
      [78, "Platinum", "$4,757.31"],
    ].forEach(function (m) {
      var x = document.createElement("div");
      x.className = "cf-mark";
      x.style.left = (m[0] / n) * 100 + "%";
      x.style.height = "130px";
      x.innerHTML = "<span>" + m[1] + "<b>" + m[2] + "</b></span>";
      el.appendChild(x);
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div style={{ padding: "24px 28px" }}>
        <div
          style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "16px 32px", marginBottom: "28px" }}
        >
          <div>
            <div className="cf-meta">Revenue goal</div>
            <div className="cf-stat__value" style={{ fontSize: "40px" }}>$9,776.80</div>
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <div className="cf-meta">Month</div>
            <div style={{ font: "300 22px/28px var(--font-sans)", color: "var(--ink-strong)" }}>$4,500.32</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="cf-meta">Week</div>
            <div style={{ font: "300 22px/28px var(--font-sans)", color: "var(--ink-strong)" }}>$1,125.70</div>
          </div>
        </div>
        <div id="bars" className="cf-bars" />
      </div>
    </div>
  );
}
