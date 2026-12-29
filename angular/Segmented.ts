// @ts-nocheck
/* Segmented from Okkernoot, https://okkernoot.dev/lib/#/c/Segmented. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-segmented",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Segmented" },
  styleUrls: ["./okkernoot.css", "./Segmented.css"],
  template: `
    <div
      class="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
      style="width: 100%; max-width: 380px; margin: 0 auto; box-sizing: border-box"
    >
      <div
        class="cf-seg relative inline-flex justify-self-start w-fit p-1 rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button:active]:scale-97 [&_button[aria-pressed=true]]:text-(--accent-ink)"
        role="group"
      >
        <button data-part="option" aria-pressed="true">Log in</button>
        <button data-part="option" aria-pressed="false">Sign up</button>
      </div>
      <div
        class="cf-seg relative inline-flex justify-self-start w-fit p-1 rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button:active]:scale-97 [&_button[aria-pressed=true]]:text-(--accent-ink)"
        role="group"
      >
        <button data-part="option" aria-pressed="false">List</button>
        <button data-part="option" aria-pressed="true">Cards</button>
        <button data-part="option" aria-pressed="false">Timeline</button>
      </div>
      <div
        class="cf-tabs flex gap-(--space-6) [&_button]:p-0 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:font-medium [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-faint) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-fast),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button]:before:inset-y-[-13px] [&_button]:before:inset-x-[-11px] [&_button]:before:absolute [&_button:active]:scale-97 [&_button:hover]:text-(--ink-strong) [&_button[aria-pressed=true]]:text-(--accent-ink)"
        role="group"
      >
        <button data-part="option" aria-pressed="false">Day</button>
        <button data-part="option" aria-pressed="false">Week</button>
        <button data-part="option" aria-pressed="true">Month</button>
      </div>
    </div>
  `,
})
export class Segmented {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ queryAll }) => {
      queryAll(".cf-seg").forEach(function (seg) {
        var pill = document.createElement("span");
        pill.className = "absolute inset-y-[3px] inset-x-0 rounded-(--radius-pill) bg-(--surface-raised) shadow-none [clip-path:inset(0_var(--pil-r)_0_var(--pil-l)_round_var(--radius-pill))] [transition:--pil-l_320ms_var(--ease-out),--pil-r_240ms_var(--ease-out)] [[data-theme=dark]_&]:bg-[#3a3a41] motion-reduce:transition-none!";
        seg.prepend(pill);
        var last = null;
        function place(anim) {
          var on = seg.querySelector('[aria-pressed="true"]');
          if (!on) return;
          var L = on.offsetLeft,
            R = seg.clientWidth - on.offsetLeft - on.offsetWidth;
          if (anim && last !== null && L !== last) {
            var lead = "240ms var(--ease-out)",
              trail = "400ms var(--ease-out) 50ms";
            pill.style.transition =
              L > last ? "--pil-r " + lead + ", --pil-l " + trail : "--pil-l " + lead + ", --pil-r " + trail;
          } else {
            pill.style.transition = "none";
          }
          pill.style.setProperty("--pil-l", L + "px");
          pill.style.setProperty("--pil-r", R + "px");
          last = L;
        }
        seg.addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          seg.querySelectorAll("button").forEach(function (x) {
            x.setAttribute("aria-pressed", x === b);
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
          }).observe(seg);
        } catch (e) {}
      });
      queryAll(".cf-tabs").forEach(function (t) {
        t.addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          t.querySelectorAll("button").forEach(function (x) {
            x.setAttribute("aria-pressed", x === b);
          });
        });
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
