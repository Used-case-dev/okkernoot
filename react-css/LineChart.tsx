// @ts-nocheck
"use client";
/* LineChart from Okkernoot, https://okkernoot.dev/lib/#/c/LineChart. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./LineChart.css";

export function LineChart() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var s = query("#ln"),
      box = s.parentNode,
      W = 600,
      H = 170,
      mx,
      d,
      U = "";
    var D = {
      Week: ["312", [38, 44, 41, 52, 47, 36, 54], "per day"],
      Month: ["1,204", [12, 14, 13, 18, 17, 22, 21, 26, 24, 31, 29, 35, 33, 40, 38, 46, 44, 52, 57, 55, 63], "per day"],
      Year: ["9.860", [420, 468, 512, 590, 640, 712, 770, 812, 905, 1012, 1108, 1204], "per month"],
    };
    function x(i) {
      return (i / (d.length - 1)) * W;
    }
    function y(v) {
      return H - (v / mx) * H;
    }
    function draw(k) {
      d = D[k][1];
      U = D[k][2];
      mx = Math.max.apply(null, d) * 1.12;
      query("#lnv").textContent = D[k][0];
      var p = d
        .map(function (v, i) {
          return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1);
        })
        .join(" ");
      s.innerHTML =
        '<defs><linearGradient id="lf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--grad-sky)" stop-opacity=".9"/><stop offset="1" stop-color="var(--grad-sky)" stop-opacity="0"/></linearGradient></defs><path d="' +
        p +
        " L" +
        W +
        " " +
        H +
        " L0 " +
        H +
        ' Z" fill="url(#lf)"/><path class="path" d="' +
        p +
        '"/>';
    }
    var xl = box.querySelector(".cf-line__x"),
      tip = box.querySelector(".cf-line__tip");
    box.addEventListener("mousemove", function (e) {
      var r = box.getBoundingClientRect(),
        f = (e.clientX - r.left) / r.width,
        i = Math.max(0, Math.min(d.length - 1, Math.round(f * (d.length - 1)))),
        px = (i / (d.length - 1)) * r.width;
      xl.style.left = px + "px";
      tip.style.left = px + "px";
      tip.style.top = (y(d[i]) / H) * r.height + "px";
      tip.textContent = d[i].toLocaleString("en-US") + " " + U;
    });
    box.parentNode.querySelector(".cf-tabs").addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      this.querySelectorAll("button").forEach(function (z) {
        z.setAttribute("aria-pressed", z === b);
      });
      ContentFirst.smooth(function () {
        draw(b.textContent);
      });
    });
    draw("Month");
  }), []);
  return (
    <div className="okk" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "660px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", marginBottom: "18px" }}>
          <div>
            <div className="cf-meta">Sign-ups</div>
            <div className="cf-stat__value" id="lnv" />
          </div>
          <div className="cf-tabs" style={{ marginLeft: "auto" }}>
            <button type="button" aria-pressed="false">Week</button>
            <button type="button" aria-pressed="true">Month</button>
            <button type="button" aria-pressed="false">Year</button>
          </div>
        </div>
        <div className="cf-line">
          <svg id="ln" viewBox="0 0 600 170" preserveAspectRatio="none" />
          <div className="cf-line__x" />
          <div className="cf-line__tip" />
        </div>
      </div>
    </div>
  );
}
