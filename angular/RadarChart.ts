// @ts-nocheck
/* RadarChart from Okkernoot, https://okkernoot.dev/lib/#/c/RadarChart. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-radar-chart",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css", "./RadarChart.css"],
  template: `
    <div style="padding: 22px 28px">
      <div class="flex items-end gap-6 mb-4.5 [&>:first-child]:mr-auto">
        <div
          class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        >Rated by members, scale 1 to 5</div>
        <div
          class="flex flex-wrap gap-y-1.5 gap-x-4 text-[12.5px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        >
          <span
            class="inline-flex items-center gap-1.5 before:size-2 before:rounded-[2px] before:bg-(--c)"
            style="--c: var(--ink-strong)"
          >Light Room</span>
          <span
            class="inline-flex items-center gap-1.5 before:size-2 before:rounded-[2px] before:bg-(--c)"
            style="--c: var(--ink-faint)"
          >Average studio</span>
        </div>
      </div>
      <div
        class="relative [&_text]:text-[11.5px] [&_text]:leading-[normal] [&_text]:font-normal [&_text]:fill-(--ink-faint) [&_text]:[font-feature-settings:normal]"
        style="display: flex; justify-content: center"
      >
        <svg
          class="block overflow-visible"
          id="rd"
          viewBox="-170 -140 340 280"
          width="420"
          height="320"
          style="max-width: 100%; height: auto"
          role="img"
          aria-label="Rating on six points"
        ></svg>
      </div>
    </div>
  `,
})
export class RadarChart {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var A = ["Teachers", "Schedule", "Price", "Room", "Booking", "Mood"],
        S = [
          [4.8, 4.1, 3.6, 4.5, 4.7, 4.9],
          [4.2, 3.6, 3.9, 3.8, 3.4, 4.1],
        ],
        R = 110,
        s = query("#rd"),
        h = "";
      function pt(i, v) {
        var a = -Math.PI / 2 + (i / A.length) * Math.PI * 2;
        return [(Math.cos(a) * R * v) / 5, (Math.sin(a) * R * v) / 5];
      }
      for (var r = 1; r <= 5; r++)
        h +=
          '<polygon points="' +
          A.map(function (_, i) {
            return pt(i, r).join(",");
          }).join(" ") +
          '" fill="none" stroke="var(--line)"/>';
      A.forEach(function (a, i) {
        var p = pt(i, 5),
          q = pt(i, 5.75);
        h +=
          '<line x1="0" y1="0" x2="' +
          p[0] +
          '" y2="' +
          p[1] +
          '" stroke="var(--line)"/><text x="' +
          q[0] +
          '" y="' +
          (q[1] + 4) +
          '" text-anchor="' +
          (Math.abs(q[0]) < 5 ? "middle" : q[0] > 0 ? "start" : "end") +
          '" style="fill:var(--ink-muted);font-size:12px">' +
          a +
          "</text>";
      });
      S.slice()
        .reverse()
        .forEach(function (v, k) {
          var me = k === 1;
          h +=
            '<polygon points="' +
            v
              .map(function (x, i) {
                return pt(i, x).join(",");
              })
              .join(" ") +
            '" fill="' +
            (me ? "color-mix(in srgb, var(--ink-strong) 8%, transparent)" : "none") +
            '" stroke="' +
            (me ? "var(--ink-strong)" : "var(--ink-faint)") +
            '" stroke-width="' +
            (me ? 1.6 : 1.2) +
            '"' +
            (me ? "" : ' stroke-dasharray="4 4"') +
            ' stroke-linejoin="round" style="transform-origin:0 0;animation:cf-radar 700ms var(--ease-out) backwards"/>';
          if (me)
            v.forEach(function (x, i) {
              var p = pt(i, x);
              h +=
                '<circle cx="' +
                p[0] +
                '" cy="' +
                p[1] +
                '" r="3" fill="var(--ink-strong)"><title>' +
                A[i] +
                ": " +
                String(x).replace(".", ",") +
                "</title></circle>";
            });
        });
      s.innerHTML = "" + h;
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
