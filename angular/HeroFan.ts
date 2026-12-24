// @ts-nocheck
/* HeroFan from Okkernoot, https://okkernoot.dev/lib/#/c/HeroFan. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-hero-fan",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "HeroFan" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <header
      class="cf-k flex flex-col items-center h-160 p-5.5 overflow-hidden bg-[linear-gradient(120deg,#f6f6f4,#e9e8e3)] text-center text-(--ink-strong)"
    >
      <nav class="flex items-center gap-6 w-[min(1040px,100%)] text-[14px]">
        <b class="mr-auto font-medium">Atelier Roos</b>
        <a class="max-[700px]:hidden" data-part="art" href="#art">Art</a>
        <a class="max-[700px]:hidden" data-part="makers" href="#makers">Makers</a>
        <a class="max-[700px]:hidden" data-part="sell" href="#sell">Sell</a>
        <a class="max-[700px]:hidden" data-part="log" href="#log-in">Log in</a>
      </nav>
      <h1 class="mt-12 tracking-[-0.04em] font-medium text-[length:clamp(34px,5vw,58px)]/[1.04]">A place for<br>your best work</h1>
      <div
        class="x-waai-w relative h-57.5 w-full mt-12.5 max-[700px]:[--g:46px] [&_figure]:overflow-hidden [&_figure]:size-41 [&_figure]:rounded-[26px] [&_figure]:absolute [&_figure]:left-1/2 [&_figure]:top-0 [&_figure]:-ml-20.5 [&_figure]:shadow-[0_0_0_5px_#fff,0_14px_30px_-12px_#0005] [&_figure]:transform-[translate(calc(var(--n)_*_var(--g,118px)),calc(var(--n)_*_var(--n)_*_7px))_rotate(calc(var(--n)_*_5deg))] [&_figure]:transition-[transform] [&_figure]:duration-550 [&_figure]:ease-[cubic-bezier(0.2,0.8,0.2,1)] [&_figure]:animate-[x-waai_0.9s_calc(0.12s_*_var(--k))_cubic-bezier(0.2,0.8,0.2,1)_backwards] [&_img]:size-full [&_img]:object-cover max-[700px]:[&&_figure]:size-32.5 max-[700px]:[&&_figure]:ml-[-65px] [&_figure:hover]:transform-[translate(calc(var(--n)_*_var(--g,118px)),calc(var(--n)_*_var(--n)_*_7px_-_22px))_rotate(0)_scale(1.06)] [&_figure:hover]:z-2"
      >
        <span
          class="absolute left-1/2 -top-7 z-3 py-[5px] px-3 rounded-t-full rounded-br-full rounded-bl-[4px] text-[13px] font-medium text-white animate-[x-waait_0.5s_1.1s_backwards] max-[700px]:hidden"
          style="background: #3567e8; margin-left: -250px"
        >Noor</span>
        <span
          class="absolute left-1/2 -top-7 z-3 py-[5px] px-3 rounded-t-full rounded-br-full rounded-bl-[4px] text-[13px] font-medium text-white animate-[x-waait_0.5s_1.1s_backwards] max-[700px]:hidden"
          style="background: #2f7d55; margin-left: 210px; border-radius: 99px 99px 4px 99px"
        >Teun</span>
      </div>
      <p class="max-w-95 mb-4.5 text-(--ink-muted)">Makers hang their work, buyers take it home. You keep 90 percent.</p>
      <div>
        <a
          data-part="hang-your-work"
          class="inline-flex items-center justify-center gap-2 h-10.5 py-0 px-5 rounded-full bg-(--action) font-medium text-[14.5px] whitespace-nowrap text-(--on-action) [transition:opacity_.2s_var(--ease-out),background-color_.2s_var(--ease-out),transform_.45s_var(--spring)] hover:opacity-86 active:transform-[scale(.97)] active:[transition-duration:.09s]"
          href="#hang-your-work"
        >Hang your work</a>
      </div>
    </header>
  `,
})
export class HeroFan {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      const w = query(".x-waai-w");
      [
        "covers/circles",
        "art/paint",
        "covers/red-chair",
        "art/anemone",
        "covers/dunes",
        "art/lemons",
        "covers/cactus",
      ].forEach((s, i) => {
        const f = document.createElement("figure");
        f.style.cssText = `--n:${i - 3};--k:${Math.abs(i - 3)}`;
        f.innerHTML = `<img src="https://okkernoot.dev/lib/media/${s}.jpg" alt="Artwork ${i + 1}">`;
        w.append(f);
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
