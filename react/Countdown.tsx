// @ts-nocheck
"use client";
/* Countdown from Okkernoot, https://okkernoot.dev/lib/#/c/Countdown. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Countdown() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, repeat }) => {
    var T = new Date("2027-01-09T10:00:00+01:00").getTime(),
      bs = query("#cd").querySelectorAll("b"),
      prev = [];
    function tick() {
      var s = Math.max(0, Math.floor((T - Date.now()) / 1000)),
        v = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60].map(
          function (x) {
            return String(x).padStart(2, "0");
          },
        );
      v.forEach(function (x, i) {
        if (prev[i] === x) return;
        bs[i].innerHTML = '<span class="' + (prev.length ? "is-in" : "") + '">' + x + "</span>";
      });
      prev = v;
    }
    tick();
    repeat(tick, 1000);
  }), []);
  return (
    <div className="okk" data-okk="Countdown" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "451px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          style={{ marginBottom: "14px" }}
        >
          The class in the Vondelpark starts in
        </div>
        <div
          className="flex items-start gap-4.5 max-[480px]:gap-1.5 [&_b]:overflow-hidden [&_b]:text-[52px]/[56px] [&_b]:block [&_b]:relative [&_b]:h-14 [&_b]:font-light [&_b]:tracking-[-.04em] [&_b]:text-(--ink-strong) [&_b]:tabular-nums [&_b]:[font-feature-settings:normal] max-[480px]:[&&_b]:text-[36px]/[42px] max-[480px]:[&&_b]:h-10.5 [&_b_span]:block [&_b_span.is-in]:animate-[cf-cd-in_420ms_var(--ease-out)_backwards]"
          id="cd"
        >
          <div className="flex flex-col items-center gap-1 min-w-16 max-[480px]:min-w-0">
            <b><span>00</span></b>
            <small
              className="text-[12.5px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              days
            </small>
          </div>
          <i
            className="text-[40px]/[56px] font-light text-(--ink-faint) not-italic [font-feature-settings:normal] max-[480px]:text-[26px]/[42px]"
          >
            :
          </i>
          <div className="flex flex-col items-center gap-1 min-w-16 max-[480px]:min-w-0">
            <b><span>00</span></b>
            <small
              className="text-[12.5px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              hours
            </small>
          </div>
          <i
            className="text-[40px]/[56px] font-light text-(--ink-faint) not-italic [font-feature-settings:normal] max-[480px]:text-[26px]/[42px]"
          >
            :
          </i>
          <div className="flex flex-col items-center gap-1 min-w-16 max-[480px]:min-w-0">
            <b><span>00</span></b>
            <small
              className="text-[12.5px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              minutes
            </small>
          </div>
          <i
            className="text-[40px]/[56px] font-light text-(--ink-faint) not-italic [font-feature-settings:normal] max-[480px]:text-[26px]/[42px]"
          >
            :
          </i>
          <div className="flex flex-col items-center gap-1 min-w-16 max-[480px]:min-w-0">
            <b><span>00</span></b>
            <small
              className="text-[12.5px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              seconds
            </small>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "22px" }}>
          <span className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]">
            Saturday January 9, 10:00 Amsterdam
          </span>
          <button
            data-part="add-to-calendar"
            className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-do="busy:In your calendar"
          >
            Add to calendar
          </button>
        </div>
      </div>
    </div>
  );
}
