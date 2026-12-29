// @ts-nocheck
/* Bento from Okkernoot, https://okkernoot.dev/lib/#/c/Bento. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-bento",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Bento" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
      style="padding-top: 44px"
    >
      <h2
        class="m-0 text-(--ink-strong) font-normal text-balance tracking-[-.04em] text-[length:clamp(24px,3.8vw,40px)]/[1.08]"
        style="max-width: 560px"
      >Everything a studio does before nine</h2>
      <div
        class="grid grid-cols-6 gap-3 mt-10 [grid-auto-rows:210px] max-[800px]:grid-cols-[1fr] max-[800px]:[grid-auto-rows:auto]"
      >
        <div
          class="a relative flex flex-col col-span-4 row-span-2 p-6 overflow-hidden rounded-[32px] bg-(--surface-sunk) max-[800px]:min-h-100 max-[800px]:col-[auto]!"
        >
          <h3 class="m-0 text-(--ink-strong) text-balance font-medium tracking-[-.02em] text-[20px]/[28px]!">One schedule for everyone</h3>
          <p class="m-0 text-pretty text-[16px]/[24px]">Drag a visit to someone who has time.</p>
          <div
            class="absolute left-6 top-27 -right-15 bottom-0 overflow-hidden rounded-b-none rounded-tl-[16px] rounded-tr-none shadow-(--shadow-pop)"
          >
            <img
              class="block size-full object-cover object-[18%_40%] transition-[scale] duration-1400 ease-(--ease-out) max-[480px]:w-auto max-[480px]:max-w-none max-[480px]:h-80 max-[480px]:object-cover max-[480px]:object-[0_0] [.a:hover_&]:scale-103"
              src="https://okkernoot.dev/lib/media/work/schedule.jpg"
              alt="The schedule"
            >
          </div>
        </div>
        <div
          class="relative flex flex-col col-span-2 row-span-2 p-6 overflow-hidden rounded-[32px] bg-(--surface-sunk) max-[800px]:min-h-82.5 max-[800px]:col-[auto]!"
        >
          <h3 class="m-0 text-(--ink-strong) text-balance font-medium tracking-[-.02em] text-[20px]/[28px]!">Your team knows it first</h3>
          <p class="m-0 text-pretty text-[16px]/[24px]">A message on their phone, not in a group chat.</p>
          <div class="grid gap-2 mt-auto">
            <span
              class="flex items-center gap-2 py-2 px-3 rounded-[8px] bg-(--surface-raised) text-[14px]/[20px] text-(--ink-strong) font-medium shadow-[0_1px_2px_rgba(10,10,11,.05)]"
            ><img
                class="block size-6.5 rounded-full"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt=""
              >Emma is on her way<em class="ml-auto text-[14px]/[20px] font-normal text-(--ink-muted) not-italic">8:12</em></span>
            <span
              class="flex items-center gap-2 py-2 px-3 rounded-[8px] bg-(--surface-raised) text-[14px]/[20px] text-(--ink-strong) font-medium shadow-[0_1px_2px_rgba(10,10,11,.05)]"
            ><img
                class="block size-6.5 rounded-full"
                src="https://okkernoot.dev/lib/media/photos/head-david.jpg"
                alt=""
              >David took Mr. Klein<em class="ml-auto text-[14px]/[20px] font-normal text-(--ink-muted) not-italic">8:15</em></span>
            <span
              class="flex items-center gap-2 py-2 px-3 rounded-[8px] bg-(--surface-raised) text-[14px]/[20px] text-(--ink-strong) font-medium shadow-[0_1px_2px_rgba(10,10,11,.05)]"
            ><img
                class="block size-6.5 rounded-full"
                src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
                alt=""
              >Lina is done<em class="ml-auto text-[14px]/[20px] font-normal text-(--ink-muted) not-italic">8:40</em></span>
          </div>
        </div>
        <div
          class="relative flex flex-col col-span-3 p-6 overflow-hidden rounded-[32px] text-[rgba(255,255,255,.6)] [background:var(--night,#111113)] max-[800px]:min-h-55 max-[800px]:col-[auto]!"
        >
          <h3 class="m-0 text-balance font-medium tracking-[-.02em] text-white text-[20px]/[28px]!">Missed visits a month</h3>
          <p class="m-0 text-pretty text-[16px]/[24px]">It was nine.</p>
          <div class="mt-auto text-[76px]/[72px] font-normal tracking-[-.04em] text-white">1</div>
        </div>
        <div
          class="relative flex flex-col col-span-3 p-6 overflow-hidden rounded-[32px] bg-(--surface-sunk) max-[800px]:min-h-55 max-[800px]:col-[auto]!"
        >
          <h3 class="m-0 text-(--ink-strong) text-balance font-medium tracking-[-.02em] text-[20px]/[28px]!">Works with what you use</h3>
          <p class="m-0 text-pretty text-[16px]/[24px]">Connected in one minute.</p>
          <div class="flex gap-2 -mx-6 mt-auto -mb-6 px-6 pt-0 pb-6">
            <i
              class="grid items-center justify-items-center size-13 rounded-[8px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.06)]"
            >
              <img
                class="block"
                src="https://okkernoot.dev/lib/media/brands-color/googlecalendar.svg"
                width="24"
                height="24"
                alt=""
              >
            </i>
            <i
              class="grid items-center justify-items-center size-13 rounded-[8px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.06)]"
            >
              <img
                class="block"
                src="https://okkernoot.dev/lib/media/brands-color/slack.svg"
                width="24"
                height="24"
                alt=""
              >
            </i>
            <i
              class="grid items-center justify-items-center size-13 rounded-[8px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.06)]"
            >
              <img
                class="block"
                src="https://okkernoot.dev/lib/media/brands-color/stripe.svg"
                width="24"
                height="24"
                alt=""
              >
            </i>
            <i
              class="grid items-center justify-items-center size-13 rounded-[8px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.06)]"
            >
              <img
                class="block"
                src="https://okkernoot.dev/lib/media/brands-color/gmail.svg"
                width="24"
                height="24"
                alt=""
              >
            </i>
            <i
              class="grid items-center justify-items-center size-13 rounded-[8px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.06)]"
            >
              <img
                class="block"
                src="https://okkernoot.dev/lib/media/brands-color/notion.svg"
                width="24"
                height="24"
                alt=""
              >
            </i>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Bento {}
