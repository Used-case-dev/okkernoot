// @ts-nocheck
/* Tabs from Okkernoot, https://okkernoot.dev/lib/#/c/Tabs. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-tabs",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Tabs" },
  styleUrls: ["./okkernoot.css", "./Tabs.css"],
  template: `
    <div style="padding: 28px; width: 100%; max-width: 312px; margin: 0 auto; box-sizing: border-box">
      <div class="cf-tabline relative flex gap-5 shadow-none" role="tablist">
        <span
          class="cf-tabline-bar absolute bottom-0 inset-x-0 h-px w-auto rounded-[2px] bg-(--ink-strong) [transition:--pil-l_320ms_var(--ease-out),--pil-r_240ms_var(--ease-out)] [clip-path:inset(0_var(--pil-r)_0_var(--pil-l)_round_2px)] motion-reduce:transition-none!"
        ></span>
        <button
          class="relative px-0 pt-0 pb-3 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong) aria-selected:text-(--accent-ink)"
          data-part="tab"
          role="tab"
          aria-selected="true"
        >Overview</button>
        <button
          class="relative px-0 pt-0 pb-3 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong) aria-selected:text-(--accent-ink)"
          data-part="tab"
          role="tab"
          aria-selected="false"
        >Activity</button>
        <button
          class="relative px-0 pt-0 pb-3 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong) aria-selected:text-(--accent-ink)"
          data-part="tab"
          role="tab"
          aria-selected="false"
        >Files</button>
        <button
          class="relative px-0 pt-0 pb-3 border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [transition:color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:text-(--ink-strong) aria-selected:text-(--accent-ink)"
          data-part="tab"
          role="tab"
          aria-selected="false"
        >Settings</button>
      </div>
    </div>
  `,
})
export class Tabs {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ queryAll }) => {
      queryAll(".cf-tabline").forEach(function (t) {
        var bar = t.querySelector(".cf-tabline-bar"),
          last = null;
        function place(anim) {
          var on = t.querySelector('[aria-selected="true"]');
          if (!on) return;
          var L = on.offsetLeft,
            R = t.clientWidth - on.offsetLeft - on.offsetWidth;
          if (anim && last !== null && L !== last) {
            var lead = "220ms var(--ease-out)",
              trail = "420ms var(--ease-out) 60ms";
            bar.style.transition =
              L > last ? "--pil-r " + lead + ", --pil-l " + trail : "--pil-l " + lead + ", --pil-r " + trail;
          } else {
            bar.style.transition = "none";
          }
          bar.style.setProperty("--pil-l", L + "px");
          bar.style.setProperty("--pil-r", R + "px");
          last = L;
        }
        t.addEventListener("click", function (e) {
          var b = e.target.closest("[role=tab]");
          if (!b) return;
          t.querySelectorAll("[role=tab]").forEach(function (x) {
            x.setAttribute("aria-selected", x === b);
          });
          place(true);
        });
        (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
          place(false);
        });
        place(false);
        try {
          new ResizeObserver(function () {
            place(false);
          }).observe(t);
        } catch (e) {}
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
