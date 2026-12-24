// @ts-nocheck
/* StepBars from Okkernoot, https://okkernoot.dev/lib/#/c/StepBars. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-step-bars",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "StepBars" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
      style="min-height: 460px; padding: 28px 20px"
    >
      <div
        class="w-[min(760px,100%)] text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_p]:mx-0 [&_p]:text-[14px]/[20px] [&_p]:mt-3.5 [&_p]:mb-0 [&_p]:min-h-5 [&_p]:font-normal [&_p]:text-(--ink) [&_p]:[font-feature-settings:normal]"
        id="sb"
      >
        <div class="m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong)">Payments this week</div>
        <div
          class="cf-steps3-b grid grid-cols-[repeat(5,1fr)] items-end h-70 mt-4.5 [&_button]:relative [&_button]:h-full [&_button]:text-left [&_i]:inset-x-0 [&_i]:rounded-t-[12px] [&_i]:rounded-b-none [&_i]:absolute [&_i]:bottom-0 [&_i]:h-(--h) [&_i]:bg-[linear-gradient(180deg,var(--c),color-mix(in_srgb,var(--c)_40%,var(--surface)))] [&_i]:bg-transparent [&_i]:transition-[height] [&_i]:duration-600 [&_i]:ease-(--ease-out) [&_s]:absolute [&_s]:left-full [&_s]:bottom-0 [&_s]:w-full [&_s]:h-(--h) [&_s]:bg-[linear-gradient(90deg,color-mix(in_srgb,var(--c)_18%,transparent),transparent)] [&_s]:bg-transparent [&_s]:[clip-path:polygon(0_0,100%_calc(100%_-_var(--n)_/_var(--hh)_*_100%),100%_100%,0_100%)] [&_span]:text-[13px]/[18px] [&_span]:absolute [&_span]:z-1 [&_span]:left-3 [&_span]:bottom-[calc(var(--ph)_+_10px)] [&_span]:whitespace-nowrap [&_span]:font-normal [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal] [&_b]:text-[22px]/[28px] [&_b]:block [&_b]:font-normal [&_b]:tracking-[-.035em] [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] max-[560px]:[&&_span]:text-[11px]/[14px] max-[560px]:[&&_span]:left-0.5 max-[560px]:[&&_span]:whitespace-normal max-[560px]:[&&_b]:text-[16px]/[20px] max-[560px]:[&&_i]:rounded-t-[8px] max-[560px]:[&_i]:rounded-b-none [&_button:last-child_s]:hidden"
        ></div>
        <p aria-live="polite"></p>
      </div>
    </div>
  `,
})
export class StepBars {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var D = [
          ["Started", 650],
          ["Authorized", 540],
          ["Successful", 471],
          ["Paid out", 410],
          ["Kept", 388],
        ],
        C = ["--ink-strong", "--ink", "--ink-muted", "--ink-faint", "--surface-chip"],
        w = query("#sb"),
        b = w.querySelector(".cf-steps3-b"),
        p = w.querySelector("p"),
        M = 205;
      b.innerHTML = D.map(function (d, i) {
        var h = (d[1] / 650) * M,
          n = D[i + 1] ? (D[i + 1][1] / 650) * M : h;
        return (
          '<button data-part=step class="cf-gbtn m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]" type="button" data-i="' +
          i +
          '" style="--h:' +
          h +
          "px;--hh:" +
          h +
          ";--ph:" +
          (i ? (D[i - 1][1] / 650) * M : h) +
          "px;--n:" +
          n +
          ";--c:var(" +
          C[i] +
          ')"><i></i><s></s><span><b>' +
          Math.round(d[1] / 6.5) +
          "%</b>" +
          d[0] +
          "</span></button>"
        );
      }).join("");
      function say(i) {
        p.textContent =
          i === 0
            ? "650 payments started, $41,540 in total."
            : D[i][1] +
              " payments. " +
              (D[i - 1][1] - D[i][1]) +
              " stopped before this step, " +
              Math.round((1 - D[i][1] / D[i - 1][1]) * 100) +
              " percent.";
      }
      b.onclick = function (e) {
        var x = e.target.closest("[data-i]");
        if (x) say(+x.dataset.i);
      };
      b.addEventListener("pointerover", function (e) {
        var x = e.target.closest("[data-i]");
        if (x) say(+x.dataset.i);
      });
      say(0);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
