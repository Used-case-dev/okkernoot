// @ts-nocheck
"use client";
/* BarChart from Okkernoot, https://okkernoot.dev/lib/#/c/BarChart. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function BarChart() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, showAs }) => {
    var el = query("#bars");
    var n = 110;
    for (var i = 0; i < n; i++) {
      var b = document.createElement("i");
      var hi = i >= 78 && i < 88;
      var warm = i >= 40 && i < 52;
      showAs(b, hi ? "hi" : warm ? "warm" : "", "hi warm");
      b.style.animationDelay = i * 6 + "ms";
      el.appendChild(b);
    }
    [
      [18, "Bronze", "$435.08"],
      [47, "Gold", "$1,841.22"],
      [78, "Platinum", "$4,757.31"],
    ].forEach(function (m) {
      var x = document.createElement("div");
      x.className = "cf-mark [.cf-bars_&]:absolute [.cf-bars_&]:bottom-0 [.cf-bars_&]:w-px [.cf-bars_&]:bg-(--ink-strong) [.cf-bars_&_span]:text-[12px]/[16px] [.cf-bars_&_span]:absolute [.cf-bars_&_span]:left-1.5 [.cf-bars_&_span]:-top-0.5 [.cf-bars_&_span]:whitespace-nowrap [.cf-bars_&_span]:font-normal [.cf-bars_&_span]:text-(--ink-muted) [.cf-bars_&_span]:[font-feature-settings:normal] [.cf-bars_&_b]:text-[15px]/[20px] [.cf-bars_&_b]:block [.cf-bars_&_b]:font-normal [.cf-bars_&_b]:text-(--ink-strong) [.cf-bars_&_b]:[font-feature-settings:normal]";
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
            <div
              className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Revenue goal
            </div>
            <div
              className="text-[44px]/[48px] font-light tracking-[-.035em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
              style={{ fontSize: "40px" }}
            >
              $9,776.80
            </div>
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <div
              className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Month
            </div>
            <div style={{ font: "300 22px/28px var(--font-sans)", color: "var(--ink-strong)" }}>$4,500.32</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div
              className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Week
            </div>
            <div style={{ font: "300 22px/28px var(--font-sans)", color: "var(--ink-strong)" }}>$1,125.70</div>
          </div>
        </div>
        <div
          id="bars"
          className="cf-bars relative flex items-end justify-between h-37.5 [&_i]:flex-none [&_i]:w-0.5 [&_i]:h-11 [&_i]:bg-(--ink-faint) [&_i]:opacity-50 [&_i]:origin-[bottom] [&_i]:animate-[cf-grow_var(--dur-slow)_var(--ease-out)_backwards] [&_i.hi]:bg-(--ink-strong) [&_i.hi]:opacity-100 [&_i.warm]:bg-(--chart-amber) [&_i.warm]:opacity-90"
        />
      </div>
    </div>
  );
}
