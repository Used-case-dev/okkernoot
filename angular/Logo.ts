// @ts-nocheck
/* Logo from Okkernoot, https://okkernoot.dev/lib/#/c/Logo. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-logo",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Logo" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      style="padding: clamp(20px, 6vw, 28px); display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px"
    >
      <div style="display: flex; align-items: center; gap: clamp(20px, 6vw, 40px); flex-wrap: wrap"><span
          class="inline-flex items-baseline gap-[.16em] max-w-full min-w-0 text-[1em]/none font-semibold tracking-[-.042em] text-inherit whitespace-nowrap [font-feature-settings:normal]"
          style="font-size: clamp(36px, 10.5vw, 46px); color: var(--ink-strong)"
        ><b class="min-w-0 overflow-hidden text-ellipsis [font:inherit]">northlight</b><i
            class="relative inline-block flex-none w-[1.85em] h-[.3em] transform-[translateY(-.1em)] origin-[0_50%] before:absolute before:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] after:absolute after:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] before:inset-0 before:[-webkit-mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] before:[mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] after:inset-y-[-.22em] after:inset-x-0 [&&]:after:[background-size:100%_.3em] [&&]:after:[background-position:0_50%] after:[filter:blur(.09em)] after:[-webkit-mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] after:[mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] motion-reduce:animate-none! motion-reduce:transition-none!"
        ></i></span> <span
          class="inline-flex items-baseline gap-[.16em] max-w-full min-w-0 text-[1em]/none font-semibold tracking-[-.042em] text-inherit whitespace-nowrap [font-feature-settings:normal]"
          style="font-size: 27px; color: var(--ink-strong)"
        ><b class="min-w-0 overflow-hidden text-ellipsis [font:inherit]">northlight</b><i
            class="relative inline-block flex-none w-[1.85em] h-[.3em] transform-[translateY(-.1em)] origin-[0_50%] before:absolute before:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] after:absolute after:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] before:inset-0 before:[-webkit-mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] before:[mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] after:inset-y-[-.22em] after:inset-x-0 [&&]:after:[background-size:100%_.3em] [&&]:after:[background-position:0_50%] after:[filter:blur(.09em)] after:[-webkit-mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] after:[mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] motion-reduce:animate-none! motion-reduce:transition-none!"
        ></i></span> <span
          class="inline-flex items-baseline gap-[.16em] max-w-full min-w-0 text-[1em]/none font-semibold tracking-[-.042em] text-inherit whitespace-nowrap [font-feature-settings:normal]"
          style="font-size: 17px; color: var(--ink-strong)"
        ><b class="min-w-0 overflow-hidden text-ellipsis [font:inherit]">northlight</b><i
            class="relative inline-block flex-none w-[1.85em] h-[.3em] transform-[translateY(-.1em)] origin-[0_50%] before:absolute before:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] after:absolute after:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] before:inset-0 before:[-webkit-mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] before:[mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] after:inset-y-[-.22em] after:inset-x-0 [&&]:after:[background-size:100%_.3em] [&&]:after:[background-position:0_50%] after:[filter:blur(.09em)] after:[-webkit-mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] after:[mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] motion-reduce:animate-none! motion-reduce:transition-none!"
        ></i></span></div>
      <div
        style="
      display: flex;
      align-items: center;
      gap: clamp(20px, 6vw, 40px);
      flex-wrap: wrap;
      padding: 28px;
      border-radius: 16px;
      background: #0b0b0c;
    "
      ><span
          class="inline-flex items-baseline gap-[.16em] max-w-full min-w-0 text-[1em]/none font-semibold tracking-[-.042em] text-inherit whitespace-nowrap [font-feature-settings:normal]"
          style="font-size: clamp(36px, 10.5vw, 46px); color: #fff"
        ><b class="min-w-0 overflow-hidden text-ellipsis [font:inherit]">northlight</b><i
            class="relative inline-block flex-none w-[1.85em] h-[.3em] transform-[translateY(-.1em)] origin-[0_50%] before:absolute before:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] after:absolute after:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] before:inset-0 before:[-webkit-mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] before:[mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] after:inset-y-[-.22em] after:inset-x-0 [&&]:after:[background-size:100%_.3em] [&&]:after:[background-position:0_50%] after:[filter:blur(.09em)] after:[-webkit-mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] after:[mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] motion-reduce:animate-none! motion-reduce:transition-none!"
        ></i></span> <span
          class="inline-flex items-baseline gap-[.16em] max-w-full min-w-0 text-[1em]/none font-semibold tracking-[-.042em] text-inherit whitespace-nowrap [font-feature-settings:normal]"
          style="font-size: 27px; color: #fff"
        ><b class="min-w-0 overflow-hidden text-ellipsis [font:inherit]">northlight</b><i
            class="relative inline-block flex-none w-[1.85em] h-[.3em] transform-[translateY(-.1em)] origin-[0_50%] before:absolute before:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] after:absolute after:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] before:inset-0 before:[-webkit-mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] before:[mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] after:inset-y-[-.22em] after:inset-x-0 [&&]:after:[background-size:100%_.3em] [&&]:after:[background-position:0_50%] after:[filter:blur(.09em)] after:[-webkit-mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] after:[mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] motion-reduce:animate-none! motion-reduce:transition-none!"
        ></i></span></div>
    </div>
  `,
})
export class Logo {}
