// @ts-nocheck
"use client";
/* ChoiceCards from Okkernoot, https://okkernoot.dev/lib/#/c/ChoiceCards. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ChoiceCards() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll("[data-group]").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var c = e.target.closest("[role=radio]");
        if (!c) return;
        [].forEach.call(g.children, function (x) {
          x.setAttribute("aria-checked", x === c);
        });
      });
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div
        className="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
        style={{ gap: "16px", width: "100%", maxWidth: "640px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
        >
          What are you going to build?
        </div>
        <div className="grid grid-cols-3 gap-2" data-group="">
          <div
            className="flex flex-col items-start gap-2.5 min-h-24 p-3.5 rounded-(--radius-lg) bg-(--surface-sunk) cursor-pointer [transition:box-shadow_var(--dur-fast),background-color_var(--dur-fast)] shadow-none hover:bg-(--surface-hover) aria-checked:shadow-none aria-checked:bg-(--accent-soft) aria-checked:text-(--accent-ink)"
            role="radio"
            aria-checked="true"
          >
            <svg
              className="text-(--ink-strong)"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 20v-8M10 20V5M15 20v-6M20 20V9" />
            </svg>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Web app
              </div>
              <div
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Sign in and dashboard
              </div>
            </div>
          </div>
          <div
            className="flex flex-col items-start gap-2.5 min-h-24 p-3.5 rounded-(--radius-lg) bg-(--surface-sunk) cursor-pointer [transition:box-shadow_var(--dur-fast),background-color_var(--dur-fast)] shadow-none hover:bg-(--surface-hover) aria-checked:shadow-none aria-checked:bg-(--accent-soft) aria-checked:text-(--accent-ink)"
            role="radio"
            aria-checked="false"
          >
            <svg
              className="text-(--ink-strong)"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
            </svg>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Website
              </div>
              <div
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Landing page and blog
              </div>
            </div>
          </div>
          <div
            className="flex flex-col items-start gap-2.5 min-h-24 p-3.5 rounded-(--radius-lg) bg-(--surface-sunk) cursor-pointer [transition:box-shadow_var(--dur-fast),background-color_var(--dur-fast)] shadow-none hover:bg-(--surface-hover) aria-checked:shadow-none aria-checked:bg-(--accent-soft) aria-checked:text-(--accent-ink)"
            role="radio"
            aria-checked="false"
          >
            <svg
              className="block text-(--ink-strong)"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z"
              />
            </svg>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Extension
              </div>
              <div
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Next to every page
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
