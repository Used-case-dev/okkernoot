// @ts-nocheck
/* Slider from Okkernoot, https://okkernoot.dev/lib/#/c/Slider. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-slider",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Slider" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
      style="width: 100%; max-width: 420px; margin: 0 auto; box-sizing: border-box"
    >
      <div
        style="display: flex; justify-content: space-between"
        class="m-0 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
      >
        <span style="font-size: 14px">Original</span>
        <span style="font-size: 14px; color: var(--ink-strong)" id="sv">40%</span>
      </div>
      <input
        data-part="slider"
        class="block w-full h-8 m-0 bg-transparent bg-none appearance-none cursor-grab outline-none touch-pan-y [&::-webkit-slider-runnable-track]:h-px [&::-webkit-slider-runnable-track]:[background:linear-gradient(var(--ink-strong),var(--ink-strong))_0_0_/_calc(16px_+_(100%_-_32px)_*_var(--v,50)_/_100)_100%_no-repeat,color-mix(in_srgb,var(--ink-strong)_24%,transparent)] [&::-moz-range-track]:h-px [&::-moz-range-track]:[background:linear-gradient(var(--ink-strong),var(--ink-strong))_0_0_/_calc(16px_+_(100%_-_32px)_*_var(--v,50)_/_100)_100%_no-repeat,color-mix(in_srgb,var(--ink-strong)_24%,transparent)] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:[-webkit-appearance:none] [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:h-5.5 [&::-webkit-slider-thumb]:mt-[-10.5px] [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-(--shadow-knob) [&::-webkit-slider-thumb]:[transition:transform_.35s_var(--ease-spring),box-shadow_.2s] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:w-8 [&::-moz-range-thumb]:h-5.5 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-(--shadow-knob) [&::-moz-range-thumb]:[transition:transform_.35s_var(--ease-spring),box-shadow_.2s] active:cursor-grabbing disabled:opacity-40 disabled:cursor-default [&:active::-webkit-slider-thumb]:transform-[scale(1.16)] [&:active::-webkit-slider-thumb]:shadow-(--shadow-high) [&:active::-moz-range-thumb]:transform-[scale(1.16)] [&:active::-moz-range-thumb]:shadow-(--shadow-high) [&:focus-visible::-webkit-slider-thumb]:shadow-(--shadow-knob) [&:focus-visible::-moz-range-thumb]:shadow-(--shadow-knob)"
        id="sl"
        type="range"
        min="0"
        max="100"
        value="40"
        style="--v: 40"
      >
    </div>
  `,
})
export class Slider {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var s = query("#sl"),
        v = query("#sv");
      s.addEventListener("input", function () {
        s.style.setProperty("--v", s.value);
        v.textContent = s.value;
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
