// @ts-nocheck
"use client";
/* StatusTiles from Okkernoot, https://okkernoot.dev/lib/#/c/StatusTiles. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function StatusTiles() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-gtile").forEach(function (t) {
      t.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var r = t.getBoundingClientRect();
        t.style.setProperty("--mx", e.clientX - r.left + "px");
        t.style.setProperty("--my", e.clientY - r.top + "px");
      });
      t.addEventListener("pointerleave", function () {
        t.style.removeProperty("--mx");
        t.style.removeProperty("--my");
      });
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div
        className="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
        style={{ minHeight: "320px" }}
      >
        <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-3.5 w-[min(760px,100%)]">
          <button
            className="cf-gtile relative flex items-start h-42 m-0 p-4.5 overflow-hidden rounded-[32px] border-0 bg-[#131316] text-[18px]/[23px] text-white text-left font-normal tracking-[-.02em] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] shadow-[inset_0_0_0_1px_rgba(255,255,255,.1),inset_0_1px_1px_rgba(255,255,255,.24)] transition-[translate] duration-300 ease-(--ease-out) [font-feature-settings:normal] before:-m-27.5 before:size-55 before:rounded-full before:absolute before:left-[var(--mx,20%)] before:top-[var(--my,10%)] before:bg-[radial-gradient(closest-side,rgba(255,255,255,.26),transparent)] before:transition-opacity before:duration-300 before:ease-[ease] before:opacity-70 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] hover:[translate:0_-3px] hover:before:opacity-100"
            type="button"
            data-do="toast:Opens 12 active agents"
          >
            <span className="relative flex items-center gap-3.5">
              <i
                className="flex-none grid items-center justify-items-center size-12.5 rounded-full bg-[rgba(255,255,255,.1)] shadow-[inset_0_1px_1px_rgba(255,255,255,.3)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12h3.5l2.500-6.500 4 13 2.500-6.500H20" />
                </svg>
              </i>Active<br />agents
            </span>
            <span className="absolute left-5 right-4.5 bottom-4 flex justify-between items-end">
              <b className="text-[44px]/[44px] font-normal tracking-[-.042em] tabular-nums">12</b>
              <span
                className="grid items-center justify-items-center size-9.5 rounded-full bg-[rgba(255,255,255,.1)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </span>
          </button>
          <button
            className="cf-gtile relative flex items-start h-42 m-0 p-4.5 overflow-hidden rounded-[32px] border-0 bg-[#131316] text-[18px]/[23px] text-white text-left font-normal tracking-[-.02em] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] shadow-[inset_0_0_0_1px_rgba(255,255,255,.1),inset_0_1px_1px_rgba(255,255,255,.24)] transition-[translate] duration-300 ease-(--ease-out) [font-feature-settings:normal] before:-m-27.5 before:size-55 before:rounded-full before:absolute before:left-[var(--mx,20%)] before:top-[var(--my,10%)] before:bg-[radial-gradient(closest-side,rgba(255,255,255,.26),transparent)] before:transition-opacity before:duration-300 before:ease-[ease] before:opacity-70 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] hover:[translate:0_-3px] hover:before:opacity-100"
            type="button"
            data-do="toast:Opens 3 approvals"
          >
            <span className="relative flex items-center gap-3.5">
              <i
                className="flex-none grid items-center justify-items-center size-12.5 rounded-full bg-[rgba(255,255,255,.1)] shadow-[inset_0_1px_1px_rgba(255,255,255,.3)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3.5 5 6v6c0 4.5 3 7.3 7 8.5 4-1.2 7-4 7-8.500V6z" />
                </svg>
              </i>Waiting for<br />approval
            </span>
            <span className="absolute left-5 right-4.5 bottom-4 flex justify-between items-end">
              <b className="text-[44px]/[44px] font-normal tracking-[-.042em] tabular-nums">03</b>
              <span
                className="grid items-center justify-items-center size-9.5 rounded-full bg-[rgba(255,255,255,.1)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </span>
          </button>
          <button
            className="cf-gtile relative flex items-start h-42 m-0 p-4.5 overflow-hidden rounded-[32px] border-0 bg-[#131316] text-[18px]/[23px] text-white text-left font-normal tracking-[-.02em] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] shadow-[inset_0_0_0_1px_rgba(255,255,255,.1),inset_0_1px_1px_rgba(255,255,255,.24)] transition-[translate] duration-300 ease-(--ease-out) [font-feature-settings:normal] before:-m-27.5 before:size-55 before:rounded-full before:absolute before:left-[var(--mx,20%)] before:top-[var(--my,10%)] before:bg-[radial-gradient(closest-side,rgba(255,255,255,.26),transparent)] before:transition-opacity before:duration-300 before:ease-[ease] before:opacity-70 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] hover:[translate:0_-3px] hover:before:opacity-100"
            type="button"
            data-do="toast:Opens 1 failed run"
          >
            <span className="relative flex items-center gap-3.5">
              <i
                className="flex-none grid items-center justify-items-center size-12.5 rounded-full bg-[rgba(255,255,255,.1)] shadow-[inset_0_1px_1px_rgba(255,255,255,.3)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 21V4M6 5h11l-2 3.5 2 3.500H6" />
                </svg>
              </i>Failed<br />today
            </span>
            <span className="absolute left-5 right-4.5 bottom-4 flex justify-between items-end">
              <b className="text-[44px]/[44px] font-normal tracking-[-.042em] tabular-nums">01</b>
              <span
                className="grid items-center justify-items-center size-9.5 rounded-full bg-[rgba(255,255,255,.1)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
