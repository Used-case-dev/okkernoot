// @ts-nocheck
"use client";
/* Tag from Okkernoot, https://okkernoot.dev/lib/#/c/Tag. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Tag() {
  return (
    <div className="okk">
      <div
        className="flex flex-wrap items-center gap-(--space-2) p-(--space-6)"
        style={{ width: "100%", maxWidth: "620px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <span
          className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium text-(--tag-gray-ink) whitespace-nowrap [font-feature-settings:normal] before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
        >
          Not started
        </span>
        <span
          className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-blue-bg) text-[12.5px]/[20px] font-medium whitespace-nowrap text-(--tag-gray-ink) [font-feature-settings:normal] [--dot:var(--tag-blue-ink)] before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
        >
          Doing
        </span>
        <span
          className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-green-bg) text-[12.5px]/[20px] font-medium whitespace-nowrap text-(--tag-gray-ink) [font-feature-settings:normal] [--dot:var(--tag-green-ink)] before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
        >
          Ready
        </span>
        <span
          className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-orange-bg) text-[12.5px]/[20px] font-medium whitespace-nowrap text-(--tag-gray-ink) [font-feature-settings:normal] [--dot:var(--tag-orange-ink)]"
        >
          High
        </span>
        <span
          className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-red-bg) text-[12.5px]/[20px] font-medium whitespace-nowrap text-(--tag-gray-ink) [font-feature-settings:normal] [--dot:var(--tag-red-ink)]"
        >
          Blocked
        </span>
        <span
          className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium text-(--tag-gray-ink) whitespace-nowrap [font-feature-settings:normal]"
        >
          Backend
        </span>
      </div>
    </div>
  );
}
