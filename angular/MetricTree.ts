// @ts-nocheck
/* MetricTree from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTree. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-metric-tree",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "MetricTree" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-mx grid content-center min-h-[100svh] py-[clamp(28px,4vw,56px)] px-[clamp(16px,4vw,56px)] overflow-x-clip bg-(--pg) font-normal tracking-[-.01em] text-(--fg) text-[16px]/[24px] [--pg:#fafaf8] [--fg:#171716] [--mu:#72716b] [--ln:#dcdad4] [-webkit-font-smoothing:antialiased] [font-feature-settings:normal] [&_button]:p-0 [&_button]:m-0 [&_button]:border-0 [&_button]:[font:inherit] [&_button]:bg-transparent [&_button]:bg-none [&_button]:[letter-spacing:inherit] [&_button]:text-inherit [&_button]:text-left [&_button]:cursor-pointer [&_h1]:p-0 [&_h1]:m-0 [&_h2]:p-0 [&_h2]:m-0 [&_p]:p-0 [&_p]:m-0 [&_svg]:block [&>div]:my-0 [&>div]:mx-auto [&>div]:w-[min(1180px,100%)] [&>div]:min-w-0 [&_path]:fill-none [&_path]:stroke-(--ln) [&_path]:stroke-1 [&>div>svg]:mx-0 [&>div>svg]:overflow-visible [&>div>svg]:block [&>div>svg]:w-full [&>div>svg]:h-26 [&>div>svg]:mt-4 [&>div>svg]:mb-3 max-[820px]:[&&>div>svg]:hidden [[data-theme=dark]_&]:[--pg:#121211] [[data-theme=dark]_&]:[--fg:#f3f2ee] [[data-theme=dark]_&]:[--mu:#9b9992] [[data-theme=dark]_&]:[--ln:#3a3834] [&_button:focus-visible]:[outline:1px_solid_currentColor] [&&_button:focus-visible]:[outline-offset:3px] [&_input:focus-visible]:[outline:1px_solid_currentColor] [&&_input:focus-visible]:[outline-offset:3px] [&&_[tabindex]:focus-visible]:[outline:1px_solid_currentColor] [&&_[tabindex]:focus-visible]:[outline-offset:3px] motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none!"
      id="mx"
    >
      <div>
        <div
          class="x-mx-n text-center [&_h1]:text-[length:clamp(76px,13vw,176px)]/[.84] [&_h1]:font-medium [&_h1]:tracking-[-.078em] [&_h1]:tabular-nums [&&_p]:mt-[clamp(16px,2vw,28px)] [&_p]:text-(--mu) max-[820px]:[&&_h1]:text-[23vw] [&_p_b]:font-medium [&_p_b]:text-(--fg)"
        >
          <h1 aria-live="polite"></h1>
          <p></p>
          <div
            class="x-mx-g relative w-[min(560px,100%)] h-px mx-auto mt-6 mb-0 bg-(--ln) [&_i]:inset-y-0 [&_i]:absolute [&_i]:right-auto [&_i]:left-0 [&_i]:w-[calc(var(--p)_*_1%)] [&_i]:bg-(--fg) [&_i]:transition-[width] [&_i]:duration-200 [&_i]:ease-[ease] [&_i]:after:size-[9px] [&_i]:after:rounded-full [&_i]:after:absolute [&_i]:after:-right-1 [&_i]:after:-top-1 [&_i]:after:bg-(--fg)"
            aria-hidden="true"
          >
            <i></i>
          </div>
        </div>
        <svg viewBox="0 0 1180 104" preserveAspectRatio="none" aria-hidden="true"></svg>
        <div
          class="x-mx-c relative grid grid-cols-3 gap-[clamp(28px,5vw,76px)] max-[820px]:grid-cols-[minmax(0,1fr)] max-[820px]:gap-16 max-[820px]:mt-16 [&_section]:flex [&_section]:flex-col [&_section]:min-w-0 [&_h2]:gap-2 [&_h2]:text-[16px]/[24px] [&_h2]:flex [&_h2]:items-baseline [&_h2]:justify-between [&_h2]:font-normal [&_h2]:tracking-[-.01em] [&_strong]:text-[length:clamp(48px,5vw,64px)]/none [&_strong]:font-medium [&_strong]:tracking-[-.045em] [&_strong]:tabular-nums [&&_button]:py-2 [&&_button]:px-4 [&_button]:rounded-full [&_button]:self-start [&_button]:min-h-11 [&&_button]:mt-2 [&&_button]:bg-[color-mix(in_srgb,currentColor_7%,transparent)] [&&_button]:font-medium [&_h2_em]:not-italic [&_h2_em]:font-medium [&_h2_em]:tabular-nums [&_section>p]:text-(--mu) [&_button:active]:scale-97 [&&_button:hover]:bg-[color-mix(in_srgb,currentColor_12%,transparent)] [&&_button[disabled]]:bg-transparent [&_button[disabled]]:bg-none [&&_button[disabled]]:pl-0 [&&_button[disabled]]:font-normal [&_button[disabled]]:cursor-default [&_button[disabled]]:text-(--mu)"
        ></div>
      </div>
    </div>
  `,
})
export class MetricTree {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage, repeat }) => {
      var w = query("#mx"), pickOne = function (q) { return w.querySelector(q); }, GOAL = 8000;
      /* dot: what one of the hundred dots stands for. The three multiplied make the number on top. */
      var L = [{ n: "Visitors", v: 4200, lo: 500, hi: 10000, st: 50, dot: 100, one: "One dot is 100 people", f: function (v) { return Math.round(v).toLocaleString("en-US"); } }, { n: "Out of 100, who buy", v: 3.2, lo: .5, hi: 10, st: .1, dot: 1, one: "One dot is one person", f: function (v) { return (Math.round(v * 10) / 10).toFixed(1); } }, { n: "What they spend", v: 38, lo: 10, hi: 100, st: 1, dot: 1, one: "One dot is one dollar", f: function (v) { return "$" + Math.round(v); } }];
      L.forEach(function (x) { x.was = x.v; });
      function total() { return L[0].v * L[1].v / 100 * L[2].v; }
      pickOne(".x-mx-c").innerHTML = L.map(function (x, i) { var d = ""; for (var j = 0; j < 100; j++) d += "<i></i>"; return '<section><h2>' + x.n + "<em></em></h2><strong></strong><div class=\"x-mx-d grid grid-cols-[repeat(20,1fr)] gap-1 mx-0 mt-5 mb-3 max-[820px]:max-w-110 [&_i]:rounded-[50%] [&_i]:aspect-square [&_i]:shadow-[inset_0_0_0_1px_var(--ln)] [&&_i]:transition-[background-color] [&&_i]:duration-200 [&&_i]:ease-[ease] [&_i.on]:bg-(--fg) [&_i.on]:shadow-none\" aria-hidden=\"true\">" + d + "</div><p>" + x.one + '</p><div class="x-mx-r relative mt-4 [&_input]:m-0 [&_input]:appearance-none [&_input]:block [&_input]:w-full [&_input]:h-11 [&_input]:[background:linear-gradient(currentColor_0_0)_0_50%_/_var(--v)_1px_no-repeat,linear-gradient(var(--ln)_0_0)_0_50%_/_100%_1px_no-repeat] [&_input]:text-inherit [&_input]:cursor-ew-resize [&_input::-webkit-slider-thumb]:size-5.5 [&_input::-webkit-slider-thumb]:rounded-full [&_input::-webkit-slider-thumb]:border-0 [&_input::-webkit-slider-thumb]:appearance-none [&_input::-webkit-slider-thumb]:bg-current [&_input::-webkit-slider-thumb]:shadow-[0_0_0_5px_var(--pg)] [&_input::-moz-range-thumb]:size-5.5 [&_input::-moz-range-thumb]:rounded-full [&_input::-moz-range-thumb]:border-0 [&_input::-moz-range-thumb]:bg-current [&_input::-moz-range-thumb]:shadow-[0_0_0_5px_var(--pg)]"><input data-part="pull" type="range" min="' + x.lo + '" max="' + x.hi + '" step="' + x.st + '" data-i="' + i + '" aria-label="' + x.n + '"></div><button data-part="go-to-goal" type="button" data-i="' + i + '"></button></section>'; }).join("");
      var C = [].slice.call(w.querySelectorAll("section"));
      function draw() {
        var T = total(), was = L.reduce(function (a, x) { return a * x.was; }, 1) / 100; pickOne("h1").textContent = "$" + Math.round(T).toLocaleString("en-US");
        pickOne(".x-mx-n p").innerHTML = T >= GOAL ? "<b>a month. That’s more than $8,000.</b>" : "a month. <b>$" + Math.round(GOAL - T).toLocaleString("en-US") + " to go</b> until $8,000"; pickOne(".x-mx-g i").style.setProperty("--p", Math.min(100, T / GOAL * 100));
        pickOne("svg").innerHTML = L.map(function (x, i) { var X = innerWidth > 820 ? C[i].offsetLeft / C[0].parentNode.clientWidth * 1180 + 5 : 0, d = "M" + X + " 104C" + X + " 48 590 60 590 0"; return '<path d="' + d + '" vector-effect="non-scaling-stroke"/><path class="f [.x-mx_&]:stroke-(--fg) [.x-mx_&]:stroke-5 [.x-mx_&]:[stroke-linecap:round] [.x-mx_&]:[stroke-dasharray:0_var(--g)] [.x-mx_&]:animate-[mxF_1.6s_linear_infinite]" style="--g:' + Math.max(9, Math.min(60, 26 * x.was / x.v)).toFixed(1) + '" d="' + d + '" vector-effect="non-scaling-stroke"/>'; }).join("");
        L.forEach(function (x, i) {
          var s = C[i], p = Math.round((x.v / x.was - 1) * 100), need = GOAL / (T / x.v), b = s.querySelector("button"); s.querySelector("strong").textContent = x.f(x.v); s.querySelector("em").textContent = p ? (p > 0 ? "+" : "−") + Math.abs(p) + "%" : "";
          [].forEach.call(s.querySelectorAll(".x-mx-d i"), function (o, j) { o.classList.toggle("on", j < Math.round(x.v / x.dot)); }); var r = s.querySelector("input"); r.value = x.v; r.style.setProperty("--v", (x.v - x.lo) / (x.hi - x.lo) * 100 + "%"); r.setAttribute("aria-valuetext", x.f(x.v));
          b.disabled = T >= GOAL || need > x.hi; b.textContent = T >= GOAL ? "Enough for $8,000" : need > x.hi ? "Not enough on its own" : "With " + x.f(Math.ceil(need / x.st) * x.st) + " you’re there"; x.need = Math.ceil(need / x.st) * x.st;
        });
      }
      w.addEventListener("input", function (e) { var i = e.target.dataset.i; if (i == null) return; L[i].v = +e.target.value; draw(); });
      w.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b || b.disabled) return; var x = L[+b.dataset.i], a = x.v, to = x.need, s = performance.now(); if (matchMedia("(prefers-reduced-motion: reduce)").matches) { x.v = to; draw(); return; } (function go(n) { var k = Math.min(1, (n - s) / 700), q = 1 - Math.pow(1 - k, 3); x.v = k < 1 ? a + (to - a) * q : to; draw(); if (k < 1) requestAnimationFrame(go); })(s); });
      draw(); onPage(window, "resize", draw);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
