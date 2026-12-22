// @ts-nocheck
/* Kanban from Okkernoot, https://okkernoot.dev/lib/#/c/Kanban. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-kanban",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 24px 28px">
      <div
        class="grid grid-cols-3 gap-6 max-[480px]:px-7 max-[480px]:-mx-7 max-[480px]:gap-4 max-[480px]:grid-cols-[repeat(3,236px)] max-[480px]:overflow-x-auto max-[480px]:[scroll-snap-type:x_proximity] max-[480px]:[scrollbar-width:none] max-[480px]:pb-1.5"
      >
        <div class="flex flex-col gap-2 max-[480px]:snap-center">
          <div
            class="flex items-center gap-2 pb-1.5 text-[13.5px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
          >To do <span class="text-(--ink-faint) font-normal">2</span></div>
          <div
            class="py-3 px-3.5 rounded-(--radius-md) bg-(--surface-raised) text-[13.5px]/[20px] font-normal text-(--ink-strong) shadow-[0_0_0_1px_var(--line)] cursor-grab [transition:box-shadow_var(--dur-base)_var(--ease-out),transform_var(--dur-base)_var(--ease-out)] [font-feature-settings:normal] hover:shadow-(--shadow-pop) hover:transform-[translateY(-1px)]"
          >Make store images <div class="flex items-center gap-2 mt-2.5">
              <span
                class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium text-(--tag-gray-ink) whitespace-nowrap"
              >Design</span>
              <span
                class="relative flex-none block size-6 ml-auto overflow-hidden rounded-full bg-(--surface-chip)"
              >
                <img
                  class="block size-full rounded-full object-cover"
                  src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                  alt=""
                >
              </span>
            </div></div>
          <div
            class="py-3 px-3.5 rounded-(--radius-md) bg-(--surface-raised) text-[13.5px]/[20px] font-normal text-(--ink-strong) shadow-[0_0_0_1px_var(--line)] cursor-grab [transition:box-shadow_var(--dur-base)_var(--ease-out),transform_var(--dur-base)_var(--ease-out)] [font-feature-settings:normal] hover:shadow-(--shadow-pop) hover:transform-[translateY(-1px)]"
          >Set prices <div class="flex items-center gap-2 mt-2.5">
              <span
                class="relative flex-none block size-6 ml-auto overflow-hidden rounded-full bg-(--surface-chip)"
              >
                <img
                  class="block size-full rounded-full object-cover"
                  src="https://okkernoot.dev/lib/media/photos/head-joris.jpg"
                  alt=""
                >
              </span>
            </div></div>
        </div>
        <div class="flex flex-col gap-2 max-[480px]:snap-center">
          <div
            class="flex items-center gap-2 pb-1.5 text-[13.5px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
          >Doing <span class="text-(--ink-faint) font-normal">2</span></div>
          <div
            class="py-3 px-3.5 rounded-(--radius-md) bg-(--surface-raised) text-[13.5px]/[20px] font-normal text-(--ink-strong) shadow-[0_0_0_1px_var(--line)] cursor-grab [transition:box-shadow_var(--dur-base)_var(--ease-out),transform_var(--dur-base)_var(--ease-out)] [font-feature-settings:normal] hover:shadow-(--shadow-pop) hover:transform-[translateY(-1px)]"
          >okkernoot v3 <div class="flex items-center gap-2 mt-2.5">
              <span
                class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium text-(--tag-gray-ink) whitespace-nowrap"
              >Design</span>
              <span
                class="relative flex-none block size-6 ml-auto overflow-hidden rounded-full bg-(--surface-chip)"
              >
                <img
                  class="block size-full rounded-full object-cover"
                  src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
                  alt=""
                >
              </span>
            </div></div>
          <div
            class="py-3 px-3.5 rounded-(--radius-md) bg-(--surface-raised) text-[13.5px]/[20px] font-normal text-(--ink-strong) shadow-[0_0_0_1px_var(--line)] cursor-grab [transition:box-shadow_var(--dur-base)_var(--ease-out),transform_var(--dur-base)_var(--ease-out)] [font-feature-settings:normal] hover:shadow-(--shadow-pop) hover:transform-[translateY(-1px)]"
          >Sign in animation <div class="flex items-center gap-2 mt-2.5">
              <span
                class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium text-(--tag-gray-ink) whitespace-nowrap"
              >Time</span>
              <span
                class="relative flex-none block size-6 ml-auto overflow-hidden rounded-full bg-(--surface-chip)"
              >
                <img
                  class="block size-full rounded-full object-cover"
                  src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
                  alt=""
                >
              </span>
            </div></div>
        </div>
        <div class="flex flex-col gap-2 max-[480px]:snap-center">
          <div
            class="flex items-center gap-2 pb-1.5 text-[13.5px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
          >Ready <span class="text-(--ink-faint) font-normal">1</span></div>
          <div
            class="py-3 px-3.5 rounded-(--radius-md) bg-(--surface-raised) text-[13.5px]/[20px] font-normal text-(--ink-strong) shadow-[0_0_0_1px_var(--line)] cursor-grab [transition:box-shadow_var(--dur-base)_var(--ease-out),transform_var(--dur-base)_var(--ease-out)] [font-feature-settings:normal] hover:shadow-(--shadow-pop) hover:transform-[translateY(-1px)]"
          >GitHub widget <div class="flex items-center gap-2 mt-2.5">
              <span
                class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium text-(--tag-gray-ink) whitespace-nowrap"
              >Time</span>
              <span
                class="relative flex-none block size-6 ml-auto overflow-hidden rounded-full bg-(--surface-chip)"
              >
                <img
                  class="block size-full rounded-full object-cover"
                  src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
                  alt=""
                >
              </span>
            </div></div>
        </div>
      </div>
    </div>
  `,
})
export class Kanban {}
