// @ts-nocheck
/* SwipeActions from Okkernoot, https://okkernoot.dev/lib/#/c/SwipeActions. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-swipe-actions",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "SwipeActions" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 24px 20px; display: flex; justify-content: center">
      <div class="flex flex-col gap-0.5" id="sw" style="width: min(380px, 100%)"></div>
    </div>
  `,
})
export class SwipeActions {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var D = [
        ["Sanne Visser", "Schedule January", "Two extra morning classes on Thursday", "09:12"],
        ["Smith Bakery", "Invoice 2026-112", "Paid, thank you for your patience", "08:40"],
        ["Joris de Vries", "New photos", "Six pictures of the room in the folder", "yesterday"],
        ["Lina Bakker", "Homepage texts", "Ready to check", "yesterday"],
      ];
      var L = query("#sw"),
        I = function (d) {
          return (
            '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            d +
            "</svg>"
          );
        };
      L.innerHTML = D.map(function (d) {
        return (
          '<div class="cf-swipe relative overflow-hidden rounded-(--radius-md) bg-(--surface-sunk) touch-pan-y [&.is-gone]:animate-[cf-swipe-out_380ms_var(--ease-out)_forwards]"><div class="cf-swipe-acts absolute inset-0 flex justify-between [&>div]:flex [&_button]:gap-1 [&_button]:border-0 [&_button]:text-[12px]/[16px] [&_button]:w-19 [&_button]:flex [&_button]:flex-col [&_button]:items-center [&_button]:justify-center [&_button]:font-medium [&_button]:cursor-pointer [&_button]:bg-(--surface-chip) [&_button]:text-(--ink-strong) [&_button]:[font-feature-settings:normal] [&_button:active]:scale-97"><div><button data-part=unread type="button" class="is-mark [.cf-swipe-acts_&]:bg-(--surface-hover)" data-a="mark">' +
          I('<circle cx="12" cy="12" r="5"/>') +
          'Unread</button></div><div><button data-part=archive type="button" data-a="arch">' +
          I(
            '<rect x="3" y="5" width="18" height="4" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
          ) +
          'Archive</button><button data-part=delete type="button" class="is-danger [.cf-swipe-acts_&]:text-(--danger)" data-a="del">' +
          I('<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>') +
          'Delete</button></div></div><div class="cf-swipe-row relative flex items-center gap-3 min-h-16 py-2 px-3 bg-(--surface) transition-[transform] duration-360 ease-(--ease-out) cursor-grab select-none [&>div]:flex-1 [&>div]:min-w-0 [&_b]:text-[14px]/[20px] [&_b]:block [&_b]:font-medium [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] [&_span]:overflow-hidden [&_span]:text-[14px]/[20px] [&_span]:block [&_span]:font-normal [&_span]:text-(--ink-muted) [&_span]:text-ellipsis [&_span]:whitespace-nowrap [&_span]:[font-feature-settings:normal] [&_time]:text-[12px]/[16px] [&_time]:font-normal [&_time]:text-(--ink-faint) [&_time]:self-start [&_time]:mt-0.5 [&_time]:[font-feature-settings:normal] [&.is-drag]:transition-none [&.is-drag]:cursor-grabbing" data-part="row" data-drag><div><b>' +
          d[0] +
          "</b><span>" +
          d[1] +
          ", " +
          d[2] +
          "</span></div><time>" +
          d[3] +
          "</time></div></div>"
        );
      }).join("");
      var OPEN = -152,
        MARK = 76;
      L.querySelectorAll(".cf-swipe").forEach(function (s, i) {
        var r = s.querySelector(".cf-swipe-row"),
          x0 = 0,
          pos = 0,
          start = 0,
          drag = false;
        function set(x) {
          pos = x;
          r.style.transform = "translateX(" + x + "px)";
        }
        r.addEventListener("pointerdown", function (e) {
          drag = true;
          x0 = e.clientX;
          start = pos;
          r.setPointerCapture(e.pointerId);
          r.classList.add("is-drag");
        });
        r.addEventListener("pointermove", function (e) {
          if (drag) set(Math.max(-260, Math.min(120, start + e.clientX - x0)));
        });
        r.addEventListener("pointerup", function () {
          if (!drag) return;
          drag = false;
          r.classList.remove("is-drag");
          if (pos < -220) return go("arch");
          set(pos < -60 ? OPEN : pos > 50 ? MARK : 0);
        });
        function go(a) {
          if (a === "mark") {
            s.querySelector("b").style.fontWeight = "600";
            set(0);
            return;
          }
          s.classList.add("is-gone");
          setTimeout(function () {
            s.remove();
          }, 380);
        }
        s.querySelector(".cf-swipe-acts").addEventListener("click", function (e) {
          var b = e.target.closest("[data-a]");
          if (b) go(b.dataset.a);
        });
        if (i === 1) set(OPEN);
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
