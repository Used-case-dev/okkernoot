// @ts-nocheck
/* NumberField from Okkernoot, https://okkernoot.dev/lib/#/c/NumberField. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-number-field",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "NumberField" },
  styleUrls: ["./okkernoot.css", "./NumberField.css"],
  template: `
    <div style="padding: 20px 28px; width: 100%; max-width: 560px; margin: 0 auto; box-sizing: border-box">
      <div
        class="grid grid-cols-[150px_1fr] items-center gap-4 min-h-12 max-[480px]:gap-3 max-[480px]:grid-cols-[100px_minmax(0,1fr)]"
      >
        <label class="text-[13px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]">Places per class</label>
        <div
          class="inline-flex items-center gap-0.5 p-[3px] rounded-(--radius-md) bg-(--surface-chip) [&_span]:text-[15px]/[20px] [&_span]:min-w-11 [&_span]:text-center [&_span]:font-normal [&_span]:text-(--ink-strong) [&_span]:tabular-nums [&_span]:[font-feature-settings:normal] [&_button:not(.cf-ib)]:size-7.5 [&_button:not(.cf-ib)]:rounded-[7px] [&_button:not(.cf-ib)]:border-0 [&_button:not(.cf-ib)]:grid [&_button:not(.cf-ib)]:items-center [&_button:not(.cf-ib)]:justify-items-center [&_button:not(.cf-ib)]:bg-transparent [&_button:not(.cf-ib)]:bg-none [&_button:not(.cf-ib)]:text-(--ink-muted) [&_button:not(.cf-ib)]:cursor-pointer [&_button:not(.cf-ib)]:[transition:background-color_var(--dur-fast),color_var(--dur-fast)] [&_button:not(.cf-ib):hover]:bg-(--surface-raised) [&_button:not(.cf-ib):hover]:text-(--ink-strong) [&_button:not(.cf-ib):disabled]:opacity-35 [&_button:not(.cf-ib):disabled]:pointer-events-none"
          id="stp"
        >
          <button data-part="less" type="button" aria-label="Less" data-d="-1">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M6 12h12"></path>
            </svg>
          </button>
          <span aria-live="polite">12</span>
          <button data-part="more" type="button" aria-label="More" data-d="1">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M12 6v12M6 12h12"></path>
            </svg>
          </button>
        </div>
      </div>
      <div
        class="grid grid-cols-[150px_1fr] items-center gap-4 min-h-12 max-[480px]:gap-3 max-[480px]:grid-cols-[100px_minmax(0,1fr)]"
      >
        <label
          class="text-[13px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
          for="nmo"
        >Price per class</label>
        <div
          class="cf-affix flex items-center min-w-0 h-(--control-height) overflow-hidden rounded-(--radius-md) bg-(--surface-chip) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [&>span]:py-0 [&>span]:text-[14px]/[20px] [&>span]:pr-0 [&>span]:pl-3 [&>span]:font-normal [&>span]:text-(--ink-muted) [&>span]:whitespace-nowrap [&>span]:[font-feature-settings:normal] [&_input]:py-0 [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:pr-3 [&_input]:pl-1.5 [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:tabular-nums [&_input]:[font-feature-settings:normal] [&>span+input]:pl-1 focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)] [&[hidden]]:hidden [&>span:last-child]:py-0 [&>span:last-child]:pr-3 [&>span:last-child]:pl-0"
          style="max-width: 220px"
        >
          <span>$</span>
          <input data-part="digit" id="nmo" inputmode="decimal" value="18.50">
          <span>incl. VAT</span>
        </div>
      </div>
      <div
        class="grid grid-cols-[150px_1fr] items-center gap-4 min-h-12 max-[480px]:gap-3 max-[480px]:grid-cols-[100px_minmax(0,1fr)]"
      >
        <label
          class="text-[13px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
          for="ntel"
        >Phone</label>
        <div
          class="cf-affix flex items-center min-w-0 h-(--control-height) overflow-hidden rounded-(--radius-md) bg-(--surface-chip) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [&>span]:py-0 [&>span]:text-[14px]/[20px] [&>span]:pr-0 [&>span]:pl-3 [&>span]:font-normal [&>span]:text-(--ink-muted) [&>span]:whitespace-nowrap [&>span]:[font-feature-settings:normal] [&_input]:py-0 [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:pr-3 [&_input]:pl-1.5 [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:tabular-nums [&_input]:[font-feature-settings:normal] [&>span+input]:pl-1 focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)] [&[hidden]]:hidden [&>span:last-child]:py-0 [&>span:last-child]:pr-3 [&>span:last-child]:pl-0"
          style="max-width: 260px"
        >
          <select
            class="flex-none h-full py-0 pr-4.5 pl-3 rounded-none border-0 text-[14px]/[20px] font-normal text-(--ink-strong) appearance-none outline-none cursor-pointer [font-feature-settings:normal]"
            data-part="country-code"
            aria-label="Country code"
          >
            <option>+31</option>
            <option>+32</option>
            <option>+49</option>
            <option>+44</option>
          </select>
          <input data-part="phone" id="ntel" type="tel" inputmode="tel" value="6 12 34 56 78">
        </div>
      </div>
      <div
        class="grid grid-cols-[150px_1fr] items-center gap-4 min-h-12 max-[480px]:gap-3 max-[480px]:grid-cols-[100px_minmax(0,1fr)]"
      >
        <label class="text-[13px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]">Length</label>
        <div
          data-part="length-in-minutes"
          class="inline-flex items-center gap-2.5 h-(--control-height) py-0 px-3 rounded-(--radius-md) bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink-strong) tabular-nums cursor-ew-resize select-none touch-none [font-feature-settings:normal] [&.is-drag]:bg-(--surface-hover)"
          id="scr"
          role="slider"
          tabindex="0"
          aria-valuemin="15"
          aria-valuemax="180"
          aria-valuenow="60"
          aria-label="Length in minutes"
        >
          <svg
            class="text-(--ink-faint)"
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
            <path d="m8 8-4 4 4 4M16 8l4 4-4 4"></path>
          </svg>
          <span>60 min</span>
        </div>
      </div>
    </div>
  `,
})
export class NumberField {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var s = query("#stp"),
        v = s.querySelector("span"),
        bs = s.querySelectorAll("button"),
        n = 12,
        min = 1,
        max = 20;
      function draw() {
        v.textContent = n;
        bs[0].disabled = n <= min;
        bs[1].disabled = n >= max;
      }
      s.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        n = Math.max(min, Math.min(max, n + +b.dataset.d));
        draw();
      });
      draw();
      var mo = query("#nmo");
      mo.addEventListener("blur", function () {
        var x = parseFloat(mo.value.replace(/\./g, "").replace(",", "."));
        mo.value = isNaN(x) ? "" : x.toFixed(2).replace(".", ",");
      });
      var t = query("#ntel");
      t.addEventListener("input", function () {
        var d = t.value.replace(/\D/g, "").slice(0, 9);
        t.value = d.length ? (d[0] + " " + (d.slice(1).match(/.{1,2}/g) || []).join(" ")).trim() : "";
      });
      var sc = query("#scr"),
        sv = sc.querySelector("span"),
        val = 60,
        x0 = 0,
        v0 = 0;
      function set(x) {
        val = Math.max(15, Math.min(180, Math.round(x / 5) * 5));
        sv.textContent = val + " min";
        sc.setAttribute("aria-valuenow", val);
      }
      sc.addEventListener("pointerdown", function (e) {
        x0 = e.clientX;
        v0 = val;
        sc.setPointerCapture(e.pointerId);
        sc.classList.add("is-drag");
      });
      sc.addEventListener("pointermove", function (e) {
        if (sc.classList.contains("is-drag")) set(v0 + (e.clientX - x0) / 2);
      });
      sc.addEventListener("pointerup", function () {
        sc.classList.remove("is-drag");
      });
      sc.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          set(val + 5);
        }
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          set(val - 5);
        }
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
