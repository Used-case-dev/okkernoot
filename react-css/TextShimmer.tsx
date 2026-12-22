// @ts-nocheck
"use client";
/* TextShimmer from Okkernoot, https://okkernoot.dev/lib/#/c/TextShimmer. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./TextShimmer.css";

export function TextShimmer() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#tx"),
      h = w.querySelector("h2"),
      x = -30,
      to = null,
      t0 = performance.now(),
      on = 0;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    w.addEventListener("pointermove", function (e) {
      var r = h.getBoundingClientRect();
      to = ((e.clientX - r.left) / r.width) * 100;
    });
    w.addEventListener("pointerleave", function () {
      to = null;
      t0 = performance.now() - ((x + 30) / 160) * 4200;
    });
    function go(t) {
      if (!on) return;
      if (to === null) {
        var p = ((t - t0) % 5400) / 4200;
        x = -30 + Math.min(p, 1) * 160;
      } else x += (to - x) * 0.12;
      w.style.setProperty("--x", x.toFixed(2) + "%");
      requestAnimationFrame(go);
    }
    new IntersectionObserver(function (e) {
      var v = e[0].isIntersecting;
      if (v && !on) {
        on = 1;
        requestAnimationFrame(go);
      } else if (!v) on = 0;
    }).observe(w);
  }), []);
  return (
    <div className="okk" ref={root}>
      <div className="cf-txs" id="tx">
        <h2 data-t="Out of the dark">Out of the dark</h2>
        <button type="button" data-do="busy:You are on the list"><span>Tell me when it opens</span></button>
      </div>
    </div>
  );
}
