// @ts-nocheck
/* Testimonials from Okkernoot, https://okkernoot.dev/lib/#/c/Testimonials. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-testimonials",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Testimonials" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[15px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
    >
      <h2
        class="m-0 text-(--ink-strong) font-normal text-balance tracking-[-.042em] text-[length:clamp(28px,3.8vw,42px)]/[1.08]"
        style="max-width: 560px; margin-bottom: 30px"
      >They stopped making the schedule on Sunday</h2>
      <div class="grid grid-cols-3 gap-3.5 max-[860px]:grid-cols-[1fr]">
        <figure
          class="relative flex flex-col row-span-2 justify-between gap-10 min-h-75 m-0 p-0 overflow-hidden rounded-[30px] bg-(--surface-sunk) text-[rgba(255,255,255,.8)] isolate max-[860px]:min-h-110 after:inset-0 after:absolute after:-z-1 after:bg-[linear-gradient(180deg,transparent_30%,rgba(0,0,0,.74))] max-[860px]:col-[auto]!"
        >
          <img
            class="absolute inset-0 -z-2 block size-full object-cover"
            src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg"
            alt=""
          >
          <div class="grid gap-5 mt-auto p-6.5">
            <blockquote class="m-0 font-normal text-pretty text-[28px]/[33px] text-white tracking-[-.04em]">Clients now book at eleven at night. I see it in the morning, with coffee.</blockquote>
            <figcaption class="flex items-center gap-3">
              <span><b class="block font-medium text-white">Mila Jansen</b>Light Room, Utrecht</span>
            </figcaption>
          </div>
        </figure>
        <figure
          class="flex flex-col justify-between gap-10 min-h-75 m-0 p-6.5 rounded-[30px] bg-(--surface-sunk) max-[860px]:min-h-0 max-[860px]:col-[auto]!"
        >
          <blockquote
            class="m-0 text-[21px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) text-pretty"
          >I moved forty regulars over in one afternoon. Two called. The rest just booked.</blockquote>
          <figcaption class="flex items-center gap-3">
            <span
              class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            >
              <img
                class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg"
                alt=""
              >
            </span>
            <span><b class="block font-medium text-(--ink-strong)">Arjun Mehta</b>Barber on 5th</span>
          </figcaption>
        </figure>
        <figure
          class="flex flex-col justify-between gap-10 min-h-75 m-0 p-6.5 rounded-[30px] text-[rgba(255,255,255,.6)] [background:var(--night,#111113)] max-[860px]:min-h-0 max-[860px]:col-[auto]!"
        >
          <strong class="text-[72px]/[72px] font-normal tracking-[-.042em] text-white">-81%</strong>
          <figcaption class="flex items-center gap-3">missed appointments at Home Care West, March to November 2026</figcaption>
        </figure>
        <figure
          class="flex flex-col justify-between gap-10 min-h-75 m-0 p-6.5 rounded-[30px] bg-(--surface-sunk) max-[860px]:min-h-0 max-[860px]:col-[auto]!"
          style="grid-column: span 2; min-height: 0"
        >
          <blockquote
            class="m-0 text-[21px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) text-pretty"
          >My mother works the front desk. She is 71 and she never asked me how it works.</blockquote>
          <figcaption class="flex items-center gap-3">
            <span
              class="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
            >
              <img
                class="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
                alt=""
              >
            </span>
            <span><b class="block font-medium text-(--ink-strong)">Lina Haddad</b>Haddad Physio, Haarlem</span>
          </figcaption>
        </figure>
      </div>
    </section>
  `,
})
export class Testimonials {}
