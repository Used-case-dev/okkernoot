// @ts-nocheck
/* EmptyState from Okkernoot, https://okkernoot.dev/lib/#/c/EmptyState. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";
import "./okkernoot.js";

@Component({
  selector: "okk-empty-state",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div class="flex flex-col items-center gap-1.5 py-10 px-6 text-center">
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        style="color: var(--ink-faint); margin-bottom: 8px"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M4 7h16M4 12h10M4 17h6"></path>
      </svg>
      <div
        class="m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
      >No classes yet</div>
      <button
        class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
        style="margin-top: 12px"
        data-do="busy:Planned"
      >Plan a class</button>
    </div>
  `,
})
export class EmptyState {}
