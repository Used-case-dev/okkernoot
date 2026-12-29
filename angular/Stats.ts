// @ts-nocheck
/* Stats from Okkernoot, https://okkernoot.dev/lib/#/c/Stats. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-stats",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Stats" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-sn grid grid-cols-4 gap-y-10 gap-x-6 w-full max-w-260 my-0 mx-auto py-12 px-8 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[760px]:py-8 max-[760px]:px-5 max-[760px]:grid-cols-2 max-[760px]:gap-y-10 max-[760px]:gap-x-5 [&_button]:p-0 [&_button]:border-0 [&_button]:[font:inherit] [&_button]:grid [&_button]:justify-items-start [&_button]:min-w-0 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-inherit [&_button]:text-left [&_button]:cursor-pointer [&_b]:mx-0 [&_b]:text-[length:clamp(40px,5vw,48px)]/[1.06] [&_b]:mt-2 [&_b]:mb-1.5 [&_b]:font-normal [&_b]:tracking-[-.04em] [&_b]:text-(--ink-strong) [&_b]:tabular-nums [&_b]:whitespace-nowrap [&_svg]:overflow-visible [&_svg]:block [&_svg]:w-full [&_svg]:h-13.5 [&_svg]:mt-5 [&_path]:fill-none [&_path]:stroke-(--ink-faint) [&_path]:stroke-1 [&_path]:[vector-effect:non-scaling-stroke] [&_path]:[stroke-linecap:round] [&_path]:[stroke-linejoin:round] [&_path]:[stroke-dasharray:1] [&_path]:[stroke-dashoffset:1] [&_path]:animate-[x-sn-in_1.1s_cubic-bezier(.3,.6,.2,1)_forwards] [&_path]:[animation-delay:calc(var(--i)_*_110ms)] [&_path]:transition-[stroke] [&_path]:duration-300 [&_path]:ease-[ease] [&_em]:not-italic [&_em]:text-(--ink-strong) motion-reduce:[&&_path]:animate-none motion-reduce:[&&_path]:[stroke-dashoffset:0] [&_b_small]:text-[.5em] [&_b_small]:tracking-[-.03em] [&_b_small]:text-(--ink-muted) [&_button:active]:scale-97 [&_button:hover_path]:stroke-(--ink-strong) [&_button:focus-visible_path]:stroke-(--ink-strong)"
      id="x-sn"
    ></div>
  `,
})
export class Stats {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-sn"), M = ["July", "August", "September", "October", "November", "December"],
        D = [["People", [980, 1120, 1190, 1420, 1580, 1764], "", "", "184 more than in November"], ["Paying", [41, 44, 48, 51, 54, 57], "", "%", "Three in a hundred more"], ["Revenue", [3900, 4310, 4180, 5240, 6020, 6856], "$", "", "Best month so far"], ["Gone again", [3.4, 3.1, 2.9, 2.6, 1.7, 2.1], "", "%", "Nine people, five moved away"]], calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      function num(d, v) { return d[2] + (d[1][5] % 1 ? v.toFixed(1) : Math.round(v).toLocaleString("en-US")) + (d[3] ? "<small> " + d[3] + "</small>" : ""); }
      w.innerHTML = D.map(function (d, i) {
        var lo = Math.min.apply(0, d[1]), hi = Math.max.apply(0, d[1]), p = d[1].map(function (v, k) { return [k * 40, 50 - ((v - lo) / (hi - lo)) * 44]; }), s = "M" + p[0].join(" ");
        for (var k = 1; k < 6; k++) { var m = (p[k - 1][0] + p[k][0]) / 2; s += "C" + m + " " + p[k - 1][1] + " " + m + " " + p[k][1] + " " + p[k].join(" "); } d.p = p;
        return '<button data-part=number type="button" style="--i:' + i + '" data-i="' + i + '"><span>' + d[0] + "</span><b>" + num(d, d[1][5]) + '</b><span class="t">' + d[4] + '</span><svg viewBox="0 0 200 54" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="' + s + '"/></svg></button>';
      }).join("");
      /* Point at a line and the number goes back to that month. */
      [].forEach.call(w.children, function (b, i) {
        var d = D[i], n = b.querySelector("b"), t = b.querySelector(".t"), raf = 0, at = d[1][5];
        function to(v) { cancelAnimationFrame(raf); var a = at, t0 = 0; if (calm) { at = v; n.innerHTML = num(d, v); return; } raf = requestAnimationFrame(function go(x) { t0 = t0 || x; var k = Math.min(1, (x - t0) / 420), e = 1 - Math.pow(1 - k, 4); at = a + (v - a) * e; n.innerHTML = num(d, at); if (k < 1) raf = requestAnimationFrame(go); }); }
        b.addEventListener("pointermove", function (e) { var r = b.querySelector("svg").getBoundingClientRect(), k = Math.max(0, Math.min(5, Math.round(((e.clientX - r.left) / r.width) * 5))); if (e.clientY < r.top - 12) k = 5; if (b.k === k) return; b.k = k; to(d[1][k]); t.innerHTML = k === 5 ? d[4] : "In <em>" + M[k] + "</em>"; });
        b.addEventListener("pointerleave", function () { b.k = 5; to(d[1][5]); t.textContent = d[4]; });
        if (!calm) { at = 0; setTimeout(function () { to(d[1][5]); }, 120 + i * 110); }
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
