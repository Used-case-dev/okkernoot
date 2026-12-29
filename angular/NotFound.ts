// @ts-nocheck
/* NotFound from Okkernoot, https://okkernoot.dev/lib/#/c/NotFound. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-not-found",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "NotFound" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="x-nf grid grid-cols-[minmax(0,1fr)] content-center w-full max-w-215 min-h-120 my-0 mx-auto py-12 px-8 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[600px]:py-8 max-[600px]:px-5 max-[600px]:min-h-105 motion-reduce:[&_*]:animate-none!"
      id="x-nf"
    >
      <h1
        class="m-0 font-normal tracking-[-.045em] text-(--ink-strong) text-balance text-[length:clamp(40px,6.4vw,64px)]/[1.06]"
      >This page is not here</h1>
      <form
        data-part="form"
        class="flex items-center w-fit max-w-full h-15 mt-10 mr-0 mb-0 -ml-5 py-0 pr-2 pl-5 rounded-full border-0 bg-(--surface-chip) font-normal tracking-[-.02em] text-(--ink-muted) text-[length:clamp(16px,2.6vw,20px)]/[28px] max-[600px]:ml-0 max-[600px]:w-full [&_input]:p-0 [&_input]:border-0 [&_input]:[font:inherit] [&_input]:w-[calc(var(--n)_*_1ch)] [&_input]:min-w-[3ch] [&_input]:max-w-[42vw] [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:[letter-spacing:inherit] [&_input]:text-(--ink-strong) [&_button]:ml-3 max-[600px]:[&_input]:flex-1 max-[600px]:[&&_input]:w-0 max-[600px]:[&&_input]:min-w-0 max-[600px]:[&&_input]:max-w-none"
      >
        <span>halfway.app/</span>
        <input
          data-part="the-rest-address"
          value="pricng"
          aria-label="The rest of the address"
          autocapitalize="off"
          autocorrect="off"
          spellcheck="false"
        >
        <button
          data-part="go-there"
          class="relative inline-flex items-center justify-center gap-2 h-11 py-0 px-5 rounded-full border-0 bg-(--action) text-[16px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s] max-[600px]:py-0 max-[600px]:px-3 [&&]:max-[600px]:ml-1.5"
          type="submit"
        >Go there</button>
      </form>
      <p
        class="x-nf-s min-h-[27px] mx-0 mt-5 mb-0 [&_button]:p-0 [&_button]:border-0 [&_button]:[font:inherit] [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-strong) [&_button]:cursor-pointer [&_mark]:bg-transparent [&_mark]:bg-none [&_mark]:text-inherit [&_mark]:font-semibold [&_mark]:shadow-[inset_0_-.42em_0_var(--surface-hover)] [&_span]:animate-[x-nf-in_.45s_var(--ease-out)] [&_span]:inline-block [&_button:active]:scale-97"
        aria-live="polite"
      ></p>
    </section>
  `,
})
export class NotFound {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      /* Reads the address somebody typed and finds the page that looks most like it. */
      var w = query("#x-nf"), i = w.querySelector("input"), s = w.querySelector(".x-nf-s"), P = ["pricing", "bookings", "contact", "blog", "help", "sign-in", "classes", "about", "jobs"], best = "";
      function dist(a, b) { var r = []; for (var x = 0; x <= a.length; x++) { r[x] = [x]; for (var y = 1; y <= b.length; y++) r[x][y] = !x ? y : Math.min(r[x - 1][y] + 1, r[x][y - 1] + 1, r[x - 1][y - 1] + (a[x - 1] === b[y - 1] ? 0 : 1)); } return r[a.length][b.length]; }
      function mark(a, b) { var o = "", k = 0; for (var y = 0; y < b.length; y++) { if (a[k] === b[y]) { o += b[y]; k++; } else { o += "<mark>" + b[y] + "</mark>"; if (a[k + 1] === b[y + 1]) k++; } } return o; }
      function look() {
        var v = i.value.trim().toLowerCase().replace(/^\/+/, ""); i.style.setProperty("--n", Math.max(4, i.value.length + 1)); if (!v) { s.innerHTML = "<span>Everything we have: " + P.slice(0, 5).map(function (p) { return '<button data-part=page type="button" data-p="' + p + '">' + p + "</button>"; }).join(", ") + "</span>"; best = ""; return; }
        var L = P.map(function (p) { return [p.indexOf(v) === 0 ? .4 : dist(v, p), p]; }).sort(function (a, b) { return a[0] - b[0]; }); best = L[0][0] <= Math.max(2, L[0][1].length * .45) ? L[0][1] : "";
        var t = v === best ? "<span>That one exists.</span>" : best ? '<span>Did you mean <button data-part=page type="button" data-p="' + best + '">' + mark(v, best) + "</button>?</span>" : "<span>Nothing looks like that.</span>"; if (s.innerHTML !== t) s.innerHTML = t;
      }
      s.onclick = function (e) { var b = e.target.closest("button"); if (b) { i.value = b.dataset.p; look(); i.focus(); } }; i.oninput = look; w.querySelector("form").onsubmit = function (e) { e.preventDefault(); if (best) { i.value = best; look(); s.innerHTML = "<span>On our way.</span>"; } }; look();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
