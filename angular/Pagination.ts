// @ts-nocheck
/* Pagination from Okkernoot, https://okkernoot.dev/lib/#/c/Pagination. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-pagination",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      style="
    padding: 24px 28px;
    display: flex;
    flex-direction: column;
    gap: 30px;
    width: 100%;
    max-width: 640px;
    margin: 0 auto;
    box-sizing: border-box;
  "
    >
      <div
        class="flex items-center gap-1 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        id="pg1"
      >
        <span class="cf-pager-info mr-auto tabular-nums [&_b]:font-normal [&_b]:text-(--ink-strong)"></span>
        <button
          class="cf-ib relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [@media(hover:none)]:active:data-tip:after:opacity-100 [&&&]:[@media(hover:none)]:active:data-tip:after:[transition-delay:400ms]"
          type="button"
          data-tip="Previous"
          aria-label="Previous"
          data-m="-1"
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m14 6-6 6 6 6"></path>
          </svg>
        </button>
        <button
          class="cf-ib relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [@media(hover:none)]:active:data-tip:after:opacity-100 [&&&]:[@media(hover:none)]:active:data-tip:after:[transition-delay:400ms]"
          type="button"
          data-tip="Next"
          aria-label="Next"
          data-m="1"
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m10 6 6 6-6 6"></path>
          </svg>
        </button>
      </div>
      <nav
        class="flex items-center gap-1 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        aria-label="Pages"
        id="pg2"
      >
        <button
          class="cf-ib relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [@media(hover:none)]:active:data-tip:after:opacity-100 [&&&]:[@media(hover:none)]:active:data-tip:after:[transition-delay:400ms]"
          type="button"
          aria-label="Previous page"
          data-m="-1"
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m14 6-6 6 6 6"></path>
          </svg>
        </button>
        <div
          class="cf-pages flex items-center gap-0.5 [&_button]:py-0 [&_button]:px-1.5 [&_button]:rounded-(--radius-md) [&_button]:border-0 [&_button]:text-[13.5px]/none [&_button]:min-w-8 [&_button]:h-8 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-normal [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:tabular-nums [&_button]:[transition:background-color_var(--dur-fast),color_var(--dur-fast)] [&_button]:[font-feature-settings:normal] [&_span]:w-6 [&_span]:text-center [&_span]:text-(--ink-faint) [&_button:hover]:bg-(--surface-hover) [&_button:hover]:text-(--ink-strong) [&_button[aria-current=page]]:bg-(--surface-chip) [&_button[aria-current=page]]:text-(--ink-strong) [&_button[aria-current=page]]:font-medium"
        ></div>
        <button
          class="cf-ib relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [@media(hover:none)]:active:data-tip:after:opacity-100 [&&&]:[@media(hover:none)]:active:data-tip:after:[transition-delay:400ms]"
          type="button"
          aria-label="Next page"
          data-m="1"
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m10 6 6 6-6 6"></path>
          </svg>
        </button>
      </nav>
      <div
        class="flex flex-col items-center gap-2.5 py-2 px-0 text-[13px]/[18px] font-normal text-(--ink-faint) [font-feature-settings:normal]"
        id="pg3"
      >
        <span></span>
        <div
          class="h-0.5 w-40 m-0 overflow-hidden rounded-[2px] bg-(--surface-chip) [&_i]:rounded-[2px] [&_i]:block [&_i]:h-full [&_i]:origin-[left] [&_i]:animate-[cf-load_1.2s_var(--ease-out)_backwards] [&_i]:bg-(--accent)"
        >
          <i style="animation: none"></i>
        </div>
        <button
          class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)_ease,opacity_var(--dur-fast)_ease,transform_var(--dur-fast)_ease] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          type="button"
        >Load more</button>
      </div>
    </div>
  `,
})
export class Pagination {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var N = 312,
        P = 25,
        last = Math.ceil(N / P);
      var a = query("#pg1"),
        ai = a.querySelector(".cf-pager-info"),
        p1 = 1;
      function d1() {
        var s = (p1 - 1) * P + 1,
          e = Math.min(N, p1 * P);
        ai.innerHTML = "<b>" + s + "</b> to <b>" + e + "</b> of " + N;
        a.querySelectorAll(".cf-ib")[0].disabled = p1 === 1;
        a.querySelectorAll(".cf-ib")[1].disabled = p1 === last;
      }
      a.addEventListener("click", function (e) {
        var b = e.target.closest("[data-m]");
        if (b) {
          p1 = Math.max(1, Math.min(last, p1 + +b.dataset.m));
          d1();
        }
      });
      d1();
      var b = query("#pg2"),
        ps = b.querySelector(".cf-pages"),
        p2 = 6;
      function d2() {
        var s = [1];
        if (p2 > 3) s.push("…");
        for (var i = Math.max(2, p2 - 1); i <= Math.min(last - 1, p2 + 1); i++) s.push(i);
        if (p2 < last - 2) s.push("…");
        s.push(last);
        ps.innerHTML = s
          .map(function (x) {
            return x === "…"
              ? "<span>…</span>"
              : '<button type="button"' +
                  (x === p2 ? ' aria-current="page"' : "") +
                  ' data-p="' +
                  x +
                  '">' +
                  x +
                  "</button>";
          })
          .join("");
      }
      b.addEventListener("click", function (e) {
        var x = e.target.closest("[data-p],[data-m]");
        if (!x) return;
        p2 = x.dataset.p ? +x.dataset.p : Math.max(1, Math.min(last, p2 + +x.dataset.m));
        d2();
      });
      d2();
      var c = query("#pg3"),
        cs = c.querySelector("span"),
        bar = c.querySelector("i"),
        bt = c.querySelector("button"),
        n = 25;
      function d3() {
        cs.textContent = n + " of " + N + " loaded";
        bar.style.transform = "scaleX(" + n / N + ")";
        bar.style.transition = "transform .5s var(--ease-out)";
        bt.hidden = n >= N;
      }
      bt.onclick = function () {
        bt.disabled = true;
        bt.textContent = "Loading";
        setTimeout(function () {
          n = Math.min(N, n + 25);
          bt.disabled = false;
          bt.textContent = "Load more";
          d3();
        }, 500);
      };
      d3();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
