// @ts-nocheck
/* ReferralCard from Okkernoot, https://okkernoot.dev/lib/#/c/ReferralCard. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-referral-card",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ReferralCard" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 w-full max-w-140 my-0 mx-auto p-7 overflow-hidden rounded-[34px] bg-(--surface-raised) text-[15px]/[22px] font-normal text-(--ink-muted) shadow-[0_0_0_1px_var(--line),0_30px_60px_-44px_rgba(10,10,11,.35)] [font-feature-settings:normal] max-[560px]:py-5.5 max-[560px]:px-5 max-[560px]:rounded-[28px] max-[560px]:w-full max-[560px]:grid-cols-[minmax(0,1fr)]"
      id="rf"
      style="max-width: 640px"
    >
      <div class="last:flex max-[560px]:last:-order-1 max-[560px]:last:pl-4">
        <h2
          class="mx-0 mt-0 mb-1.5 text-[28px]/[34px] font-normal tracking-[-.05em] text-(--ink-strong) text-balance"
        >A month for them, a month for you</h2>
        <p class="m-0" aria-live="polite">Lina and Joris came through you. That is two months free.</p>
        <div
          class="flex gap-2 mt-5 [&_input]:py-0 [&_input]:px-4.5 [&_input]:rounded-[23px] [&_input]:border-0 [&_input]:text-[15.5px]/[22px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-11.5 [&_input]:outline-none [&_input]:bg-(--surface-sunk) [&_input]:font-normal [&_input]:text-(--ink-strong)"
        >
          <input data-part="your-link" readonly value="okkernoot.dev/with/emma" aria-label="Your link">
          <button
            data-part="copy"
            class="relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
            type="button"
          >Copy</button>
        </div>
      </div>
      <div class="last:flex max-[560px]:last:-order-1 max-[560px]:last:pl-4" aria-hidden="true">
        <span
          class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] -ml-4 rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] [--s:66px] shadow-[0_0_0_5px_var(--surface-raised)] transition-[translate] duration-450 ease-(--spring) [translate:0_-8px] text-[length:calc(var(--s,48px)_*_.36)]/none"
        >
          <img
            class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
            src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
            alt=""
          >
        </span>
        <span
          class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] -ml-4 rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] [--s:66px] shadow-[0_0_0_5px_var(--surface-raised)] transition-[translate] duration-450 ease-(--spring) [translate:0_-8px] text-[length:calc(var(--s,48px)_*_.36)]/none"
        >
          <img
            class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
            src="https://okkernoot.dev/lib/media/photos/head-joris.jpg"
            alt=""
          >
        </span>
        <span
          class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] -ml-4 rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] [--s:66px] shadow-[0_0_0_5px_var(--surface-raised)] transition-[translate] duration-450 ease-(--spring) text-[length:calc(var(--s,48px)_*_.36)]/none"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14"></path>
          </svg>
        </span>
      </div>
    </div>
  `,
})
export class ReferralCard {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#rf"),
        b = w.querySelector("button"),
        i = w.querySelector("input"),
        t;
      i.onclick = function () {
        i.select();
      };
      b.onclick = function () {
        try {
          navigator.clipboard.writeText("https://" + i.value).catch(function () {});
        } catch (e) {}
        b.textContent = "Copied";
        clearTimeout(t);
        t = setTimeout(function () {
          b.textContent = "Copy";
        }, 1600);
      };
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
