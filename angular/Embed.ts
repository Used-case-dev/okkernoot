// @ts-nocheck
/* Embed from Okkernoot, https://okkernoot.dev/lib/#/c/Embed. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-embed",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Embed" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-em w-full max-w-140 min-h-107.5 my-0 mx-auto py-9 px-6 text-[14.5px]/[21px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:1px] motion-reduce:[&_*]:animate-none!"
      id="x-em"
    >
      <div
        class="flex items-center gap-3 h-13.5 py-0 pr-2 pl-4.5 rounded-[18px] bg-(--surface-chip) [&_img]:size-[21px] [&_img]:flex-none [&_svg]:size-[21px] [&_svg]:flex-none [&_input]:p-0 [&_input]:border-0 [&_input]:text-[16px]/[24px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:font-normal [&_input]:tracking-[-.012em] [&_input]:text-(--ink-strong) [&_input]:placeholder:text-(--ink-muted)"
      >
        <span class="l" style="display:grid"></span>
        <input data-part="paste-link" placeholder="Paste a link" aria-label="Paste a link" spellcheck="false">
        <div
          class="x-em-t flex gap-1 [&_button]:p-0 [&_button]:size-9.5 [&_button]:rounded-[12px] [&_button]:border-0 [&_button]:bg-transparent [&_button]:bg-none [&_button]:cursor-pointer [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:[transition:background-color_.2s,scale_.4s_var(--spring)] [&&_img]:size-5 [&&_button:hover]:bg-(--surface-hover) [&_button:active]:scale-90"
          role="group"
          aria-label="Try one"
        ></div>
      </div>
      <div class="o" aria-live="polite"></div>
    </div>
  `,
})
export class Embed {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat }) => {
      var w = query("#x-em"), i = w.querySelector("input"), l = w.querySelector(".l"), o = w.querySelector(".o"), t = w.querySelector(".x-em-t"), tm, cur = "", B = "https://okkernoot.dev/lib/media/brands-color/", link = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3A4.500 4.500 0 0 0 13 4.600l-1 1"/><path d="M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1-1"/></svg>', open = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>',
        L = [["spotify", "https://open.spotify.com/album/dunes", /spotify\./], ["figma", "https://figma.com/design/front-page", /figma\./], ["googledrive", "https://drive.google.com/file/opening-night", /(drive|docs)\.google\./]];
      L.forEach(function (x) { var b = document.createElement("button"); b.dataset.part = "try-link"; b.type = "button"; b.setAttribute("aria-label", "Try a link from " + (x[0] === "googledrive" ? "Google Drive" : x[0][0].toUpperCase() + x[0].slice(1))); b.innerHTML = '<img src="' + B + x[0] + '.svg" alt="">'; b.onclick = function () { i.value = x[1]; look(); }; t.append(b); });
      /* The link says where it comes from, so the right card opens by itself. */
      function look() {
        var v = i.value.trim(), h = L.find(function (x) { return x[2].test(v); }), k = h ? h[0] : /^https?:\/\/\S+\.\S+/.test(v) ? "web" : ""; if (k === cur) return; cur = k; clearInterval(tm); l.innerHTML = h ? '<img src="' + B + k + '.svg" alt="">' : link; if (!k) { o.innerHTML = ""; return; }
        if (k === "spotify") { o.innerHTML = '<div class="x-em-c mt-3 overflow-hidden rounded-[28px] bg-(--surface-raised) shadow-(--shadow-pop) origin-[50%_0] animate-[x-em-in_.7s_var(--spring)] [&>img]:block [&&>img]:w-full [&&>img]:h-58 [&>img]:object-cover"><div class="x-em-s grid grid-cols-[104px_minmax(0,1fr)_46px] items-center gap-4.5 py-3.5 pr-4.5 pl-3.5 [&&&&>img]:size-26 [&>img]:rounded-[18px] [&>img]:object-cover [&&_b]:text-[17px]/[24px] [&_b]:block [&_b]:font-medium [&&_b]:tracking-[-.022em] [&_b]:text-(--ink-strong) [&>button]:p-0 [&&>button]:size-11.5 [&&>button]:rounded-full [&>button]:border-0 [&&>button]:bg-(--action) [&&>button]:text-(--on-action) [&>button]:grid [&>button]:items-center [&>button]:justify-items-center [&>button]:cursor-pointer [&>button]:transition-[scale] [&>button]:duration-400 [&>button]:ease-(--spring) [&_i]:rounded-[2px] [&_i]:block [&_i]:h-1 [&_i]:mt-3.5 [&_i]:bg-[linear-gradient(90deg,var(--ink-strong)_var(--p),var(--surface-hover)_var(--p))] [&_i]:bg-transparent [&>button:active]:scale-92"><img src="https://okkernoot.dev/lib/media/covers/dunes.jpg" alt=""><span><b>Dunes</b>Marla Quist<i style="--p:0%"></i></span><button data-part=play type="button" aria-label="Play"></button></div></div>'; var p = 22, on = false, b = o.querySelector("button"), e = o.querySelector("i"); function put() { b.setAttribute("aria-label", on ? "Pause" : "Play"); b.innerHTML = on ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="6.500" y="5" width="4" height="14" rx="1.300"/><rect x="13.500" y="5" width="4" height="14" rx="1.300"/></svg>' : '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8.500 5.600v12.800c0 .9 1 1.400 1.700.900l9.300-6.400c.6-.4.6-1.400 0-1.800l-9.300-6.400c-.7-.5-1.700 0-1.700.9Z"/></svg>'; e.style.setProperty("--p", p + "%"); } b.onclick = function () { on = !on; clearInterval(tm); if (on) tm = repeat(function () { p = (p + .12) % 100; e.style.setProperty("--p", p + "%"); }, 60); put(); }; put(); return; }
        var X = { figma: ["home-living", "Front page, spring", "Changed by Lina, an hour ago"], googledrive: ["table", "Opening night.jpg", "4 MB, shared with six people"], web: ["dune-house", v.replace(/^https?:\/\/(www\.)?/, "").split("/")[0].replace(/[<>&"]/g, ""), "A page on the web"] }[k]; o.innerHTML = '<div class="x-em-c mt-3 overflow-hidden rounded-[28px] bg-(--surface-raised) shadow-(--shadow-pop) origin-[50%_0] animate-[x-em-in_.7s_var(--spring)] [&>img]:block [&&>img]:w-full [&&>img]:h-58 [&>img]:object-cover"><img src="https://okkernoot.dev/lib/media/photos/' + X[0] + '.jpg" alt=""><div class="x-em-b flex items-center gap-3.5 py-[15px] px-4.5 [&&&>img]:size-6.5 [&_b]:text-[15.5px]/[22px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.014em] [&_b]:text-(--ink-strong) [&>span]:flex-1 [&>span]:min-w-0 [&>button]:p-0 [&>button]:size-10.5 [&>button]:rounded-[14px] [&>button]:border-0 [&>button]:flex-none [&>button]:bg-transparent [&>button]:bg-none [&>button]:text-(--ink-strong) [&>button]:grid [&>button]:items-center [&>button]:justify-items-center [&>button]:cursor-pointer [&&>button:hover]:bg-(--surface-chip)"><span><b>' + X[1] + "</b>" + X[2] + '</span><button data-part=open type="button" aria-label="Open it" title="Open it">' + open + "</button></div></div>";
      }
      i.oninput = look; i.value = L[1][1]; look();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
