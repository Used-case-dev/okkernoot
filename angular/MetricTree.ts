// @ts-nocheck
/* MetricTree from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTree. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-metric-tree",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "MetricTree" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="w-full max-w-240 my-0 mx-auto py-0 px-3.5 text-[14.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
      id="mt"
    >
      <div
        class="cf-mtr-t text-center [&_strong]:text-[length:clamp(56px,9vw,92px)]/none [&_strong]:block [&_strong]:font-normal [&_strong]:tracking-[-.075em] [&_strong]:text-(--ink-strong) [&_strong]:tabular-nums"
      ><strong></strong><span class="block mt-2.5 text-[16px]" aria-live="polite"></span></div>
      <svg
        class="block w-full h-16 max-[680px]:hidden"
        viewBox="0 0 900 64"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          class="fill-none stroke-(--ink-faint) stroke-2"
          vector-effect="non-scaling-stroke"
          d="M450 8V26Q450 38 438 38H162Q150 38 150 50V64M450 8V64M450 8V26Q450 38 462 38H738Q750 38 750 50V64"
        ></path>
      </svg>
      <div
        class="cf-mtr-g grid grid-cols-3 gap-3 max-[680px]:gap-2 max-[680px]:grid-cols-[minmax(0,1fr)] max-[680px]:mt-6 [&>div]:px-5.5 [&>div]:rounded-[28px] [&>div]:pt-5 [&>div]:pb-4.5 [&>div]:bg-(--surface-sunk) [&_b]:text-[15px]/[21px] [&_b]:font-medium [&_b]:text-(--ink-strong) [&_strong]:mx-0 [&_strong]:text-[38px]/[42px] [&_strong]:block [&_strong]:mt-[5px] [&_strong]:mb-2.5 [&_strong]:font-normal [&_strong]:tracking-[-.06em] [&_strong]:text-(--ink-strong) [&_strong]:tabular-nums [&_small]:[font:inherit] max-[680px]:[&&>div]:px-4.5 max-[680px]:[&>div]:grid max-[680px]:[&>div]:grid-cols-[minmax(0,1fr)_auto] max-[680px]:[&&>div]:pt-3.5 max-[680px]:[&&>div]:pb-3 max-[680px]:[&&_strong]:m-0 max-[680px]:[&_strong]:col-2 max-[680px]:[&_strong]:row-[1_/_3] max-[680px]:[&&_strong]:text-[32px] max-[680px]:[&_input]:col-span-full"
      ></div>
    </div>
  `,
})
export class MetricTree {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#mt"),
        g = w.querySelector(".cf-mtr-g"),
        big = w.querySelector(".cf-mtr-t strong"),
        s = w.querySelector(".cf-mtr-t span"),
        B = [
          [4200, 2500, 7000, 100, "Visitors", "people a month"],
          [3.2, 1, 7, 0.1, "Buy something", "out of 100 people"],
          [38, 20, 70, 1, "Spend", "dollars each time"],
        ],
        V = B.map(function (b) {
          return b[0];
        }),
        shown = 0,
        raf;
      function f(i, v) {
        return i === 0 ? v.toLocaleString("en-US") : i === 1 ? v.toFixed(1) + "%" : "$" + v;
      }
      function tot(v) {
        return ((v[0] * v[1]) / 100) * v[2];
      }
      g.innerHTML = B.map(function (b, i) {
        return (
          "<div><b>" +
          b[4] +
          '</b><strong></strong><small></small><input data-part=slider class="cf-slider block w-full h-8 m-0 bg-transparent bg-none appearance-none cursor-grab outline-none touch-pan-y [&::-webkit-slider-runnable-track]:rounded-[3px] [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:[background:linear-gradient(var(--ink-strong),var(--ink-strong))_0_0_/_calc(16px_+_(100%_-_32px)_*_var(--v,50)_/_100)_100%_no-repeat,color-mix(in_srgb,var(--ink-strong)_11%,transparent)] [&::-moz-range-track]:rounded-[3px] [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:[background:linear-gradient(var(--ink-strong),var(--ink-strong))_0_0_/_calc(16px_+_(100%_-_32px)_*_var(--v,50)_/_100)_100%_no-repeat,color-mix(in_srgb,var(--ink-strong)_11%,transparent)] [&::-webkit-slider-thumb]:rounded-[11px] [&::-webkit-slider-thumb]:[-webkit-appearance:none] [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:h-5.5 [&::-webkit-slider-thumb]:-mt-2 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.1),0_1px_2px_rgba(10,10,11,.1),0_4px_12px_rgba(10,10,11,.16)] [&::-webkit-slider-thumb]:[transition:transform_.35s_var(--ease-spring),box-shadow_.2s] [&::-moz-range-thumb]:rounded-[11px] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:w-8 [&::-moz-range-thumb]:h-5.5 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.1),0_1px_2px_rgba(10,10,11,.1),0_4px_12px_rgba(10,10,11,.16)] [&::-moz-range-thumb]:[transition:transform_.35s_var(--ease-spring),box-shadow_.2s] active:cursor-grabbing disabled:opacity-40 disabled:cursor-default [&:active::-webkit-slider-thumb]:transform-[scale(1.16)] [&:active::-webkit-slider-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.08),0_6px_18px_rgba(10,10,11,.2)] [&:active::-moz-range-thumb]:transform-[scale(1.16)] [&:active::-moz-range-thumb]:shadow-[0_0_0_.5px_rgba(10,10,11,.08),0_6px_18px_rgba(10,10,11,.2)] [&:focus-visible::-webkit-slider-thumb]:shadow-[0_0_0_1px_var(--ink-strong),0_4px_12px_rgba(10,10,11,.16)] [&:focus-visible::-moz-range-thumb]:shadow-[0_0_0_1px_var(--ink-strong),0_4px_12px_rgba(10,10,11,.16)]" type="range" min="' +
          b[1] +
          '" max="' +
          b[2] +
          '" step="' +
          b[3] +
          '" value="' +
          b[0] +
          '" aria-label="' +
          b[4] +
          '"></div>'
        );
      }).join("");
      function draw(q) {
        V.forEach(function (v, i) {
          var e = g.children[i],
            n = e.querySelector("input"),
            p = (v / B[i][0] - 1) * 100;
          e.querySelector("strong").textContent = f(i, v);
          e.querySelector("small").textContent =
            Math.abs(p) < 0.5 ? B[i][5] : (p > 0 ? "+" : "") + Math.round(p) + "% from now";
          n.style.setProperty("--v", ((v - B[i][1]) / (B[i][2] - B[i][1])) * 100);
        });
        var t = tot(V),
          o = tot(
            B.map(function (b) {
              return b[0];
            }),
          ),
          d = t - o;
        s.textContent =
          Math.abs(d) < 1
            ? "a month. Pull at one of the three"
            : (d > 0
                ? "$" + Math.round(d).toLocaleString("en-US") + " more"
                : "$" + Math.round(-d).toLocaleString("en-US") + " less") + " than now, every month";
        cancelAnimationFrame(raf);
        var a = shown || t;
        (function go() {
          a += (t - a) * 0.25;
          if (Math.abs(t - a) < 1) a = t;
          shown = a;
          big.textContent = "$" + Math.round(a).toLocaleString("en-US");
          if (a !== t) raf = requestAnimationFrame(go);
        })();
      }
      g.oninput = function (e) {
        V[[].indexOf.call(g.children, e.target.parentNode)] = +e.target.value;
        draw();
      };
      g.ondblclick = function (e) {
        if (e.target.matches("input")) {
          var i = [].indexOf.call(g.children, e.target.parentNode);
          V[i] = B[i][0];
          e.target.value = V[i];
          draw();
        }
      };
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
