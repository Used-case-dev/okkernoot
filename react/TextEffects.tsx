// @ts-nocheck
"use client";
/* TextEffects from Okkernoot, https://okkernoot.dev/lib/#/c/TextEffects. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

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
        <div
          className="cf-fxrow grid grid-cols-[min(150px,30%)_minmax(0,1fr)] items-center gap-4 min-h-16 [.cf-fxrow+&]:shadow-[0_-1px_0_var(--line)]"
        >
          <span
            className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Shine
          </span>
          <span
            className="text-transparent [background:linear-gradient(90deg,var(--ink-faint)_0%,var(--ink-faint)_35%,var(--ink-strong)_50%,var(--ink-faint)_65%,var(--ink-faint)_100%)_0_0_/_300%_100%] animate-[cf-shimmer-text_2.2s_linear_infinite] [&&]:bg-clip-text motion-reduce:animate-none motion-reduce:text-(--ink-muted) motion-reduce:bg-transparent motion-reduce:bg-none"
            style={{ font: "400 16px/24px var(--font-sans)" }}
          >
            Checking your schedule
          </span>
        </div>
        <div
          className="cf-fxrow grid grid-cols-[min(150px,30%)_minmax(0,1fr)] items-center gap-4 min-h-16 shadow-[0_-1px_0_var(--line)]"
        >
          <span
            className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Switching
          </span>
          <span
            style={{ font: "400 24px/32px var(--font-sans)", letterSpacing: "-0.02em", color: "var(--ink-strong)" }}
          >
            A package for your{" "}<span
              className="inline-grid align-bottom [&>span]:[grid-area:1_/_1] [&>span]:transition-[opacity,filter,transform] [&>span]:duration-400 [&>span]:ease-(--ease-out) motion-reduce:[&&>span]:transition-none [&>span:not(.on)]:opacity-0 [&>span:not(.on)]:blur-[6px] [&>span:not(.on)]:transform-[translateY(8px)]"
              id="fxm"
            >
              <span className="on">yoga studio</span>
              <span>online store</span>
              <span>quote tool</span>
              <span>calendar</span>
            </span>
          </span>
        </div>
        <div
          className="cf-fxrow grid grid-cols-[min(150px,30%)_minmax(0,1fr)] items-center gap-4 min-h-16 shadow-[0_-1px_0_var(--line)]"
        >
          <span
            className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Typing
          </span>
          <span
            className="after:inline-block after:w-px after:h-[1em] after:ml-0.5 after:[vertical-align:-2px] after:bg-(--ink-strong) after:animate-[cf-caret_1s_steps(1)_infinite] motion-reduce:after:animate-none"
            id="fxt"
            style={{ font: "400 16px/24px var(--font-sans)", color: "var(--ink-muted)" }}
          />
        </div>
        <div
          className="cf-fxrow grid grid-cols-[min(150px,30%)_minmax(0,1fr)] items-center gap-4 min-h-16 shadow-[0_-1px_0_var(--line)]"
        >
          <span
            className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Wave
          </span>
          <span
            className="[&_span]:inline-block [&_span]:animate-[cf-wavetext_1.6s_var(--ease-in-out)_infinite] motion-reduce:[&&_span]:animate-none"
            id="fxw"
            style={{ font: "400 16px/24px var(--font-sans)", color: "var(--ink-muted)" }}
          >
            Connecting to your calendar
          </span>
        </div>
      </div>
    </div>
  );
}
