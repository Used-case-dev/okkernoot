// @ts-nocheck
"use client";
/* FormFields from Okkernoot, https://okkernoot.dev/lib/#/c/FormFields. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./FormFields.css";

export function FormFields() {
  return (
    <div className="okk" data-okk="FormFields">
      <div
        className="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
        style={{ gap: "18px", width: "100%", maxWidth: "400px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="flex flex-col gap-1.5 [&[hidden]]:hidden">
          <label className="text-[13px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]">Name</label>
          <input
            data-part="name"
            className="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
            defaultValue="Project framework"
          />
        </div>
        <div className="flex flex-col gap-1.5 [&[hidden]]:hidden">
          <label className="text-[13px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]">Category</label>
          <button
            data-part="saas"
            className="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2.5 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
            data-do="menu:SaaS|Online store|Services|App"
            data-set=""
          >
            SaaS<svg
              className="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m8 10 4 4 4-4" />
            </svg>
          </button>
        </div>
        <div className="flex flex-col gap-1.5 [&[hidden]]:hidden">
          <label className="text-[13px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal]">Description</label>
          <textarea
            data-part="description"
            className="block w-full min-h-24 py-2.5 px-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[22px] font-normal text-(--ink) resize-y outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
            placeholder="What is it about?"
          />
          <small
            className="text-[12.5px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            One or two sentences is enough.
          </small>
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <label
            className="cf-check flex items-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal]"
          >
            <input
              className="relative flex-none size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute [&&]:checked:bg-(--action) checked:shadow-[inset_0_0_0_1px_var(--action)] indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)]"
              data-part="option"
              type="checkbox"
              defaultChecked
            />Public
          </label>
          <label
            className="cf-check flex items-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal]"
          >
            <input
              className="relative flex-none size-4 m-0 rounded-full appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] checked:bg-(--surface) [&&]:checked:shadow-[inset_0_0_0_5px_var(--action)]"
              data-part="option"
              type="radio"
              name="r"
              defaultChecked
            />Monthly
          </label>
          <label
            className="cf-check flex items-center gap-2.5 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal]"
          >
            <input
              className="relative flex-none size-4 m-0 rounded-full appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast)] before:-inset-2 before:absolute indeterminate:shadow-[inset_0_0_0_1px_var(--action)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] checked:bg-(--surface) [&&]:checked:shadow-[inset_0_0_0_5px_var(--action)]"
              data-part="option"
              type="radio"
              name="r"
            />Yearly
          </label>
        </div>
      </div>
    </div>
  );
}
