// @ts-nocheck
/* BarChart from Okkernoot, https://okkernoot.dev/lib/#/c/BarChart. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-bar-chart",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "BarChart" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-bc w-full max-w-180 my-0 mx-auto py-9 px-7 text-[15px]/[22px] font-normal text-(--ink-muted) select-none [font-feature-settings:normal] max-[600px]:py-7 max-[600px]:px-4.5 [&_b]:text-[56px]/[62px] [&_b]:block [&_b]:font-normal [&_b]:tracking-[-.06em] [&_b]:text-(--ink-strong) [&_b]:tabular-nums [&_p]:mt-1 [&_p]:mr-0 [&_p]:mb-0 [&_p]:ml-0.5 [&_p]:min-h-5.5 motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none!"
      id="x-bc"
    >
      <b></b>
      <p aria-live="polite"></p>
      <div
        data-part="bar"
        class="x-bc-c relative flex items-end gap-[7px] h-59 mt-7.5 touch-pan-y cursor-ew-resize outline-none max-[600px]:gap-[5px] [&_div]:text-[13px]/[18px] [&_div]:flex-1 [&_div]:flex [&_div]:flex-col [&_div]:justify-end [&_div]:h-full [&_div]:text-center [&_div]:transition-[color] [&_div]:duration-250 [&_div]:ease-[ease] [&_i]:rounded-[13px] [&_i]:block [&_i]:h-[calc(var(--h)_*_204px)] [&_i]:mb-[9px] [&_i]:bg-(--surface-hover) [&_i]:origin-[50%_100%] [&_i]:[transition:background-color_.3s,height_.7s_var(--spring)] [&_i]:animate-[x-bc-in_.9s_var(--spring)_both] [&_i]:[animation-delay:calc(var(--i)_*_34ms)] max-[600px]:[&&_i]:rounded-[9px] max-[600px]:[&&_div]:text-[12px] [&_.on]:text-(--ink-strong) focus-visible:rounded-[16px] focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
        tabindex="0"
        role="slider"
        aria-label="Sales per month"
        aria-valuemin="1"
        aria-valuemax="12"
      ></div>
    </div>
  `,
})
export class BarChart {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
      /* Point at one month, or pull over several and they add up. */
      var w = query("#x-bc"), n = w.querySelector("b"), p = w.querySelector("p"), c = w.querySelector(".x-bc-c"), M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], V = [4210, 3890, 5120, 5840, 7360, 8140, 9020, 8730, 6480, 5910, 7240, 11380], hi = 11380, a = 11, b = 11, pull = false, at = 0, raf;
      V.forEach(function (v, i) { var d = document.createElement("div"); d.style.setProperty("--h", v / hi); d.style.setProperty("--i", i); d.innerHTML = "<i></i>" + M[i][0]; c.append(d); });
      function put() { var l = Math.min(a, b), h = Math.max(a, b), s = 0; V.forEach(function (v, i) { var on = i >= l && i <= h; showAs(c.children[i], on ? "on" : "", "on", "[.x-bc-c_&.on_i]:bg-(--ink-strong)"); if (on) s += v; }); p.textContent = l === h ? M[l] : M[l] + " to " + M[h] + ", " + (h - l + 1) + " months"; c.setAttribute("aria-valuenow", b + 1); c.setAttribute("aria-valuetext", p.textContent + ", $" + s.toLocaleString("en-US")); cancelAnimationFrame(raf); (function go() { at += (s - at) * .26; if (Math.abs(s - at) < 1) at = s; n.textContent = "$" + Math.round(at).toLocaleString("en-US"); if (at !== s) raf = requestAnimationFrame(go); })(); }
      function find(e) { var r = c.getBoundingClientRect(); return Math.max(0, Math.min(11, Math.floor((e.clientX - r.left) / r.width * 12))); }
      c.onpointerdown = function (e) { pull = true; a = b = find(e); c.setPointerCapture(e.pointerId); put(); }; c.onpointermove = function (e) { var i = find(e); if (pull) { if (i !== b) { b = i; put(); } } else if (e.pointerType !== "touch" && (a === b) && i !== a) { a = b = i; put(); } }; c.onpointerup = c.onpointercancel = function () { pull = false; };
      c.onkeydown = function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); b = Math.max(0, Math.min(11, b + d)); if (!e.shiftKey) a = b; put(); }; put();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
