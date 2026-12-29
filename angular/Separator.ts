// @ts-nocheck
/* Separator from Okkernoot, https://okkernoot.dev/lib/#/c/Separator. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";
import "./okkernoot.js";

@Component({
  selector: "okk-separator",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Separator" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="w-full max-w-110 my-0 mx-auto py-12 px-6 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
    >
      <section>
        <h3 class="mx-0 mt-0 mb-3 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong)">Space</h3>
        <div class="grid gap-2">
          <span class="text-(--ink-strong)">Emma Jansen</span>
          <p class="m-0">Lives above the shop, so ring twice</p>
        </div>
        <div class="grid gap-2 mt-6">
          <span class="text-(--ink-strong)">Arjun Mehta</span>
          <p class="m-0">Leaves the key under the plant</p>
        </div>
      </section>
      <section class="mt-16">
        <h3 class="mx-0 mt-0 mb-3 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong)">A word</h3>
        <button
          class="w-full h-11 rounded-full border-0 text-[16px]/[20px] font-medium text-(--on-action) cursor-pointer active:opacity-72 hover:bg-(--surface-hover) [&&]:bg-(--action) focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] [&&]:hover:opacity-86"
          data-part="with-passkey"
          data-do="toast:You're signed in"
          type="button"
        >Sign in with a passkey</button>
        <div
          class="flex items-center gap-3 my-3 mx-0 text-[16px] before:flex-1 before:h-px before:bg-(--ink-strong) before:opacity-12 after:flex-1 after:h-px after:bg-(--ink-strong) after:opacity-12"
          role="separator"
        >or</div>
        <button
          class="w-full h-11 rounded-full border-0 bg-(--surface-chip) text-[16px]/[20px] font-medium text-(--ink-strong) cursor-pointer active:opacity-72 hover:bg-(--surface-hover) focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
          data-part="with-mail"
          data-do="toast:The code is in your inbox"
          type="button"
        >Get a code by email</button>
      </section>
      <section class="mt-16">
        <h3 class="mx-0 mt-0 mb-3 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong)">A dot</h3>
        <ul class="flex flex-wrap my-0 mr-0 -ml-3 p-0 overflow-hidden list-none [clip-path:inset(0_0_0_14px)]">
          <li
            class="relative -ml-px py-0 px-3 before:size-[3px] before:rounded-full before:absolute before:left-0 before:top-[11px] before:bg-current before:opacity-70"
          >Utrecht</li>
          <li
            class="relative -ml-px py-0 px-3 before:size-[3px] before:rounded-full before:absolute before:left-0 before:top-[11px] before:bg-current before:opacity-70"
          >3 rooms</li>
          <li
            class="relative -ml-px py-0 px-3 before:size-[3px] before:rounded-full before:absolute before:left-0 before:top-[11px] before:bg-current before:opacity-70"
          >84 m²</li>
          <li
            class="relative -ml-px py-0 px-3 before:size-[3px] before:rounded-full before:absolute before:left-0 before:top-[11px] before:bg-current before:opacity-70"
          >From 1 March</li>
        </ul>
      </section>
      <section class="mt-16">
        <h3 class="mx-0 mt-0 mb-3 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong)">A line</h3>
        <dl class="m-0">
          <div
            class="flex justify-between py-1 px-0 tabular-nums last:mt-2 last:pt-3 last:font-medium last:text-(--ink-strong) last:shadow-[0_-1px_0_color-mix(in_srgb,var(--ink-strong)_16%,transparent)]"
          >
            <dt>Two loaves</dt>
            <dd class="m-0">€9.00</dd>
          </div>
          <div
            class="flex justify-between py-1 px-0 tabular-nums last:mt-2 last:pt-3 last:font-medium last:text-(--ink-strong) last:shadow-[0_-1px_0_color-mix(in_srgb,var(--ink-strong)_16%,transparent)]"
          >
            <dt>Apple pie</dt>
            <dd class="m-0">€24.50</dd>
          </div>
          <div
            class="flex justify-between py-1 px-0 tabular-nums last:mt-2 last:pt-3 last:font-medium last:text-(--ink-strong) last:shadow-[0_-1px_0_color-mix(in_srgb,var(--ink-strong)_16%,transparent)]"
          >
            <dt>Total</dt>
            <dd class="m-0">€33.50</dd>
          </div>
        </dl>
      </section>
    </div>
  `,
})
export class Separator {}
