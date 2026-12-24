// @ts-nocheck
/* Todo from Okkernoot, https://okkernoot.dev/lib/#/c/Todo. Text, data and pictures are samples: put in your own. */
import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: "okk-todo",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Todo" },
  styleUrls: ["./okkernoot.css", "./Todo.css"],
  template: `
    <div
      class="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
      style="width: 100%; max-width: 294px; margin: 0 auto; box-sizing: border-box"
    >
      <label
        class="cf-todo flex items-start gap-2.5 text-[15px]/[25px] font-normal cursor-pointer [font-feature-settings:normal]"
      ><input
          class="flex-none size-4 mx-0 mt-[4.5px] mb-0 rounded-(--radius-sm) bg-transparent appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] checked:shadow-none"
          data-part="option"
          type="checkbox"
          checked
        ><span
          class="[.cf-todo_input:checked+&]:text-(--ink-faint) [.cf-todo_input:checked+&]:[text-decoration:line-through] [.cf-todo_input:checked+&&]:[text-decoration-color:var(--ink-faint)]"
        >Write down the page framework</span></label>
      <label
        class="cf-todo flex items-start gap-2.5 text-[15px]/[25px] font-normal cursor-pointer [font-feature-settings:normal]"
      ><input
          class="flex-none size-4 mx-0 mt-[4.5px] mb-0 rounded-(--radius-sm) bg-transparent appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] checked:shadow-none"
          data-part="option"
          type="checkbox"
        ><span
          class="[.cf-todo_input:checked+&]:text-(--ink-faint) [.cf-todo_input:checked+&]:[text-decoration:line-through] [.cf-todo_input:checked+&&]:[text-decoration-color:var(--ink-faint)]"
        >Build components</span></label>
      <label
        class="cf-todo flex items-start gap-2.5 text-[15px]/[25px] font-normal cursor-pointer [font-feature-settings:normal]"
      ><input
          class="flex-none size-4 mx-0 mt-[4.5px] mb-0 rounded-(--radius-sm) bg-transparent appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] checked:shadow-none"
          data-part="option"
          type="checkbox"
        ><span
          class="[.cf-todo_input:checked+&]:text-(--ink-faint) [.cf-todo_input:checked+&]:[text-decoration:line-through] [.cf-todo_input:checked+&&]:[text-decoration-color:var(--ink-faint)]"
        >Choose animations</span></label>
    </div>
  `,
})
export class Todo {}
