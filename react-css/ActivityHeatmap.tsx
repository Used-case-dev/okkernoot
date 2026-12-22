// @ts-nocheck
"use client";
/* ActivityHeatmap from Okkernoot, https://okkernoot.dev/lib/#/c/ActivityHeatmap. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ActivityHeatmap.css";

export function ActivityHeatmap() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var el = query("#hm"),
      mm = query("#hmm"),
      tip = query("#hmtip"),
      wrap = query("#hmw"),
      end = new Date(2026, 11, 21),
      start = new Date(end);
    start.setDate(start.getDate() - 363 - ((end.getDay() + 6) % 7));
    var MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      DN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      seed = 7,
      tot = 0,
      h = "",
      months = "",
      lastM = -1,
      col = 0,
      lastC = -9;
    function rnd() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (var d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      var wd = (d.getDay() + 6) % 7;
      if (wd === 0) {
        if (d.getMonth() !== lastM && col >= lastC + 3) {
          lastC = col;
          months += '<span style="grid-column:' + (col + 1) + '">' + MN[d.getMonth()] + "</span>";
          lastM = d.getMonth();
        }
        col++;
      }
      var base = wd < 5 ? 3.2 : 1.4,
        sum = d.getMonth() > 5 && d.getMonth() < 8 ? 0.5 : 1,
        n = Math.max(0, Math.round(rnd() * base * 2.2 * sum)),
        l = n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 6 ? 3 : 4;
      tot += n;
      h +=
        '<i data-l="' +
        l +
        '" data-n="' +
        n +
        '" data-d="' +
        DN[d.getDay()] +
        " " +
        d.getDate() +
        " " +
        MN[d.getMonth()] +
        '"></i>';
    }
    el.innerHTML = h;
    mm.innerHTML = months;
    query("#hmt").textContent = tot.toLocaleString("en-US");
    el.addEventListener("mouseover", function (e) {
      var i = e.target.closest("i");
      if (!i) return;
      var r = i.getBoundingClientRect(),
        p = el.closest(".cf-chart").getBoundingClientRect();
      tip.innerHTML = "<b>" + i.dataset.n + (i.dataset.n === "1" ? " booking" : " bookings") + "</b> at " + i.dataset.d;
      tip.style.left = r.left - p.left + r.width / 2 + "px";
      tip.style.top = r.top - p.top + "px";
      tip.classList.add("on");
    });
    el.addEventListener("mouseleave", function () {
      tip.classList.remove("on");
    });
    wrap.scrollLeft = wrap.scrollWidth;
  }), []);
  return (
    <div className="okk" ref={root}>
      <div style={{ padding: "24px 28px" }}>
        <div className="cf-chart-head">
          <div>
            <div className="cf-meta">Bookings in the past year</div>
            <div className="cf-stat__value" style={{ fontSize: "34px", lineHeight: "40px" }} id="hmt" />
          </div>
        </div>
        <div className="cf-chart">
          <div className="cf-actwrap" id="hmw">
            <div className="cf-actmonths" id="hmm" />
            <div className="cf-actheat" id="hm" />
          </div>
          <div className="cf-ctip" id="hmtip" />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "10px" }}>
          <div className="cf-actlegend">
            Less<i style={{ background: "var(--surface-chip)" }} /><i style={{ background: "color-mix(in srgb, var(--ink-strong) 18%, var(--surface-chip))" }} /><i style={{ background: "color-mix(in srgb, var(--ink-strong) 40%, var(--surface-chip))" }} /><i style={{ background: "color-mix(in srgb, var(--ink-strong) 65%, var(--surface-chip))" }} /><i style={{ background: "var(--ink-strong)" }} />More
          </div>
        </div>
      </div>
    </div>
  );
}
