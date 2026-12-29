// @ts-nocheck
/* CompareLines from Okkernoot, https://okkernoot.dev/lib/#/c/CompareLines. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-compare-lines",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "CompareLines" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
      style="min-height: 440px; padding: 28px 20px"
    >
      <div
        class="w-[min(760px,100%)] text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_svg]:overflow-visible [&_svg]:block [&_svg]:w-full [&_svg]:h-57.5"
        id="cl2"
      >
        <div class="m-0 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong)">Customers</div>
        <div class="flex flex-wrap gap-y-1.5 gap-x-8 mx-0 mt-2 mb-3">
          <span><i
              class="inline-block w-3.5 h-px mr-1.5 rounded-full align-middle"
              style="background: var(--data)"
            ></i>New<b
              class="block text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) tabular-nums"
            >534</b></span>
          <span><i
              class="inline-block w-3.5 h-px mr-1.5 rounded-full align-middle"
              style="background: var(--ink-faint)"
            ></i>Returning<b
              class="block text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) tabular-nums"
            >114</b></span>
        </div>
        <div class="cf-duo-c relative">
          <svg viewBox="0 0 760 230" preserveAspectRatio="none"></svg>
          <div class="cf-duo-l absolute inset-y-0 w-px bg-(--ink-faint) opacity-0 pointer-events-none"></div>
          <div
            class="cf-duo-t absolute top-0 py-2 px-3 rounded-[12px] bg-(--action) text-[12px]/[16px] text-(--on-action) font-normal whitespace-nowrap pointer-events-none opacity-0 transition-opacity duration-150 ease-[ease]"
          ></div>
        </div>
        <div style="display: flex; justify-content: space-between; margin-top: 8px">
          <span>Dec 8</span>
          <span>Dec 11</span>
          <span>Dec 14</span>
          <span>Dec 17</span>
          <span>Dec 21</span>
        </div>
      </div>
    </div>
  `,
})
export class CompareLines {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var A = [8, 9, 30, 33, 29, 31, 40, 44, 60, 58, 46, 52, 41, 53],
        B = [3, 4, 6, 13, 14, 11, 12, 17, 22, 18, 15, 19, 16, 21],
        w = query("#cl2"),
        s = w.querySelector("svg"),
        box = w.querySelector(".cf-duo-c"),
        l = w.querySelector(".cf-duo-l"),
        t = w.querySelector(".cf-duo-t"),
        n = A.length;
      function X(i) {
        return (i * 760) / (n - 1);
      }
      function Y(v) {
        return 220 - v * 3.3;
      }
      function p(d) {
        return d
          .map(function (v, i) {
            return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v);
          })
          .join("");
      }
      var g = "";
      for (var i = 0; i < 4; i++)
        g += '<path d="M0 ' + (20 + i * 66) + 'H760" stroke="var(--line)" vector-effect="non-scaling-stroke"/>';
      s.innerHTML =
        '<defs><linearGradient id="clg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--data)" stop-opacity=".12"/><stop offset="1" stop-color="var(--data)" stop-opacity="0"/></linearGradient></defs>' +
        g +
        '<path d="' +
        p(A) +
        'V220H0Z" fill="url(#clg)"/><path d="' +
        p(B) +
        '" fill="none" stroke="var(--ink-faint)" stroke-width="1" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><path d="' +
        p(A) +
        '" fill="none" stroke="var(--data)" stroke-width="1" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>';
      function show(e) {
        var r = box.getBoundingClientRect(),
          i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * (n - 1)))),
          x = (i / (n - 1)) * r.width;
        l.style.left = x + "px";
        t.innerHTML = "December " + (8 + i) + "<br>" + A[i] + " new, " + B[i] + " returning";
        t.style.left = Math.max(0, Math.min(r.width - t.offsetWidth, x - t.offsetWidth / 2)) + "px";
        l.style.opacity = t.style.opacity = 1;
      }
      box.addEventListener("pointermove", show);
      box.addEventListener("pointerdown", show);
      box.addEventListener("pointerleave", function () {
        l.style.opacity = t.style.opacity = 0;
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
