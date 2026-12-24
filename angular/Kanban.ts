// @ts-nocheck
/* Kanban from Okkernoot, https://okkernoot.dev/lib/#/c/Kanban. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-kanban",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Kanban" },
  styleUrls: ["./okkernoot.css", "./Kanban.css"],
  template: `
    <div
      class="x-kb grid grid-cols-3 gap-4.5 w-full max-w-235 my-0 mx-auto px-6 pt-8 pb-10 text-[14px]/[20px] font-normal text-(--ink-muted) select-none [font-feature-settings:normal] max-[760px]:px-4 max-[760px]:gap-3 max-[760px]:grid-cols-[repeat(3,78%)] max-[760px]:overflow-x-auto max-[760px]:[scroll-snap-type:x_mandatory] max-[760px]:[scroll-padding-left:16px] max-[760px]:pt-5 max-[760px]:pb-8 max-[760px]:[scrollbar-width:none] [&_h3]:gap-2 [&_h3]:text-[15px]/[20px] [&_h3]:flex [&_h3]:items-center [&_h3]:h-9 [&_h3]:mt-0 [&_h3]:mr-0 [&_h3]:mb-2 [&_h3]:ml-1.5 [&_h3]:font-medium [&_h3]:tracking-[-.012em] [&_h3]:text-(--ink-strong) [&_ul]:p-0 [&_ul]:m-0 [&_ul]:gap-2 [&_ul]:rounded-[22px] [&_ul]:grid [&_ul]:[align-content:start] [&_ul]:min-h-105 [&_ul]:list-none [&_li]:py-3.5 [&_li]:px-4 [&_li]:rounded-[20px] [&_li]:relative [&_li]:bg-(--surface-raised) [&_li]:shadow-[0_0_0_.5px_rgba(10,10,11,.07),0_1px_2px_rgba(10,10,11,.05),0_4px_12px_rgba(10,10,11,.05)] [&_li]:cursor-grab [&_li]:touch-manipulation max-[760px]:[&_section]:snap-start [&_h3_small]:text-[14px]/[20px] [&_h3_small]:font-normal [&_h3_small]:text-(--ink-faint) [&_h3_button]:p-0 [&_h3_button]:size-8 [&_h3_button]:rounded-[10px] [&_h3_button]:border-0 [&_h3_button]:ml-auto [&_h3_button]:bg-transparent [&_h3_button]:bg-none [&_h3_button]:text-(--ink-faint) [&_h3_button]:cursor-pointer [&_h3_button]:grid [&_h3_button]:items-center [&_h3_button]:justify-items-center [&_h3_button]:transition-[background-color,color] [&_h3_button]:duration-200 [&_h3_button]:ease-[ease] [&_li>img]:-mx-2.5 [&_li>img]:rounded-[13px] [&_li>img]:block [&_li>img]:w-[calc(100%_+_20px)] [&_li>img]:h-28 [&_li>img]:-mt-1 [&_li>img]:mb-3 [&_li>img]:object-cover [&_li>img]:pointer-events-none [&_li_b]:text-[15px]/[21px] [&_li_b]:block [&_li_b]:font-medium [&_li_b]:tracking-[-.014em] [&_li_b]:text-(--ink-strong) [&_li_div]:gap-2 [&_li_div]:flex [&_li_div]:items-center [&_li_div]:mt-2.5 [&_li_div_img]:size-6 [&_li_div_img]:rounded-full [&_li_div_img]:-mr-3 [&_li_div_img]:object-cover [&_li_div_img]:shadow-[0_0_0_2px_var(--surface-raised)] [&_li_div_img]:pointer-events-none [&_li_div_span]:ml-auto [[data-theme=dark]_&_li]:shadow-none [&_li:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_li:focus-visible]:[outline-offset:2px] [&_li.gap]:bg-(--surface-chip) [&_li.gap]:shadow-none [&_h3_button:hover]:bg-(--surface-chip) [&_h3_button:hover]:text-(--ink-strong) [&_li[contenteditable]_b]:outline-none"
      id="x-kb"
    ></div>
  `,
})
export class Kanban {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-kb"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, C = [["To do", [["Call the florist about Saturday", 0, ["emma"], "Thu"], ["New photo for the front page", "living-room", ["noa"], "Fri"], ["Ask Tom what the sign costs", 0, ["david"], ""]]], ["Doing", [["Menu for the opening night", "table", ["lina", "arjun"], "Wed"], ["Fix the light above the bar", 0, ["joris"], "Today"]]], ["Done", [["Pick the chairs", 0, ["emma"], ""], ["Bike for the deliveries", "bike-shop", ["willem"], ""]]]];
      function card(t) { var l = document.createElement("li"); l.tabIndex = 0; l.dataset.part = "card"; l.dataset.drag = ""; l.innerHTML = (t[1] ? '<img src="https://okkernoot.dev/lib/media/photos/' + t[1] + '.jpg" alt="" draggable="false">' : "") + "<b></b><div>" + t[2].map(function (f) { return '<img src="https://okkernoot.dev/lib/media/photos/head-' + f + '.jpg" alt="' + f + '" draggable="false">'; }).join("") + "<span>" + t[3] + "</span></div>"; l.querySelector("b").textContent = t[0]; return l; }
      C.forEach(function (c) { var s = document.createElement("section"); s.innerHTML = "<h3>" + c[0] + ' <small></small><button data-part=new-task type="button" aria-label="New task in ' + c[0] + '"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></h3><ul></ul>'; c[1].forEach(function (t) { s.lastChild.append(card(t)); }); w.append(s);
        s.querySelector("button").onclick = function () { flip(function () { var l = card(["", 0, ["emma"], ""]), b = l.querySelector("b"); s.lastChild.prepend(l); b.contentEditable = "plaintext-only"; b.setAttribute("role", "textbox"); b.dataset.part = "task"; b.style.outline = "0"; b.style.minHeight = "21px"; b.focus(); function end() { b.removeAttribute("contenteditable"); if (!b.textContent.trim()) flip(function () { l.remove(); }); } b.onblur = end; b.onkeydown = function (e) { e.stopPropagation(); if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); if (e.key === "Escape") b.textContent = ""; b.blur(); } }; }); }; });
      function num() { [].forEach.call(w.querySelectorAll("section"), function (s) { s.querySelector("small").textContent = s.lastChild.children.length; }); }
      /* Everything that changes place slides there from where it was. */
      function flip(f) { var L = [].slice.call(w.querySelectorAll("li")), a = L.map(function (l) { return l.getBoundingClientRect(); }); f(); num(); if (!calm) L.forEach(function (l, i) { if (!l.isConnected) return; var b = l.getBoundingClientRect(), x = a[i].left - b.left, y = a[i].top - b.top; if (x || y) l.animate([{ transform: "translate(" + x + "px," + y + "px)" }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.22,1.12,.36,1)" }); }); }
      num(); var h = null;
      w.addEventListener("pointerdown", function (e) { var l = e.target.closest("li"); if (!l || e.button || e.target.isContentEditable) return; var r = l.getBoundingClientRect(); h = { l: l, x: e.clientX, y: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top, w: r.width, on: false, r: 0, touch: e.pointerType === "touch", id: e.pointerId }; if (h.touch) h.t = setTimeout(function () { if (h && !h.on) lift(); }, 260); });
      function lift() { h.on = true; var g = h.g = h.l.cloneNode(true); g.className = "x-kb-f fixed! left-0 top-0 z-50 m-0 pointer-events-none cursor-grabbing shadow-(--shadow-pop)!"; g.style.cssText = "width:" + h.w + "px;box-sizing:border-box;padding:14px 16px;border-radius:20px;background:var(--surface-raised);font:400 14px/20px var(--font-sans);color:var(--ink-muted);list-style:none"; w.append(g); h.l.classList.add("gap"); h.cx = h.x; h.lx = h.x; try { w.setPointerCapture(h.id); } catch (q) {} tick(); }
      function tick() { if (!h || !h.on) return; var v = h.x - h.lx; h.lx = h.x; h.r += (Math.max(-9, Math.min(9, v * .9)) - h.r) * .16; h.s = (h.s || 1) + (1.035 - (h.s || 1)) * .25; h.g.style.transform = "translate(" + (h.x - h.ox) + "px," + (h.y - h.oy) + "px) rotate(" + h.r.toFixed(2) + "deg) scale(" + h.s.toFixed(3) + ")"; requestAnimationFrame(tick); }
      w.addEventListener("pointermove", function (e) { if (!h) return; var d = Math.hypot(e.clientX - h.x, e.clientY - h.y); if (!h.on) { if (h.touch) { if (d > 8) { clearTimeout(h.t); h = null; } return; } if (d < 5) return; h.x = e.clientX; h.y = e.clientY; lift(); } h.x = e.clientX; h.y = e.clientY;
        var u = [].find.call(w.querySelectorAll("ul"), function (q) { var r = q.getBoundingClientRect(); return h.x > r.left - 9 && h.x < r.right + 9; }); if (!u) return; var mid = h.y - h.oy + 30, b = [].find.call(u.children, function (l) { if (l === h.l) return false; var r = l.getBoundingClientRect(); return mid < r.top + r.height / 2; }) || null; if (h.l.parentElement !== u || h.l.nextElementSibling !== b) flip(function () { u.insertBefore(h.l, b); }); });
      w.addEventListener("touchmove", function (e) { if (h && h.on) e.preventDefault(); }, { passive: false });
      function drop() { if (!h) return; clearTimeout(h.t); var k = h; h = null; if (!k.on) return; var r = k.l.getBoundingClientRect(), a = k.g.animate([{ transform: k.g.style.transform }, { transform: "translate(" + r.left + "px," + r.top + "px)" }], { duration: calm ? 1 : 340, easing: "cubic-bezier(.22,1.1,.36,1)", fill: "forwards" }); a.onfinish = function () { k.l.classList.remove("gap"); k.g.remove(); }; } w.addEventListener("pointerup", drop); w.addEventListener("pointercancel", drop);
      w.addEventListener("keydown", function (e) { var l = e.target.closest("li"); if (!l || e.target !== l) return; var s = l.closest("section"), to = e.key === "ArrowRight" ? s.nextElementSibling : e.key === "ArrowLeft" ? s.previousElementSibling : null; if (to && to.tagName === "SECTION") { e.preventDefault(); flip(function () { to.lastChild.prepend(l); }); l.focus(); } });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
