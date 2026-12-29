// @ts-nocheck
/* Typography from Okkernoot, https://okkernoot.dev/lib/#/c/Typography. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-typography",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Typography" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
      style="gap: 12px; width: 100%; max-width: 487px; margin: 0 auto; box-sizing: border-box"
    >
      <div
        class="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal] animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
      >Typography</div>
      <h1
        class="m-0 font-normal tracking-[-.045em] text-(--ink-strong) text-balance [font-feature-settings:normal] animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] text-[length:clamp(40px,11vw,64px)]/none [@media(orientation:landscape)_and_(max-height:520px)]:text-[40px] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
      >We grow with<br>our people.</h1>
      <h2
        class="m-0 text-[40px]/[44px] font-normal tracking-[-.04em] text-(--ink-strong) text-balance [font-feature-settings:normal] animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] [@media(orientation:landscape)_and_(max-height:520px)]:text-[24px]/[28px] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
      >Project framework</h2>
      <p
        class="m-0 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
      >Thin titles, one family, never a serif. The content carries the page.</p>
    </div>
  `,
})
export class Typography {}
