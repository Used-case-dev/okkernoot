// @ts-nocheck
/* ChoiceCards from Okkernoot, https://okkernoot.dev/lib/#/c/ChoiceCards. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-choice-cards",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ChoiceCards" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <fieldset
      class="w-full max-w-130 my-0 mx-auto py-9 px-6 text-[14.5px]/[21px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_input]:absolute [&_input]:opacity-0"
      id="x-cc"
      style="border:0"
    >
      <h2
        class="mt-0 mr-0 mb-3.5 ml-4.5 text-[26px]/[34px] font-normal tracking-[-.044em] text-(--ink-strong) motion-reduce:transition-none!"
      >How do you want it?</h2>
      <div class="x-cc-g relative motion-reduce:transition-none!" style="--at:1"><i
          class="absolute inset-x-0 top-0 h-21 rounded-[26px] bg-(--surface-raised) shadow-(--shadow-pop) transform-[translateY(calc(var(--at)_*_84px))] transition-[transform] duration-550 ease-(--spring) motion-reduce:transition-none!"
        ></i> <label
          class="relative grid grid-cols-[54px_minmax(0,1fr)_auto] items-center gap-[15px] h-21 py-0 pr-5.5 pl-4 cursor-pointer [&:has(:focus-visible)]:rounded-[26px] [&:has(:focus-visible)]:[outline:1px_solid_var(--ink-strong)] [&&:has(:focus-visible)]:[outline-offset:-1px] motion-reduce:transition-none!"
        ><input class="motion-reduce:transition-none!" data-part="option" type="radio" name="how"><img
            class="size-13.5 object-contain transition-[scale] duration-600 ease-(--spring) [label:has(:checked)_&]:scale-114 [label:active_&&]:scale-95 motion-reduce:transition-none!"
            src="https://okkernoot.dev/lib/media/emoji3d/realistic/bicycle.webp"
            alt=""
          ><span
            class="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
          ><b
              class="block text-[16.5px]/[23px] font-medium tracking-[-.02em] text-(--ink-strong) normal-nums motion-reduce:transition-none!"
          >By bike</b>Tonight before nine</span><span
            class="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
        >$6</span></label> <label
          class="relative grid grid-cols-[54px_minmax(0,1fr)_auto] items-center gap-[15px] h-21 py-0 pr-5.5 pl-4 cursor-pointer [&:has(:focus-visible)]:rounded-[26px] [&:has(:focus-visible)]:[outline:1px_solid_var(--ink-strong)] [&&:has(:focus-visible)]:[outline-offset:-1px] motion-reduce:transition-none!"
        ><input class="motion-reduce:transition-none!" data-part="option" type="radio" name="how" checked><img
            class="size-13.5 object-contain transition-[scale] duration-600 ease-(--spring) [label:has(:checked)_&]:scale-114 [label:active_&&]:scale-95 motion-reduce:transition-none!"
            src="https://okkernoot.dev/lib/media/emoji3d/realistic/delivery-van.webp"
            alt=""
          ><span
            class="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
          ><b
              class="block text-[16.5px]/[23px] font-medium tracking-[-.02em] text-(--ink-strong) normal-nums motion-reduce:transition-none!"
          >By van</b>Tomorrow, between ten and twelve</span><span
            class="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
        >$3</span></label> <label
          class="relative grid grid-cols-[54px_minmax(0,1fr)_auto] items-center gap-[15px] h-21 py-0 pr-5.5 pl-4 cursor-pointer [&:has(:focus-visible)]:rounded-[26px] [&:has(:focus-visible)]:[outline:1px_solid_var(--ink-strong)] [&&:has(:focus-visible)]:[outline-offset:-1px] motion-reduce:transition-none!"
        ><input class="motion-reduce:transition-none!" data-part="option" type="radio" name="how"><img
            class="size-13.5 object-contain transition-[scale] duration-600 ease-(--spring) [label:has(:checked)_&]:scale-114 [label:active_&&]:scale-95 motion-reduce:transition-none!"
            src="https://okkernoot.dev/lib/media/emoji3d/realistic/storefront.webp"
            alt=""
          ><span
            class="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
          ><b
              class="block text-[16.5px]/[23px] font-medium tracking-[-.02em] text-(--ink-strong) normal-nums motion-reduce:transition-none!"
          >I come and get it</b>Ready in an hour</span><span
            class="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
        >Free</span></label></div>
    </fieldset>
  `,
})
export class ChoiceCards {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      (function () { var g = query("#x-cc .x-cc-g"); g.onchange = function (e) { g.style.setProperty("--at", [].indexOf.call(g.querySelectorAll("input"), e.target)); }; })();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
