// @ts-nocheck
/* TimePicker from Okkernoot, https://okkernoot.dev/lib/#/c/TimePicker. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-time-picker",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "TimePicker" },
  styleUrls: ["./okkernoot.css", "./TimePicker.css"],
  template: `
    <div
      style="
    padding: 28px;
    display: flex;
    gap: 32px;
    flex-wrap: wrap;
    align-items: flex-start;
    width: 100%;
    max-width: 557px;
    margin: 0 auto;
    box-sizing: border-box;
    min-height: 340px;
  "
    >
      <div class="flex flex-col gap-1.5 [&[hidden]]:hidden" style="width: 180px">
        <label
          class="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
          id="tpl"
        >Starts at</label>
        <div class="relative w-full max-w-75" id="tp">
          <button
            data-part="time"
            class="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&>span]:overflow-hidden [&>span]:text-ellipsis [&>span]:whitespace-nowrap active:opacity-72 focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
            type="button"
            aria-expanded="true"
            aria-labelledby="tpl"
          >
            <span style="display: flex; align-items: center; gap: 8px"><svg
                class="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="8.5"></circle>
                <path d="M12 7.5V12l3 2"></path>
              </svg><b style="font-weight: 400" id="tpv">09:30</b></span>
            <svg
              class="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </button>
          <div
            class="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 min-w-full p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
            style="min-width: 0; width: fit-content"
          >
            <div
              class="grid grid-cols-[64px_64px] gap-1 [&_button]:rounded-(--radius-md) [&_button]:border-0 [&_button]:text-[14px]/none [&_button]:h-8 [&_button]:flex-none [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-normal [&_button]:text-(--ink) [&_button]:cursor-pointer [&_button]:tabular-nums [&_button]:snap-start [&_button]:[transition:background-color_var(--dur-fast),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-hover) [&_button[aria-selected=true]]:bg-(--action) [&_button[aria-selected=true]]:text-(--on-action)"
            >
              <div
                class="flex flex-col gap-0.5 max-h-50 overflow-auto [scrollbar-width:thin] [scroll-snap-type:y_mandatory]"
                data-col="h"
                role="listbox"
                aria-label="Hour"
              ></div>
              <div
                class="flex flex-col gap-0.5 max-h-50 overflow-auto [scrollbar-width:thin] [scroll-snap-type:y_mandatory]"
                data-col="m"
                role="listbox"
                aria-label="Minutes"
              ></div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-1.5 [&[hidden]]:hidden">
        <label class="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]">Length</label>
        <div
          class="relative inline-flex justify-self-start w-fit p-1 rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button:active]:scale-97 [&_button[aria-pressed=true]]:text-(--accent-ink)"
          role="group"
          id="tpd"
        >
          <button data-part="option" aria-pressed="false" data-m="30">30 min</button>
          <button data-part="option" aria-pressed="false" data-m="45">45 min</button>
          <button data-part="option" aria-pressed="true" data-m="60">1 hour</button>
          <button data-part="option" aria-pressed="false" data-m="90">1.5 hours</button>
        </div>
        <span
          class="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          id="tps"
          style="margin-top: 6px"
        ></span>
      </div>
    </div>
  `,
})
export class TimePicker {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var dd = query("#tp"),
        b = dd.querySelector(".cf-select"),
        pop = dd.querySelector(".cf-pop"),
        H = dd.querySelector("[data-col=h]"),
        M = dd.querySelector("[data-col=m]"),
        out = query("#tpv"),
        sum = query("#tps"),
        seg = query("#tpd"),
        h = 9,
        m = 30,
        d = 60;
      function p(n) {
        return String(n).padStart(2, "0");
      }
      for (var i = 6; i <= 22; i++)
        H.insertAdjacentHTML("beforeend", '<button data-part=option type="button" role="option" data-v="' + i + '">' + p(i) + "</button>");
      [0, 15, 30, 45].forEach(function (x) {
        M.insertAdjacentHTML("beforeend", '<button data-part=option type="button" role="option" data-v="' + x + '">' + p(x) + "</button>");
      });
      function draw() {
        [
          [H, h],
          [M, m],
        ].forEach(function (c) {
          c[0].querySelectorAll("button").forEach(function (x) {
            x.setAttribute("aria-selected", +x.dataset.v === c[1]);
          });
        });
        out.textContent = p(h) + ":" + p(m);
        var e = h * 60 + m + d;
        sum.textContent = p(h) + ":" + p(m) + " to " + p(Math.floor(e / 60) % 24) + ":" + p(e % 60);
      }
      function jump() {
        var s = H.querySelector("[aria-selected=true]");
        if (s) H.scrollTop = s.offsetTop - H.offsetTop - 68;
      }
      H.addEventListener("click", function (e) {
        var x = e.target.closest("button");
        if (x) {
          h = +x.dataset.v;
          draw();
        }
      });
      M.addEventListener("click", function (e) {
        var x = e.target.closest("button");
        if (x) {
          m = +x.dataset.v;
          draw();
          pop.hidden = true;
          b.setAttribute("aria-expanded", false);
        }
      });
      b.addEventListener("click", function () {
        pop.hidden = !pop.hidden;
        b.setAttribute("aria-expanded", !pop.hidden);
        if (!pop.hidden) jump();
      });
      onPage(document, "click", function (e) {
        if (!dd.contains(e.target)) {
          pop.hidden = true;
          b.setAttribute("aria-expanded", false);
        }
      });
      var pill = document.createElement("span");
      pill.className = "absolute inset-y-[3px] inset-x-0 rounded-(--radius-pill) bg-(--surface-raised) shadow-none [clip-path:inset(0_var(--pil-r)_0_var(--pil-l)_round_var(--radius-pill))] [transition:--pil-l_320ms_var(--ease-out),--pil-r_240ms_var(--ease-out)] [[data-theme=dark]_&]:bg-[#3a3a41] motion-reduce:transition-none!";
      seg.prepend(pill);
      function place() {
        var on = seg.querySelector('[aria-pressed="true"]');
        pill.style.setProperty("--pil-l", on.offsetLeft + "px");
        pill.style.setProperty("--pil-r", seg.clientWidth - on.offsetLeft - on.offsetWidth + "px");
      }
      seg.addEventListener("click", function (e) {
        var x = e.target.closest("button");
        if (!x) return;
        seg.querySelectorAll("button").forEach(function (y) {
          y.setAttribute("aria-pressed", y === x);
        });
        d = +x.dataset.m;
        place();
        draw();
      });
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
      place();
      draw();
      jump();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
