// @ts-nocheck
"use client";
/* TextEffects from Okkernoot, https://okkernoot.dev/lib/#/c/TextEffects. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./TextEffects.css";

export function TextEffects() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, repeat }) => {
    var m = query("#fxm").children,
      k = 0;
    repeat(function () {
      m[k].classList.remove("on");
      k = (k + 1) % m.length;
      m[k].classList.add("on");
    }, 2200);
    var t = query("#fxt"),
      S = ["Describe your app in one sentence", "A schedule for my yoga studio"],
      si = 0,
      ci = 0,
      del = false;
    (function type() {
      var s = S[si];
      t.textContent = s.slice(0, ci);
      if (!del && ci < s.length) {
        ci++;
        return setTimeout(type, 55);
      }
      if (!del) {
        del = true;
        return setTimeout(type, 1600);
      }
      if (ci > 0) {
        ci--;
        return setTimeout(type, 25);
      }
      del = false;
      si = (si + 1) % S.length;
      setTimeout(type, 400);
    })();
    var w = query("#fxw");
    w.innerHTML = w.textContent
      .split("")
      .map(function (c, i) {
        return c === " " ? " " : '<span style="animation-delay:' + i * 45 + 'ms">' + c + "</span>";
      })
      .join("");
  }), []);
  return (
    <div className="okk" data-okk="TextEffects" ref={root}>
      <div
        style={{ padding: "16px 28px", width: "100%", maxWidth: "680px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-fxrow">
          <span className="cf-meta">Shine</span>
          <span className="cf-shimmer" style={{ font: "400 15px/22px var(--font-sans)" }}>Checking your schedule</span>
        </div>
        <div className="cf-fxrow">
          <span className="cf-meta">Switching</span>
          <span
            style={{ font: "400 22px/30px var(--font-sans)", letterSpacing: "-0.02em", color: "var(--ink-strong)" }}
          >
            A package for your{" "}<span className="cf-morphtext" id="fxm">
              <span className="on">yoga studio</span>
              <span>online store</span>
              <span>quote tool</span>
              <span>calendar</span>
            </span>
          </span>
        </div>
        <div className="cf-fxrow">
          <span className="cf-meta">Typing</span>
          <span
            className="cf-typed"
            id="fxt"
            style={{ font: "400 15px/22px var(--font-sans)", color: "var(--ink-muted)" }}
          />
        </div>
        <div className="cf-fxrow">
          <span className="cf-meta">Wave</span>
          <span
            className="cf-wavetext"
            id="fxw"
            style={{ font: "400 15px/22px var(--font-sans)", color: "var(--ink-muted)" }}
          >
            Connecting to your calendar
          </span>
        </div>
      </div>
    </div>
  );
}
