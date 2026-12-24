// @ts-nocheck
/* CommandPalette from Okkernoot, https://okkernoot.dev/lib/#/c/CommandPalette. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-command-palette",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "CommandPalette" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 24px; display: flex; justify-content: center">
      <div
        class="w-[min(560px,100%)] overflow-hidden rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards]"
      >
        <div class="flex items-center gap-2.5 h-13 py-0 px-4 text-(--ink-faint)">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5"></circle>
            <path d="m20 20-4-4"></path>
          </svg>
          <input
            class="flex-1 border-0 bg-transparent bg-none text-[15px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink-strong) outline-none [font-feature-settings:normal] placeholder:text-(--ink-faint)"
            data-part="search-type-command"
            placeholder="Search or type a command"
            value="pro"
          >
          <span
            class="text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint) [font-feature-settings:normal]"
          >esc</span>
        </div>
        <div class="p-1.5 shadow-[0_-1px_0_var(--line)]">
          <div
            class="px-2.5 pt-2 pb-1 text-[12px]/[16px] font-medium font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
          >Projects</div>
          <div
            data-part="menu-item"
            class="flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) bg-(--surface-hover) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
          ><svg
              class="text-(--ink-muted)"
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
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            </svg>Opening in March<span
              class="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
            >↵</span></div>
          <div
            data-part="menu-item"
            class="flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
          ><svg
              class="text-(--ink-muted)"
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
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            </svg>Harbor Bikes</div>
          <div
            class="px-2.5 pt-2 pb-1 text-[12px]/[16px] font-medium font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
          >Actions</div>
          <div
            data-part="menu-item"
            class="flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
          ><svg
              class="text-(--ink-muted)"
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
              <path d="M12 5v14M5 12h14"></path>
            </svg>New project<span
              class="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
            >⌘N</span></div>
          <div
            data-part="menu-item"
            class="flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
          ><svg
              class="text-(--ink-muted)"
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
              <circle cx="10" cy="8" r="3.5"></circle>
              <path d="M4 20c.8-3.6 3.2-5.5 6-5.5 1.5 0 2.9.5 4 1.5M18 13v6M15 16h6"></path>
            </svg>Invite someone</div>
          <div
            data-part="menu-item"
            class="flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
          ><svg
              class="text-(--ink-muted)"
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
              <circle cx="12" cy="12" r="3"></circle>
              <path
                d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
              ></path>
            </svg>Open settings<span
              class="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
            >⌘,</span></div>
        </div>
      </div>
    </div>
  `,
})
export class CommandPalette {}
