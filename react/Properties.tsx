// @ts-nocheck
"use client";
/* Properties from Okkernoot, https://okkernoot.dev/lib/#/c/Properties. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Properties() {
  return (
    <div className="okk" data-okk="Properties">
      <div
        style={{ padding: "24px", width: "100%", maxWidth: "319px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="grid grid-cols-[160px_1fr] items-center gap-y-1.5 gap-x-(--space-4)">
          <div
            className="flex items-center gap-2 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <svg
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
              <circle cx="12" cy="12" r="8" strokeDasharray="2.5 2.5" />
            </svg>Status
          </div>
          <div
            className="flex items-center gap-2 min-h-7 text-[13.5px]/[28px] font-normal text-(--ink) [font-feature-settings:normal]"
          >
            <span
              className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium text-(--tag-gray-ink) whitespace-nowrap before:size-1.5 before:rounded-full before:[background:var(--dot,var(--ink-faint))]"
            >
              Not started
            </span>
          </div>
          <div
            className="flex items-center gap-2 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <svg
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
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c1-3.8 3.8-5.5 7-5.5s6 1.7 7 5.5" />
            </svg>Assigned to
          </div>
          <div
            className="flex items-center gap-2 min-h-7 text-[13.5px]/[28px] font-normal text-(--ink) [font-feature-settings:normal]"
          >
            <span className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip)">
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt=""
              />
            </span>Nora
          </div>
          <div
            className="flex items-center gap-2 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <svg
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
              <path d="M6 21V4M6 4h11l-2 4 2 4H6" />
            </svg>Priority
          </div>
          <div
            className="flex items-center gap-2 min-h-7 text-[13.5px]/[28px] font-normal text-(--ink-faint) [font-feature-settings:normal]"
          >
            Empty
          </div>
          <div
            className="flex items-center gap-2 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <svg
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
            </svg>End date
          </div>
          <div
            className="flex items-center gap-2 min-h-7 text-[13.5px]/[28px] font-normal text-(--ink) [font-feature-settings:normal]"
          >
            December 12
          </div>
        </div>
      </div>
    </div>
  );
}
