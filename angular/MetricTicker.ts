// @ts-nocheck
/* MetricTicker from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTicker. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-metric-ticker",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "MetricTicker" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid justify-items-center gap-3 text-[16px]/[24px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal]"
      id="mk"
    >
      <span>Loaves baked since 1998</span>
      <div
        class="cf-tick2-n flex font-normal tracking-[-.02em] text-(--ink-strong) tabular-nums text-[length:clamp(56px,12vw,128px)]/none [&>span]:my-0 [&>span]:mx-[-.03em] [&>span]:overflow-hidden [&>span]:block [&>span]:h-[1em] [&>span>i]:grid [&>span>i]:not-italic [&>span>i]:transition-[translate] [&>span>i]:duration-900 [&>span>i]:ease-[cubic-bezier(.2,.9,.2,1)] [&>span>i]:[transition-delay:calc(var(--i)_*_26ms)] [&>span>i_b]:font-normal [&>span>i_b]:h-[1em] [&>span>i_b]:leading-none"
        aria-hidden="true"
      ></div>
      <span><span class="up inline-block font-medium text-(--ink-strong)"></span> since you opened this page</span>
    </div>
  `,
})
export class MetricTicker {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat }) => {
      var w = query("#mk"),
        n = w.querySelector(".cf-tick2-n"),
        u = w.querySelector(".up"),
        v = 4182936,
        s = v;
      function draw() {
        var t = v.toLocaleString("en-US").split("");
        if (n.children.length !== t.length)
          n.innerHTML = t
            .map(function (c, i) {
              return /\d/.test(c)
                ? '<span style="--i:' +
                    (t.length - i) +
                    '"><i>' +
                    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
                      .map(function (k) {
                        return "<b>" + k + "</b>";
                      })
                      .join("") +
                    "</i></span>"
                : "<span>" + c + "</span>";
            })
            .join("");
        requestAnimationFrame(function () {
          t.forEach(function (c, i) {
            var e = n.children[i].querySelector("i");
            if (e) e.style.translate = "0 -" + c + "em";
          });
        });
        w.setAttribute("aria-label", v.toLocaleString("en-US") + " loaves");
        u.textContent = v - s;
      }
      draw();
      repeat(function () {
        if (!document.hidden) {
          v += 1 + Math.floor(Math.random() * 4);
          draw();
        }
      }, 1900);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
