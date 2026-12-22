// @ts-nocheck
"use client";
/* Profile from Okkernoot, https://okkernoot.dev/lib/#/c/Profile. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Profile() {
  return (
    <div className="okk">
      <div
        className="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
        style={{ gap: "4px", width: "100%", maxWidth: "300px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="flex items-center gap-(--space-3) p-2 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
        >
          <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
            <img
              className="block size-full rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
              alt=""
            />
          </span>
          <div className="flex-1 min-w-0">
            <div
              className="text-[13.5px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            >
              Nora
            </div>
            <div
              className="overflow-hidden text-[12.5px]/[16px] font-normal text-(--ink-muted) whitespace-nowrap text-ellipsis [font-feature-settings:normal]"
            >
              nora@studionorth.com
            </div>
          </div>
          <span
            className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium text-(--tag-gray-ink) whitespace-nowrap [font-feature-settings:normal]"
          >
            Pro
          </span>
        </div>
        <div
          className="flex items-center gap-(--space-3) p-2 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
        >
          <span
            className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip) before:size-[34%] before:rounded-full before:absolute before:left-1/2 before:top-[22%] before:transform-[translateX(-50%)] before:bg-[#a9a9b3] before:opacity-80 after:rounded-t-[50%] after:rounded-b-none after:absolute after:left-1/2 after:bottom-[-18%] after:w-[72%] after:h-[52%] after:transform-[translateX(-50%)] after:bg-[#a9a9b3] after:opacity-80"
          />
          <div className="flex-1 min-w-0">
            <div
              className="text-[13.5px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            >
              Guest
            </div>
            <div
              className="overflow-hidden text-[12.5px]/[16px] font-normal text-(--ink-muted) whitespace-nowrap text-ellipsis [font-feature-settings:normal]"
            >
              Not signed in
            </div>
          </div>
        </div>
        <div
          className="flex items-center gap-(--space-3) p-2 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
        >
          <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
            <img
              className="block size-full rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-joris.jpg"
              alt=""
            />
          </span>
          <div className="flex-1 min-w-0">
            <div
              className="text-[13.5px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            >
              Studio account
            </div>
            <div
              className="overflow-hidden text-[12.5px]/[16px] font-normal text-(--ink-muted) whitespace-nowrap text-ellipsis [font-feature-settings:normal]"
            >
              team@studionorth.com
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
