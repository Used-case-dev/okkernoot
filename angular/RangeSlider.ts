// @ts-nocheck
/* RangeSlider from Okkernoot, https://okkernoot.dev/lib/#/c/RangeSlider. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-range-slider",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "RangeSlider" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 28px; width: 100%; max-width: 460px; margin: 0 auto; box-sizing: border-box">
      <div style="display: flex; align-items: baseline; margin-bottom: 14px">
        <div
          class="m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
          style="font-size: 16px; margin-right: auto"
        >Price per night</div>
        <span
          class="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          id="rgv"
        ></span>
      </div>
      <div
        class="flex items-end gap-[3px] h-16 mb-1.5 [&_i]:rounded-t-[2px] [&_i]:rounded-b-none [&_i]:flex-1 [&_i]:bg-(--surface-chip) [&_i]:[transition:background-color_var(--dur-base)] [&_i.in]:bg-(--ink-muted)"
        id="hist"
      ></div>
      <div
        class="relative h-8 [&_input]:m-0 [&_input]:inset-0 [&_input]:absolute [&_input]:w-full [&_input]:appearance-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:pointer-events-none [&_input::-webkit-slider-thumb]:rounded-[11px] [&_input::-webkit-slider-thumb]:[-webkit-appearance:none] [&_input::-webkit-slider-thumb]:pointer-events-auto [&_input::-webkit-slider-thumb]:w-8 [&_input::-webkit-slider-thumb]:h-5.5 [&_input::-webkit-slider-thumb]:bg-white [&_input::-webkit-slider-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.1),0_1px_2px_rgba(10,10,11,.1),0_4px_12px_rgba(10,10,11,.16)] [&_input::-webkit-slider-thumb]:cursor-grab [&_input::-webkit-slider-thumb]:transition-[transform] [&_input::-webkit-slider-thumb]:duration-350 [&_input::-webkit-slider-thumb]:ease-(--ease-spring) [&_input::-webkit-slider-thumb:active]:transform-[scale(1.16)] [&_input::-webkit-slider-thumb:active]:cursor-grabbing [&_input::-moz-range-thumb]:rounded-[11px] [&_input::-moz-range-thumb]:border-0 [&_input::-moz-range-thumb]:pointer-events-auto [&_input::-moz-range-thumb]:w-8 [&_input::-moz-range-thumb]:h-5.5 [&_input::-moz-range-thumb]:bg-white [&_input::-moz-range-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.1),0_1px_2px_rgba(10,10,11,.1),0_4px_12px_rgba(10,10,11,.16)] [&_input::-moz-range-thumb]:cursor-grab"
        id="rg"
      >
        <div
          class="absolute inset-x-0 top-[13px] h-1.5 rounded-[3px] bg-[color-mix(in_srgb,var(--ink-strong)_11%,transparent)]"
        ></div>
        <div class="cf-range-fill absolute top-[13px] h-1.5 bg-(--ink-strong)"></div>
        <input data-part="minimum" type="range" min="0" max="300" step="5" value="60" aria-label="Minimum">
        <input data-part="maximum" type="range" min="0" max="300" step="5" value="180" aria-label="Maximum">
      </div>
      <div
        style="display: flex; justify-content: space-between; margin-top: 6px"
        class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
      >
        <span>$0</span>
        <span>$300 or more</span>
      </div>
      <div style="display: flex; align-items: center; gap: 16px; margin-top: 22px">
        <button
          data-part="clear"
          class="inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          type="button"
          id="rgx"
          style="margin-right: auto"
        >Clear</button>
        <button
          data-part="show"
          class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          type="button"
          id="rgb"
          data-do="toast:Shows the stays"
        ></button>
      </div>
    </div>
  `,
})
export class RangeSlider {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var H = [2, 4, 7, 11, 16, 22, 28, 31, 34, 30, 27, 24, 22, 18, 15, 13, 11, 9, 8, 6, 5, 4, 3, 3, 2, 2, 1, 1, 1, 2],
        hist = query("#hist"),
        rg = query("#rg"),
        ins = rg.querySelectorAll("input"),
        fill = rg.querySelector(".cf-range-fill"),
        v = query("#rgv"),
        b = query("#rgb");
      H.forEach(function (h) {
        var i = document.createElement("i");
        i.style.height = (h / 34) * 100 + "%";
        hist.appendChild(i);
      });
      var bars = hist.querySelectorAll("i");
      function draw(e) {
        var a = +ins[0].value,
          z = +ins[1].value;
        if (a > z - 10) {
          if (e && e.target === ins[0]) ins[0].value = a = z - 10;
          else ins[1].value = z = a + 10;
        }
        fill.style.left = a / 3 + "%";
        fill.style.right = 100 - z / 3 + "%";
        var n = 0;
        bars.forEach(function (x, k) {
          var lo = k * 10,
            inn = lo >= a && lo < z;
          x.classList.toggle("in", inn);
          if (inn) n += H[k];
        });
        v.textContent = "$" + a + " to " + (z >= 300 ? "$300 or more" : "$" + z);
        b.textContent = "Show " + n + " stays";
      }
      ins.forEach(function (i) {
        i.addEventListener("input", draw);
      });
      query("#rgx").onclick = function () {
        /* both ends glide back to where they started */
        var a = +ins[0].value,
          z = +ins[1].value,
          t0 = performance.now(),
          ms = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 360;
        requestAnimationFrame(function f(now) {
          var k = ms ? Math.min(1, Math.max(0, now - t0) / ms) : 1,
            e = 1 - Math.pow(1 - k, 3);
          ins[0].value = a * (1 - e);
          ins[1].value = z + (300 - z) * e;
          draw();
          if (k < 1) requestAnimationFrame(f);
        });
      };
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
