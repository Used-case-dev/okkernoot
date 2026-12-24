// @ts-nocheck
/* AnimatedNumber from Okkernoot, https://okkernoot.dev/lib/#/c/AnimatedNumber. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-animated-number",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "AnimatedNumber" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 28px; width: 100%; max-width: 271px; margin: 0 auto; box-sizing: border-box">
      <div
        class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin-bottom: 8px"
      >Revenue this month</div>
      <div style="display: flex; align-items: baseline; gap: 12px">
        <span
          class="inline-flex text-[52px]/none font-light tracking-[-.035em] text-(--ink-strong) tabular-nums [font-feature-settings:normal] [&.cf-odo-d]:overflow-hidden [&.cf-odo-d]:inline-block [&.cf-odo-d]:h-[1em] [&.cf-odo-d>span]:flex [&.cf-odo-d>span]:flex-col [&&.cf-odo-d>span]:transition-[transform] [&&.cf-odo-d>span]:duration-900 [&&.cf-odo-d>span]:ease-(--ease-out) motion-reduce:[&&&.cf-odo-d>span]:transition-none [&.cf-odo-d>span>span]:h-[1em] [&.cf-odo-d>span>span]:leading-[1em]"
          id="odo"
          aria-live="polite"
        ></span>
        <span
          class="text-[12.5px]/[16px] font-medium text-(--success) [font-feature-settings:normal] [&.is-down]:text-(--danger)"
          id="odd"
          style="white-space: nowrap"
        ></span>
      </div>
      <div style="display: flex; gap: 8px; margin-top: 20px">
        <button
          data-part="class-card-sold"
          class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          type="button"
          data-v="240"
        >Class card sold</button>
        <button
          data-part="refund"
          class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[13.5px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          type="button"
          data-v="-95"
        >Refund</button>
      </div>
    </div>
  `,
})
export class AnimatedNumber {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, queryAll }) => {
      var el = query("#odo"),
        dd = query("#odd"),
        v = 12480;
      function fmt(n) {
        return "$" + n.toLocaleString("en-US");
      }
      function build(s) {
        el.innerHTML = s
          .split("")
          .map(function (c) {
            if (/\d/.test(c)) {
              var col = "";
              for (var i = 0; i < 10; i++) col += "<span>" + i + "</span>";
              return '<span class="cf-odo-d [&.cf-odo-d]:overflow-hidden [&.cf-odo-d]:inline-block [&.cf-odo-d]:h-[1em] [&.cf-odo-d>span]:flex [&.cf-odo-d>span]:flex-col [&.cf-odo-d>span]:transition-[transform] [&.cf-odo-d>span]:duration-900 [&.cf-odo-d>span]:ease-(--ease-out) motion-reduce:[&&&.cf-odo-d>span]:transition-none [&.cf-odo-d>span>span]:h-[1em] [&.cf-odo-d>span>span]:leading-[1em]"><span style="transform:translateY(-' + c + 'em)">' + col + "</span></span>";
            }
            return '<span class="cf-odo-s inline-block">' + (c === " " ? "&nbsp;" : c) + "</span>";
          })
          .join("");
      }
      function set(n) {
        var s = fmt(n),
          cur = el.querySelectorAll(".cf-odo-d, .cf-odo-s");
        if (cur.length !== s.length) {
          build(s);
          return;
        }
        s.split("").forEach(function (c, i) {
          var d = cur[i];
          if (/\d/.test(c) && d.classList.contains("cf-odo-d"))
            d.firstElementChild.style.transform = "translateY(-" + c + "em)";
        });
      }
      build(fmt(v));
      queryAll("[data-v]").forEach(function (b) {
        b.onclick = function () {
          var x = +b.dataset.v;
          v += x;
          set(v);
          dd.textContent = (x > 0 ? "+ " : "- ") + fmt(Math.abs(x));
          dd.classList.toggle("is-down", x < 0);
        };
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
