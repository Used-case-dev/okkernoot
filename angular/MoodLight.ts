// @ts-nocheck
/* MoodLight from Okkernoot, https://okkernoot.dev/lib/#/c/MoodLight. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-mood-light",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "MoodLight" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="w-[min(460px,calc(100%_-_24px))] my-0 mx-auto overflow-hidden rounded-[34px] bg-(--surface-raised) text-[15px]/[21px] font-normal text-(--ink-muted) shadow-[0_0_0_1px_var(--line),0_34px_70px_-46px_rgba(10,10,11,.4)] [font-feature-settings:normal]"
      id="ml"
      style="--l: 0.7; --c: #ffb45c"
    >
      <div
        data-part="brightness"
        class="cf-mdl-r relative h-85 mx-2 mt-2 mb-0 overflow-hidden rounded-[27px] bg-[#0c0a08] cursor-ns-resize touch-none [outline-offset:3px] before:inset-0 before:absolute before:z-1 before:pointer-events-none after:inset-0 after:absolute after:z-1 after:pointer-events-none before:[background:var(--c)] before:mix-blend-soft-light before:opacity-[calc(.35_+_var(--l)_*_.5)] before:[transition:background-color_.4s,opacity_.25s] after:bg-[radial-gradient(ellipse_60%_70%_at_62%_34%,var(--c),transparent_70%)] after:mix-blend-screen after:opacity-[calc(var(--l)_*_.42)] after:transition-opacity after:duration-250 after:ease-[ease] [&_b]:text-[64px]/[66px] [&_b]:absolute [&_b]:z-2 [&_b]:left-5.5 [&_b]:bottom-4 [&_b]:font-normal [&_b]:tracking-[-.065em] [&_b]:text-white [&_b]:tabular-nums"
        role="slider"
        tabindex="0"
        aria-label="Brightness"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <img
          class="absolute inset-0 size-full object-cover [filter:brightness(calc(.16_+_var(--l)_*_.94))_saturate(calc(.7_+_var(--l)_*_.4))] transition-[filter] duration-250 ease-[ease] pointer-events-none"
          src="https://okkernoot.dev/lib/media/photos/living-room.jpg"
          alt=""
        >
        <b></b>
        <u
          class="absolute inset-y-6 right-4.5 z-2 w-1.5 overflow-hidden rounded-[3px] bg-[rgba(255,255,255,.26)] before:inset-x-0 before:rounded-[3px] before:absolute before:bottom-0 before:h-[calc(var(--l)_*_100%)] before:bg-white before:transition-[height] before:duration-120 before:ease-[ease]"
        ></u>
      </div>
      <header class="flex items-center pt-4.5 pr-5 pb-3 pl-6">
        <h2 class="my-0 mr-auto ml-0 text-[19px]/[25px] font-medium tracking-[-.025em] text-(--ink-strong)">Living room<small class="block text-[15px]/[21px] font-normal tracking-normal text-(--ink-muted)"></small></h2>
        <button
          data-part="lamp"
          class="cf-mdl-s relative w-14.5 h-8.5 p-0 rounded-[17px] border-0 bg-(--surface-hover) cursor-pointer transition-[background-color] duration-300 ease-[ease] before:size-7 before:rounded-full before:absolute before:left-[3px] before:top-[3px] before:bg-white before:shadow-[0_2px_5px_rgba(10,10,11,.25)] before:transition-[left] before:duration-350 before:ease-(--spring) aria-checked:bg-[#1f8a55] aria-checked:before:left-[27px]"
          type="button"
          role="switch"
          aria-checked="true"
          aria-label="Lamp"
        ></button>
      </header>
      <div
        class="cf-mdl-p grid grid-cols-4 gap-1.5 px-4 pt-0 pb-4.5 [&_button]:px-1 [&_button]:gap-2 [&_button]:rounded-[20px] [&_button]:border-0 [&_button]:text-[14px]/[19px] [&_button]:grid [&_button]:justify-items-center [&_button]:pt-3.5 [&_button]:pb-3 [&_button]:bg-(--surface-sunk) [&_button]:font-medium [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:transition-[background-color] [&_button]:duration-200 [&_button]:ease-[ease] [&_button_i]:size-6 [&_button_i]:rounded-full [&_button_i]:[background:var(--k)] [&_button_i]:opacity-(--o) [&_button_i]:shadow-[0_0_0_1px_rgba(120,100,60,.16)] [&_button:hover]:bg-(--surface-chip) [&_button[aria-pressed=true]]:bg-(--surface-chip) [&_button[aria-pressed=true]]:text-(--ink-strong)"
        role="group"
        aria-label="Moments"
      ></div>
    </div>
  `,
})
export class MoodLight {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#ml"),
        r = w.querySelector(".cf-mdl-r"),
        b = r.querySelector("b"),
        s = w.querySelector(".cf-mdl-s"),
        p = w.querySelector(".cf-mdl-p"),
        M = [
          ["Morning", 0.92, "#dfeaff", "Cool and bright"],
          ["Dinner", 0.62, "#ffc27a", "Warm"],
          ["Film", 0.24, "#ff8f4a", "Low and orange"],
          ["Night", 0.06, "#ff5a2a", "Just enough to walk"],
        ],
        l = 0.62,
        c = 1,
        on = 1,
        sh = 0.62,
        raf;
      p.innerHTML = M.map(function (m, i) {
        return (
          '<button data-part=mood type="button" data-m="' +
          i +
          '" style="--k:' +
          m[2] +
          ";--o:" +
          (0.35 + m[1] * 0.65) +
          '"><i></i>' +
          m[0] +
          "</button>"
        );
      }).join("");
      function draw() {
        var v = on ? l : 0;
        w.style.setProperty("--l", v.toFixed(3));
        b.textContent = Math.round(v * 100) + "%";
        r.setAttribute("aria-valuenow", Math.round(v * 100));
        s.setAttribute("aria-checked", !!on);
        w.querySelector("h2 small").textContent = on ? (c < 0 ? "Your own light" : M[c][3]) : "Off";
        [].forEach.call(p.children, function (x, i) {
          x.setAttribute("aria-pressed", !!on && i === c);
        });
      }
      function to(v) {
        cancelAnimationFrame(raf);
        var a = l,
          t0 = performance.now();
        (function f(t) {
          var k = Math.min(1, (t - t0) / 500);
          k = 1 - Math.pow(1 - k, 3);
          l = a + (v - a) * k;
          draw();
          if (k < 1) raf = requestAnimationFrame(f);
        })(t0);
      }
      p.onclick = function (e) {
        var x = e.target.closest("[data-m]");
        if (!x) return;
        c = +x.dataset.m;
        on = 1;
        w.style.setProperty("--c", M[c][2]);
        to(M[c][1]);
      };
      s.onclick = function () {
        on = on ? 0 : 1;
        draw();
      };
      var d = null;
      r.addEventListener("pointerdown", function (e) {
        cancelAnimationFrame(raf);
        d = { y: e.clientY, l: on ? l : 0 };
        on = 1;
        r.setPointerCapture(e.pointerId);
      });
      r.addEventListener("pointermove", function (e) {
        if (!d) return;
        l = Math.max(0, Math.min(1, d.l - ((e.clientY - d.y) / r.clientHeight) * 1.2));
        c = -1;
        draw();
      });
      ["pointerup", "pointercancel"].forEach(function (t) {
        r.addEventListener(t, function () {
          d = null;
          draw();
        });
      });
      r.addEventListener("keydown", function (e) {
        var k = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[e.key];
        if (!k) return;
        e.preventDefault();
        on = 1;
        c = -1;
        l = Math.max(0, Math.min(1, l + k));
        draw();
      });
      w.style.setProperty("--c", M[1][2]);
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
