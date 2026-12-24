// @ts-nocheck
/* Rings from Okkernoot, https://okkernoot.dev/lib/#/c/Rings. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-rings",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Rings" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="flex flex-wrap items-center gap-(--space-2) p-(--space-6)"
      style="gap: clamp(12px, 3vw, 36px); padding: 32px clamp(16px, 5vw, 32px); width: 100%; max-width: 424px; margin: 0 auto; box-sizing: border-box"
    >
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px">
        <div class="relative size-24">
          <svg class="transform-[rotate(-90deg)]" width="96" height="96">
            <circle class="fill-none stroke-3 stroke-(--surface-chip)" cx="48" cy="48" r="44"></circle>
            <circle
              class="fill-none stroke-3 stroke-(--ink-strong) [stroke-linecap:round] [stroke-dasharray:276] animate-[cf-ring_1.4s_var(--ease-out)_backwards]"
              cx="48"
              cy="48"
              r="44"
              style="stroke-dashoffset: 61; animation-delay: 0ms"
            ></circle>
          </svg>
          <b
            class="absolute inset-0 grid items-center justify-items-center text-[22px]/none font-light tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
          >78%</b>
        </div>
        <span
          class="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          style="font-size: 13px"
        >Set up</span>
      </div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px">
        <div class="relative size-24">
          <svg class="transform-[rotate(-90deg)]" width="96" height="96">
            <circle class="fill-none stroke-3 stroke-(--surface-chip)" cx="48" cy="48" r="44"></circle>
            <circle
              class="fill-none stroke-3 stroke-(--ink-strong) [stroke-linecap:round] [stroke-dasharray:276] animate-[cf-ring_1.4s_var(--ease-out)_backwards]"
              cx="48"
              cy="48"
              r="44"
              style="stroke-dashoffset: 152; animation-delay: 150ms"
            ></circle>
          </svg>
          <b
            class="absolute inset-0 grid items-center justify-items-center text-[22px]/none font-light tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
          >45%</b>
        </div>
        <span
          class="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          style="font-size: 13px"
        >Connected</span>
      </div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px">
        <div class="relative size-24">
          <svg class="transform-[rotate(-90deg)]" width="96" height="96">
            <circle class="fill-none stroke-3 stroke-(--surface-chip)" cx="48" cy="48" r="44"></circle>
            <circle
              class="fill-none stroke-3 stroke-(--ink-strong) [stroke-linecap:round] [stroke-dasharray:276] animate-[cf-ring_1.4s_var(--ease-out)_backwards]"
              cx="48"
              cy="48"
              r="44"
              style="stroke-dashoffset: 243; animation-delay: 300ms"
            ></circle>
          </svg>
          <b
            class="absolute inset-0 grid items-center justify-items-center text-[22px]/none font-light tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
          >12%</b>
        </div>
        <span
          class="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          style="font-size: 13px"
        >Live</span>
      </div>
    </div>
  `,
})
export class Rings {}
