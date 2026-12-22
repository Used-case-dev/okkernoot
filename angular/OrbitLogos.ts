// @ts-nocheck
/* OrbitLogos from Okkernoot, https://okkernoot.dev/lib/#/c/OrbitLogos. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-orbit-logos",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="relative w-130 max-w-full aspect-square my-0 mx-auto before:inset-[21%] before:rounded-[50%] before:absolute before:shadow-[inset_0_0_0_1px_var(--line)] after:rounded-[50%] after:absolute after:shadow-[inset_0_0_0_1px_var(--line)] after:inset-[2%] [&>span]:m-[-33px] [&>span]:size-16.5 [&>span]:rounded-[22px] [&>span]:absolute [&>span]:left-1/2 [&>span]:top-1/2 [&>span]:bg-(--surface-raised) [&>span]:shadow-[0_0_0_1px_var(--line),0_14px_26px_-14px_rgba(10,10,11,.3)] [&>span]:grid [&>span]:items-center [&>span]:justify-items-center [&>span]:[will-change:translate] [&>span]:cursor-grab [&>span]:touch-none [&>span]:transition-[scale] [&>span]:duration-400 [&>span]:ease-(--spring) max-[480px]:[&&>span]:m-[-25px] max-[480px]:[&&>span]:size-12.5 max-[480px]:[&&>span]:rounded-[17px] [&>span_img]:size-7.5 [&>span_img]:pointer-events-none max-[480px]:[&&>span_img]:size-[23px] [&>span:hover]:scale-114 [&>span:hover]:z-3"
      id="ol"
      role="img"
      aria-label="Works with Slack, Stripe, Google Calendar, Notion, GitHub, Figma, Shopify, Linear, Zoom and Google Drive"
    >
      <b
        class="absolute left-1/2 top-1/2 grid items-center justify-items-center size-29 -m-14.5 rounded-[38px] bg-(--action) text-[46px]/none text-(--on-action) font-medium tracking-[-.05em] [font-feature-settings:normal] max-[480px]:-m-10.5 max-[480px]:size-21 max-[480px]:rounded-[28px] max-[480px]:text-[34px]"
      >N</b>
    </div>
  `,
})
export class OrbitLogos {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#ol"),
        L = [
          ["slack", 0],
          ["stripe", 0],
          ["googlecalendar", 0],
          ["notion", 0],
          ["github", 1],
          ["figma", 1],
          ["shopify", 1],
          ["linear", 1],
          ["zoom", 1],
          ["googledrive", 1],
        ],
        C = [4, 6],
        n = [0, 0],
        sp = 1,
        to = 1,
        a = 0,
        last = 0,
        E = L.map(function (l) {
          var e = document.createElement("span");
          e.innerHTML = '<img src="https://okkernoot.dev/lib/media/brands/' + l[0] + '.svg" alt="" draggable="false">';
          w.insertBefore(e, w.firstChild);
          return { e: e, r: l[1], k: n[l[1]]++, x: 0, y: 0, vx: 0, vy: 0, g: 0 };
        }),
        calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      function put() {
        var S = w.clientWidth / 2;
        E.forEach(function (o) {
          var t = (o.k / C[o.r]) * 6.283 + (o.r ? -a * 0.7 : a) + (o.r ? 0.35 : 0),
            R = S * (o.r ? 0.96 : 0.58) - (o.r ? 0 : 0),
            hx = Math.cos(t) * R,
            hy = Math.sin(t) * R;
          if (!o.g) {
            o.vx += (0 - o.x) * 0.09;
            o.vy += (0 - o.y) * 0.09;
            o.vx *= 0.8;
            o.vy *= 0.8;
            o.x += o.vx;
            o.y += o.vy;
          } else {
            o.x = o.g.x - hx;
            o.y = o.g.y - hy;
          }
          o.e.style.translate = hx * 0.9 + o.x + "px " + (hy * 0.9 + o.y) + "px";
        });
      }
      w.addEventListener("pointerover", function (e) {
        to = e.target.closest("span") ? 0.12 : 1;
      });
      w.addEventListener("pointerleave", function () {
        to = 1;
      });
      E.forEach(function (o) {
        o.e.addEventListener("pointerdown", function (e) {
          o.e.setPointerCapture(e.pointerId);
          mv(e);
          o.e.onpointermove = mv;
        });
        function mv(e) {
          var b = w.getBoundingClientRect();
          o.g = { x: e.clientX - b.left - b.width / 2, y: e.clientY - b.top - b.height / 2 };
        }
        function up() {
          o.g = 0;
          o.e.onpointermove = null;
        }
        o.e.addEventListener("pointerup", up);
        o.e.addEventListener("pointercancel", up);
      });
      if (calm) put();
      else
        (function go(t) {
          sp += (to - sp) * 0.06;
          if (last) a += ((t - last) / 1000) * 0.24 * sp;
          last = t;
          put();
          requestAnimationFrame(go);
        })(0);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
