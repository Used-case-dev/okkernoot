// @ts-nocheck
/* ScrollArea from Okkernoot, https://okkernoot.dev/lib/#/c/ScrollArea. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-scroll-area",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ScrollArea" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-sa w-full max-w-90 my-0 mx-auto py-10 px-5 text-[16px]/[24px] font-normal text-(--ink) [font-feature-settings:normal] [&_ul]:py-0 [&_ul]:m-0 [&_ul]:pr-4 [&_ul]:pl-0 [&_ul]:list-none [&_li]:py-2 [&_li]:px-4 [&_li]:gap-4 [&_li]:rounded-[16px] [&_li]:flex [&_li]:justify-between [&_li_span]:text-(--ink-muted) [&_li_span]:tabular-nums motion-reduce:[&_*]:transition-none!"
      id="x-sa"
    >
      <h2
        class="mt-0 mr-0 mb-3 ml-4 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong)"
        id="x-sa-h"
      >Time zone</h2>
      <div class="x-sa-w relative h-95">
        <div
          class="x-sa-v h-full overflow-y-auto rounded-[24px] [overscroll-behavior:contain] [scrollbar-width:none] [-webkit-mask:linear-gradient(transparent,#000_var(--a,0px),#000_calc(100%_-_var(--b,32px)),transparent)] [mask:linear-gradient(transparent,#000_var(--a,0px),#000_calc(100%_-_var(--b,32px)),transparent)] [&::-webkit-scrollbar]:hidden focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
          tabindex="0"
          role="region"
          aria-labelledby="x-sa-h"
        >
          <ul></ul>
        </div>
        <div
          class="x-sa-b absolute inset-y-1 right-0 w-3.5 touch-none cursor-default opacity-0 transition-opacity duration-300 ease-[ease] [&.on]:opacity-100 [.x-sa-w:hover_&]:opacity-100 [.x-sa-v:focus-visible+&]:opacity-100"
          aria-hidden="true"
        >
          <i
            class="absolute right-[3px] top-0 w-px bg-(--ink-strong) opacity-50 transition-[width,right,opacity] duration-200 ease-[ease] [.x-sa-b:hover_&]:right-[3px] [.x-sa-b:hover_&]:w-px [.x-sa-b:hover_&]:opacity-100 [.x-sa-b.drag_&]:right-[3px] [.x-sa-b.drag_&]:w-px [.x-sa-b.drag_&]:opacity-100"
          ></i>
        </div>
      </div>
    </div>
  `,
})
export class ScrollArea {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-sa"), v = w.querySelector(".x-sa-v"), bar = w.querySelector(".x-sa-b"), k = bar.firstChild, ul = w.querySelector("ul"), hide, from = null, now = new Date();
      ["Pacific/Honolulu", "America/Anchorage", "America/Los_Angeles", "America/Denver", "America/Chicago", "America/New_York", "America/Sao_Paulo", "Atlantic/Azores", "Europe/Lisbon", "Europe/London", "Europe/Amsterdam", "Europe/Athens", "Europe/Istanbul", "Africa/Cairo", "Africa/Nairobi", "Asia/Dubai", "Asia/Karachi", "Asia/Kolkata", "Asia/Bangkok", "Asia/Singapore", "Asia/Tokyo", "Australia/Sydney", "Pacific/Auckland"].forEach(function (z) { var li = document.createElement("li"), s = document.createElement("span"); s.textContent = now.toLocaleTimeString("en-GB", { timeZone: z, hour: "2-digit", minute: "2-digit" }); li.append(z.split("/")[1].replace("_", " "), s); ul.append(li); });
      function draw() { var h = v.clientHeight, all = v.scrollHeight, room = bar.clientHeight, size = Math.max(32, room * h / all), max = all - h, t = v.scrollTop; bar.hidden = max < 1; k.style.height = size + "px"; k.style.transform = "translateY(" + (max > 0 ? t / max * (room - size) : 0) + "px)"; v.style.setProperty("--a", Math.min(32, Math.max(0, t)) + "px"); v.style.setProperty("--b", Math.min(32, Math.max(0, max - t)) + "px"); }
      v.addEventListener("scroll", function () { draw(); bar.classList.add("on"); clearTimeout(hide); hide = setTimeout(function () { bar.classList.remove("on"); }, 900); }, { passive: true });
      /* Press the bar itself to jump there, drag the thumb to scroll. */
      bar.onpointerdown = function (e) { if (e.button) return; e.preventDefault(); var room = bar.clientHeight - k.offsetHeight, max = v.scrollHeight - v.clientHeight; if (e.target !== k) v.scrollTop = (e.clientY - bar.getBoundingClientRect().top - k.offsetHeight / 2) / room * max; from = [e.clientY, v.scrollTop]; bar.setPointerCapture(e.pointerId); bar.classList.add("drag"); };
      bar.onpointermove = function (e) { if (from) v.scrollTop = from[1] + (e.clientY - from[0]) / (bar.clientHeight - k.offsetHeight) * (v.scrollHeight - v.clientHeight); };
      bar.onpointerup = bar.onpointercancel = function () { from = null; bar.classList.remove("drag"); };
      new ResizeObserver(draw).observe(v); draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
