// @ts-nocheck
/* HoldToConfirm from Okkernoot, https://okkernoot.dev/lib/#/c/HoldToConfirm. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-hold-to-confirm",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "HoldToConfirm" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
      style="min-height: 340px"
    >
      <div style="display: grid; gap: 18px; justify-items: center">
        <div
          class="cf-holdc relative inline-flex gap-0 h-14 text-[16px]/[22px] font-medium tracking-[-.01em] [font-feature-settings:normal]"
          data-ic="trash"
          data-l="Delete project"
          data-ok="Deleted"
        ></div>
        <div
          class="cf-holdc relative inline-flex gap-0 h-14 text-[16px]/[22px] font-medium tracking-[-.01em] [font-feature-settings:normal]"
          data-ic="globe"
          data-l="Hold to publish"
          data-ok="Live"
          style="--c: var(--action)"
        ></div>
      </div>
    </div>
  `,
})
export class HoldToConfirm {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ queryAll }) => {
      var I = {
          trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>',
          globe:
            '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.6 2.4 3.6 5 3.6 8s-1 5.600-3.600 8c-2.600-2.400-3.600-5-3.600-8s1-5.600 3.600-8z"/>',
          check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
        },
        S = function (k) {
          return (
            '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            I[k] +
            "</svg>"
          );
        };
      queryAll(".cf-holdc").forEach(function (w) {
        var d = w.dataset,
          tm;
        function rest(anim) {
          clearTimeout(tm);
          w.classList.remove("is-done");
          w.classList.toggle("is-in", !!anim);
          w.innerHTML =
            '<button data-part=hold class="cf-holdc-b relative inline-flex items-center gap-2.5 h-full py-0 px-6 overflow-hidden rounded-full border-0 bg-(--surface-chip) text-(--ink-strong) whitespace-nowrap [font:inherit] cursor-pointer touch-none select-none transition-[scale] duration-500 ease-(--spring) [&_i]:py-0 [&_i]:px-6 [&_i]:inset-0 [&_i]:gap-2.5 [&_i]:absolute [&_i]:inline-flex [&_i]:items-center [&_i]:[background:var(--c,#e5484d)] [&_i]:text-white [&_i]:not-italic [&_i]:[clip-path:inset(0_calc(100%_-_var(--p,0)_*_100%)_0_0_round_999px)] active:scale-97 [.cf-holdc.is-done_&]:py-0 [.cf-holdc.is-done_&]:px-5 [.cf-holdc.is-done_&]:bg-[color-mix(in_srgb,var(--c,#e5484d)_13%,var(--surface-raised))] [.cf-holdc.is-done_&]:text-[var(--c,#e5484d)] [.cf-holdc.is-done_&]:cursor-default [.cf-holdc.is-done_&]:animate-[cfHoldA_.7s_var(--spring-bounce)] [.cf-holdc.is-in_&]:animate-[cfHoldIn_.6s_var(--spring)]" type="button" aria-label="' +
            d.l +
            ', hold to confirm">' +
            S(d.ic) +
            d.l +
            '<i aria-hidden="true">' +
            S(d.ic) +
            d.l +
            "</i></button>";
          var b = w.firstElementChild,
            p = 0,
            on = false,
            last = 0,
            raf = 0;
          function step(t) {
            var dt = Math.min(40, t - (last || t));
            last = t;
            p = Math.max(0, Math.min(1, p + (on ? dt / 1100 : -dt / 260)));
            b.style.setProperty("--p", p);
            if (p >= 1) return done();
            raf = on || p > 0 ? requestAnimationFrame(step) : 0;
            if (!raf) last = 0;
          }
          function go(v) {
            on = v;
            if (!raf) {
              last = 0;
              raf = requestAnimationFrame(step);
            }
          }
          b.addEventListener("pointerdown", function (e) {
            if (e.button) return;
            b.setPointerCapture(e.pointerId);
            go(true);
          });
          ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (n) {
            b.addEventListener(n, function () {
              go(false);
            });
          });
          b.addEventListener("contextmenu", function (e) {
            e.preventDefault();
          });
          b.addEventListener("keydown", function (e) {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              go(true);
            }
          });
          b.addEventListener("keyup", function () {
            go(false);
          });
        }
        function done() {
          w.classList.remove("is-in");
          w.classList.add("is-done");
          w.innerHTML =
            '<span class="cf-holdc-b relative inline-flex items-center gap-2.5 h-full py-0 px-6 overflow-hidden rounded-full border-0 bg-(--surface-chip) text-(--ink-strong) whitespace-nowrap [font:inherit] cursor-pointer touch-none select-none transition-[scale] duration-500 ease-(--spring) [&_i]:py-0 [&_i]:px-6 [&_i]:inset-0 [&_i]:gap-2.5 [&_i]:absolute [&_i]:inline-flex [&_i]:items-center [&_i]:[background:var(--c,#e5484d)] [&_i]:text-white [&_i]:not-italic [&_i]:[clip-path:inset(0_calc(100%_-_var(--p,0)_*_100%)_0_0_round_999px)] active:scale-97 [.cf-holdc.is-done_&]:py-0 [.cf-holdc.is-done_&]:px-5 [.cf-holdc.is-done_&]:bg-[color-mix(in_srgb,var(--c,#e5484d)_13%,var(--surface-raised))] [.cf-holdc.is-done_&]:text-[var(--c,#e5484d)] [.cf-holdc.is-done_&]:cursor-default [.cf-holdc.is-done_&]:animate-[cfHoldA_.7s_var(--spring-bounce)] [.cf-holdc.is-in_&]:animate-[cfHoldIn_.6s_var(--spring)]" role="status">' +
            S("check") +
            d.ok +
            '</span><button data-part=undo class="cf-holdc-u inline-flex items-center gap-2.5 h-full ml-1.5 py-0 pr-5 pl-4 rounded-full border-0 bg-(--action) text-(--on-action) whitespace-nowrap [font:inherit] cursor-pointer animate-[cfHoldB_.7s_var(--spring-bounce)] [&_circle]:fill-none [&_circle]:stroke-current [&_circle]:[stroke-width:2.6] [&_circle]:[stroke-linecap:round] hover:opacity-88 [&_circle:first-child]:opacity-25 [&_circle:last-child]:[stroke-dasharray:1] [&_circle:last-child]:animate-[cfHoldR_4s_linear_forwards] [&_circle:last-child]:transform-[rotate(-90deg)] [&_circle:last-child]:origin-[50%_50%]" type="button"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="7.500" pathLength="1"/><circle cx="10" cy="10" r="7.500" pathLength="1"/></svg>Undo</button>';
          w.lastElementChild.onclick = function () {
            rest(true);
            w.firstElementChild.focus();
          };
          tm = setTimeout(rest, 4000, true);
        }
        rest();
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
