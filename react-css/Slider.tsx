// @ts-nocheck
"use client";
/* Slider from Okkernoot, https://okkernoot.dev/lib/#/c/Slider. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Slider.css";

export function Slider() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var s = query("#sl"),
      v = query("#sv");
    s.addEventListener("input", function () {
      s.style.setProperty("--v", s.value);
      v.textContent = s.value;
    });
  }), []);
  return (
    <div className="okk" data-okk="Slider" ref={root}>
      <div
        className="cf-col"
        style={{ width: "100%", maxWidth: "420px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }} className="cf-sub">
          <span style={{ fontSize: "13.5px" }}>Original</span>
          <span style={{ fontSize: "13.5px", color: "var(--ink-strong)" }} id="sv">40%</span>
        </div>
        <input
          data-part="slider"
          className="cf-slider"
          id="sl"
          type="range"
          min="0"
          max="100"
          defaultValue="40"
          style={{ "--v": "40" }}
        />
      </div>
    </div>
  );
}
