// @ts-nocheck
/* CtaSection from Okkernoot, https://okkernoot.dev/lib/#/c/CtaSection. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";
import "./okkernoot.js";

@Component({
  selector: "okk-cta-section",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div class="flex flex-col items-center gap-4.5 py-18 px-8 text-center">
      <div
        class="max-w-170 m-0 font-normal text-(--ink-strong) text-balance tracking-[-.035em] [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[28px]/[32px] [&&]:text-[44px]/[48px] [&&&]:max-[560px]:text-[32px]/[36px]"
      >Your schedule online, today</div>
      <p class="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]">Put your classes in and share the link. Members book and pay themselves.</p>
      <button
        class="inline-flex items-center gap-(--space-2) h-10 py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) font-medium whitespace-nowrap no-underline text-[14.5px]/[20px] text-(--on-action) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
        type="button"
        data-do="toast:Opens sign up"
      >Start for free</button>
      <div
        class="flex flex-wrap justify-center gap-y-1.5 gap-x-5.5 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
      >
        <span class="inline-flex items-center gap-1.5"><svg
            class="text-(--ink-strong)"
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12 4 4 10-10"></path>
          </svg>No credit card needed</span>
        <span class="inline-flex items-center gap-1.5"><svg
            class="text-(--ink-strong)"
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12 4 4 10-10"></path>
          </svg>Cancel any month</span>
        <span class="inline-flex items-center gap-1.5"><svg
            class="text-(--ink-strong)"
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12 4 4 10-10"></path>
          </svg>Your members stay yours</span>
      </div>
    </div>
  `,
})
export class CtaSection {}
