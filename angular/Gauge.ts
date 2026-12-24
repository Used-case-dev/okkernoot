// @ts-nocheck
/* Gauge from Okkernoot, https://okkernoot.dev/lib/#/c/Gauge. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-gauge",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Gauge" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
      style="min-height: 480px"
    >
      <div
        class="w-[min(420px,100%)] text-[15px]/[22px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal] [&_svg]:overflow-visible [&_svg]:block [&_svg]:w-full [&_svg]:h-auto [&_line]:[stroke-linecap:round] [&_line]:transition-[stroke] [&_line]:duration-250 [&_line]:ease-[ease] [&_strong]:text-[76px]/[80px] [&_strong]:block [&_strong]:-mt-21.5 [&_strong]:font-normal [&_strong]:tracking-[-.042em] [&_strong]:text-(--ink-strong) [&_strong]:tabular-nums [&_strong]:[font-feature-settings:normal]"
        id="ga"
      >
        <svg viewBox="0 0 400 210" aria-hidden="true"></svg>
        <strong>0</strong>
        <span></span>
        <input
          data-part="how-full"
          class="block w-full h-8 mx-0 mb-0 mt-3.5 bg-transparent bg-none appearance-none cursor-grab outline-none touch-pan-y [&::-webkit-slider-runnable-track]:rounded-[3px] [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:[background:linear-gradient(var(--ink-strong),var(--ink-strong))_0_0_/_calc(16px_+_(100%_-_32px)_*_var(--v,50)_/_100)_100%_no-repeat,color-mix(in_srgb,var(--ink-strong)_11%,transparent)] [&::-moz-range-track]:rounded-[3px] [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:[background:linear-gradient(var(--ink-strong),var(--ink-strong))_0_0_/_calc(16px_+_(100%_-_32px)_*_var(--v,50)_/_100)_100%_no-repeat,color-mix(in_srgb,var(--ink-strong)_11%,transparent)] [&::-webkit-slider-thumb]:rounded-[11px] [&::-webkit-slider-thumb]:[-webkit-appearance:none] [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:h-5.5 [&::-webkit-slider-thumb]:-mt-2 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.1),0_1px_2px_rgba(10,10,11,.1),0_4px_12px_rgba(10,10,11,.16)] [&::-webkit-slider-thumb]:[transition:transform_.35s_var(--ease-spring),box-shadow_.2s] [&::-moz-range-thumb]:rounded-[11px] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:w-8 [&::-moz-range-thumb]:h-5.5 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.1),0_1px_2px_rgba(10,10,11,.1),0_4px_12px_rgba(10,10,11,.16)] [&::-moz-range-thumb]:[transition:transform_.35s_var(--ease-spring),box-shadow_.2s] active:cursor-grabbing disabled:opacity-40 disabled:cursor-default [&:active::-webkit-slider-thumb]:transform-[scale(1.16)] [&:active::-webkit-slider-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.08),0_6px_18px_rgba(10,10,11,.2)] [&:active::-moz-range-thumb]:transform-[scale(1.16)] [&:active::-moz-range-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.08),0_6px_18px_rgba(10,10,11,.2)] [&:focus-visible::-webkit-slider-thumb]:shadow-[0_0_0_1px_var(--ink-strong),0_4px_12px_rgba(10,10,11,.16)] [&:focus-visible::-moz-range-thumb]:shadow-[0_0_0_1px_var(--ink-strong),0_4px_12px_rgba(10,10,11,.16)]"
          type="range"
          min="0"
          max="100"
          value="64"
          aria-label="How full it is"
        >
      </div>
    </div>
  `,
})
export class Gauge {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#ga"),
        s = w.querySelector("svg"),
        n = w.querySelector("strong"),
        t = w.querySelector("span"),
        r = w.querySelector("input"),
        N = 61,
        h = "",
        cur = 0,
        v = 0,
        to = 64,
        on = false;
      for (var i = 0; i < N; i++) {
        var a = Math.PI * (1 + i / (N - 1)),
          l = i % 10 ? 22 : 34;
        h +=
          '<line x1="' +
          (200 + Math.cos(a) * (190 - l)) +
          '" y1="' +
          (200 + Math.sin(a) * (190 - l)) +
          '" x2="' +
          (200 + Math.cos(a) * 190) +
          '" y2="' +
          (200 + Math.sin(a) * 190) +
          '" stroke-width="3.4" stroke="var(--line)"/>';
      }
      s.innerHTML = h;
      var L = s.children;
      function tick() {
        v += (to - cur) * 0.045;
        v *= 0.82;
        cur += v;
        if (Math.abs(to - cur) < 0.05 && Math.abs(v) < 0.05) {
          cur = to;
          v = 0;
          on = false;
        }
        var c = Math.max(0, Math.min(100, cur));
        for (var i = 0; i < N; i++) {
          var d = (i / (N - 1)) * 100;
          L[i].style.stroke = d <= c ? "var(--ink-strong)" : "";
        }
        n.textContent = Math.round(c) + "%";
        if (on) requestAnimationFrame(tick);
      }
      function set() {
        to = +r.value;
        r.style.setProperty("--v", to);
        t.textContent =
          to < 30
            ? "Plenty of room, book anything"
            : to < 70
              ? "Room left on Thursday and Friday"
              : to < 95
                ? "Almost full, only early mornings"
                : "Full. We put you on the list";
        if (!on) {
          on = true;
          requestAnimationFrame(tick);
        }
      }
      r.oninput = set;
      set();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
