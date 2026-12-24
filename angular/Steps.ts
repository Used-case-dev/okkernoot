// @ts-nocheck
/* Steps from Okkernoot, https://okkernoot.dev/lib/#/c/Steps. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-steps",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Steps" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
      style="width: 100%; max-width: 420px; margin: 0 auto; box-sizing: border-box"
    >
      <div
        class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
      >Step 2 of 4</div>
      <div
        class="m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
      >Choose your apps</div>
      <div class="flex gap-2"><i class="flex-1 h-[3px] rounded-[2px] bg-(--accent)"></i><i class="flex-1 h-[3px] rounded-[2px] bg-(--accent)"></i><i class="flex-1 h-[3px] rounded-[2px] bg-(--surface-chip)"></i><i class="flex-1 h-[3px] rounded-[2px] bg-(--surface-chip)"></i></div>
    </div>
  `,
})
export class Steps {}
