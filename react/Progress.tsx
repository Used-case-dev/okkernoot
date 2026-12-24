// @ts-nocheck
"use client";
/* Progress from Okkernoot, https://okkernoot.dev/lib/#/c/Progress. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Progress() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, repeat }) => {
    var rows = query("#pgu").querySelectorAll(".cf-upfile"),
      k = 1,
      p = 38;
    var iv = repeat(function () {
      var r = rows[k];
      if (!r) {
        clearInterval(iv);
        return;
      }
      var s = r.querySelector("small"),
        i = r.querySelector("i");
      p = Math.min(100, p + 7);
      i.style.width = p + "%";
      s.textContent = p + "%";
      if (p >= 100) {
        s.textContent = "Ready";
        r.querySelector(".cf-pbar-track").remove();
        k++;
        p = 0;
      }
    }, 420);
  }), []);
  return (
    <div className="okk" data-okk="Progress" ref={root}>
      <div
        style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "26px", width: "100%", maxWidth: "560px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="flex flex-col gap-2">
          <div
            className="flex items-baseline justify-between gap-3 text-[13.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
          >
            Storage<span className="text-(--ink-muted) tabular-nums">7 of 10 GB</span>
          </div>
          <div
            className="cf-pbar-track flex gap-0.5 h-1.5 overflow-hidden rounded-[3px] bg-(--surface-chip) [&_i]:rounded-[3px] [&_i]:block [&_i]:h-full [&_i]:bg-(--ink-strong) [&_i]:transition-[width] [&_i]:duration-600 [&_i]:ease-(--ease-out)"
          >
            <i style={{ width: "41%" }} />
            <i className="[&&]:bg-(--ink-muted)" style={{ width: "23%" }} />
            <i className="[&&]:bg-(--ink-faint)" style={{ width: "6%" }} />
          </div>
          <div
            className="flex flex-wrap gap-y-1 gap-x-4 text-[12.5px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <span
              className="inline-flex items-center gap-1.5 before:size-2 before:rounded-[2px] before:bg-(--c)"
              style={{ "--c": "var(--ink-strong)" }}
            >
              Photos 4.1 GB
            </span>
            <span
              className="inline-flex items-center gap-1.5 before:size-2 before:rounded-[2px] before:bg-(--c)"
              style={{ "--c": "var(--ink-muted)" }}
            >
              Video 2.3 GB
            </span>
            <span
              className="inline-flex items-center gap-1.5 before:size-2 before:rounded-[2px] before:bg-(--c)"
              style={{ "--c": "var(--ink-faint)" }}
            >
              Other 0.6 GB
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div
            className="flex items-baseline justify-between gap-3 text-[13.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
          >
            AI credit this month<span className="text-(--ink-muted) tabular-nums">8,420 of 10,000</span>
          </div>
          <div
            className="cf-pbar-track flex gap-0.5 h-1.5 overflow-hidden rounded-[3px] bg-(--surface-chip) [&_i]:rounded-[3px] [&_i]:block [&_i]:h-full [&_i]:transition-[width] [&_i]:duration-600 [&_i]:ease-(--ease-out) [&_i]:bg-(--chart-mark)"
          >
            <i style={{ width: "84.2%" }} />
          </div>
          <div
            className="flex flex-wrap gap-y-1 gap-x-4 text-[12.5px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Full again on January 1. After that a new question waits until next month.
          </div>
        </div>
        <div>
          <div
            className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ marginBottom: "4px" }}
          >
            Uploading
          </div>
          <div className="[&[hidden]]:hidden" id="pgu">
            <div
              className="cf-upfile flex items-center gap-3 min-h-13 [&_b_small]:text-[12.5px] [&_b_small]:text-(--ink-faint) [&_b_small]:tabular-nums"
            >
              <svg
                className="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                <path d="M14 3v5h5" />
              </svg>
              <div className="flex-1 min-w-0">
                <b
                  className="flex justify-between text-[13.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
                >
                  spring-brief.pdf<small>Ready</small>
                </b>
              </div>
            </div>
            <div
              className="cf-upfile flex items-center gap-3 min-h-13 shadow-[0_-1px_0_var(--line)] [&_b_small]:text-[12.5px] [&_b_small]:text-(--ink-faint) [&_b_small]:tabular-nums"
            >
              <svg
                className="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="5" width="16" height="14" rx="2.5" />
                <circle cx="9" cy="10" r="1.5" />
                <path d="m20 16-4.5-4.5L7 19" />
              </svg>
              <div className="flex-1 min-w-0">
                <b
                  className="flex justify-between text-[13.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
                >
                  morning-room.jpg<small data-p="">38%</small>
                </b>
                <div
                  className="cf-pbar-track flex gap-0.5 h-[3px] mt-1.5 overflow-hidden rounded-[3px] bg-(--surface-chip) [&_i]:rounded-[3px] [&_i]:block [&_i]:h-full [&_i]:bg-(--ink-strong) [&_i]:transition-[width] [&_i]:duration-600 [&_i]:ease-(--ease-out)"
                >
                  <i style={{ width: "38%" }} />
                </div>
              </div>
            </div>
            <div
              className="cf-upfile flex items-center gap-3 min-h-13 shadow-[0_-1px_0_var(--line)] [&_b_small]:text-[12.5px] [&_b_small]:text-(--ink-faint) [&_b_small]:tabular-nums"
            >
              <svg
                className="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="6" width="13" height="12" rx="2.5" />
                <path d="m16 10 5-3v10l-5-3" />
              </svg>
              <div className="flex-1 min-w-0">
                <b
                  className="flex justify-between text-[13.5px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
                >
                  vinyasa-class.mp4<small>Waiting</small>
                </b>
                <div
                  className="cf-pbar-track flex gap-0.5 h-[3px] mt-1.5 overflow-hidden rounded-[3px] bg-(--surface-chip) [&_i]:rounded-[3px] [&_i]:block [&_i]:h-full [&_i]:bg-(--ink-strong) [&_i]:transition-[width] [&_i]:duration-600 [&_i]:ease-(--ease-out)"
                >
                  <i style={{ width: "0" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
