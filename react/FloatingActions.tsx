// @ts-nocheck
"use client";
/* FloatingActions from Okkernoot, https://okkernoot.dev/lib/#/c/FloatingActions. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function FloatingActions() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var f = query("#fab"),
      b = f.querySelector(".cf-fab-main");
    function set(o) {
      f.classList.toggle("is-open", o);
      b.setAttribute("aria-expanded", o);
    }
    b.onclick = function () {
      set(!f.classList.contains("is-open"));
    };
    f.querySelectorAll(".cf-fab-acts button").forEach(function (x) {
      x.onclick = function () {
        set(false);
      };
    });
    onPage(document, "keydown", function (e) {
      if (e.key === "Escape") set(false);
    });
  }), []);
  return (
    <div className="okk" data-okk="FloatingActions" ref={root}>
      <div style={{ padding: "20px" }}>
        <div
          style={{ position: "relative", height: "380px", borderRadius: "var(--radius-xl)", background: "var(--surface-sunk)", overflow: "hidden" }}
        >
          <div style={{ padding: "22px 24px" }}>
            <div
              className="m-0 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
              style={{ marginBottom: "10px" }}
            >
              Today
            </div>
            <div className="[&[hidden]]:hidden" style={{ maxWidth: "420px" }}>
              <div className="flex items-center gap-(--space-3) min-h-14 py-2 px-0 [&[hidden]]:hidden">
                <div className="flex-1 min-w-0">
                  <div
                    className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                  >
                    Vinyasa flow
                  </div>
                  <div
                    className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                  >
                    07:30, 11 of 14 places
                  </div>
                </div>
              </div>
              <div
                className="flex items-center gap-(--space-3) min-h-14 py-2 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
              >
                <div className="flex-1 min-w-0">
                  <div
                    className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                  >
                    Invoice Smith Bakery
                  </div>
                  <div
                    className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                  >
                    Reminder at 10:00
                  </div>
                </div>
              </div>
              <div
                className="flex items-center gap-(--space-3) min-h-14 py-2 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
              >
                <div className="flex-1 min-w-0">
                  <div
                    className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                  >
                    Yin yoga
                  </div>
                  <div
                    className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                  >
                    19:00, full
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="cf-fab is-open absolute right-6 bottom-6 flex flex-col items-end gap-2" id="fab">
            <div className="cf-fab-acts flex flex-col items-end gap-2">
              <button
                className="inline-flex items-center gap-2 h-9 py-0 pr-4 pl-3 rounded-(--radius-pill) border-0 bg-(--surface-raised) text-[14px]/[20px] font-medium text-(--ink-strong) shadow-(--shadow-pop) cursor-pointer opacity-0 transform-[translateY(10px)_scale(.96)] pointer-events-none [transition:opacity_220ms_var(--ease-out),transform_320ms_var(--ease-out),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 [.cf-fab.is-open_&]:opacity-100 [.cf-fab.is-open_&]:transform-none [.cf-fab.is-open_&]:pointer-events-auto [.cf-fab.is-open_&:nth-last-child(2)]:[transition-delay:40ms] [.cf-fab.is-open_&:nth-last-child(3)]:[transition-delay:80ms] [.cf-fab.is-open_&:nth-last-child(4)]:[transition-delay:120ms]"
                data-part="upload-photo"
                type="button"
              >
                <svg
                  className="text-(--ink-muted)"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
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
                </svg>Upload photo
              </button>
              <button
                className="inline-flex items-center gap-2 h-9 py-0 pr-4 pl-3 rounded-(--radius-pill) border-0 bg-(--surface-raised) text-[14px]/[20px] font-medium text-(--ink-strong) shadow-(--shadow-pop) cursor-pointer opacity-0 transform-[translateY(10px)_scale(.96)] pointer-events-none [transition:opacity_220ms_var(--ease-out),transform_320ms_var(--ease-out),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 [.cf-fab.is-open_&]:opacity-100 [.cf-fab.is-open_&]:transform-none [.cf-fab.is-open_&]:pointer-events-auto [.cf-fab.is-open_&:nth-last-child(2)]:[transition-delay:40ms] [.cf-fab.is-open_&:nth-last-child(3)]:[transition-delay:80ms] [.cf-fab.is-open_&:nth-last-child(4)]:[transition-delay:120ms]"
                data-part="plan-class"
                type="button"
              >
                <svg
                  className="text-(--ink-muted)"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="5" width="16" height="15" rx="2.5" />
                  <path d="M8 3v4M16 3v4M4 10h16" />
                </svg>Plan a class
              </button>
              <button
                className="inline-flex items-center gap-2 h-9 py-0 pr-4 pl-3 rounded-(--radius-pill) border-0 bg-(--surface-raised) text-[14px]/[20px] font-medium text-(--ink-strong) shadow-(--shadow-pop) cursor-pointer opacity-0 transform-[translateY(10px)_scale(.96)] pointer-events-none [transition:opacity_220ms_var(--ease-out),transform_320ms_var(--ease-out),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 [.cf-fab.is-open_&]:opacity-100 [.cf-fab.is-open_&]:transform-none [.cf-fab.is-open_&]:pointer-events-auto [.cf-fab.is-open_&:nth-last-child(2)]:[transition-delay:40ms] [.cf-fab.is-open_&:nth-last-child(3)]:[transition-delay:80ms] [.cf-fab.is-open_&:nth-last-child(4)]:[transition-delay:120ms]"
                data-part="note"
                type="button"
              >
                <svg
                  className="text-(--ink-muted)"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3" />
                </svg>Note
              </button>
              <button
                className="inline-flex items-center gap-2 h-9 py-0 pr-4 pl-3 rounded-(--radius-pill) border-0 bg-(--surface-raised) text-[14px]/[20px] font-medium text-(--ink-strong) shadow-(--shadow-pop) cursor-pointer opacity-0 transform-[translateY(10px)_scale(.96)] pointer-events-none [transition:opacity_220ms_var(--ease-out),transform_320ms_var(--ease-out),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 [.cf-fab.is-open_&]:opacity-100 [.cf-fab.is-open_&]:transform-none [.cf-fab.is-open_&]:pointer-events-auto [.cf-fab.is-open_&:nth-last-child(2)]:[transition-delay:40ms] [.cf-fab.is-open_&:nth-last-child(3)]:[transition-delay:80ms] [.cf-fab.is-open_&:nth-last-child(4)]:[transition-delay:120ms]"
                data-part="task"
                type="button"
              >
                <svg
                  className="text-(--ink-muted)"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Task
              </button>
            </div>
            <button
              data-part="add"
              className="cf-fab-main grid items-center justify-items-center size-14 rounded-full border-0 bg-(--action) text-(--on-action) shadow-(--shadow-pop) cursor-pointer [transition:transform_320ms_var(--ease-spring),scale_.3s_var(--spring)] active:scale-97"
              type="button"
              aria-label="Add"
              aria-expanded="true"
            >
              <svg
                className="transition-[transform] duration-320 ease-(--ease-out) [.cf-fab.is-open_&]:transform-[rotate(45deg)]"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
