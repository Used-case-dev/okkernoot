// @ts-nocheck
/* ActivityHeatmap from Okkernoot, https://okkernoot.dev/lib/#/c/ActivityHeatmap. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-activity-heatmap",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 24px 28px">
      <div class="flex items-end gap-6 mb-4.5 [&>:first-child]:mr-auto">
        <div>
          <div
            class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >Bookings in the past year</div>
          <div
            class="text-[44px]/[48px] font-light tracking-[-.035em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
            style="font-size: 34px; line-height: 40px"
            id="hmt"
          ></div>
        </div>
      </div>
      <div class="cf-chart relative">
        <div class="px-0.5 pt-1 pb-0.5 overflow-x-auto" id="hmw">
          <div
            class="grid grid-flow-col h-4.5 text-[11.5px]/[16px] font-normal text-(--ink-faint) [grid-auto-columns:14px] [font-feature-settings:normal] [&_span]:whitespace-nowrap"
            id="hmm"
          ></div>
          <div
            class="grid grid-flow-col grid-rows-[repeat(7,11px)] gap-[3px] [&_i]:size-[11px] [&_i]:rounded-[3px] [&_i]:bg-(--surface-chip) [&_i[data-l='1']]:bg-[color-mix(in_srgb,var(--ink-strong)_18%,var(--surface-chip))] [&_i[data-l='2']]:bg-[color-mix(in_srgb,var(--ink-strong)_40%,var(--surface-chip))] [&_i[data-l='3']]:bg-[color-mix(in_srgb,var(--ink-strong)_65%,var(--surface-chip))] [&_i[data-l='4']]:bg-(--ink-strong) [&_i:hover]:shadow-[0_0_0_1.5px_var(--surface),0_0_0_2.5px_var(--ink-strong)]"
            id="hm"
          ></div>
        </div>
        <div
          class="absolute z-10 py-1.5 px-2.5 rounded-[8px] bg-(--action) text-[12.5px]/[17px] text-(--on-action) font-normal whitespace-nowrap tabular-nums pointer-events-none transform-[translate(-50%,calc(-100%_-_10px))] opacity-0 [transition:opacity_var(--dur-fast)] [font-feature-settings:normal] [&_b]:font-medium [&.on]:opacity-100"
          id="hmtip"
        ></div>
      </div>
      <div style="display: flex; justify-content: flex-end; margin-top: 10px">
        <div
          class="flex items-center gap-[3px] text-[12px]/[16px] font-normal text-(--ink-faint) [font-feature-settings:normal] [&_i]:size-[11px] [&_i]:rounded-[3px]"
        >Less<i style="background: var(--surface-chip)"></i><i style="background: color-mix(in srgb, var(--ink-strong) 18%, var(--surface-chip))"></i><i style="background: color-mix(in srgb, var(--ink-strong) 40%, var(--surface-chip))"></i><i style="background: color-mix(in srgb, var(--ink-strong) 65%, var(--surface-chip))"></i><i style="background: var(--ink-strong)"></i>More</div>
      </div>
    </div>
  `,
})
export class ActivityHeatmap {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var el = query("#hm"),
        mm = query("#hmm"),
        tip = query("#hmtip"),
        wrap = query("#hmw"),
        end = new Date(2026, 11, 21),
        start = new Date(end);
      start.setDate(start.getDate() - 363 - ((end.getDay() + 6) % 7));
      var MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        DN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        seed = 7,
        tot = 0,
        h = "",
        months = "",
        lastM = -1,
        col = 0,
        lastC = -9;
      function rnd() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      }
      for (var d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        var wd = (d.getDay() + 6) % 7;
        if (wd === 0) {
          if (d.getMonth() !== lastM && col >= lastC + 3) {
            lastC = col;
            months += '<span style="grid-column:' + (col + 1) + '">' + MN[d.getMonth()] + "</span>";
            lastM = d.getMonth();
          }
          col++;
        }
        var base = wd < 5 ? 3.2 : 1.4,
          sum = d.getMonth() > 5 && d.getMonth() < 8 ? 0.5 : 1,
          n = Math.max(0, Math.round(rnd() * base * 2.2 * sum)),
          l = n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 6 ? 3 : 4;
        tot += n;
        h +=
          '<i data-l="' +
          l +
          '" data-n="' +
          n +
          '" data-d="' +
          DN[d.getDay()] +
          " " +
          d.getDate() +
          " " +
          MN[d.getMonth()] +
          '"></i>';
      }
      el.innerHTML = h;
      mm.innerHTML = months;
      query("#hmt").textContent = tot.toLocaleString("en-US");
      el.addEventListener("mouseover", function (e) {
        var i = e.target.closest("i");
        if (!i) return;
        var r = i.getBoundingClientRect(),
          p = el.closest(".cf-chart").getBoundingClientRect();
        tip.innerHTML = "<b>" + i.dataset.n + (i.dataset.n === "1" ? " booking" : " bookings") + "</b> at " + i.dataset.d;
        tip.style.left = r.left - p.left + r.width / 2 + "px";
        tip.style.top = r.top - p.top + "px";
        tip.classList.add("on");
      });
      el.addEventListener("mouseleave", function () {
        tip.classList.remove("on");
      });
      wrap.scrollLeft = wrap.scrollWidth;
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
