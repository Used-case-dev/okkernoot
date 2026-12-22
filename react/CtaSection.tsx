// @ts-nocheck
"use client";
/* CtaSection from Okkernoot, https://okkernoot.dev/lib/#/c/CtaSection. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";

export function CtaSection() {
  return (
    <div className="okk">
      <div className="flex flex-col items-center gap-4.5 py-18 px-8 text-center">
        <div
          className="max-w-170 m-0 font-normal text-(--ink-strong) text-balance tracking-[-.035em] [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[28px]/[32px] [&&]:text-[44px]/[48px] [&&&]:max-[560px]:text-[32px]/[36px]"
        >
          Your schedule online, today
        </div>
        <p className="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]">
          Put your classes in and share the link. Members book and pay themselves.
        </p>
        <button
          className="inline-flex items-center gap-(--space-2) h-10 py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-[14.5px]/[20px] text-(--on-action) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          type="button"
          data-do="toast:Opens sign up"
        >
          Start for free
        </button>
        <div
          className="flex flex-wrap justify-center gap-y-1.5 gap-x-5.5 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        >
          <span className="inline-flex items-center gap-1.5">
            <svg
              className="text-(--ink-strong)"
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12 4 4 10-10" />
            </svg>No credit card needed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <svg
              className="text-(--ink-strong)"
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12 4 4 10-10" />
            </svg>Cancel any month
          </span>
          <span className="inline-flex items-center gap-1.5">
            <svg
              className="text-(--ink-strong)"
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12 4 4 10-10" />
            </svg>Your members stay yours
          </span>
        </div>
      </div>
    </div>
  );
}
