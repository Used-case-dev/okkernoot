// @ts-nocheck
/* Availability from Okkernoot, https://okkernoot.dev/lib/#/c/Availability. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-availability",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Availability" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 22px 28px; width: 100%; max-width: 640px; margin: 0 auto; box-sizing: border-box">
      <div class="flex flex-wrap items-center gap-3 mb-3 [&>:first-child]:mr-auto">
        <div
          class="m-0 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
        >Available</div>
        <button
          data-part="day-on"
          class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[14px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
          type="button"
          id="avc"
        >Monday to all working days</button>
      </div>
      <div id="avl"></div>
    </div>
  `,
})
export class Availability {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var D = [
          [
            "Monday",
            [
              ["09:00", "12:00"],
              ["13:00", "17:00"],
            ],
          ],
          ["Tuesday", [["09:00", "17:00"]]],
          ["Wednesday", [["09:00", "17:00"]]],
          ["Thursday", [["13:00", "21:00"]]],
          ["Friday", [["09:00", "15:00"]]],
          ["Saturday", []],
          ["Sunday", []],
        ],
        L = query("#avl");
      var P =
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
        X =
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
      function draw() {
        L.innerHTML = D.map(function (d, i) {
          var on = d[1].length > 0;
          return (
            '<div class="cf-avl grid grid-cols-[130px_minmax(0,1fr)] items-start gap-3 py-2 px-0 max-[520px]:gap-1.5 max-[520px]:grid-cols-[1fr] [&>label]:gap-2 [&>label]:text-[14px]/[20px] [&>label]:flex [&>label]:items-center [&>label]:h-8.5 [&>label]:font-normal [&>label]:text-(--ink-strong) [&>label]:[font-feature-settings:normal] [.cf-avl+&]:shadow-[0_-1px_0_var(--line)]"><label><button data-part=toggle class="cf-toggle relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out),scale_.3s_var(--spring)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] active:scale-97 aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]" type="button" role="switch" aria-checked="' +
            on +
            '" aria-label="' +
            d[0] +
            '" data-t="' +
            i +
            '"></button>' +
            d[0] +
            '</label><div class="cf-avl-ranges flex flex-col gap-1.5">' +
            (on
              ? d[1]
                  .map(function (r, k) {
                    return (
                      '<div class="cf-avl-r flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[520px]:flex-wrap"><button data-part=from class="cf-tbtn h-9 py-0 px-4 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink-strong) tabular-nums cursor-pointer [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover)" type="button" data-u="' +
                      i +
                      "-" +
                      k +
                      '-0">' +
                      r[0] +
                      '</button>to<button data-part=until class="cf-tbtn h-9 py-0 px-4 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink-strong) tabular-nums cursor-pointer [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover)" type="button" data-u="' +
                      i +
                      "-" +
                      k +
                      '-1">' +
                      r[1] +
                      "</button>" +
                      (k === d[1].length - 1
                        ? '<button data-part=add-block class="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] [&_kbd]:[font:inherit] [&_kbd]:opacity-60 [&_kbd]:ml-1.5 active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden" type="button" data-tip="Add a block" aria-label="Add a block" data-a="' +
                          i +
                          '">' +
                          P +
                          "</button>"
                        : "") +
                      '<button data-part=remove class="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] [&_kbd]:[font:inherit] [&_kbd]:opacity-60 [&_kbd]:ml-1.5 active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden" type="button" data-tip="Remove" data-tip-align="end" aria-label="Remove" data-r="' +
                      i +
                      "-" +
                      k +
                      '">' +
                      X +
                      "</button></div>"
                    );
                  })
                  .join("")
              : '<div class="cf-avl-off flex items-center h-8.5 text-[14px]/[20px] font-normal text-(--ink-faint) [font-feature-settings:normal]">Not available</div>') +
            "</div></div>"
          );
        }).join("");
      }
      L.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.u) {
          e.stopPropagation();
          var u = b.dataset.u.split("-"),
            rr = D[+u[0]][1][+u[1]],
            o = [];
          for (var h = 7; h < 23; h++) {
            var s = String(h).padStart(2, "0") + ":00";
            if (u[2] === "0" ? s < rr[1] : s > rr[0]) o.push(s);
          }
          ContentFirst.menu(b, o, function (x) {
            rr[+u[2]] = x;
            ContentFirst.smooth(draw, ".cf-avl");
          });
          return;
        }
        if (b.dataset.t) {
          var d = D[+b.dataset.t];
          d[1] = d[1].length ? [] : [["09:00", "17:00"]];
          ContentFirst.smooth(draw, ".cf-avl");
        }
        if (b.dataset.a) {
          var dd = D[+b.dataset.a][1];
          dd.push(["18:00", "20:00"]);
          ContentFirst.smooth(draw, ".cf-avl");
        }
        if (b.dataset.r) {
          var p = b.dataset.r.split("-");
          D[+p[0]][1].splice(+p[1], 1);
          ContentFirst.smooth(draw, ".cf-avl");
        }
      });
      query("#avc").onclick = function () {
        for (var i = 1; i < 5; i++)
          D[i][1] = D[0][1].map(function (r) {
            return r.slice();
          });
        ContentFirst.smooth(draw, ".cf-avl");
      };
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
