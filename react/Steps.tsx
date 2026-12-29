// @ts-nocheck
"use client";
/* Steps from Okkernoot, https://okkernoot.dev/lib/#/c/Steps. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Steps() {
  return (
    <div className="okk" data-okk="Steps">
      <div
        className="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
        style={{ width: "100%", maxWidth: "420px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        >
          Step 2 of 4
        </div>
        <div
          className="m-0 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
        >
          Choose your apps
        </div>
        <div className="flex gap-2">
          <i className="flex-1 h-px rounded-full bg-(--accent)" />
          <i className="flex-1 h-px rounded-full bg-(--accent)" />
          <i className="flex-1 h-px rounded-full bg-(--surface-chip)" />
          <i className="flex-1 h-px rounded-full bg-(--surface-chip)" />
        </div>
      </div>
    </div>
  );
}
