// @ts-nocheck
/* MetricTrio from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTrio. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-metric-trio",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
      style="min-height: 340px"
    >
      <div class="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-3.5 w-[min(760px,100%)]">
        <div
          class="py-4.5 px-5 rounded-[24px] bg-(--surface-raised) text-[13px]/[18px] font-normal text-(--ink-muted) shadow-[0_0_0_1px_var(--line)] [font-feature-settings:normal]"
        >Finished tasks<b
            class="block mx-0 mt-3 mb-0 text-[38px]/[42px] font-normal tracking-[-.042em] text-(--ink-strong)"
          >85%</b><svg class="block w-full h-22.5 mx-0 mt-2.5 mb-3 overflow-visible" viewBox="0 0 200 90">
            <path
              class="fill-none stroke-(--ink-strong) stroke-2 [stroke-linecap:round] [stroke-dasharray:1] animate-[cf-drawl_1.3s_var(--ease-out)_both]"
              pathLength="1"
              d="M2 80C30 78 40 16 78 14H198"
            ></path>
            <path d="M2 80C30 78 40 16 78 14H198V90H2Z" fill="var(--ink-strong)" fill-opacity=".06"></path>
            <circle cx="198" cy="14" r="4.5" fill="var(--ink-strong)"></circle>
          </svg>Reached before the end of the month</div>
        <div
          class="py-4.5 px-5 rounded-[24px] bg-(--surface-raised) text-[13px]/[18px] font-normal text-(--ink-muted) shadow-[0_0_0_1px_var(--line)] [font-feature-settings:normal]"
        >New members<b
            class="block mx-0 mt-3 mb-0 text-[38px]/[42px] font-normal tracking-[-.042em] text-(--ink-strong)"
          >130%</b><svg class="block w-full h-22.5 mx-0 mt-2.5 mb-3 overflow-visible" viewBox="0 0 200 90">
            <path
              class="fill-none stroke-(--ink-strong) stroke-2 [stroke-linecap:round] [stroke-dasharray:1] animate-[cf-drawl_1.3s_var(--ease-out)_both]"
              pathLength="1"
              d="M2 74C30 74 34 60 52 62S92 12 118 12s34 56 80 58"
            ></path>
            <circle cx="118" cy="12" r="4.5" fill="var(--ink-strong)"></circle>
          </svg>Best week was the open day</div>
        <div
          class="py-4.5 px-5 rounded-[24px] bg-(--surface-raised) text-[13px]/[18px] font-normal text-(--ink-muted) shadow-[0_0_0_1px_var(--line)] [font-feature-settings:normal]"
        >Return on ads<b
            class="block mx-0 mt-3 mb-0 text-[38px]/[42px] font-normal tracking-[-.042em] text-(--ink-strong)"
          >360%</b><svg class="block w-full h-22.5 mx-0 mt-2.5 mb-3 overflow-visible" viewBox="0 0 200 90">
            <path
              class="fill-none stroke-(--ink-strong) stroke-2 [stroke-linecap:round] [stroke-dasharray:1] animate-[cf-drawl_1.3s_var(--ease-out)_both]"
              pathLength="1"
              d="M2 82C80 80 130 66 196 10"
            ></path>
            <circle cx="196" cy="10" r="4.5" fill="var(--ink-strong)"></circle>
          </svg>For every dollar, $3.60 came back</div>
      </div>
    </div>
  `,
})
export class MetricTrio {}
