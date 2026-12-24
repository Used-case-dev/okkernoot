// @ts-nocheck
/* AmountKeypad from Okkernoot, https://okkernoot.dev/lib/#/c/AmountKeypad. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-amount-keypad",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "AmountKeypad" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip max-[480px]:[&:has(>.cf-phn)]:p-0 max-[480px]:[&:has(>.cf-phn)]:items-stretch max-[480px]:[&:has(>.cf-phn)]:justify-items-stretch max-[480px]:[&:has(>.cf-phn)]:min-h-0!"
      style="min-height: 760px"
    >
      <div
        class="cf-phn relative w-85 h-172.5 overflow-hidden rounded-[56px] border-9 border-solid border-[#0a0a0b] bg-[#050506] text-[14px]/[20px] font-normal text-[rgba(255,255,255,.6)] shadow-[0_0_0_1.5px_#3a3a40,0_40px_80px_-36px_rgba(10,10,11,.55)] isolate [font-feature-settings:normal] max-[480px]:rounded-none max-[480px]:border-0 max-[480px]:w-full max-[480px]:h-185 max-[480px]:shadow-none"
        id="ak"
      >
        <div
          class="absolute inset-x-0 top-0 bottom-auto z-20 flex justify-between items-center h-13 pt-1.5 pr-6.5 pb-0 pl-8 text-[15px]/[20px] font-semibold text-white pointer-events-none max-[480px]:hidden before:rounded-[20px] before:absolute before:left-1/2 before:top-[11px] before:w-23 before:h-[27px] before:[translate:-50%_0] before:bg-black [&_svg]:h-3 [&_svg]:w-auto"
          aria-hidden="true"
        >
          <span>9:41</span>
          <svg viewBox="0 0 78 13" fill="currentColor">
            <path
              d="M1 8.5h2.600a.8.8 0 0 1 .8.8v2.400a.8.8 0 0 1-.8.8H1a.8.8 0 0 1-.8-.8V9.300a.8.8 0 0 1 .8-.8zM6.300 6h2.600a.8.8 0 0 1 .8.8v4.900a.8.8 0 0 1-.8.8H6.300a.8.8 0 0 1-.8-.8V6.800a.8.8 0 0 1 .8-.8zM11.700 3.300h2.600a.8.8 0 0 1 .8.8v7.600a.8.8 0 0 1-.8.8h-2.600a.8.8 0 0 1-.8-.8V4.100a.8.8 0 0 1 .8-.8zM17 .5h2.600a.8.8 0 0 1 .8.8v10.400a.8.8 0 0 1-.8.8H17a.8.8 0 0 1-.8-.8V1.300a.8.8 0 0 1 .8-.8zM34.500 2.600c2.300 0 4.400.9 6 2.400l1.200-1.200A10.300 10.300 0 0 0 34.500.9c-2.800 0-5.300 1.100-7.200 2.900l1.200 1.200c1.600-1.500 3.700-2.400 6-2.400zm0 3.900c1.200 0 2.400.5 3.200 1.300l1.200-1.200a6.300 6.300 0 0 0-8.800 0l1.200 1.200c.8-.8 2-1.300 3.200-1.300zm0 3.900c-.7 0-1.200.3-1.600.7l1.600 1.600 1.600-1.600c-.4-.4-.9-.7-1.600-.7z"
            ></path>
            <rect
              x="50.500"
              y="1"
              width="22"
              height="11"
              rx="3.300"
              fill="none"
              stroke="currentColor"
              opacity=".4"
            ></rect>
            <rect x="52" y="2.500" width="19" height="8" rx="2"></rect>
            <path d="M74 4.700v3.600c.8-.3 1.300-1 1.300-1.800s-.5-1.500-1.300-1.800z" opacity=".5"></path>
          </svg>
        </div>
        <i
          class="absolute left-1/2 bottom-[7px] z-20 w-31 h-[5px] rounded-[5px] bg-current text-white [translate:-50%_0] pointer-events-none max-[480px]:hidden"
          aria-hidden="true"
        ></i>
        <div
          class="absolute inset-0 flex flex-col px-5.5 pt-15 pb-7.5 text-white [transition:filter_.5s,opacity_.5s,scale_.8s_var(--spring)] [.is-pay_&]:blur-[16px] [.is-pay_&]:opacity-0 [.is-pay_&]:scale-95 [.is-pay_&]:pointer-events-none"
        >
          <div style="text-align: center; font: 500 16px/22px var(--font-sans)">Add money</div>
          <div
            class="cf-topup-a is-0 h-17 mx-0 mt-6.5 mb-0.5 text-[62px]/[68px] text-center font-medium tracking-[-.042em] tabular-nums whitespace-nowrap [&_span]:inline-block [&_span]:animate-[cfTop_.45s_var(--spring)_backwards] [&.is-0]:text-[rgba(255,255,255,.35)] [&.is-no]:animate-[cfNo_.4s]"
            aria-live="polite"
          ></div>
          <div style="text-align: center; color: rgba(255, 255, 255, 0.5)" data-n>Arrives right away</div>
          <div
            class="cf-topup-k grid grid-cols-[repeat(3,1fr)] mt-auto [&_button]:border-0 [&_button]:text-[26px]/[30px] [&_button]:h-15.5 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-white [&_button]:font-normal [&_button]:cursor-pointer [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:relative [&_button]:[font-feature-settings:normal] [&_button]:before:size-14.5 [&_button]:before:rounded-full [&_button]:before:absolute [&_button]:before:bg-[rgba(255,255,255,.14)] [&_button]:before:opacity-0 [&_button]:before:scale-60 [&_button]:before:[transition:opacity_.3s,scale_.4s_var(--spring)] [&_button:active]:before:opacity-100 [&_button:active]:before:scale-100 [&_button:active]:before:transition-none"
          ></div>
          <div
            class="cf-s2c relative h-16 w-full mt-3.5 p-1 overflow-hidden rounded-full bg-[#1b1b1f] text-[15px]/[20px] font-medium text-(--ink-muted) [--k:56px] touch-pan-y select-none transition-[background-color] duration-500 ease-[ease]"
          >
            <div
              class="absolute inset-y-1 right-auto left-1 w-[calc(var(--k)_+_var(--x,0px))] rounded-full bg-(--action) [.cf-s2c.is-back_&]:transition-[width] [.cf-s2c.is-back_&]:duration-700 [.cf-s2c.is-back_&]:ease-(--spring)"
              style="background: #fff"
            ></div>
            <div
              class="absolute inset-y-0 right-5 left-16 grid items-center justify-items-center [&_span]:[grid-area:1_/_1] [&_span]:[transition:opacity_.3s,filter_.3s,translate_.5s_var(--spring)] [&_span:first-child]:opacity-[calc(1_-_var(--p,0)_*_1.6)] [&_span:first-child]:[background:linear-gradient(100deg,var(--ink-muted)_40%,var(--surface-raised)_50%,var(--ink-muted)_60%)_0_0_/_250%_100%] [&&_span:first-child]:bg-clip-text [&_span:first-child]:text-transparent [&_span:first-child]:animate-[cfS2c_2.6s_linear_infinite] [&_span:last-child]:opacity-0 [&_span:last-child]:blur-[6px] [&_span:last-child]:[translate:0_8px] [&_span:last-child]:text-(--on-action) [&&_span:first-child]:bg-[linear-gradient(100deg,rgba(255,255,255,.5)_40%,#fff_50%,rgba(255,255,255,.5)_60%)]"
            ><span>Slide to add</span><span></span></div>
            <button
              data-part="slide-add-money"
              class="absolute left-1 top-1 grid items-center justify-items-center size-(--k) p-0 rounded-full border-0 bg-white text-[#0a0a0b] transform-[translateX(var(--x,0px))] cursor-grab shadow-[0_1px_3px_rgba(10,10,11,.25),0_6px_14px_rgba(10,10,11,.16)] touch-none [&_svg]:[grid-area:1_/_1] [&_svg]:relative [&_svg]:[transition:opacity_.25s,scale_.4s_var(--spring)] [&_svg:last-child]:opacity-0 [&_svg:last-child]:scale-40 [.cf-s2c.is-back_&]:transition-[transform] [.cf-s2c.is-back_&]:duration-700 [.cf-s2c.is-back_&]:ease-(--spring)"
              type="button"
              aria-label="Slide to add the money"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6"></path>
              </svg>
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.500L19 7.5"></path>
              </svg>
            </button>
          </div>
        </div>
        <div
          class="absolute left-1/2 -bottom-75 size-140 rounded-full [translate:-50%_0] opacity-0 pointer-events-none [background:radial-gradient(38%_38%_at_50%_40%,#fff,transparent_70%),radial-gradient(48%_48%_at_30%_46%,#35d08a,transparent_72%),radial-gradient(48%_48%_at_72%_46%,#ff5a36,transparent_72%)] blur-[28px] transition-none [.is-pay_&]:animate-[cfGlow_2.3s_cubic-bezier(.3,.6,.3,1)_both]"
        ></div>
        <div
          class="cf-paid absolute inset-0 hidden flex-col items-center px-6.5 pt-16.5 pb-7.5 text-white [&>*]:animate-[cfPaid_.9s_var(--spring)_backwards] [&>*]:[animation-delay:calc(var(--i)_*_.09s)] [&_button]:rounded-full [&_button]:border-0 [&_button]:text-[16px]/[22px] [&_button]:mt-auto [&_button]:h-13 [&_button]:bg-white [&_button]:text-[#0a0a0b] [&_button]:font-medium [&_button]:cursor-pointer [&_button]:[font-feature-settings:normal] [&_button]:px-8.5 [&_button]:mx-auto [&_button]:w-auto [&_button]:self-center [.is-paid_&]:flex"
        >
          <span
            style="
          --i: 0;
          font: 500 14px/20px var(--font-sans);
          color: #46d38f;
          display: flex;
          gap: 6px;
          align-items: center;
        "
          ><svg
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
              <path d="m5 12.5 4.5 4.500L19 7.5"></path>
            </svg>Added</span>
          <div
            class="relative w-54.5 aspect-[5/7.4] mx-0 mt-4 mb-5 overflow-hidden rounded-[22px] bg-[linear-gradient(155deg,#4a4a50,#17171a_45%,#2c2c31)] shadow-[inset_0_0_0_1px_rgba(255,255,255,.12),inset_0_1px_0_rgba(255,255,255,.3),0_40px_60px_-20px_#000] after:inset-[-40%] after:absolute after:bg-[linear-gradient(115deg,transparent_42%,rgba(255,255,255,.5)_50%,transparent_58%)] after:animate-[cfShine_2.8s_.9s_var(--ease-in-out)_both]"
            style="--i: 1"
          ><i
              class="absolute left-4.5 top-4.5 w-9 h-[27px] rounded-[6px] bg-[linear-gradient(135deg,#e9e9ee,#9c9ca6)]"
            ></i><b class="absolute left-4.5 bottom-4 text-[20px]/[24px] font-medium tracking-[-.04em]">North</b><small class="absolute right-4.5 bottom-4.5 opacity-60">4417</small></div>
          <div class="cf-paid-n text-[44px]/[48px] font-medium tracking-[-.042em] tabular-nums" style="--i: 2"></div>
          <span style="--i: 3; color: rgba(255, 255, 255, 0.55)">New balance</span>
          <button data-part="done" type="button" style="--i: 4">Done</button>
        </div>
      </div>
    </div>
  `,
})
export class AmountKeypad {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var w = query("#ak"),
        a = w.querySelector(".cf-topup-a"),
        k = w.querySelector(".cf-topup-k"),
        n = w.querySelector("[data-n]"),
        v = "25",
        s = w.querySelector(".cf-s2c"),
        b = s.querySelector("button"),
        pn = w.querySelector(".cf-paid-n"),
        bal = 1284.5,
        x = 0,
        d = null,
        busy = 0;
      function show(add) {
        a.classList.toggle("is-0", !v);
        var t = "$" + (v || "0"),
          h = "";
        for (var i = 0; i < t.length; i++)
          h += "<span" + (add && i === t.length - 1 ? "" : ' style="animation:none"') + ">" + t[i] + "</span>";
        a.innerHTML = h;
      }
      function no(t) {
        a.classList.remove("is-no");
        a.offsetWidth;
        a.classList.add("is-no");
        n.textContent = t;
        n.style.color = "#ff7b72";
        setTimeout(function () {
          n.textContent = "Arrives right away";
          n.style.color = "";
        }, 1800);
      }
      function key(c) {
        if (busy) return;
        if (c === "<") {
          v = v.slice(0, -1);
          return show();
        }
        if (c === ".") {
          if (v.indexOf(".") > -1) return;
          v = (v || "0") + ".";
        } else {
          if (/\.\d\d$/.test(v)) return no("Two digits behind the dot");
          if (parseFloat(v + c) > 2000) return no("At most $2,000 at once");
          v = v === "0" ? c : v + c;
        }
        show(true);
      }
      "1 2 3 4 5 6 7 8 9 . 0 <".split(" ").forEach(function (c) {
        var q = document.createElement("button"); q.dataset.part = "delete";
        q.type = "button";
        if (c === "<") {
          q.setAttribute("aria-label", "Delete");
          q.innerHTML =
            '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h10a1.500 1.500 0 0 1 1.500 1.500v9A1.500 1.500 0 0 1 19 18H9l-5.500-6zM12 9.800l4.500 4.500M16.500 9.800 12 14.300"/></svg>';
        } else q.textContent = c;
        q.onclick = function () {
          key(c);
        };
        k.appendChild(q);
      });
      onPage(document, "keydown", function (e) {
        if (/^[0-9.]$/.test(e.key)) key(e.key);
        if (e.key === "Backspace") key("<");
      });
      function max() {
        return s.clientWidth - b.offsetWidth - 8;
      }
      function put(q) {
        x = Math.max(0, Math.min(max(), q));
        s.style.setProperty("--x", x + "px");
        s.style.setProperty("--p", x / max());
      }
      function back() {
        s.classList.add("is-back");
        put(0);
      }
      function pay() {
        if (!(parseFloat(v) > 0)) {
          back();
          return no("Type an amount first");
        }
        busy = 1;
        put(max());
        w.classList.add("is-pay");
        setTimeout(function () {
          w.classList.add("is-paid");
          var to = bal + parseFloat(v),
            f = bal,
            t0 = performance.now();
          bal = to;
          (function go(t) {
            var p = Math.min(1, (t - t0) / 1300),
              e = 1 - Math.pow(1 - p, 4);
            pn.textContent =
              "$" + (f + (to - f) * e).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            if (p < 1) requestAnimationFrame(go);
          })(t0);
        }, 1350);
      }
      b.addEventListener("pointerdown", function (e) {
        if (busy) return;
        s.classList.remove("is-back");
        b.setPointerCapture(e.pointerId);
        d = e.clientX - x;
      });
      b.addEventListener("pointermove", function (e) {
        if (d === null) return;
        put(e.clientX - d);
        if (x > max() * 0.98) {
          d = null;
          pay();
        }
      });
      ["pointerup", "pointercancel"].forEach(function (t) {
        b.addEventListener(t, function () {
          if (d === null) return;
          d = null;
          x > max() * 0.88 ? pay() : back();
        });
      });
      b.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pay();
        }
      });
      w.querySelector(".cf-paid button").onclick = function () {
        w.classList.remove("is-paid", "is-pay");
        busy = 0;
        v = "";
        show();
        back();
      };
      show();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
