// @ts-nocheck
/* FunnelChart from Okkernoot, https://okkernoot.dev/lib/#/c/FunnelChart. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-funnel-chart",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "FunnelChart" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-fc w-full max-w-215 my-0 mx-auto py-10 px-6 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[600px]:py-8 max-[600px]:px-4 [&_b]:text-[length:clamp(24px,3.6vw,40px)]/[1.24] [&_b]:block [&_b]:font-normal [&_b]:tracking-[-.04em] [&_b]:text-(--ink-strong) [&_b]:tabular-nums [&_b]:transition-opacity [&_b]:duration-300 [&_b]:ease-[ease] [&_span]:transition-opacity [&_span]:duration-300 [&_span]:ease-[ease] [&_svg]:overflow-visible [&_svg]:absolute [&_svg]:left-0 [&_svg]:bottom-0 [&_svg]:w-full [&_svg]:h-55 [&_svg]:pointer-events-none [&_path]:fill-[color-mix(in_srgb,var(--data)_16%,var(--surface))] [&_path]:transition-[fill] [&_path]:duration-350 [&_path]:ease-[ease] max-[600px]:[&&_svg]:h-42.5 [&_path.on]:fill-(--data)"
      id="x-fc"
    >
      <div
        class="relative grid grid-cols-4 [&>div]:relative [&>div]:pt-0 [&>div]:pr-3 [&>div]:pb-61.5 [&>div]:pl-1 [&>div]:cursor-default max-[600px]:[&>div]:text-[12px]/[16px] max-[600px]:[&&>div]:pr-1 max-[600px]:[&&>div]:pb-49"
      ></div>
      <p class="min-h-[21px] mx-1 mt-6 mb-0 text-[16px]/[24px] text-(--ink-strong)" aria-live="polite"></p>
    </div>
  `,
})
export class FunnelChart {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-fc"), g = w.firstElementChild, p = w.lastElementChild, S = [["Saw the page", 8420, "8,420 people came by this month"], ["Looked at prices", 3790, "Less than half scrolls down to the prices"], ["Started", 1290, "One in three who saw the prices starts"], ["Paid", 742, "More than half of them stays and pays"]], N = "http://www.w3.org/2000/svg", s = document.createElementNS(N, "svg"), P = [], H = S.map(function (x) { return Math.pow(x[1] / S[0][1], .62); });
      s.setAttribute("viewBox", "0 0 400 100"); s.setAttribute("preserveAspectRatio", "none"); s.setAttribute("aria-hidden", "true");
      S.forEach(function (x, i) { var d = document.createElement("div"); d.innerHTML = "<b>" + x[1].toLocaleString("en-US") + "</b><span>" + x[0] + "</span>"; d.tabIndex = 0; d.style.outline = "0"; d.onpointerenter = d.onfocus = d.onclick = function () { pick(i); }; g.append(d); var q = document.createElementNS(N, "path"); s.append(q); P.push(q); if (i) { var t = document.createElement("em"); t.className = "x-fc-t absolute left-0 bottom-[99px] z-2 py-0.5 px-2 rounded-[12px] bg-(--surface-raised) text-[14px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap shadow-(--shadow-knob) transform-[translateX(-50%)] pointer-events-none max-[600px]:py-0.5 max-[600px]:px-1.5 max-[600px]:bottom-18.5 max-[600px]:text-[12px]"; t.style.left = i * 25 + "%"; t.textContent = Math.round(x[1] / S[i - 1][1] * 100) + "%"; g.append(t); } }); g.append(s);
      function draw(k) { P.forEach(function (q, i) { var a = H[i] * 50 * k, b = (i < 3 ? H[i + 1] : H[i] * .96) * 50 * k, x = i * 100 + (i ? .7 : 0), y = x + 100 - (i < 3 ? .7 : 0), m = x + 62; q.setAttribute("d", "M" + x + " " + (50 - a) + "C" + m + " " + (50 - a) + " " + (m - 14) + " " + (50 - b) + " " + y + " " + (50 - b) + "V" + (50 + b) + "C" + (m - 14) + " " + (50 + b) + " " + m + " " + (50 + a) + " " + x + " " + (50 + a) + "Z"); }); }
      function pick(i) { P.forEach(function (q, k) { q.classList.toggle("on", k === i); }); p.textContent = S[i][2]; } pick(0);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) draw(1); else { var t0; requestAnimationFrame(function go(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 1100); draw(1 - Math.pow(1 - k, 4)); if (k < 1) requestAnimationFrame(go); }); }
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
