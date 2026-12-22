// @ts-nocheck
"use client";
/* EmptyState from Okkernoot, https://okkernoot.dev/lib/#/c/EmptyState. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";

export function EmptyState() {
  return (
    <div className="okk">
      <div className="flex flex-col items-center gap-1.5 py-10 px-6 text-center">
        <svg
          viewBox="0 0 24 24"
          width="28"
          height="28"
          style={{ color: "var(--ink-faint)", marginBottom: "8px" }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 7h16M4 12h10M4 17h6" />
        </svg>
        <div
          className="m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
        >
          No classes yet
        </div>
        <button
          className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          style={{ marginTop: "12px" }}
          data-do="busy:Planned"
        >
          Plan a class
        </button>
      </div>
    </div>
  );
}
