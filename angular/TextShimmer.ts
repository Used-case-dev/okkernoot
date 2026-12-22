// @ts-nocheck
/* TextShimmer from Okkernoot, https://okkernoot.dev/lib/#/c/TextShimmer. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-text-shimmer",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="relative grid justify-items-center gap-6.5 w-full h-120 overflow-hidden rounded-[32px] bg-[#08080a] text-[16px]/[24px] text-[rgba(255,255,255,.62)] font-normal [place-content:center] [--x:-30%] [font-feature-settings:normal] max-[600px]:rounded-none max-[600px]:h-105 [&_h2]:py-[.1em] [&_h2]:px-[.06em] [&_h2]:m-0 [&_h2]:text-[length:clamp(40px,8.4vw,108px)]/[1.02] [&_h2]:relative [&_h2]:font-normal [&_h2]:tracking-[-.066em] [&_h2]:text-center [&_h2]:text-transparent [&_h2]:[background:radial-gradient(ellipse_26%_150%_at_var(--x)_50%,#fff_0%,#d6e2ff_30%,rgba(140,160,215,.55)_58%,transparent_100%),linear-gradient(#34343c,#34343c)] [&&_h2]:bg-clip-text max-[600px]:[&&_h2]:text-[58px] [&_h2]:after:inset-0 [&_h2]:after:content-[attr(data-t)] [&_h2]:after:absolute [&_h2]:after:[padding:inherit] [&_h2]:after:text-transparent [&_h2]:after:bg-[radial-gradient(ellipse_20%_130%_at_var(--x)_50%,#9db9ff_0%,rgba(96,130,255,.5)_45%,transparent_100%)] [&_h2]:after:bg-transparent [&_h2]:after:bg-clip-text [&_h2]:after:blur-[22px] [&_h2]:after:pointer-events-none motion-reduce:[--x:50%]!"
      id="tx"
    >
      <h2 data-t="Out of the dark">Out of the dark</h2>
      <button
        class="h-11.5 py-0 px-6 rounded-[23px] border-0 bg-[rgba(255,255,255,.09)] text-[15px]/[20px] font-medium cursor-pointer hover:bg-[rgba(255,255,255,.15)]"
        type="button"
        data-do="busy:You are on the list"
      >
        <span
          class="text-transparent [background:linear-gradient(100deg,rgba(255,255,255,.6)_40%,#fff_50%,rgba(255,255,255,.6)_60%)_100%_0_/_300%_100%] animate-[cfTxs_3.2s_linear_infinite] [&&]:bg-clip-text motion-reduce:animate-none"
        >Tell me when it opens</span>
      </button>
    </div>
  `,
})
export class TextShimmer {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#tx"),
        h = w.querySelector("h2"),
        x = -30,
        to = null,
        t0 = performance.now(),
        on = 0;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      w.addEventListener("pointermove", function (e) {
        var r = h.getBoundingClientRect();
        to = ((e.clientX - r.left) / r.width) * 100;
      });
      w.addEventListener("pointerleave", function () {
        to = null;
        t0 = performance.now() - ((x + 30) / 160) * 4200;
      });
      function go(t) {
        if (!on) return;
        if (to === null) {
          var p = ((t - t0) % 5400) / 4200;
          x = -30 + Math.min(p, 1) * 160;
        } else x += (to - x) * 0.12;
        w.style.setProperty("--x", x.toFixed(2) + "%");
        requestAnimationFrame(go);
      }
      new IntersectionObserver(function (e) {
        var v = e[0].isIntersecting;
        if (v && !on) {
          on = 1;
          requestAnimationFrame(go);
        } else if (!v) on = 0;
      }).observe(w);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
