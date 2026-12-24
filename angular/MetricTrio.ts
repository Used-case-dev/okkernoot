// @ts-nocheck
/* MetricTrio from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTrio. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-metric-trio",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "MetricTrio" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-mt grid grid-cols-3 gap-y-10 gap-x-12 w-full max-w-240 my-0 mx-auto py-13 px-8 text-[15.5px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[760px]:py-8 max-[760px]:px-6 max-[760px]:gap-11 max-[760px]:grid-cols-[minmax(0,1fr)] motion-reduce:[&_*]:transition-none!"
      id="x-mt"
    >
      <div><figure class="flex items-end h-42 mx-0 mt-0 mb-6.5 max-[760px]:h-auto max-[760px]:mb-5">
          <div
            class="x-mt-c relative size-41 [&_line]:stroke-(--ink-strong) [&_line]:[stroke-linecap:round] [&_.t]:stroke-(--ink-faint) [&_.t]:[stroke-width:1.5]"
          >
            <svg class="size-full overflow-visible" viewBox="0 0 164 164" aria-hidden="true">
              <circle
                class="fill-(--surface-raised) [filter:drop-shadow(0_8px_18px_rgba(10,10,11,.12))]"
                cx="82"
                cy="82"
                r="78"
              ></circle>
              <circle
                class="p fill-none stroke-[#f0b44a] stroke-58 [stroke-dasharray:var(--s,0)_1] transform-[rotate(-90deg)] origin-[82px_82px] opacity-85"
                cx="82"
                cy="82"
                r="29"
                pathLength="1"
              ></circle>
              <g class="k"></g>
              <line class="h" x1="82" y1="82" x2="82" y2="48" stroke-width="5"></line>
              <line class="m" x1="82" y1="82" x2="82" y2="26" stroke-width="3"></line>
              <circle cx="82" cy="82" r="5" fill="var(--ink-strong)"></circle>
            </svg>
          </div>
        </figure><b class="block mb-1.5 text-[21px]/[28px] font-medium tracking-[-.034em] text-(--ink-strong)">Three hours back, every day</b>The list that took all morning is done when you come in.</div>
      <div><figure class="flex items-end h-42 mx-0 mt-0 mb-6.5 max-[760px]:h-auto max-[760px]:mb-5">
          <div
            class="x-mt-p grid grid-cols-[repeat(5,1fr)] gap-2 w-full max-w-54.5 [&_img]:rounded-[50%] [&_img]:w-full [&_img]:aspect-square [&_img]:object-cover [&_img]:scale-0 [&_img]:[transition:scale_.6s_var(--spring),filter_.4s,opacity_.4s] [&&_img]:[transition-delay:calc(var(--i)_*_34ms)] [.x-mt.is-in_&_img]:scale-100"
            aria-hidden="true"
          ></div>
        </figure><b class="block mb-1.5 text-[21px]/[28px] font-medium tracking-[-.034em] text-(--ink-strong)">18 of 20 come back</b>Within a month, without a discount or a reminder.</div>
      <div><figure class="flex items-end h-42 mx-0 mt-0 mb-6.5 max-[760px]:h-auto max-[760px]:mb-5">
          <div
            class="x-mt-s relative size-full max-[760px]:h-37.5 [&_div]:absolute [&_div]:bottom-0 [&_div]:w-16.5 [&_i]:absolute [&_i]:left-0 [&_i]:bottom-[calc(var(--k)_*_9px)] [&_i]:w-16.5 [&_i]:h-6 [&_i]:opacity-0 [&_i]:transform-[translateY(-70px)] [&_i]:[transition:transform_.5s_cubic-bezier(.4,0,.7,1),opacity_.15s] [&&_i]:[transition-delay:calc(var(--k)_*_46ms_+_var(--g)_*_180ms)] [&_span]:text-[13.5px]/[18px] [&_span]:absolute [&_span]:bottom-[calc(var(--n)_*_9px_+_28px)] [&_span]:w-16.5 [&_span]:text-center [&_span]:font-medium [&_span]:text-(--ink-strong) [&_span]:opacity-0 [&_span]:transition-opacity [&_span]:duration-400 [&_span]:ease-[ease] [&_span]:delay-1100 [&_i]:before:inset-0 [&_i]:before:rounded-[50%] [&_i]:before:absolute [&_i]:before:bg-[#c98f2c] [&_i]:before:[translate:0_6px] [&_i]:after:inset-0 [&_i]:after:rounded-[50%] [&_i]:after:absolute [&_i]:after:bg-[radial-gradient(ellipse_at_50%_50%,#f7cf73_0_52%,#e3aa40_54%_60%,#f3c564_62%)] [&_i]:after:bg-transparent [.x-mt.is-in_&_i]:opacity-100 [.x-mt.is-in_&_i]:transform-none [.x-mt.is-in_&_span]:opacity-100"
            aria-hidden="true"
          ></div>
        </figure><b class="block mb-1.5 text-[21px]/[28px] font-medium tracking-[-.034em] text-(--ink-strong)">$14 more per order</b>From $32 to $46, since the matching parts are shown.</div>
    </div>
  `,
})
export class MetricTrio {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
      var w = query("#x-mt"), pickOne = function (s) { return w.querySelector(s); }, H = ["emma","arjun","amara","david","lina","joris","noa","willem"], N = "http://www.w3.org/2000/svg";
      for (var i = 0; i < 12; i++) { var l = document.createElementNS(N, "line"); showAs(l, "t", "t"); l.setAttribute("x1", 82); l.setAttribute("x2", 82); l.setAttribute("y1", 11); l.setAttribute("y2", i % 3 ? 15 : 19); l.setAttribute("transform", "rotate(" + i * 30 + " 82 82)"); pickOne(".k").append(l); }
      pickOne(".x-mt-p").innerHTML = new Array(20).fill(0).map(function (_, i) { return '<img src="https://okkernoot.dev/lib/media/people/faces/' + String(i + 1).padStart(2, "0") + '.jpg" alt="" style="--i:' + i + '"' + (i === 7 || i === 16 ? ' class="no [.x-mt.is-in_.x-mt-p_&:is(img)]:scale-62 [.x-mt.is-in_.x-mt-p_&:is(img)]:[filter:grayscale(1)] [.x-mt.is-in_.x-mt-p_&:is(img)]:opacity-36"' : "") + ">"; }).join("");
      [["$32", 7, 0], ["$46", 11, 1]].forEach(function (c) { var d = document.createElement("div"); d.style.left = c[2] * 92 + "px"; d.style.setProperty("--n", c[1]); for (var k = 0; k < c[1]; k++) d.innerHTML += '<i style="--k:' + k + ";--g:" + c[2] + '"></i>'; d.innerHTML += "<span>" + c[0] + "</span>"; pickOne(".x-mt-s").append(d); });
      var calm = matchMedia("(prefers-reduced-motion: reduce)").matches, h = pickOne(".h"), m = pickOne(".m"), p = pickOne(".p"), run = 0;
      function clock(k) { var q = 9 + 3 * k; h.setAttribute("transform", "rotate(" + q * 30 + " 82 82)"); m.setAttribute("transform", "rotate(" + 3 * k * 360 + " 82 82)"); p.style.transform = "rotate(180deg)"; p.style.setProperty("--s", k * .25); }
      function play() { w.classList.add("is-in"); if (calm) return clock(1); var t0 = 0, id = ++run; requestAnimationFrame(function go(t) { if (id !== run) return; t0 = t0 || t; var k = Math.min(1, (t - t0) / 1900), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; clock(e); if (k < 1) requestAnimationFrame(go); }); }
      clock(0); new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); setTimeout(play, 150); } }).observe(w); pickOne(".x-mt-c").onclick = play;
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
