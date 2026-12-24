// @ts-nocheck
/* UptimeStatus from Okkernoot, https://okkernoot.dev/lib/#/c/UptimeStatus. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-uptime-status",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "UptimeStatus" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 22px 28px; width: 100%; max-width: 820px; margin: 0 auto; box-sizing: border-box">
      <div
        class="flex items-center gap-3 mb-5.5 py-4.5 px-5 rounded-(--radius-xl) bg-(--surface-sunk) text-[17px]/[24px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
      ><i
          class="size-2.5 rounded-full bg-(--success) shadow-[0_0_0_1px_color-mix(in_srgb,var(--success)_20%,transparent)]"
        ></i>Everything works<small class="ml-auto text-[12.5px] text-(--ink-muted)">Updated 19:58</small></div>
      <div id="upl"></div>
      <div
        class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin: 22px 0 6px"
      >Last problem</div>
      <div
        class="relative pl-7 before:inset-y-2.5 before:absolute before:left-[7px] before:w-px before:[background:var(--line)]"
      >
        <div
          class="relative px-0 pt-3.5 pb-1.5 text-[15px]/[24px] font-medium text-(--ink-strong) [font-feature-settings:normal] before:size-[7px] before:rounded-full before:absolute before:-left-6 before:top-[23px] before:bg-(--ink-faint)"
        >December 12</div>
        <div
          data-part="event"
          class="relative flex items-center gap-3 w-fit max-w-[calc(100%_+_10px)] -ml-2.5 py-[9px] px-2.5 rounded-(--radius-md) text-[14.5px]/[22px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:bg-(--ink-faint) before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)]"
        >Bookings were slow for 14 minutes. Solved by clearing a full queue.<time class="ml-1 text-[12px]/[16px] font-normal text-(--ink-faint) tabular-nums">09:12</time></div>
      </div>
    </div>
  `,
})
export class UptimeStatus {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var S = [
          ["Website", "100%", []],
          ["Booking and paying", "99,98%", [[78, "w", "Dec 12, slow for 14 minutes"]]],
          [
            "Mails",
            "99,91%",
            [
              [41, "e", "Nov 2, no mails for 38 minutes"],
              [42, "w", "Nov 3, delayed"],
            ],
          ],
          ["App", "100%", []],
        ],
        L = query("#upl");
      L.innerHTML = S.map(function (s) {
        var bars = "";
        for (var i = 0; i < 90; i++) {
          var hit = s[2].filter(function (x) {
            return x[0] === i;
          })[0];
          bars +=
            '<rect x="' +
            i * 10 +
            '" y="0" width="8" height="28" rx="2"' +
            (hit ? ' class="' + hit[1] + '"' : "") +
            "><title>" +
            (hit ? hit[2] : "No problems") +
            "</title></rect>";
        }
        return (
          '<div class="cf-svc py-3 px-0 [.cf-svc+&]:shadow-[0_-1px_0_var(--line)]"><div class="cf-svc-h flex items-center justify-between mb-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal] [&_span]:text-[12.5px] [&_span]:text-(--ink-muted) [&_span]:tabular-nums">' +
          s[0] +
          "<span>" +
          s[1] +
          '</span></div><svg class="cf-bars90 block w-full h-7 overflow-visible [&_rect]:fill-(--chart-green) [&_rect]:[transition:opacity_var(--dur-fast)] [&_rect.w]:fill-(--chart-amber) [&_rect.e]:fill-(--chart-rose) [&:hover_rect:not(:hover)]:opacity-60" viewBox="0 0 898 28" preserveAspectRatio="none" role="img" aria-label="' +
          s[0] +
          ', 90 days">' +
          bars +
          '</svg><div class="cf-bars90-l flex justify-between mt-1.5 text-[12px]/[16px] font-normal text-(--ink-faint) [font-feature-settings:normal]"><span>90 days ago</span><span>Today</span></div></div>'
        );
      }).join("");
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
