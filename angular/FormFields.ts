// @ts-nocheck
/* FormFields from Okkernoot, https://okkernoot.dev/lib/#/c/FormFields. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";
import "./okkernoot.js";

@Component({
  selector: "okk-form-fields",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "FormFields" },
  styleUrls: ["./okkernoot.css", "./FormFields.css"],
  template: `
    <div
      class="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
      style="gap: 16px; width: 100%; max-width: 400px; margin: 0 auto; box-sizing: border-box"
    >
      <div class="flex flex-col gap-1.5 [&[hidden]]:hidden"><label class="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]">Name</label><input
          data-part="name"
          class="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
          value="Project framework"
        ></div>
      <div class="flex flex-col gap-1.5 [&[hidden]]:hidden">
        <label class="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]">Category</label>
        <button
          data-part="saas"
          class="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] active:opacity-72 focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
          data-do="menu:SaaS|Online store|Services|App"
          data-set
        >SaaS<svg
            class="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m8 10 4 4 4-4"></path>
          </svg></button>
      </div>
      <div class="flex flex-col gap-1.5 [&[hidden]]:hidden">
        <label class="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]">Description</label>
        <textarea
          data-part="description"
          class="block w-full min-h-24 py-2 px-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[24px] font-normal text-(--ink) resize-y outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
          placeholder="What is it about?"
        ></textarea>
        <small class="text-[12px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]">One or two sentences is enough.</small>
      </div>
      <div style="display: flex; gap: 20px">
        <label
          class="cf-check flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal]"
        ><input
            class="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
            data-part="option"
            type="checkbox"
            checked
          >Public</label>
        <label
          class="cf-check flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal]"
        ><input
            class="relative flex-none size-4 m-0 rounded-full appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] checked:bg-(--surface) [&&]:checked:shadow-[inset_0_0_0_5px_var(--action)]"
            data-part="option"
            type="radio"
            name="r"
            checked
          >Monthly</label>
        <label
          class="cf-check flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal]"
        ><input
            class="relative flex-none size-4 m-0 rounded-full appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] checked:bg-(--surface) [&&]:checked:shadow-[inset_0_0_0_5px_var(--action)]"
            data-part="option"
            type="radio"
            name="r"
          >Yearly</label>
      </div>
    </div>
  `,
})
export class FormFields {}
