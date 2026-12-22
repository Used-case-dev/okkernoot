// @ts-nocheck
"use client";
/* Comments from Okkernoot, https://okkernoot.dev/lib/#/c/Comments. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Comments() {
  return (
    <div className="okk">
      <div
        className="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
        style={{ gap: "0", width: "100%", maxWidth: "520px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="flex gap-3 py-2.5 px-0">
          <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
            <img
              className="block size-full rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
              alt=""
            />
          </span>
          <div className="flex-1 min-w-0">
            <div
              className="text-[13.5px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            >
              Mila<time className="ml-1.5 font-normal text-(--ink-faint) text-[12.5px]">2 hours ago</time>
            </div>
            <p
              className="mx-0 mt-0.5 mb-0 text-[14px]/[22px] font-normal text-(--ink) [font-feature-settings:normal]"
            >
              Can the titles be a bit thinner? They still feel heavy in the sidebar.
            </p>
          </div>
        </div>
        <div className="flex gap-3 py-2.5 px-0">
          <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
            <img
              className="block size-full rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
              alt=""
            />
          </span>
          <div className="flex-1 min-w-0">
            <div
              className="text-[13.5px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            >
              Nora<time className="ml-1.5 font-normal text-(--ink-faint) text-[12.5px]">1 hour ago</time>
            </div>
            <p
              className="mx-0 mt-0.5 mb-0 text-[14px]/[22px] font-normal text-(--ink) [font-feature-settings:normal]"
            >
              It is on 400 now. Have a look at the new version.
            </p>
          </div>
        </div>
        <div
          className="flex items-center gap-3 pt-2"
          style={{ boxShadow: "0 -1px 0 var(--line)", marginTop: "6px" }}
        >
          <span className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip)">
            <img
              className="block size-full rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
              alt=""
            />
          </span>
          <input
            className="flex-1 h-9 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) outline-none [font-feature-settings:normal] placeholder:text-(--ink-faint)"
            placeholder="Write a comment"
          />
        </div>
      </div>
    </div>
  );
}
