// @ts-nocheck
/* PricingDuo from Okkernoot, https://okkernoot.dev/lib/#/c/PricingDuo. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-pricing-duo",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "PricingDuo" },
  styleUrls: ["./okkernoot.css", "./PricingDuo.css"],
  template: `
    <section
      class="cf-k cf-kd x-p2 grid grid-cols-[320px_minmax(0,500px)] justify-center gap-5 py-14 px-6 bg-(--surface) max-[860px]:py-6 max-[860px]:px-4 max-[860px]:grid-cols-[minmax(0,1fr)]"
    >
      <article
        class="flex flex-col min-h-107.5 p-7 rounded-[26px] bg-(--surface-chip) text-(--ink-strong) max-[860px]:p-5.5 max-[860px]:min-h-0"
      >
        <h3 class="text-[24px]">Business</h3>
        <p class="mx-0 mt-1.5 mb-6.5 opacity-65">For a company with one account</p>
        <ul class="grid gap-[13px] text-[15px]">
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Virtual cards</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Spending overview</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Current account</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Accounting link</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Cancel monthly</li>
        </ul>
        <div class="flex justify-between items-center mt-auto pt-6.5">
          <b class="font-light text-[30px] tracking-[-0.03em]">€39<small class="ml-[5px] text-[14px] tracking-normal font-normal opacity-60">per month</small></b>
          <a
            data-part="choose"
            class="cf-kbtn inline-flex items-center justify-center gap-2 h-10.5 py-0 px-5 rounded-full bg-(--action) font-medium text-[14.5px] whitespace-nowrap text-(--on-action) [transition:opacity_.2s_var(--ease-out),background-color_.2s_var(--ease-out),transform_.45s_var(--spring)] hover:opacity-86 active:transform-[scale(.97)] active:[transition-duration:.09s]"
            href="#choose"
          >Choose<svg
              class="flex-none size-5 fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round] transition-[transform] duration-250 ease-[ease] [.cf-kbtn:hover_&]:transform-[translateX(3px)]"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg></a>
        </div>
      </article>
      <article
        class="flex flex-col min-h-107.5 p-7 rounded-[26px] bg-(--action) text-(--on-action) max-[860px]:p-5.5 max-[860px]:min-h-0"
      >
        <h3 class="text-[24px]">Unlimited</h3>
        <p class="mx-0 mt-1.5 mb-6.5 opacity-65">For several companies, teams and countries</p>
        <ul class="grid grid-cols-[1fr_1fr] gap-[13px] text-[15px] max-[480px]:grid-cols-[1fr]">
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Everything in Business</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Cards per team</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Report per company</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Named contact</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Help with switching</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Permissions per role</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Custom integrations</li>
          <li
            class="flex items-center gap-2.5 before:size-4 before:flex-none before:bg-current before:opacity-85"
          >Accounts in four currencies</li>
        </ul>
        <div class="flex justify-between items-center mt-auto pt-6.5">
          <b class="font-light text-[30px] tracking-[-0.03em]">€59<small class="ml-[5px] text-[14px] tracking-normal font-normal opacity-60">per month</small></b>
          <a
            data-part="choose"
            class="cf-kbtn inline-flex items-center justify-center gap-2 h-10.5 py-0 px-5 rounded-full bg-white font-medium text-[14.5px] whitespace-nowrap text-[#111113] [transition:opacity_.2s_var(--ease-out),background-color_.2s_var(--ease-out),transform_.45s_var(--spring)] hover:opacity-86 active:transform-[scale(.97)] active:[transition-duration:.09s]"
            href="#choose"
          >Choose<svg
              class="flex-none size-5 fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round] transition-[transform] duration-250 ease-[ease] [.cf-kbtn:hover_&]:transform-[translateX(3px)]"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 6l6 6-6 6"></path>
            </svg></a>
        </div>
      </article>
    </section>
  `,
})
export class PricingDuo {}
