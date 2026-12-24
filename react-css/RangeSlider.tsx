// @ts-nocheck
"use client";
/* RangeSlider from Okkernoot, https://okkernoot.dev/lib/#/c/RangeSlider. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./RangeSlider.css";

export function RangeSlider() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var H = [2, 4, 7, 11, 16, 22, 28, 31, 34, 30, 27, 24, 22, 18, 15, 13, 11, 9, 8, 6, 5, 4, 3, 3, 2, 2, 1, 1, 1, 2],
      hist = query("#hist"),
      rg = query("#rg"),
      ins = rg.querySelectorAll("input"),
      fill = rg.querySelector(".cf-range__fill"),
      v = query("#rgv"),
      b = query("#rgb");
    H.forEach(function (h) {
      var i = document.createElement("i");
      i.style.height = (h / 34) * 100 + "%";
      hist.appendChild(i);
    });
    var bars = hist.querySelectorAll("i");
    function draw(e) {
      var a = +ins[0].value,
        z = +ins[1].value;
      if (a > z - 10) {
        if (e && e.target === ins[0]) ins[0].value = a = z - 10;
        else ins[1].value = z = a + 10;
      }
      fill.style.left = a / 3 + "%";
      fill.style.right = 100 - z / 3 + "%";
      var n = 0;
      bars.forEach(function (x, k) {
        var lo = k * 10,
          inn = lo >= a && lo < z;
        x.classList.toggle("in", inn);
        if (inn) n += H[k];
      });
      v.textContent = "$" + a + " to " + (z >= 300 ? "$300 or more" : "$" + z);
      b.textContent = "Show " + n + " stays";
    }
    ins.forEach(function (i) {
      i.addEventListener("input", draw);
    });
    query("#rgx").onclick = function () {
      /* both ends glide back to where they started */
      var a = +ins[0].value,
        z = +ins[1].value,
        t0 = performance.now(),
        ms = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 360;
      requestAnimationFrame(function f(now) {
        var k = ms ? Math.min(1, Math.max(0, now - t0) / ms) : 1,
          e = 1 - Math.pow(1 - k, 3);
        ins[0].value = a * (1 - e);
        ins[1].value = z + (300 - z) * e;
        draw();
        if (k < 1) requestAnimationFrame(f);
      });
    };
    draw();
  }), []);
  return (
    <div className="okk" data-okk="RangeSlider" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "460px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", alignItems: "baseline", marginBottom: "14px" }}>
          <div className="cf-h2" style={{ fontSize: "16px", marginRight: "auto" }}>Price per night</div>
          <span className="cf-item__s" id="rgv" />
        </div>
        <div className="cf-hist" id="hist" />
        <div className="cf-range" id="rg">
          <div className="cf-range__track" />
          <div className="cf-range__fill" />
          <input
            data-part="minimum"
            type="range"
            min="0"
            max="300"
            step="5"
            defaultValue="60"
            aria-label="Minimum"
          />
          <input
            data-part="maximum"
            type="range"
            min="0"
            max="300"
            step="5"
            defaultValue="180"
            aria-label="Maximum"
          />
        </div>
        <div
          style={{ display: "flex", justifyContent: "space-between", marginTop: "6px" }}
          className="cf-meta"
        >
          <span>$0</span>
          <span>$300 or more</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "22px" }}>
          <button
            data-part="clear"
            className="cf-btn cf-btn--text"
            type="button"
            id="rgx"
            style={{ marginRight: "auto" }}
          >
            Clear
          </button>
          <button
            data-part="show"
            className="cf-btn cf-btn--primary"
            type="button"
            id="rgb"
            data-do="toast:Shows the stays"
          />
        </div>
      </div>
    </div>
  );
}
