// @ts-nocheck
/* ScoreRing from Okkernoot, https://okkernoot.dev/lib/#/c/ScoreRing. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-score-ring",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ScoreRing" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
      style="min-height: 460px; gap: 14px"
    >
      <div
        class="cf-hscore relative size-72.5 [&_svg]:overflow-visible [&_svg]:size-full [&_path[data-i]]:fill-none [&_path[data-i]]:stroke-30 [&_path[data-i]]:[stroke-linecap:round] [&_path[data-i]]:cursor-pointer [&_path[data-i]]:[transition:stroke_.2s,stroke-width_.25s] [&_path.on[data-i]]:stroke-35"
        id="hs"
      >
        <svg viewBox="0 0 290 290"></svg>
        <div
          class="absolute inset-0 grid justify-items-center text-[14px]/[20px] font-normal text-(--ink-muted) [place-content:center] pointer-events-none [font-feature-settings:normal] [&_b]:text-[64px]/[64px] [&_b]:font-normal [&_b]:tracking-[-.042em] [&_b]:text-(--ink-strong) [&_b]:tabular-nums [&_b]:[font-feature-settings:normal]"
          aria-live="polite"
        ><b></b><span></span></div>
      </div>
      <div style="display: flex; gap: 8px">
        <button
          data-part="plan-check-up"
          class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          type="button"
          data-do="busy:Planned for Monday"
        >Plan a check-up</button>
        <button
          data-part="share"
          class="cf-ib relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
          type="button"
          data-do="copy:https://score.example.com/sophie"
          aria-label="Share"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path
              d="M12 14V4M8.5 7 12 3.5 15.5 7M7 11H6a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-1"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  `,
})
export class ScoreRing {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var D = [
          [
            "Heart",
            22,
            9.2,
            '<path d="M12 19.500S4.5 15 4.5 9.700A4 4 0 0 1 12 7.500a4 4 0 0 1 7.5 2.200C19.5 15 12 19.5 12 19.500z"/>',
          ],
          [
            "Sleep",
            18,
            7.4,
            '<path d="M4 18V7M4 15h16v3M20 15v-2.500A2.5 2.5 0 0 0 17.5 10H11v5M7.5 12.500a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>',
          ],
          [
            "Movement",
            16,
            8.9,
            '<circle cx="13" cy="4.5" r="1.7"/><path d="M13 9 10 14l3 2.500V21M10 14l-2 6M13 9l-3.5 1L8 13M13 9l2 3 2.5 1"/>',
          ],
          ["Food", 12, 6.1, '<path d="M7 4v6a2 2 0 0 0 4 0V4M9 12v8M16 4c-1.5 1-2.5 3-2.5 5.500S14.5 13 16 13v7"/>'],
          ["Blood", 14, 9.4, '<path d="M12 4s6 6 6 10a6 6 0 0 1-12 0c0-4 6-10 6-10z"/>'],
          [
            "Mind",
            18,
            8.8,
            '<path d="M9.5 5a2.5 2.5 0 0 1 2.5 2.500v10A2.5 2.5 0 0 1 7.5 19 3 3 0 0 1 5 14a3 3 0 0 1 .5-5A2.8 2.8 0 0 1 9.5 5zM14.5 5A2.5 2.5 0 0 0 12 7.500v10a2.5 2.5 0 0 0 4.5 1.5 3 3 0 0 0 2.5-5 3 3 0 0 0-.5-5 2.8 2.8 0 0 0-4-4z"/>',
          ],
        ],
        w = query("#hs"),
        s = w.querySelector("svg"),
        b = w.querySelector("b"),
        l = w.querySelector("span"),
        R = 122,
        C = 145,
        a = -Math.PI / 2 + 0.16,
        cur = -1,
        gap = 0.3;
      function p(t) {
        return (C + R * Math.cos(t)).toFixed(1) + " " + (C + R * Math.sin(t)).toFixed(1);
      }
      function col(v) {
        return v > 9
          ? "var(--ink-strong)"
          : v > 8.5
            ? "var(--ink-muted)"
            : v > 7
              ? "var(--ink-faint)"
              : "var(--surface-chip)";
      }
      s.innerHTML = D.map(function (d, i) {
        var len = ((Math.PI * 2 - gap * D.length) * d[1]) / 100,
          e = a + len,
          m = a + len / 2,
          x = C + R * Math.cos(m) - 9,
          y = C + R * Math.sin(m) - 9,
          h =
            '<path data-part=part data-i="' +
            i +
            '" tabindex="0" role="button" aria-label="' +
            d[0] +
            " " +
            d[2] +
            '" d="M' +
            p(a) +
            "A" +
            R +
            " " +
            R +
            " 0 " +
            (len > Math.PI ? 1 : 0) +
            " 1 " +
            p(e) +
            '" stroke="' +
            col(d[2]) +
            '"/><g class="ic [.cf-hscore_&]:pointer-events-none [.cf-hscore_&]:fill-none [.cf-hscore_&]:[stroke-width:1.8] [.cf-hscore_&]:[stroke-linecap:round] [.cf-hscore_&]:[stroke-linejoin:round]" stroke="' +
            (d[2] > 8.5 ? "var(--surface)" : "var(--ink-strong)") +
            '" transform="translate(' +
            x.toFixed(1) +
            " " +
            y.toFixed(1) +
            ') scale(.75)">' +
            d[3] +
            "</g>";
        a = e + gap;
        return h;
      }).join("");
      var P = s.querySelectorAll("[data-i]");
      function set(i) {
        cur = cur === i ? -1 : i;
        P.forEach(function (q, k) {
          q.classList.toggle("on", k === cur);
        });
        b.textContent = cur < 0 ? "8.6" : D[cur][2].toFixed(1);
        l.textContent = cur < 0 ? "your health score" : D[cur][0].toLowerCase();
      }
      s.addEventListener("click", function (e) {
        var q = e.target.closest("[data-i]");
        if (q) set(+q.dataset.i);
      });
      s.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && e.target.dataset.i) set(+e.target.dataset.i);
      });
      set(-1);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
