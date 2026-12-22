// @ts-nocheck
/* LineChart from Okkernoot, https://okkernoot.dev/lib/#/c/LineChart. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-line-chart",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 28px; width: 100%; max-width: 660px; margin: 0 auto; box-sizing: border-box">
      <div style="display: flex; align-items: flex-end; margin-bottom: 18px">
        <div>
          <div
            class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >Sign-ups</div>
          <div
            class="text-[44px]/[48px] font-light tracking-[-.035em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
            id="lnv"
          ></div>
        </div>
        <div
          class="cf-tabs flex gap-(--space-6) [&_button]:p-0 [&_button]:border-0 [&_button]:text-[13px]/[18px] [&_button]:font-medium [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-faint) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-fast)] [&_button]:[font-feature-settings:normal] [&_button:hover]:text-(--ink-strong) [&_button[aria-pressed=true]]:text-(--accent-ink)"
          style="margin-left: auto"
        >
          <button type="button" aria-pressed="false">Week</button>
          <button type="button" aria-pressed="true">Month</button>
          <button type="button" aria-pressed="false">Year</button>
        </div>
      </div>
      <div class="cf-line relative h-45">
        <svg class="block size-full overflow-visible" id="ln" viewBox="0 0 600 170" preserveAspectRatio="none"></svg>
        <div
          class="cf-line-x absolute inset-y-0 w-px [background:var(--line)] opacity-0 [transition:opacity_var(--dur-fast)] pointer-events-none [.cf-line:hover_&]:opacity-100"
        ></div>
        <div
          class="cf-line-tip absolute py-1 px-2 rounded-[6px] bg-(--action) text-[12px]/[16px] text-(--on-action) font-medium whitespace-nowrap transform-[translate(-50%,-130%)] opacity-0 [transition:opacity_var(--dur-fast)] pointer-events-none [font-feature-settings:normal] [.cf-line:hover_&]:opacity-100"
        ></div>
      </div>
    </div>
  `,
})
export class LineChart {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var s = query("#ln"),
        box = s.parentNode,
        W = 600,
        H = 170,
        mx,
        d,
        U = "";
      var D = {
        Week: ["312", [38, 44, 41, 52, 47, 36, 54], "per day"],
        Month: ["1,204", [12, 14, 13, 18, 17, 22, 21, 26, 24, 31, 29, 35, 33, 40, 38, 46, 44, 52, 57, 55, 63], "per day"],
        Year: ["9.860", [420, 468, 512, 590, 640, 712, 770, 812, 905, 1012, 1108, 1204], "per month"],
      };
      function x(i) {
        return (i / (d.length - 1)) * W;
      }
      function y(v) {
        return H - (v / mx) * H;
      }
      function draw(k) {
        d = D[k][1];
        U = D[k][2];
        mx = Math.max.apply(null, d) * 1.12;
        query("#lnv").textContent = D[k][0];
        var p = d
          .map(function (v, i) {
            return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1);
          })
          .join(" ");
        s.innerHTML =
          '<defs><linearGradient id="lf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--grad-sky)" stop-opacity=".9"/><stop offset="1" stop-color="var(--grad-sky)" stop-opacity="0"/></linearGradient></defs><path d="' +
          p +
          " L" +
          W +
          " " +
          H +
          " L0 " +
          H +
          ' Z" fill="url(#lf)"/><path class="path [.cf-line_&]:fill-none [.cf-line_&]:stroke-(--ink-strong) [.cf-line_&]:[stroke-width:1.5] [.cf-line_&]:[stroke-linejoin:round] [.cf-line_&]:[stroke-dasharray:2000] [.cf-line_&]:[stroke-dashoffset:2000] [.cf-line_&]:animate-[cf-draw_1.6s_var(--ease-out)_forwards]" d="' +
          p +
          '"/>';
      }
      var xl = box.querySelector(".cf-line-x"),
        tip = box.querySelector(".cf-line-tip");
      box.addEventListener("mousemove", function (e) {
        var r = box.getBoundingClientRect(),
          f = (e.clientX - r.left) / r.width,
          i = Math.max(0, Math.min(d.length - 1, Math.round(f * (d.length - 1)))),
          px = (i / (d.length - 1)) * r.width;
        xl.style.left = px + "px";
        tip.style.left = px + "px";
        tip.style.top = (y(d[i]) / H) * r.height + "px";
        tip.textContent = d[i].toLocaleString("en-US") + " " + U;
      });
      box.parentNode.querySelector(".cf-tabs").addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        this.querySelectorAll("button").forEach(function (z) {
          z.setAttribute("aria-pressed", z === b);
        });
        ContentFirst.smooth(function () {
          draw(b.textContent);
        });
      });
      draw("Month");
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
