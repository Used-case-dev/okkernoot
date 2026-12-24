// @ts-nocheck
"use client";
/* Slider from Okkernoot, https://okkernoot.dev/lib/#/c/Slider. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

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
        className="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
        style={{ width: "100%", maxWidth: "420px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          style={{ display: "flex", justifyContent: "space-between" }}
          className="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        >
          <span style={{ fontSize: "13.5px" }}>Original</span>
          <span style={{ fontSize: "13.5px", color: "var(--ink-strong)" }} id="sv">40%</span>
        </div>
        <input
          data-part="slider"
          className="block w-full h-8 m-0 bg-transparent bg-none appearance-none cursor-grab outline-none touch-pan-y [&::-webkit-slider-runnable-track]:rounded-[3px] [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:[background:linear-gradient(var(--ink-strong),var(--ink-strong))_0_0_/_calc(16px_+_(100%_-_32px)_*_var(--v,50)_/_100)_100%_no-repeat,color-mix(in_srgb,var(--ink-strong)_11%,transparent)] [&::-moz-range-track]:rounded-[3px] [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:[background:linear-gradient(var(--ink-strong),var(--ink-strong))_0_0_/_calc(16px_+_(100%_-_32px)_*_var(--v,50)_/_100)_100%_no-repeat,color-mix(in_srgb,var(--ink-strong)_11%,transparent)] [&::-webkit-slider-thumb]:rounded-[11px] [&::-webkit-slider-thumb]:[-webkit-appearance:none] [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:h-5.5 [&::-webkit-slider-thumb]:-mt-2 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.1),0_1px_2px_rgba(10,10,11,.1),0_4px_12px_rgba(10,10,11,.16)] [&::-webkit-slider-thumb]:[transition:transform_.35s_var(--ease-spring),box-shadow_.2s] [&::-moz-range-thumb]:rounded-[11px] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:w-8 [&::-moz-range-thumb]:h-5.5 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.1),0_1px_2px_rgba(10,10,11,.1),0_4px_12px_rgba(10,10,11,.16)] [&::-moz-range-thumb]:[transition:transform_.35s_var(--ease-spring),box-shadow_.2s] active:cursor-grabbing disabled:opacity-40 disabled:cursor-default [&:active::-webkit-slider-thumb]:transform-[scale(1.16)] [&:active::-webkit-slider-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.08),0_6px_18px_rgba(10,10,11,.2)] [&:active::-moz-range-thumb]:transform-[scale(1.16)] [&:active::-moz-range-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.08),0_6px_18px_rgba(10,10,11,.2)] [&:focus-visible::-webkit-slider-thumb]:shadow-[0_0_0_1px_var(--ink-strong),0_4px_12px_rgba(10,10,11,.16)] [&:focus-visible::-moz-range-thumb]:shadow-[0_0_0_1px_var(--ink-strong),0_4px_12px_rgba(10,10,11,.16)]"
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
