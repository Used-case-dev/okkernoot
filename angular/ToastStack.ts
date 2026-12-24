// @ts-nocheck
/* ToastStack from Okkernoot, https://okkernoot.dev/lib/#/c/ToastStack. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-toast-stack",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ToastStack" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-tt relative w-full min-h-105 overflow-hidden text-[14.5px]/[21px] font-normal text-(--ink-muted) [font-feature-settings:normal] motion-reduce:[&_*]:transition-none!"
      id="x-tt"
    >
      <ul
        class="absolute left-1/2 bottom-10 w-93 max-w-[calc(100%_-_32px)] h-19 m-0 p-0 list-none transform-[translateX(-50%)] max-[480px]:max-w-full [&_li]:py-0 [&_li]:inset-x-0 [&_li]:gap-3.5 [&_li]:rounded-[26px] [&_li]:absolute [&_li]:bottom-0 [&_li]:grid [&_li]:grid-cols-[48px_minmax(0,1fr)_auto] [&_li]:items-center [&_li]:h-19 [&_li]:pr-4 [&_li]:pl-3.5 [&_li]:bg-(--surface-raised) [&_li]:shadow-(--shadow-pop) [&_li]:origin-[50%_100%] [&_li]:[transition:transform_.6s_var(--spring),opacity_.35s] [&_li]:touch-pan-y [&_li]:select-none [&_li]:cursor-grab [&_img]:size-12 [&_img]:rounded-[16px] [&_img]:object-cover [&_img]:pointer-events-none [&_b]:text-[15.5px]/[22px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.016em] [&_b]:text-(--ink-strong) [&_span]:overflow-hidden [&_span]:whitespace-nowrap [&_span]:text-ellipsis [&_button]:py-0 [&_button]:px-3 [&_button]:rounded-[12px] [&_button]:border-0 [&_button]:text-[14.5px]/[20px] [&_button]:h-9 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:text-(--ink-strong) [&_button]:cursor-pointer max-[480px]:[&_li]:py-0 max-[480px]:[&&_li]:gap-[11px] max-[480px]:[&&_li]:pr-2.5 max-[480px]:[&&_li]:pl-[13px] max-[480px]:[&_b]:overflow-hidden max-[480px]:[&&_b]:text-[15px] max-[480px]:[&_b]:whitespace-nowrap max-[480px]:[&_b]:text-ellipsis max-[480px]:[&_button]:py-0 max-[480px]:[&&_button]:px-[9px] [[data-theme=glass]_&_li]:bg-[#434348] [&_li.drag]:transition-none [&_li.drag]:cursor-grabbing [&_button:hover]:bg-(--surface-chip) [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)]"
        aria-live="polite"
      ></ul>
    </div>
  `,
})
export class ToastStack {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat }) => {
      /* New ones come in at the front. Point at the pile and it opens, throw one aside and it is gone. */
      var w = query("#x-tt"), u = w.firstElementChild, n = 0, open = false, seen = false, M = [["photos/head-emma.jpg", "Emma has the keys", "She opens tomorrow at seven", "Fine"], ["photos/table.jpg", "Table for eight is taken", "Saturday, half past six", "See"], ["photos/head-arjun.jpg", "Arjun wrote back", "The lamp fits, I measured it", "Read"], ["photos/bike-shop.jpg", "The bike is ready", "You can get it until six", "Route"], ["photos/bread.jpg", "Bread is almost gone", "Four left, bake more?", "Bake"]];
      function put() { var L = [].slice.call(u.children); L.forEach(function (l, i) { var k = L.length - 1 - i; l.style.zIndex = i; l.style.pointerEvents = open || !k ? "" : "none"; l.style.opacity = k > (open ? 3 : 2) ? 0 : 1; l.style.transform = open ? "translateY(" + -k * 86 + "px)" : "translateY(" + -k * 13 + "px) scale(" + (1 - k * .06) + ")"; l.setAttribute("aria-hidden", !open && k > 0); }); u.style.height = open ? Math.min(4, L.length) * 86 - 10 + "px" : "76px"; }
      function add() { var m = M[n++ % M.length], l = document.createElement("li"), sx = null, dx = 0, lx, lt, v = 0; l.dataset.part = "message"; l.dataset.drag = ""; l.innerHTML = '<img src="https://okkernoot.dev/lib/media/' + m[0] + '" alt="" draggable="false"><span><b>' + m[1] + "</b>" + m[2] + '</span><button data-part=answer type="button">' + m[3] + "</button>"; l.style.transform = "translateY(90px) scale(.94)"; l.style.opacity = 0; u.append(l); void l.offsetWidth; put(); while (u.children.length > 5) u.firstChild.remove();
        function off(d) { l.classList.remove("drag"); l.style.transition = "transform .3s cubic-bezier(.3,.3,.6,1), opacity .3s"; l.style.transform += " translateX(" + d * 460 + "px)"; l.style.opacity = 0; setTimeout(function () { l.remove(); put(); }, 220); } l.querySelector("button").onclick = function () { off(1); };
        l.onpointerdown = function (e) { if (e.target.tagName === "BUTTON") return; sx = lx = e.clientX; lt = e.timeStamp; v = dx = 0; l.setPointerCapture(e.pointerId); l.classList.add("drag"); }; l.onpointermove = function (e) { if (sx === null) return; dx = e.clientX - sx; v = (e.clientX - lx) / Math.max(1, e.timeStamp - lt); lx = e.clientX; lt = e.timeStamp; put(); l.style.transform += " translateX(" + dx + "px)"; l.style.opacity = 1 - Math.min(.6, Math.abs(dx) / 420); }; l.onpointerup = l.onpointercancel = function () { if (sx === null) return; sx = null; if (Math.abs(dx + v * 160) > 110) off(dx + v * 160 > 0 ? 1 : -1); else { l.classList.remove("drag"); put(); } }; }
      u.onpointerenter = function (e) { if (e.pointerType !== "touch") { open = true; put(); } }; u.onpointerleave = function (e) { if (e.pointerType !== "touch") { open = false; put(); } }; u.addEventListener("click", function (e) { if (matchMedia("(pointer: coarse)").matches && !e.target.closest("button")) { open = !open; put(); } }); u.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) { open = true; put(); } }); u.addEventListener("focusout", function () { open = false; put(); });
      add(); add(); add(); new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(w); repeat(function () { if (seen && !open && !document.hidden) add(); }, 4200);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
