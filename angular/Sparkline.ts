// @ts-nocheck
/* Sparkline from Okkernoot, https://okkernoot.dev/lib/#/c/Sparkline. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-sparkline",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Sparkline" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 22px 28px; width: 100%; max-width: 676px; margin: 0 auto; box-sizing: border-box">
      <div
        class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin-bottom: 4px"
      >Last 30 days</div>
      <svg width="0" height="0" style="position: absolute" aria-hidden="true">
        <defs>
          <linearGradient id="spf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--ink-strong)" stop-opacity=".14"></stop>
            <stop offset="1" stop-color="var(--ink-strong)" stop-opacity="0"></stop>
          </linearGradient>
        </defs>
      </svg>
      <div class="max-w-155" id="spr"></div>
    </div>
  `,
})
export class Sparkline {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var D = [
        ["Bookings", "1.284", "+12%", 0, [30, 34, 31, 38, 36, 41, 39, 44, 43, 47, 46, 52]],
        ["New members", "86", "+4%", 0, [6, 8, 7, 7, 9, 8, 6, 9, 8, 10, 9, 9]],
        ["Cancellations", "9", "+2", 1, [3, 2, 2, 3, 2, 4, 3, 3, 4, 4, 5, 5]],
        ["Occupancy", "78%", "+3%", 0, [70, 71, 69, 73, 72, 74, 75, 74, 76, 77, 76, 78]],
        ["Revenue per member", "$84", "-1%", 1, [86, 87, 85, 86, 84, 85, 85, 84, 83, 85, 84, 84]],
      ];
      var W = 120,
        H = 28;
      function path(v) {
        var mn = Math.min.apply(0, v),
          mx = Math.max.apply(0, v),
          r = mx - mn || 1;
        return v
          .map(function (y, i) {
            return (
              (i ? "L" : "M") +
              ((i / (v.length - 1)) * W).toFixed(1) +
              " " +
              (H - 2 - ((y - mn) / r) * (H - 4)).toFixed(1)
            );
          })
          .join("");
      }
      query("#spr").innerHTML = D.map(function (d) {
        var p = path(d[4]);
        return (
          '<div class="cf-sparkrow grid grid-cols-[minmax(0,1fr)_120px_90px_70px] items-center gap-4 h-13 max-[520px]:grid-cols-[minmax(0,1fr)_70px_64px] [&_b]:overflow-hidden [&_b]:text-[14px]/[20px] [&_b]:font-normal [&_b]:text-(--ink-strong) [&_b]:text-ellipsis [&_b]:whitespace-nowrap [&_b]:[font-feature-settings:normal] [&_svg]:overflow-visible [&_svg]:w-30 [&_svg]:h-7 [&_path]:fill-none [&_path]:stroke-(--ink-strong) [&_path]:[stroke-width:1.4] [&_path]:[stroke-linecap:round] [&_path]:[stroke-linejoin:round] max-[520px]:[&&_svg]:w-17.5 [.cf-sparkrow+&]:shadow-[0_-1px_0_var(--line)]"><b>' +
          d[0] +
          '</b><svg viewBox="0 0 ' +
          W +
          " " +
          H +
          '" preserveAspectRatio="none" aria-hidden="true"><path class="a [.cf-sparkrow_&]:stroke-none [.cf-sparkrow_&]:[fill:url(#spf)]" d="' +
          p +
          "L" +
          W +
          " " +
          H +
          "L0 " +
          H +
          'Z"/><path d="' +
          p +
          '"/></svg><span class="v [.cf-sparkrow_&]:text-[14px]/[20px] [.cf-sparkrow_&]:text-right [.cf-sparkrow_&]:font-normal [.cf-sparkrow_&]:text-(--ink-strong) [.cf-sparkrow_&]:tabular-nums [.cf-sparkrow_&]:[font-feature-settings:normal]">' +
          d[1] +
          '</span><span class="d [.cf-sparkrow_&]:text-[12.5px]/[16px] [.cf-sparkrow_&]:text-right [.cf-sparkrow_&]:font-medium [.cf-sparkrow_&]:text-(--success) [.cf-sparkrow_&]:tabular-nums [.cf-sparkrow_&]:[font-feature-settings:normal] max-[520px]:[.cf-sparkrow_&]:hidden [.cf-sparkrow_&.is-down]:text-(--danger)' +
          (d[3] ? " is-down" : "") +
          '">' +
          d[2] +
          "</span></div>"
        );
      }).join("");
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
