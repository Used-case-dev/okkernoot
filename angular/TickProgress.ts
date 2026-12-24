// @ts-nocheck
/* TickProgress from Okkernoot, https://okkernoot.dev/lib/#/c/TickProgress. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-tick-progress",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "TickProgress" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
      style="min-height: 340px"
    >
      <div
        class="grid grid-cols-[180px_1fr] items-center gap-6.5 w-[min(500px,100%)] p-5.5 rounded-[26px] bg-(--action) text-[13.5px]/[20px] text-(--on-action) font-normal [font-feature-settings:normal] max-[520px]:grid-cols-[1fr] max-[520px]:justify-items-center"
        id="tp"
      >
        <div
          class="cf-tprog-d relative max-[520px]:w-47.5 [&_svg]:block [&_svg]:w-full max-[520px]:last:w-full"
        ><svg viewBox="0 0 180 180"></svg><b
            class="absolute inset-0 grid items-center justify-items-center text-[30px]/none font-normal tracking-[-.03em] tabular-nums"
          ></b></div>
        <div class="max-[520px]:last:w-full">
          <h3 class="m-0 text-[16px]/[22px] font-medium">Moving your files</h3>
          <dl class="grid grid-cols-[auto_1fr] gap-y-1.5 gap-x-4.5 mx-0 mt-3.5 mb-0">
            <dt class="opacity-60">Status</dt>
            <dd class="m-0" id="tps"></dd>
            <dt class="opacity-60">Done</dt>
            <dd class="m-0" id="tpd"></dd>
            <dt class="opacity-60">Started</dt>
            <dd class="m-0">Today, 09:12</dd>
            <dt class="opacity-60">Ready</dt>
            <dd class="m-0" id="tpe"></dd>
          </dl>
          <button
            data-part="pause"
            class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[13.5px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            id="tpb"
            style="margin-top: 14px; background: color-mix(in srgb, var(--on-action) 14%, transparent); color: inherit"
          >Pause</button>
        </div>
      </div>
    </div>
  `,
})
export class TickProgress {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, byId, repeat }) => {
      var w = query("#tp"),
        s = w.querySelector("svg"),
        n = 24,
        h = "",
        v = 62,
        on = true,
        pickOne = function (i) {
          return byId(i);
        };
      for (var i = 0; i < n; i++)
        h +=
          '<path d="M80.8 5.5 A85 85 0 0 1 99.2 5.5 L95.2 44 A46 46 0 0 0 84.8 44Z" transform="rotate(' +
          (i * 15 + 7.5) +
          ' 90 90)" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>';
      s.innerHTML = h;
      var R = s.querySelectorAll("path");
      function draw() {
        R.forEach(function (r, i) {
          r.style.opacity = i < (v / 100) * n ? 1 : 0.2;
          r.style.transition = "opacity .4s";
        });
        w.querySelector(".cf-tprog-d b").textContent = Math.round(v) + "%";
        pickOne("tpd").textContent = Math.round(v * 84.2).toLocaleString("en-US") + " of 8,420 files";
        pickOne("tps").textContent = v >= 100 ? "Finished" : on ? "Running" : "Paused";
        pickOne("tpe").textContent = v >= 100 ? "Now" : "In about " + Math.max(1, Math.round((100 - v) * 0.9)) + " minutes";
      }
      repeat(function () {
        if (on && v < 100) {
          v = Math.min(100, v + 0.5);
          draw();
          if (v >= 100) pickOne("tpb").textContent = "Start again";
        }
      }, 700);
      pickOne("tpb").onclick = function () {
        if (v >= 100) {
          v = 0;
          on = true;
          this.textContent = "Pause";
        } else {
          on = !on;
          this.textContent = on ? "Pause" : "Continue";
        }
        draw();
      };
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
