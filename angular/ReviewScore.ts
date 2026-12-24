// @ts-nocheck
/* ReviewScore from Okkernoot, https://okkernoot.dev/lib/#/c/ReviewScore. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-review-score",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ReviewScore" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section class="w-full max-w-190 my-0 mx-auto px-7 pt-8.5 pb-9.5">
      <div class="flex items-center justify-center gap-1"><img
          class="size-23 object-contain"
          src="https://okkernoot.dev/lib/media/emoji3d/realistic/medal.webp"
          alt=""
        ><b
          class="text-[84px]/[92px] font-light tracking-[-.042em] tabular-nums text-(--ink-strong) [font-feature-settings:normal]"
        >4.92</b></div>
      <p
        class="max-w-90 mx-auto mt-1.5 mb-0 text-[15px]/[22px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal]"
      >A favorite of guests, from 214 reviews in the last twelve months.</p>
      <div
        class="grid grid-cols-3 gap-y-4.5 gap-x-8.5 mx-0 mt-8.5 mb-9 max-[760px]:grid-cols-[1fr_1fr] max-[760px]:gap-y-4 max-[760px]:gap-x-5.5"
      >
        <div
          class="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
          style="--v: 98; --i: 0"
        ><span>Clean</span><b class="font-medium tabular-nums text-(--ink-strong)">4.9</b><i
            class="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
          ></i></div>
        <div
          class="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
          style="--v: 98; --i: 1"
        ><span>As described</span><b class="font-medium tabular-nums text-(--ink-strong)">4.9</b><i
            class="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
          ></i></div>
        <div
          class="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
          style="--v: 100; --i: 2"
        ><span>Checking in</span><b class="font-medium tabular-nums text-(--ink-strong)">5.0</b><i
            class="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
          ></i></div>
        <div
          class="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
          style="--v: 98; --i: 3"
        ><span>Contact</span><b class="font-medium tabular-nums text-(--ink-strong)">4.9</b><i
            class="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
          ></i></div>
        <div
          class="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
          style="--v: 94; --i: 4"
        ><span>Location</span><b class="font-medium tabular-nums text-(--ink-strong)">4.7</b><i
            class="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
          ></i></div>
        <div
          class="grid grid-cols-[1fr_auto] gap-2 text-[14px]/[20px] font-normal text-(--ink) [font-feature-settings:normal]"
          style="--v: 96; --i: 5"
        ><span>Value</span><b class="font-medium tabular-nums text-(--ink-strong)">4.8</b><i
            class="col-span-full h-1 overflow-hidden rounded-[4px] bg-(--surface-chip) after:rounded-[4px] after:block after:w-[calc(var(--v)_*_1%)] after:h-full after:bg-(--ink-strong) after:origin-[left] after:animate-[cf-fill3_1s_var(--ease-out)_backwards] after:[animation-delay:calc(var(--i)_*_60ms_+_.1s)] motion-reduce:after:animate-none"
          ></i></div>
      </div>
      <div class="grid grid-cols-[1fr_1fr] gap-y-7 gap-x-8.5 max-[760px]:grid-cols-[1fr]">
        <figure class="m-0">
          <blockquote
            class="mx-0 mt-0 mb-3 text-[15px]/[23px] font-normal text-(--ink) [font-feature-settings:normal]"
          >The house is quiet at night and the bakery around the corner opens at seven. We cooked every evening, the kitchen has everything.</blockquote>
          <figcaption
            class="flex items-center gap-2.5 text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <img
              class="size-9 rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
              alt=""
            >
            <span><b class="block text-[14px]/[19px] font-medium text-(--ink-strong)">Emma</b>Stayed four nights in October</span>
          </figcaption>
        </figure>
        <figure class="m-0">
          <blockquote
            class="mx-0 mt-0 mb-3 text-[15px]/[23px] font-normal text-(--ink) [font-feature-settings:normal]"
          >Lina left a note with the bus times and two places to eat. Both were good. The stairs are steep, so pack light.</blockquote>
          <figcaption
            class="flex items-center gap-2.5 text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <img
              class="size-9 rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-david.jpg"
              alt=""
            >
            <span><b class="block text-[14px]/[19px] font-medium text-(--ink-strong)">David</b>Stayed a week in September</span>
          </figcaption>
        </figure>
      </div>
    </section>
  `,
})
export class ReviewScore {}
