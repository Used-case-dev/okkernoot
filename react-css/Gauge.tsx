// @ts-nocheck
"use client";
/* Gauge from Okkernoot, https://okkernoot.dev/lib/#/c/Gauge. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Gauge.css";

export function Gauge() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#ga"),
      s = w.querySelector("svg"),
      n = w.querySelector("strong"),
      t = w.querySelector("span"),
      r = w.querySelector("input"),
      N = 61,
      h = "",
      cur = 0,
      v = 0,
      to = 64,
      on = false;
    for (var i = 0; i < N; i++) {
      var a = Math.PI * (1 + i / (N - 1)),
        l = i % 10 ? 22 : 34;
      h +=
        '<line x1="' +
        (200 + Math.cos(a) * (190 - l)) +
        '" y1="' +
        (200 + Math.sin(a) * (190 - l)) +
        '" x2="' +
        (200 + Math.cos(a) * 190) +
        '" y2="' +
        (200 + Math.sin(a) * 190) +
        '" stroke-width="3.4" stroke="var(--line)"/>';
    }
    s.innerHTML = h;
    var L = s.children;
    function tick() {
      v += (to - cur) * 0.045;
      v *= 0.82;
      cur += v;
      if (Math.abs(to - cur) < 0.05 && Math.abs(v) < 0.05) {
        cur = to;
        v = 0;
        on = false;
      }
      var c = Math.max(0, Math.min(100, cur));
      for (var i = 0; i < N; i++) {
        var d = (i / (N - 1)) * 100;
        L[i].style.stroke = d <= c ? "var(--ink-strong)" : "";
      }
      n.textContent = Math.round(c) + "%";
      if (on) requestAnimationFrame(tick);
    }
    function set() {
      to = +r.value;
      r.style.setProperty("--v", to);
      t.textContent =
        to < 30
          ? "Plenty of room, book anything"
          : to < 70
            ? "Room left on Thursday and Friday"
            : to < 95
              ? "Almost full, only early mornings"
              : "Full. We put you on the list";
      if (!on) {
        on = true;
        requestAnimationFrame(tick);
      }
    }
    r.oninput = set;
    set();
  }), []);
  return (
    <div className="okk" data-okk="Gauge" ref={root}>
      <div className="cf-mid" style={{ minHeight: "480px" }}>
        <div className="cf-dial" id="ga">
          <svg viewBox="0 0 400 210" aria-hidden="true" />
          <strong>0</strong>
          <span />
          <input
            data-part="how-full"
            className="cf-slider"
            type="range"
            min="0"
            max="100"
            defaultValue="64"
            aria-label="How full it is"
          />
        </div>
      </div>
    </div>
  );
}
