// @ts-nocheck
/* BillingToggle from Okkernoot, https://okkernoot.dev/lib/#/c/BillingToggle. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-billing-toggle",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "BillingToggle" },
  styleUrls: ["./okkernoot.css", "./BillingToggle.css"],
  template: `
    <div style="padding: 32px 28px" class="flex flex-col items-center gap-4" id="bil">
      <div
        class="cf-seg relative inline-flex justify-self-start w-fit p-1 rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button:active]:scale-97 [&_button[aria-pressed=true]]:text-(--accent-ink)"
        role="group"
      >
        <button data-part="monthly" aria-pressed="true" data-p="m">Monthly</button>
        <button data-part="yearly" aria-pressed="false" data-p="y">Yearly</button>
      </div>
      <div
        class="flex items-baseline gap-2 [&_span]:text-[14px]/[20px] [&_span]:font-normal [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal] [&_b.is-out]:animate-[cf-num-out_180ms_var(--ease-out)_forwards] [&&_b.is-in]:animate-[cf-num-in_360ms_var(--ease-out)_backwards]"
      ><b
          class="inline-block text-[64px]/none font-light tracking-[-.045em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
          id="bilp"
        >$24</b><span>per month</span></div>
      <p
        class="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        id="bils"
        style="margin: 0"
      >Cancel any month</p>
    </div>
  `,
})
export class BillingToggle {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
      var w = query("#bil"),
        seg = w.querySelector(".cf-seg"),
        p = query("#bilp"),
        s = query("#bils");
      var D = { m: ["$24", "Cancel any month"], y: ["$20", "$240 a year at once, you save $48"] };
      var pill = document.createElement("span");
      pill.className = "absolute inset-y-[3px] inset-x-0 rounded-(--radius-pill) bg-(--surface-raised) shadow-none [clip-path:inset(0_var(--pil-r)_0_var(--pil-l)_round_var(--radius-pill))] [transition:--pil-l_320ms_var(--ease-out),--pil-r_240ms_var(--ease-out)] [[data-theme=dark]_&]:bg-[#3a3a41] motion-reduce:transition-none!";
      seg.prepend(pill);
      function place() {
        var on = seg.querySelector('[aria-pressed="true"]');
        pill.style.setProperty("--pil-l", on.offsetLeft + "px");
        pill.style.setProperty("--pil-r", seg.clientWidth - on.offsetLeft - on.offsetWidth + "px");
      }
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b || b.getAttribute("aria-pressed") === "true") return;
        seg.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b);
        });
        place();
        var d = D[b.dataset.p];
        showAs(p, "is-out", "is-out is-in");
        setTimeout(function () {
          p.textContent = d[0];
          s.textContent = d[1];
          showAs(p, "is-in", "is-out is-in");
        }, 180);
      });
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
      place();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
