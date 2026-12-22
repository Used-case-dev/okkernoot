// @ts-nocheck
/* FunnelChart from Okkernoot, https://okkernoot.dev/lib/#/c/FunnelChart. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-funnel-chart",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 22px 28px; width: 100%; max-width: 696px; margin: 0 auto; box-sizing: border-box">
      <div
        class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin-bottom: 14px"
      >From visit to member, November</div>
      <div class="flex flex-col gap-0 max-w-160" id="fn"></div>
    </div>
  `,
})
export class FunnelChart {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var D = [
          ["Visitors", 12400],
          ["Sign-up started", 2980],
          ["Account made", 1860],
          ["Trial class booked", 620],
          ["Became a member", 148],
        ],
        mx = D[0][1],
        op = [18, 32, 48, 68, 100],
        h = "";
      D.forEach(function (d, i) {
        if (i)
          h +=
            '<div class="cf-funnel-drop grid grid-cols-[160px_minmax(0,1fr)_90px] items-center gap-4 h-5.5 text-[12px]/[16px] font-normal text-(--ink-faint) [font-feature-settings:normal] max-[520px]:gap-2.5 max-[520px]:grid-cols-[90px_minmax(0,1fr)_54px] [&_span]:text-center"><span></span><span>' +
            Math.round((d[1] / D[i - 1][1]) * 100) +
            "% goes on</span><span></span></div>";
        h +=
          '<div class="cf-funnel-s grid grid-cols-[160px_minmax(0,1fr)_90px] items-center gap-4 h-11 max-[520px]:gap-2.5 max-[520px]:grid-cols-[90px_minmax(0,1fr)_54px] [&>span]:text-[13.5px]/[20px] [&>span]:font-normal [&>span]:text-(--ink-strong) [&>span]:[font-feature-settings:normal] [&>b]:text-[14px]/[20px] [&>b]:text-right [&>b]:font-normal [&>b]:text-(--ink-strong) [&>b]:tabular-nums [&>b]:[font-feature-settings:normal]"><span>' +
          d[0] +
          '</span><div class="cf-funnel-bar flex justify-center h-7 [&_i]:rounded-[6px] [&_i]:block [&_i]:h-full [&_i]:bg-(--ink-strong) [&_i]:origin-[center] [&_i]:animate-[cf-grow-x_700ms_var(--ease-out)_backwards]"><i style="width:' +
          Math.max(2, (d[1] / mx) * 100) +
          "%;background:color-mix(in srgb,var(--ink-strong) " +
          op[i] +
          "%,var(--surface-chip));animation-delay:" +
          i * 90 +
          'ms"></i></div><b>' +
          d[1].toLocaleString("en-US") +
          "</b></div>";
      });
      query("#fn").innerHTML = h;
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
