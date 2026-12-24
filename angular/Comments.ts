// @ts-nocheck
/* Comments from Okkernoot, https://okkernoot.dev/lib/#/c/Comments. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-comments",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Comments" },
  styleUrls: ["./okkernoot.css", "./Comments.css"],
  template: `
    <div
      class="x-co w-full max-w-190 my-0 mx-auto py-7 px-6 text-[14.5px]/[21px] font-normal text-(--ink) [font-feature-settings:normal] max-[600px]:py-4 max-[600px]:px-3 motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none!"
      id="x-co"
    >
      <div
        class="relative aspect-[16/11] cursor-crosshair max-[600px]:aspect-[4/5] [&>img]:size-full [&>img]:rounded-[32px] [&>img]:object-cover [&>img]:block"
      >
        <img src="https://okkernoot.dev/lib/media/photos/living-room.jpg" alt="A light living room">
      </div>
    </div>
  `,
})
export class Comments {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var w = query("#x-co"), a = w.firstElementChild, box = null, at = null, C = [{ x: .53, y: .7, f: "lina", t: [["Lina", "Can the table be a bit darker? It falls away against the floor.", "9:12"], ["David", "Agree. I have a photo with the walnut one.", "9:20"]] }, { x: .83, y: .28, f: "joris", t: [["Joris", "This frame hangs crooked, I will fix it.", "Yesterday"]] }];
      function esc(x) { return x.replace(/[&<>]/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
      function pin(c) { var b = document.createElement("button"); b.dataset.part = "comment"; b.type = "button"; b.className = "x-co-k absolute z-1 size-9 mx-0 -mt-9 mb-0 p-[3px] rounded-t-[18px] rounded-br-[18px] rounded-bl-[4px] border-0 bg-white shadow-[0_1px_2px_rgba(10,10,11,.2),0_6px_18px_rgba(10,10,11,.26)] cursor-pointer origin-[0_100%] transition-[scale] duration-500 ease-(--spring) animate-[x-co-in_.55s_var(--spring)] [&_img]:size-full [&&_img]:rounded-full [&_img]:block [&_img]:object-cover hover:scale-114 aria-expanded:scale-114 [&.done]:opacity-50 focus-visible:[outline:1px_solid_#fff] [&&]:focus-visible:[outline-offset:2px]"; b.style.left = c.x * 100 + "%"; b.style.top = c.y * 100 + "%"; b.setAttribute("aria-label", "Comment by " + c.f); b.setAttribute("aria-expanded", false); b.innerHTML = '<img src="https://okkernoot.dev/lib/media/photos/head-' + c.f + '.jpg" alt="">'; b.onclick = function (e) { e.stopPropagation(); at === c ? shut() : open(c); }; c.b = b; a.append(b); return c; }
      function shut() { if (!at) return; at.b.setAttribute("aria-expanded", false); if (!at.t.length) at.b.remove(); box.remove(); at = box = null; }
      function open(c) { shut(); at = c; c.b.setAttribute("aria-expanded", true); box = document.createElement("div"); box.className = "x-co-b absolute z-3 w-74 pt-4 pr-4 pb-2.5 pl-4.5 rounded-[24px] bg-(--surface-raised) shadow-(--shadow-pop) cursor-default origin-[var(--ox,0)_var(--oy,0)] animate-[x-co-b_.5s_var(--spring)] [&_p]:mx-0 [&_p]:mt-0 [&_p]:mb-2.5 [&_p_b]:font-medium [&_p_b]:text-(--ink-strong) [&_p_small]:text-[13px] [&_p_small]:text-(--ink-faint) [&_p_span]:block [[data-theme=glass]_&]:bg-[#3f3f44]"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Comments"); box.onclick = function (e) { e.stopPropagation(); }; fill(); a.append(box); place(); if (!c.t.length) box.querySelector("input").focus(); }
      function fill() { var c = at; box.innerHTML = c.t.map(function (x) { return "<p><b>" + x[0] + "</b> <small>" + x[2] + "</small><span>" + esc(x[1]) + "</span></p>"; }).join("") + '<form data-part=form class="x-co-f flex items-center gap-1 mt-1 -mr-2 mb-0 ml-0 [&_input]:p-0 [&_input]:border-0 [&_input]:text-[14.5px]/[21px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-9.5 [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:font-normal [&_input]:text-(--ink-strong) [&_button]:p-0 [&_button]:size-9 [&_button]:rounded-[12px] [&_button]:border-0 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:cursor-pointer [&_button]:transition-[background-color,color] [&_button]:duration-200 [&_button]:ease-[ease] [&_svg]:size-[19px] [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.7] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round] [&_input]:placeholder:text-(--ink-faint) [&_button:hover]:bg-(--surface-chip) [&_button:hover]:text-(--ink-strong) [&&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)]"><input data-part=your-comment placeholder="' + (c.t.length ? "Write back" : "What do you see?") + '" aria-label="Your comment">' + (c.t.length ? '<button data-part=done type="button" title="Done" aria-label="Done"><svg viewBox="0 0 24 24"><path d="m5.500 12.500 4.200 4.200 8.800-9.200"/></svg></button>' : "") + '<button data-part=send type="submit" title="Send" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></form>'; var f = box.querySelector("form"), i = f.querySelector("input"); f.onsubmit = function (e) { e.preventDefault(); if (!i.value.trim()) return; c.t.push(["Emma", i.value.trim(), "now"]); fill(); place(); box.querySelector("input").focus(); }; i.onkeydown = function (e) { if (e.key === "Escape") shut(); }; if (f.children.length > 2) f.children[1].onclick = function () { c.b.classList.toggle("done"); shut(); }; }
      function place() { var W = a.clientWidth, H = a.clientHeight, x = at.x * W, y = at.y * H, bw = box.offsetWidth, bh = box.offsetHeight, l = x + 50 + bw < W - 8 ? x + 50 : x - bw - 12; if (l < 8) l = Math.max(8, Math.min(W - bw - 8, x - bw / 2)); var t = l === x + 50 || l === x - bw - 12 ? Math.max(8, Math.min(H - bh - 8, y - 40)) : y + 12 + bh < H ? y + 12 : y - bh - 50; box.style.left = l + "px"; box.style.top = t + "px"; box.style.setProperty("--ox", x - l + "px"); box.style.setProperty("--oy", y - 18 - t + "px"); }
      /* Click anywhere on the photo and your face stands there, ready to type. */
      a.onclick = function (e) { if (at) { shut(); return; } var r = a.getBoundingClientRect(), c = pin({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, f: "emma", t: [] }); C.push(c); open(c); };
      C.forEach(pin); open(C[0]); onPage(window, "resize", function () { if (at) place(); });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
