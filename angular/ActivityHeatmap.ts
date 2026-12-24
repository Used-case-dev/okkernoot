// @ts-nocheck
/* ActivityHeatmap from Okkernoot, https://okkernoot.dev/lib/#/c/ActivityHeatmap. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-activity-heatmap",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ActivityHeatmap" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-ah w-full max-w-260 my-0 mx-auto py-9 px-7 text-[15px]/[22px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[700px]:py-6 max-[700px]:px-4 motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none!"
      id="x-ah"
    >
      <div
        class="flex items-baseline gap-3.5 min-h-12 max-[700px]:gap-0 max-[700px]:grid [&_b]:text-[40px]/[48px] [&_b]:font-normal [&_b]:tracking-[-.055em] [&_b]:text-(--ink-strong) [&_b]:tabular-nums"
        aria-live="polite"
      ><b></b><span></span></div>
      <div
        class="x-ah-g grid grid-flow-col grid-rows-[repeat(7,auto)] gap-[3px] mt-5.5 touch-pan-y max-[700px]:gap-1 [&_i]:rounded-[28%] [&_i]:aspect-square [&_i]:bg-(--surface-chip) [&_i]:relative [&_i]:animate-[x-ah-in_.5s_var(--spring)_both] [&_i]:[animation-delay:calc(var(--d)_*_7ms)] [&_i]:transition-[scale] [&_i]:duration-350 [&_i]:ease-(--spring) [&_i]:after:inset-0 [&_i]:after:absolute [&_i]:after:[border-radius:inherit] [&_i]:after:bg-(--ink-strong) [&_i]:after:opacity-(--v) [&_i.on]:scale-142 [&_i.on]:z-1 [&_i.on]:shadow-[0_0_0_1.5px_var(--surface)]"
        role="img"
      ></div>
      <div
        class="x-ah-m flex mt-3 text-[13.5px]/[19px] [&_span]:overflow-hidden [&_span]:flex-none"
        aria-hidden="true"
      ></div>
    </div>
  `,
})
export class ActivityHeatmap {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage, repeat, showAs }) => {
      var w = query("#x-ah"), b = w.querySelector("b"), t = b.nextElementSibling, g = w.querySelector(".x-ah-g"), m = w.querySelector(".x-ah-m"), day = 864e5, end = new Date(); end.setHours(12, 0, 0, 0); var D = [], old = null, wide = null;
      function rnd(n) { var x = Math.sin(n * 91.7) * 43758.5; return x - Math.floor(x); }
      for (var k = 370; k >= 0; k--) { var d = new Date(end - k * day), q = d.getDay(), n = q === 1 ? 0 : Math.round((6 + (q === 6 ? 13 : q === 0 ? 7 : q === 5 ? 6 : 0) + 6 * Math.sin((d.getMonth() + 9) / 12 * 6.28)) * (.45 + rnd(k) * .95)); if (d.getMonth() === 7 && d.getDate() < 17) n = 0; D.push([d, Math.max(0, n)]); }
      /* A year on a wide screen, the last four months on a phone. */
      function build() { var W = innerWidth > 700; if (W === wide) return; wide = W; var weeks = W ? 53 : 18, last = D.length, first = last - ((weeks - 1) * 7 + ((end.getDay() + 6) % 7) + 1), L = D.slice(Math.max(0, first)), hi = 26, M = [], sum = 0; g.innerHTML = ""; g.style.gridTemplateColumns = "repeat(" + weeks + ", minmax(0, 1fr))"; L.forEach(function (x, i) { var e = document.createElement("i"); e.style.setProperty("--v", x[1] ? (.14 + Math.min(1, x[1] / hi) * .86).toFixed(2) : 0); e.style.setProperty("--d", Math.floor(i / 7) * 2 + i % 7); e.x = x; sum += x[1]; g.append(e); if (i % 7 === 0) { var s = x[0].toLocaleString("en-US", { month: "short" }), z = M[M.length - 1]; if (z && z[0] === s && z[1] < 6) z[1]++; else M.push([s, 1]); } }); m.innerHTML = M.map(function (x) { return '<span style="width:' + x[1] / weeks * 100 + '%">' + (x[1] > 1 ? x[0] : "") + "</span>"; }).join(""); w.total = [sum, W ? "bookings in a year, closed on Monday" : "bookings since " + L[0][0].toLocaleString("en-US", { month: "long" })]; rest(); g.setAttribute("aria-label", w.total.join(" ")); }
      function rest() { if (old) old.className = ""; old = null; b.textContent = w.total[0].toLocaleString("en-US"); t.textContent = w.total[1]; }
      g.onpointermove = g.onpointerdown = function (e) { var i = document.elementFromPoint(e.clientX, e.clientY); if (!i || i.tagName !== "I" || i.parentElement !== g || i === old) return; if (old) old.className = ""; old = i; showAs(i, "on", "on"); b.textContent = i.x[1] || "Closed"; t.textContent = (i.x[1] ? "bookings on " : "on ") + i.x[0].toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); }; g.onpointerleave = rest; build(); onPage(window, "resize", build);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
