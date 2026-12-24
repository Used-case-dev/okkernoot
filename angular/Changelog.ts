// @ts-nocheck
/* Changelog from Okkernoot, https://okkernoot.dev/lib/#/c/Changelog. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-changelog",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Changelog" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div class="max-w-280 my-0 mx-auto py-14 px-8" style="padding-top: 32px">
      <div class="flex flex-wrap items-end justify-between gap-6 mb-7">
        <div
          class="m-0 font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[28px]/[32px] [&&]:text-[34px]/[40px]"
        >New</div>
        <a
          data-part="follow-by-mail"
          class="text-(--ink-strong) [text-decoration:underline] [text-underline-offset:3px] cursor-pointer [transition:text-decoration-color_var(--dur-fast)] [&&]:[text-decoration-color:color-mix(in_srgb,var(--ink-strong)_25%,transparent)] [&&]:hover:[text-decoration-color:var(--ink-strong)]"
          href="#"
          style="font-size: 14px"
          data-do="press"
        >Follow by mail</a>
      </div>
      <div class="max-w-190">
        <div
          class="grid grid-cols-[140px_minmax(0,1fr)] gap-7 py-6.5 px-0 max-[600px]:gap-2 max-[600px]:grid-cols-[1fr]"
        >
          <div
            class="text-[13px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          >December 18, 2026<span
              class="block text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted)"
            >2.4</span></div>
          <div>
            <h3
              class="mx-0 mt-0 mb-1.5 text-[20px]/[26px] font-normal font-(family-name:--font-sans) tracking-[-.015em] text-(--ink-strong) [font-feature-settings:normal]"
            >Waiting list for full classes</h3>
            <p
              class="mx-0 mt-0 mb-2.5 text-[14.5px]/[23px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
            >When a class is full, members can join the waiting list. If someone cancels, the first one gets the place and a mail.</p>
            <img
              class="block w-full h-50 mx-0 mt-1 mb-3.5 rounded-(--radius-lg) object-cover object-[center_30%]"
              src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg"
              alt=""
            >
            <ul class="flex flex-col gap-1.5 m-0 p-0 list-none">
              <li
                class="flex items-baseline gap-2.5 text-[14px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
              ><span
                  class="inline-flex flex-none items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-blue-bg) text-[12.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap text-(--tag-gray-ink) [--dot:var(--tag-blue-ink)]"
                >New</span>Waiting list per class, with a limit you set yourself</li>
              <li
                class="flex items-baseline gap-2.5 text-[14px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
              ><span
                  class="inline-flex flex-none items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-green-bg) text-[12.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap text-(--tag-gray-ink) [--dot:var(--tag-green-ink)]"
                >Better</span>The schedule loads twice as fast on a phone</li>
            </ul>
          </div>
        </div>
        <div
          class="grid grid-cols-[140px_minmax(0,1fr)] gap-7 py-6.5 px-0 shadow-[0_-1px_0_var(--line)] max-[600px]:gap-2 max-[600px]:grid-cols-[1fr]"
        >
          <div
            class="text-[13px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          >December 2, 2026<span
              class="block text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted)"
            >2.3</span></div>
          <div>
            <h3
              class="mx-0 mt-0 mb-1.5 text-[20px]/[26px] font-normal font-(family-name:--font-sans) tracking-[-.015em] text-(--ink-strong) [font-feature-settings:normal]"
            >Extend class cards in the app</h3>
            <p
              class="mx-0 mt-0 mb-2.5 text-[14.5px]/[23px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
            >Members extend their own card. A week before it ends they get a reminder.</p>
            <ul class="flex flex-col gap-1.5 m-0 p-0 list-none">
              <li
                class="flex items-baseline gap-2.5 text-[14px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
              ><span
                  class="inline-flex flex-none items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-blue-bg) text-[12.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap text-(--tag-gray-ink) [--dot:var(--tag-blue-ink)]"
                >New</span>Reminder a week before the end</li>
              <li
                class="flex items-baseline gap-2.5 text-[14px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
              ><span
                  class="inline-flex flex-none items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium font-(family-name:--font-sans) text-(--tag-gray-ink) whitespace-nowrap"
                >Solved</span>Dates in the wrong language in the confirmation mail</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class Changelog {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ queryAll }) => {
      queryAll('a[href="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
        });
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
