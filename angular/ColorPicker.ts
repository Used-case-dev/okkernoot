// @ts-nocheck
/* ColorPicker from Okkernoot, https://okkernoot.dev/lib/#/c/ColorPicker. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-color-picker",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ColorPicker" },
  styleUrls: ["./okkernoot.css", "./ColorPicker.css"],
  template: `
    <div
      style="padding: 28px; width: 100%; max-width: 330px; margin: 0 auto; box-sizing: border-box; min-height: 404px"
    >
      <div class="flex flex-col gap-1.5 [&[hidden]]:hidden" style="width: 274px">
        <label
          class="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
          id="cpl"
        >Accent color</label>
        <div class="relative w-full max-w-75" style="max-width: none">
          <button
            data-part="select"
            class="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] active:opacity-72 focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
            type="button"
            aria-expanded="true"
            aria-labelledby="cpl"
          >
            <span
              class="overflow-hidden text-ellipsis whitespace-nowrap"
              style="display: flex; align-items: center; gap: 8px"
            ><i id="cpi" style="width: 16px; height: 16px; border-radius: 4px"></i><b style="font-weight: 400" id="cpt"></b></span>
            <svg
              class="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </button>
          <div
            class="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 min-w-full p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
            style="padding: 12px"
          >
            <div class="w-62">
              <div
                class="relative h-37.5 rounded-(--radius-md) cursor-crosshair touch-none [background:linear-gradient(to_top,#000,transparent),linear-gradient(to_right,#fff,transparent),linear-gradient(var(--hue,#2f5fe0),var(--hue,#2f5fe0))]"
                data-part="shade"
                data-drag
                id="cpsv"
                aria-label="Saturation and brightness"
              >
                <span
                  class="cf-cpick-knob absolute size-3.5 mt-[-7px] mr-0 mb-0 ml-[-7px] rounded-full shadow-[0_0_0_1px_#fff,0_1px_4px_rgba(0,0,0,.5)] pointer-events-none"
                ></span>
              </div>
              <div
                data-part="hue"
                class="relative h-3 mt-3 rounded-full bg-[linear-gradient(to_right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)] cursor-pointer touch-none"
                id="cphu"
                aria-label="Hue"
              >
                <span
                  class="cf-cpick-knob absolute top-1.5 size-3.5 mt-[-7px] mr-0 mb-0 ml-[-7px] rounded-full shadow-[0_0_0_1px_#fff,0_1px_4px_rgba(0,0,0,.5)] pointer-events-none"
                ></span>
              </div>
              <div
                class="flex flex-wrap gap-1.5 mt-3 [&_button]:p-0 [&_button]:size-6 [&_button]:rounded-[8px] [&_button]:border-0 [&_button]:cursor-pointer [&_button]:[transition:transform_var(--dur-base)_var(--ease-spring),box-shadow_var(--dur-fast),scale_.3s_var(--spring)] [&_button:active]:scale-97 [&_button:hover]:transform-[scale(1.1)] [&_button[aria-checked=true]]:shadow-[0_0_0_2px_var(--surface-raised),0_0_0_3px_var(--ink-strong)]"
                id="cpsw"
                role="radiogroup"
                aria-label="Fixed colors"
              ></div>
              <div class="flex items-center gap-2 mt-3">
                <div
                  class="flex items-center min-w-0 h-(--control-height) overflow-hidden rounded-(--radius-md) bg-(--surface-chip) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [&_input]:py-0 [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:pr-3 [&_input]:pl-1.5 [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:tabular-nums [&_input]:[font-feature-settings:normal] [&>span+input]:pl-1 focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)] [&[hidden]]:hidden"
                  style="flex: 1"
                >
                  <span
                    class="py-0 pr-0 pl-3 text-[14px]/[20px] font-normal text-(--ink-muted) whitespace-nowrap [font-feature-settings:normal] last:py-0 last:pr-3 last:pl-0"
                  >#</span>
                  <input
                    data-part="hex-code"
                    id="cphex"
                    maxlength="6"
                    aria-label="Hex code"
                    autocomplete="off"
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ColorPicker {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var sv = query("#cpsv"),
        hu = query("#cphu"),
        sk = sv.querySelector(".cf-cpick-knob"),
        hk = hu.querySelector(".cf-cpick-knob"),
        hex = query("#cphex"),
        sw = query("#cpsw"),
        ci = query("#cpi"),
        ct = query("#cpt"),
        H = 0,
        S = 0,
        V = 0;
      var SW = ["2F5FE0", "5B5BD6", "F26B1D", "2F7D55", "C4332D", "D9A21B", "0A0A0B"];
      function h2r(x) {
        var n = parseInt(x, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }
      function r2h(r) {
        return r
          .map(function (v) {
            return Math.round(v).toString(16).padStart(2, "0");
          })
          .join("")
          .toUpperCase();
      }
      function hsv2rgb(h, s, v) {
        var f = function (n) {
          var k = (n + h / 60) % 6;
          return v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
        };
        return [f(5) * 255, f(3) * 255, f(1) * 255];
      }
      function rgb2hsv(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;
        var mx = Math.max(r, g, b),
          mn = Math.min(r, g, b),
          d = mx - mn,
          h = 0;
        if (d) {
          h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
          h *= 60;
          if (h < 0) h += 360;
        }
        return [h, mx ? d / mx : 0, mx];
      }
      function paint(fromHex) {
        var c = r2h(hsv2rgb(H, S, V)),
          hc = "#" + r2h(hsv2rgb(H, 1, 1));
        sv.style.setProperty("--hue", hc);
        sk.style.left = S * 100 + "%";
        sk.style.top = (1 - V) * 100 + "%";
        hk.style.left = (H / 360) * 100 + "%";
        sk.style.background = "#" + c;
        hk.style.background = hc;
        if (!fromHex) hex.value = c;
        ci.style.backgroundImage = "linear-gradient(#" + c + ",#" + c + ")";
        ct.textContent = "#" + c;
        sw.querySelectorAll("button").forEach(function (b) {
          b.setAttribute("aria-checked", b.dataset.c === c);
        });
      }
      function setHex(x) {
        var r = h2r(x),
          v = rgb2hsv(r[0], r[1], r[2]);
        H = v[0];
        S = v[1];
        V = v[2];
      }
      SW.forEach(function (c) {
        sw.insertAdjacentHTML(
          "beforeend",
          '<button data-part=option type="button" role="radio" aria-label="#' +
            c +
            '" data-c="' +
            c +
            '" style="background-image:linear-gradient(#' +
            c +
            ",#" +
            c +
            ')"></button>',
        );
      });
      sw.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b) {
          setHex(b.dataset.c);
          paint();
        }
      });
      function drag(el, fn) {
        el.addEventListener("pointerdown", function (e) {
          el.setPointerCapture(e.pointerId);
          fn(e);
          el.onpointermove = fn;
          el.onpointerup = function () {
            el.onpointermove = null;
          };
        });
      }
      drag(sv, function (e) {
        var r = sv.getBoundingClientRect();
        S = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        V = 1 - Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
        paint();
      });
      drag(hu, function (e) {
        var r = hu.getBoundingClientRect();
        H = Math.max(0, Math.min(359.9, ((e.clientX - r.left) / r.width) * 360));
        paint();
      });
      hex.addEventListener("input", function () {
        var x = hex.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
        hex.value = x.toUpperCase();
        if (x.length === 6) {
          setHex(x);
          paint(true);
        }
      });
      setHex("2F5FE0");
      paint();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
