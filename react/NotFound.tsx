// @ts-nocheck
"use client";
/* NotFound from Okkernoot, https://okkernoot.dev/lib/#/c/NotFound. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./NotFound.css";

export function NotFound() {
  return (
    <div className="okk">
      <div className="flex flex-col items-start gap-3.5 max-w-140 my-0 mx-auto py-16 px-7">
        <div
          className="font-normal tracking-normal text-(--ink-muted) text-[13px]/[18px] [font-feature-settings:normal]"
        >
          Page not found
        </div>
        <div
          className="m-0 text-[40px]/[44px] font-normal tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[28px]/[32px]"
          style={{ fontSize: "34px", lineHeight: "40px" }}
        >
          This page no longer exists
        </div>
        <p
          className="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          style={{ margin: "0" }}
        >
          Maybe it was moved. Search for what you need or go to one of these pages.
        </p>
        <label className="cf-search relative block w-full cursor-pointer">
          <svg
            className="absolute left-2.5 top-1/2 z-1 text-(--ink-muted) transform-[translateY(-50%)] pointer-events-none [transition:transform_var(--dur-base)_var(--ease-out),color_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown):hover_&]:text-(--ink-strong)"
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            className="cf-input w-full h-(--control-height) py-0 pr-(--space-3) pl-8.5 rounded-(--radius-md) border-0 bg-(--surface-raised)! text-[14px]/[20px] font-normal text-(--ink) outline-none [font-feature-settings:normal] [transition:clip-path_var(--dur-base)_var(--ease-out),background-color_var(--dur-base),box-shadow_var(--dur-base)] [clip-path:none]! placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] placeholder:[transition:opacity_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:bg-transparent [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:cursor-pointer [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:placeholder:text-(--ink-muted)"
            placeholder="Search the site"
            aria-label="Search the site"
          />
        </label>
        <div
          className="flex flex-wrap gap-y-1 gap-x-4.5 mt-1 text-[14px]/[20px] font-normal [font-feature-settings:normal]"
        >
          <a
            className="text-(--ink-strong) [text-decoration:underline] [text-underline-offset:3px] cursor-pointer [&&]:[text-decoration-color:var(--line)]"
          >
            Schedule
          </a>
          <a
            className="text-(--ink-strong) [text-decoration:underline] [text-underline-offset:3px] cursor-pointer [&&]:[text-decoration-color:var(--line)]"
          >
            Class card
          </a>
          <a
            className="text-(--ink-strong) [text-decoration:underline] [text-underline-offset:3px] cursor-pointer [&&]:[text-decoration-color:var(--line)]"
          >
            Contact
          </a>
        </div>
      </div>
    </div>
  );
}
