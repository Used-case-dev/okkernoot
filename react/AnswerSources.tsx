// @ts-nocheck
"use client";
/* AnswerSources from Okkernoot, https://okkernoot.dev/lib/#/c/AnswerSources. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function AnswerSources() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#ax");
    function on(n) {
      [].forEach.call(w.querySelectorAll("[data-n],[data-s]"), function (e) {
        e.classList.toggle("on", (e.dataset.n || e.dataset.s) === n);
      });
    }
    w.addEventListener("pointerover", function (e) {
      var t = e.target.closest("[data-n],[data-s]");
      on(t ? t.dataset.n || t.dataset.s : "");
    });
    w.addEventListener("pointerleave", function () {
      on("");
    });
    w.addEventListener("focusin", function (e) {
      var t = e.target.closest("[data-n]");
      if (t) on(t.dataset.n);
    });
    w.addEventListener("click", function (e) {
      var t = e.target.closest("[data-n]");
      if (!t) return;
      e.preventDefault();
      on(t.dataset.n);
      if (t.tagName === "A") ContentFirst.toast("The source opens at that sentence");
    });
  }), []);
  return (
    <div className="okk" data-okk="AnswerSources" ref={root}>
      <div
        className="w-full max-w-160 my-0 mx-auto font-normal tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal] text-[length:clamp(20px,2.3vw,20px)]/[1.62] max-[760px]:py-0 max-[760px]:px-4 [&_p_button.on]:bg-(--action) [&_p_button.on]:text-(--on-action) [&_p_span.on]:[background-size:100%_100%]"
        id="ax"
      >
        <h2 className="mx-0 mt-0 mb-3 font-normal tracking-[-.04em] text-[length:clamp(24px,4vw,40px)]/[1.12]">
          Can we put a table on the sidewalk?
        </h2>
        <p className="mx-0 mt-0 mb-5">
          <span
            className="rounded-[4px] [background:linear-gradient(var(--surface-hover),var(--surface-hover))_0_0_/_0_100%_no-repeat] transition-[background-size] duration-450 ease-(--ease-out) [box-decoration-break:clone]"
            data-s="1"
          >
            Yes, if at least 1.5 meters stay free for people who walk past.
          </span><button
            className="inline-grid items-center justify-items-center min-w-5.5 h-5.5 my-0 mx-0.5 py-0 px-1 rounded-[8px] border-0 bg-(--surface-chip) text-[12px]/none font-medium tracking-normal text-(--ink-strong) [vertical-align:3px] cursor-pointer [transition:background-color_.2s,color_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--action) hover:text-(--on-action)"
            data-part="source"
            type="button"
            data-n="1"
            aria-label="Source 1"
          >
            1
          </button>{" "}You need a permit for it.{" "}<span
            className="rounded-[4px] [background:linear-gradient(var(--surface-hover),var(--surface-hover))_0_0_/_0_100%_no-repeat] transition-[background-size] duration-450 ease-(--ease-out) [box-decoration-break:clone]"
            data-s="2"
          >
            That takes about eight weeks and costs $96 a year for one table.
          </span><button
            className="inline-grid items-center justify-items-center min-w-5.5 h-5.5 my-0 mx-0.5 py-0 px-1 rounded-[8px] border-0 bg-(--surface-chip) text-[12px]/none font-medium tracking-normal text-(--ink-strong) [vertical-align:3px] cursor-pointer [transition:background-color_.2s,color_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--action) hover:text-(--on-action)"
            data-part="source"
            type="button"
            data-n="2"
            aria-label="Source 2"
          >
            2
          </button>{" "}
          <span
            className="rounded-[4px] [background:linear-gradient(var(--surface-hover),var(--surface-hover))_0_0_/_0_100%_no-repeat] transition-[background-size] duration-450 ease-(--ease-out) [box-decoration-break:clone]"
            data-s="3"
          >
            Between November and March you have to take it inside at night.
          </span><button
            className="inline-grid items-center justify-items-center min-w-5.5 h-5.5 my-0 mx-0.5 py-0 px-1 rounded-[8px] border-0 bg-(--surface-chip) text-[12px]/none font-medium tracking-normal text-(--ink-strong) [vertical-align:3px] cursor-pointer [transition:background-color_.2s,color_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--action) hover:text-(--on-action)"
            data-part="source"
            type="button"
            data-n="3"
            aria-label="Source 3"
          >
            3
          </button>
        </p>
        <div
          className="grid grid-cols-3 gap-2 max-[600px]:grid-cols-[minmax(0,1fr)] [&_a.on]:bg-(--surface-chip) [&_a.on]:[translate:0_-3px]"
        >
          <a
            className="grid gap-1 py-3 px-4 rounded-[24px] bg-(--surface-sunk) text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) no-underline [transition:background-color_.2s,translate_.4s_var(--spring)] hover:bg-(--surface-chip) hover:[translate:0_-3px]"
            data-part="source"
            href="#ax"
            data-n="1"
          >
            <b className="text-[16px]/[20px] font-medium text-(--ink-strong)">Sidewalks and terraces</b>City rules, article 4<br />Changed in May
          </a>
          <a
            className="grid gap-1 py-3 px-4 rounded-[24px] bg-(--surface-sunk) text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) no-underline [transition:background-color_.2s,translate_.4s_var(--spring)] hover:bg-(--surface-chip) hover:[translate:0_-3px]"
            data-part="source"
            href="#ax"
            data-n="2"
          >
            <b className="text-[16px]/[20px] font-medium text-(--ink-strong)">Apply for a terrace</b>City counter<br />Read today
          </a>
          <a
            className="grid gap-1 py-3 px-4 rounded-[24px] bg-(--surface-sunk) text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) no-underline [transition:background-color_.2s,translate_.4s_var(--spring)] hover:bg-(--surface-chip) hover:[translate:0_-3px]"
            data-part="source"
            href="#ax"
            data-n="3"
          >
            <b className="text-[16px]/[20px] font-medium text-(--ink-strong)">Winter rules</b>Letter to shops<br />October 2026
          </a>
        </div>
      </div>
    </div>
  );
}
