// @ts-nocheck
/* ThemeSwitch from Okkernoot, https://okkernoot.dev/lib/#/c/ThemeSwitch. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-theme-switch",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ThemeSwitch" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid justify-items-center gap-5 p-10 text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal] [&>button]:p-0 [&>button]:overflow-hidden [&>button]:rounded-full [&>button]:border-0 [&>button]:relative [&>button]:w-33 [&>button]:h-17 [&>button]:bg-[linear-gradient(#58a6ee,#a9d5fb)] [&>button]:bg-transparent [&>button]:shadow-[inset_0_3px_9px_rgba(12,32,74,.28)] [&>button]:cursor-pointer [&>button]:[transition:background-color_.5s,scale_.3s_var(--spring)] [&>button]:isolate [&>button]:before:inset-0 [&>button]:before:absolute [&>button]:before:-z-1 [&>button]:before:bg-[linear-gradient(#0b1230,#2a3566)] [&>button]:before:bg-transparent [&>button]:before:opacity-[var(--n,0)] [&>button]:before:transition-opacity [&>button]:before:duration-600 [&>button]:before:ease-[ease] [&_[aria-checked=true]]:[--n:1] [&>button:active]:scale-97 [&>button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&>button:focus-visible]:[outline-offset:4px] motion-reduce:[&_*]:transition-none!"
    >
      <button data-part="dark" type="button" role="switch" aria-checked="false" aria-label="Dark">
        <svg class="absolute inset-0 -z-1 size-full" viewBox="0 0 132 68" aria-hidden="true">
          <g
            class="transition-[translate] duration-700 ease-[cubic-bezier(.3,.9,.3,1)] [[aria-checked=true]_&]:[translate:0_60px]"
            fill="#fff"
          >
            <path opacity=".5" d="M58 68c0-13 14-17 20-10 4-13 24-13 27-1 8-9 27-4 27 11z"></path>
            <path d="M70 68c1-9 12-12 17-6 5-10 20-9 22 1 7-6 23-3 23 5z"></path>
          </g>
          <g
            class="[translate:0_-60px] transition-[translate] duration-700 ease-[cubic-bezier(.3,.9,.3,1)] [[aria-checked=true]_&]:[translate:0_0]"
            fill="#fff"
          >
            <circle cx="24" cy="20" r="1.700"></circle>
            <circle cx="44" cy="36" r="1.300"></circle>
            <circle cx="30" cy="48" r="2"></circle>
            <circle cx="56" cy="16" r="1.200"></circle>
            <path d="m40 12 1.400 3.600L45 17l-3.600 1.400L40 22l-1.400-3.600L35 17l3.600-1.400z"></path>
          </g>
        </svg>
        <i
          class="absolute left-[7px] top-[7px] size-13.5 overflow-hidden rounded-full bg-[radial-gradient(circle_at_34%_30%,#fff3bd,#ffd046_46%,#ff9f1a)] shadow-[0_0_0_12px_rgba(255,255,255,.2),0_0_0_26px_rgba(255,255,255,.12),0_5px_12px_rgba(120,60,0,.3)] transition-[translate] duration-700 ease-[cubic-bezier(.4,1.4,.4,1)] after:inset-0 after:rounded-[50%] after:absolute after:[background:radial-gradient(circle_at_30%_34%,#aab1c7_0_6px,transparent_6.5px),radial-gradient(circle_at_66%_58%,#aab1c7_0_8px,transparent_8.5px),radial-gradient(circle_at_62%_24%,#aab1c7_0_4px,transparent_4.5px),linear-gradient(135deg,#eef1f8,#c2c8da)] after:[translate:110%_0] after:transition-[translate] after:duration-600 after:ease-[cubic-bezier(.3,.9,.3,1)] [[aria-checked=true]_&]:[translate:64px_0] [[aria-checked=true]_&]:after:[translate:0_0]"
        ></i>
      </button>
    </div>
  `,
})
export class ThemeSwitch {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, () => {
      var b = document.currentScript.previousElementSibling.querySelector("button"), r = document.documentElement, dark = function () { return r.getAttribute("data-theme") === "dark"; }, show = function () { b.setAttribute("aria-checked", dark()); };
      function flip() { r.setAttribute("data-theme", dark() ? "light" : "dark"); show(); }
      /* The new look opens as a circle from the switch, over the whole page. An old browser just changes. */
      b.addEventListener("click", function () {
        if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return flip(); var q = b.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2, R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        var still = document.createElement("style"); still.textContent = "::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}"; document.head.appendChild(still); var t = document.startViewTransition(flip); t.finished.then(function () { still.remove(); });
        t.ready.then(function () { r.animate({ clipPath: ["circle(0 at " + x + "px " + y + "px)", "circle(" + R + "px at " + x + "px " + y + "px)"] }, { duration: 650, easing: "cubic-bezier(.4, 0, .1, 1)", pseudoElement: "::view-transition-new(root)" }); });
      });
      show(); new MutationObserver(show).observe(r, { attributes: true, attributeFilter: ["data-theme"] });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
