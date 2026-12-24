// @ts-nocheck
/* OrbitLogos from Okkernoot, https://okkernoot.dev/lib/#/c/OrbitLogos. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-orbit-logos",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "OrbitLogos" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-ol relative w-full max-w-225 h-140 my-0 mx-auto overflow-hidden text-[16px]/[25px] text-center font-normal text-(--ink-muted) select-none [-webkit-mask-image:linear-gradient(#000_78%,transparent)] [mask-image:linear-gradient(#000_78%,transparent)] [font-feature-settings:normal] max-[600px]:h-125"
      id="x-ol"
    >
      <i class="absolute left-1/2 top-13 size-2.5 ml-[-5px] rounded-full bg-(--ink-strong)"></i>
      <div
        class="x-ol-w absolute left-1/2 top-19.5 size-190 -ml-95 rounded-full cursor-grab touch-pan-y max-[600px]:size-150 max-[600px]:-ml-75 before:inset-0 before:rounded-[50%] before:absolute before:bg-(--surface-raised) before:shadow-(--shadow-pop) after:inset-37 after:rounded-[50%] after:absolute after:bg-(--surface) after:shadow-[inset_0_2px_8px_rgba(10,10,11,.07)] [&_button]:p-0 [&_button]:-m-10.5 [&_button]:size-21 [&_button]:rounded-[24px] [&_button]:border-0 [&_button]:absolute [&_button]:left-1/2 [&_button]:top-1/2 [&_button]:bg-white [&_button]:shadow-[0_1px_2px_rgba(10,10,11,.08),0_6px_16px_rgba(10,10,11,.1)] [&_button]:cursor-[inherit] [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:will-change-transform max-[600px]:after:inset-30.5 max-[600px]:[&&_button]:m-[-35px] max-[600px]:[&&_button]:size-17.5 max-[600px]:[&&_button]:rounded-[20px] [&_button_img]:size-11 [&_button_img]:object-contain [&_button_img]:pointer-events-none max-[600px]:[&&_button_img]:size-9 active:cursor-grabbing [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:3px]"
        data-part="orbit"
        data-drag
        role="group"
        aria-label="Works with"
      ></div>
      <div
        class="x-ol-t absolute left-1/2 top-70 w-95 max-w-[calc(100%_-_40px)] transform-[translateX(-50%)] pointer-events-none max-[600px]:top-61.5 max-[600px]:w-65 max-[600px]:text-[15px]/[23px] [&_div]:animate-[x-ol-in_.5s_var(--ease-out)] [&_b]:text-[30px]/[37px] [&_b]:block [&_b]:mb-1.5 [&_b]:font-medium [&_b]:tracking-[-.045em] [&_b]:text-(--ink-strong) max-[600px]:[&&_b]:text-[25px]/[31px] motion-reduce:[&&_div]:animate-none"
        aria-live="polite"
      ></div>
    </div>
  `,
})
export class OrbitLogos {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage, repeat }) => {
      var r = query("#x-ol"), w = r.querySelector(".x-ol-w"), t = r.querySelector(".x-ol-t"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
        L = [["slack", "Slack", "A message in your channel when somebody pays."], ["notion", "Notion", "Your pages come in with the photos still in place."], ["googlecalendar", "Google Calendar", "Move it there and it moves here."], ["figma", "Figma", "Your colors and letters come along."], ["gmail", "Gmail", "Answer from your mail, it lands in the right place."], ["linear", "Linear", "A remark becomes a task with one tap."], ["googledrive", "Google Drive", "Files stay where they are. We only show them."], ["spotify", "Spotify", "The playlist of the shop, next to the orders."], ["github", "GitHub", "Every change with the person who made it."], ["hubspot", "HubSpot", "New customers are in both lists."], ["whatsapp", "WhatsApp", "Customers send a photo and you see the order."], ["zoom", "Zoom", "The link is there before you ask for it."]],
        n = L.length, step = 360 / n, a = 0, v = 0, goal = 0, raf = 0, hold = false, top = -1, lx = 0, lt = 0, moved = 0;
      L.forEach(function (l, i) { var b = document.createElement("button"); b.dataset.part = "logo"; b.type = "button"; b.setAttribute("aria-label", l[1] + ": " + l[2]); b.innerHTML = '<img src="https://okkernoot.dev/lib/media/brands-color/' + l[0] + '.svg" alt="" draggable="false">'; b.onclick = function () { if (moved > 6) return; var d = ((-i * step - a) % 360 + 540) % 360 - 180; goal = a + d; v = 0; run(); }; b.onfocus = function () { if (b.matches(":focus-visible")) b.onclick(); }; w.append(b); });
      function put() {
        var R = w.clientWidth / 2 - (innerWidth > 600 ? 74 : 61);
        for (var i = 0; i < n; i++) { var q = i * step + a, d = Math.abs(((q % 360) + 540) % 360 - 180), k = Math.max(0, 1 - d / step), s = 1 + k * .16; w.children[i].style.transform = "rotate(" + q + "deg) translateY(" + -R + "px) rotate(" + -q * .72 + "deg) scale(" + s + ")"; }
        var c = ((Math.round(-a / step) % n) + n) % n; if (c !== top) { top = c; t.innerHTML = "<div><b>" + L[c][1] + "</b>" + L[c][2] + "</div>"; if (hold && navigator.vibrate) navigator.vibrate(4); }
      }
      /* The wheel carries on with the speed you gave it and falls into the nearest place. */
      function run() { cancelAnimationFrame(raf); if (calm) { a = goal; put(); return; } var l = performance.now(); (function go() { raf = requestAnimationFrame(function (x) { var d = Math.min(32, x - l) / 1000; l = x; v += ((goal - a) * 90 - v * 15) * d; a += v * d; put(); if (Math.abs(goal - a) > .02 || Math.abs(v) > .1) go(); else { a = goal; put(); } }); })(); }
      w.onpointerdown = function (e) { hold = true; moved = 0; lx = e.clientX; lt = performance.now(); v = 0; cancelAnimationFrame(raf); clearInterval(auto); };
      onPage(window, "pointermove", function (e) { if (!hold) return; var d = e.clientX - lx, x = performance.now(), g = d / (w.clientWidth / 2) * 57.3; moved += Math.abs(d); a += g; v = v * .6 + (g / Math.max(8, x - lt) * 1000) * .4; lx = e.clientX; lt = x; put(); });
      function up() { if (!hold) return; hold = false; if (performance.now() - lt > 90) v = 0; if (moved > 6) { goal = Math.round((a + v * .22) / step) * step; run(); } } onPage(window, "pointerup", up); onPage(window, "pointercancel", up);
      put(); onPage(window, "resize", put); var auto = calm ? 0 : repeat(function () { if (!hold && !r.matches(":hover, :focus-within")) { goal = Math.round(a / step) * step - step; run(); } }, 3200);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
