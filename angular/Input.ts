// @ts-nocheck
/* Input from Okkernoot, https://okkernoot.dev/lib/#/c/Input. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-input",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Input" },
  styleUrls: ["./okkernoot.css", "./Input.css"],
  template: `
    <div
      class="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
      style="width: 100%; max-width: 380px; margin: 0 auto; box-sizing: border-box"
    >
      <label class="cf-search relative block cursor-pointer"><svg
          class="absolute left-2.5 top-1/2 z-1 text-(--ink-muted) transform-[translateY(-50%)] pointer-events-none [transition:transform_var(--dur-base)_var(--ease-out),color_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown):hover_&]:text-(--ink-strong)"
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="6.5"></circle>
          <path d="m20 20-4-4"></path>
        </svg><input
          data-part="search"
          class="cf-input w-full h-(--control-height) py-0 pr-(--space-3) pl-8.5 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [font-feature-settings:normal] [clip-path:inset(0_0_0_0_round_var(--radius-md))] [transition:clip-path_var(--dur-base)_var(--ease-out),background-color_var(--dur-base),box-shadow_var(--dur-base)] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] placeholder:[transition:opacity_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:bg-transparent [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:cursor-pointer [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:placeholder:text-(--ink-muted)"
          aria-label="Search"
          placeholder="Search"
        ></label>
      <input
        data-part="mail"
        class="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
        placeholder="Mail"
      >
      <input
        data-part="input"
        class="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
        value="Nora"
      >
    </div>
  `,
})
export class Input {}
