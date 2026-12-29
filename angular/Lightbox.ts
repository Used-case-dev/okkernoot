// @ts-nocheck
/* Lightbox from Okkernoot, https://okkernoot.dev/lib/#/c/Lightbox. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-lightbox",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Lightbox" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="relative flex flex-col w-full h-160 overflow-hidden bg-[#0b0b0c] text-[14px]/[20px] text-white font-normal [font-feature-settings:normal]"
      id="lb"
      tabindex="0"
      aria-roledescription="gallery"
      aria-label="Works on paper"
    >
      <div
        class="cf-lbx-s relative flex-1 min-h-0 touch-pan-y [&_figure]:m-0 [&_figure]:inset-7 [&_figure]:absolute [&_figure]:grid [&_figure]:items-center [&_figure]:justify-items-center [&_figure]:[transition:transform_.8s_var(--spring),opacity_.45s,filter_.45s] [&_img]:rounded-[4px] [&_img]:max-w-full [&_img]:max-h-full [&_img]:object-contain [&_img]:select-none [&_img]:[-webkit-user-drag:none] [&_img]:min-h-0 [&_figure[data-p='-1']]:transform-[translateX(-62%)_scale(.8)] [&_figure[data-p='1']]:transform-[translateX(62%)_scale(.8)] [&_figure:not([data-p='0'])]:opacity-25 [&_figure:not([data-p='0'])]:blur-[3px] [&_figure:not([data-p='0'])]:cursor-pointer [&_figure[data-p=x]]:opacity-0 [&_figure[data-p=x]]:transform-[scale(.7)] [&_figure[data-p=x]]:pointer-events-none"
      ></div>
      <div
        class="cf-lbx-b flex items-center gap-3 px-8 pt-0 pb-5 [&_b]:text-[16px]/[24px] [&_b]:block [&_b]:font-medium [&_button]:p-0 [&_button]:border-0 [&_button]:cursor-pointer"
      >
        <div class="flex-1" aria-live="polite"><b></b><span class="text-[rgba(255,255,255,.55)] tabular-nums"></span></div>
        <button
          data-part="previous"
          class="cf-rbn grid items-center justify-items-center size-11 p-0 rounded-full border-0 bg-[rgba(255,255,255,.1)] text-white cursor-pointer [transition:background-color_.2s,color_.2s,scale_.4s_var(--spring)] active:scale-92 hover:bg-[rgba(255,255,255,.2)]"
          type="button"
          aria-label="Previous"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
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
          data-part="next"
          class="cf-rbn grid items-center justify-items-center size-11 p-0 rounded-full border-0 bg-[rgba(255,255,255,.1)] text-white cursor-pointer [transition:background-color_.2s,color_.2s,scale_.4s_var(--spring)] active:scale-92 hover:bg-[rgba(255,255,255,.2)]"
          type="button"
          aria-label="Next"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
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
      <div
        class="cf-lbx-t flex justify-center gap-2 pb-5 [&_button]:p-0 [&_button]:border-0 [&_button]:cursor-pointer [&_button]:overflow-hidden [&_button]:size-11 [&_button]:rounded-[8px] [&_button]:opacity-40 [&_button]:bg-transparent [&_button]:bg-none [&_button]:[transition:opacity_.3s,width_.6s_var(--spring),scale_.3s_var(--spring)] [&_img]:size-full [&_img]:object-cover [&_img]:block [&_button:active]:scale-97 [&_button[aria-current]]:opacity-100 [&_button[aria-current]]:w-16"
      ></div>
    </div>
  `,
})
export class Lightbox {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var W = [
          ["art/ridge", "Ridge no. 4", "Ink on paper, 2026"],
          ["art/halftone", "Sunday", "Screen print, 2025"],
          ["art/field", "Red hour", "Pigment, 2026"],
          ["art/cutout", "Five leaves", "Cut paper, 2024"],
          ["art/moire", "Two centers", "Screen print, 2025"],
          ["art/dune", "Before night", "Risograph, 2026"],
        ],
        w = query("#lb"),
        s = w.querySelector(".cf-lbx-s"),
        t = w.querySelector(".cf-lbx-t"),
        B = w.querySelectorAll(".cf-rbn"),
        n = W.length,
        cur = 1;
      W.forEach(function (x, i) {
        var f = document.createElement("figure"); f.dataset.part = "photo";
        f.innerHTML = '<img src="https://okkernoot.dev/lib/media/' + x[0] + '.jpg" alt="' + x[1] + '" draggable="false">';
        f.onclick = function () {
          if (f.dataset.p !== "0") go(i);
        };
        s.appendChild(f);
        var b = document.createElement("button"); b.dataset.part = "photo";
        b.type = "button";
        b.setAttribute("aria-label", x[1]);
        b.innerHTML = '<img src="https://okkernoot.dev/lib/media/' + x[0] + '.jpg" alt="">';
        b.onclick = function () {
          go(i);
        };
        t.appendChild(b);
      });
      function go(i) {
        cur = (i + n) % n;
        [].forEach.call(s.children, function (f, k) {
          var d = ((k - cur + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
          f.dataset.p = Math.abs(d) > 1 ? "x" : d;
        });
        [].forEach.call(t.children, function (b, k) {
          k === cur ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
        });
        w.querySelector("b").textContent = W[cur][1];
        w.querySelector(".cf-lbx-b span").textContent = W[cur][2] + ", " + (cur + 1) + " of " + n;
      }
      B[0].onclick = function () {
        go(cur - 1);
      };
      B[1].onclick = function () {
        go(cur + 1);
      };
      w.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") go(cur - 1);
        if (e.key === "ArrowRight") go(cur + 1);
      });
      var x = null;
      s.addEventListener("pointerdown", function (e) {
        x = e.clientX;
      });
      s.addEventListener("pointerup", function (e) {
        if (x === null) return;
        var d = e.clientX - x;
        x = null;
        if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1));
      });
      go(1);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
