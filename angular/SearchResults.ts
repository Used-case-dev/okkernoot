// @ts-nocheck
/* SearchResults from Okkernoot, https://okkernoot.dev/lib/#/c/SearchResults. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-search-results",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "SearchResults" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="x-sr w-full max-w-190 min-h-140 my-0 mx-auto py-9 px-6 text-[14.5px]/[21px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[620px]:py-7 max-[620px]:px-4 [&_input]:p-0 [&_input]:border-0 [&_input]:text-[length:clamp(28px,4.6vw,42px)]/[1.3] [&_input]:w-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:font-normal [&_input]:tracking-[-.053em] [&_input]:text-(--ink-strong) [&_ul]:p-0 [&_ul]:my-0 [&_ul]:-mx-3.5 [&_ul]:relative [&_ul]:list-none [&_li]:py-3 [&_li]:px-3.5 [&_li]:gap-4 [&_li]:rounded-[28px] [&_li]:grid [&_li]:grid-cols-[52px_minmax(0,1fr)_auto] [&_li]:items-center [&_li]:cursor-pointer [&_li]:transition-[background-color] [&_li]:duration-250 [&_li]:ease-[ease] [&_b]:text-[17px]/[24px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.022em] [&_b]:text-(--ink-strong) max-[620px]:[&&_li]:py-2.5 max-[620px]:[&_li]:px-3.5 max-[620px]:[&&_li]:grid-cols-[46px_minmax(0,1fr)] [&_input]:placeholder:text-(--ink-faint) [&&_li>img]:size-13 [&_li>img]:rounded-full [&_li>img]:object-cover max-[620px]:[&&&_li>img]:size-11.5 [&_li:hover]:bg-(--surface-sunk) [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:2px] motion-reduce:[&_*]:transition-none!"
      id="x-sr"
    >
      <input
        data-part="who-do-need"
        type="search"
        placeholder="Who do you need?"
        aria-label="Who do you need?"
        value="Photographer"
        autocomplete="off"
      >
      <div
        class="x-sr-f flex flex-wrap gap-1.5 mx-0 mt-3.5 mb-5.5 [&_button]:py-0 [&_button]:px-3.5 [&_button]:rounded-[12px] [&_button]:border-0 [&_button]:text-[14.5px]/[20px] [&_button]:h-9 [&_button]:bg-(--surface-chip) [&_button]:font-medium [&_button]:tracking-[-.01em] [&_button]:text-(--ink-strong) [&_button]:cursor-pointer [&_button]:[transition:background-color_.25s,color_.25s,scale_.4s_var(--spring)] [&_[aria-pressed=true]]:text-(--on-action) [&_button:hover]:bg-(--surface-hover) [&_button:active]:scale-95 [&_[aria-pressed=true]]:bg-(--action)!"
        role="group"
        aria-label="Filter"
      ></div>
      <ul></ul>
    </section>
  `,
})
export class SearchResults {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-sr"), i = w.querySelector("input"), f = w.querySelector(".x-sr-f"), u = w.querySelector("ul"), on = {}, calm = matchMedia("(prefers-reduced-motion: reduce)").matches, F = ["This week", "Under $60", "Has a studio", "Close by"],
        P = [["lina", "Lina Ford", "Photographer, $45 an hour", ["bread", "table", "cafe-latte"], [1, 1, 0, 1]], ["david", "David Moss", "Photographer, $80 an hour", ["dune-house", "canal-house", "home-living"], [0, 0, 1, 1]], ["amara", "Amara Cole", "Photographer, $55 an hour", ["ceramics", "barber-tools", "product-lamp"], [1, 1, 1, 0]], ["joris", "Joris Blake", "Film maker, $70 an hour", ["stage", "fjord", "canal-bike"], [1, 0, 0, 1]], ["noa", "Noa Berg", "Stylist, $50 an hour", ["living-room", "product-lamp", "table"], [0, 1, 1, 1]]];
      P.forEach(function (p) { var l = p.l = document.createElement("li"); l.dataset.part = "result"; l.innerHTML = '<img src="https://okkernoot.dev/lib/media/photos/head-' + p[0] + '.jpg" alt=""><span><b>' + p[1] + "</b>" + p[2] + '</span><div class="x-sr-p flex items-center gap-[5px] max-[620px]:col-span-full [&_img]:rounded-[15px] [&_img]:w-19.5 [&_img]:h-15 [&_img]:object-cover [&_img]:transition-[transform] [&_img]:duration-500 [&_img]:ease-(--spring) max-[620px]:[&_img]:flex-1 max-[620px]:[&_img]:min-w-0 max-[620px]:[&&_img]:h-18.5 [.x-sr_li:hover_&_img:nth-child(1)]:transform-[rotate(-3deg)_translateX(-3px)] [.x-sr_li:hover_&_img:nth-child(2)]:transform-[translateY(-3px)] [.x-sr_li:hover_&_img:nth-child(3)]:transform-[rotate(3deg)_translateX(3px)]">' + p[3].map(function (x) { return '<img src="https://okkernoot.dev/lib/media/photos/' + x + '.jpg" alt="">'; }).join("") + "</div>"; }); F.forEach(function (x, k) { var b = document.createElement("button"); b.dataset.part = "filter"; b.type = "button"; b.textContent = x; b.setAttribute("aria-pressed", false); b.onclick = function () { on[k] = !on[k]; b.setAttribute("aria-pressed", on[k]); draw(); }; f.append(b); });
      /* What stays slides to its new place, what no longer fits is gone at once. */
      function draw() { var v = i.value.trim().toLowerCase(), old = [].slice.call(u.querySelectorAll("li")), a = old.map(function (l) { return l.offsetTop; }), L = P.filter(function (p) { return (!v || (p[1] + " " + p[2]).toLowerCase().indexOf(v) >= 0) && F.every(function (_, k) { return !on[k] || p[4][k]; }); }); u.innerHTML = ""; L.forEach(function (p) { u.append(p.l); }); if (!L.length) u.innerHTML = '<div class="x-sr-0 p-3.5 text-[17px]/[26px]">Nobody fits all of that. Turn one filter off.</div>'; if (!calm) L.forEach(function (p) { var k = old.indexOf(p.l), d = k < 0 ? null : a[k] - p.l.offsetTop; if (d === null) p.l.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" }); else if (d) p.l.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 480, easing: "cubic-bezier(.22,1.1,.36,1)" }); }); }
      i.oninput = draw; draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
