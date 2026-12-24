// @ts-nocheck
"use client";
/* Todo from Okkernoot, https://okkernoot.dev/lib/#/c/Todo. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Todo.css";

export function Todo() {
  return (
    <div className="okk" data-okk="Todo">
      <div
        className="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
        style={{ width: "100%", maxWidth: "294px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <label
          className="cf-todo flex items-start gap-2.5 text-[15px]/[25px] font-normal cursor-pointer [font-feature-settings:normal]"
        >
          <input
            className="flex-none size-4 mx-0 mt-[4.5px] mb-0 rounded-(--radius-sm) bg-transparent appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] checked:shadow-none"
            data-part="option"
            type="checkbox"
            defaultChecked
          />
          <span
            className="[.cf-todo_input:checked+&]:text-(--ink-faint) [.cf-todo_input:checked+&]:[text-decoration:line-through] [.cf-todo_input:checked+&&]:[text-decoration-color:var(--ink-faint)]"
          >
            Write down the page framework
          </span>
        </label>
        <label
          className="cf-todo flex items-start gap-2.5 text-[15px]/[25px] font-normal cursor-pointer [font-feature-settings:normal]"
        >
          <input
            className="flex-none size-4 mx-0 mt-[4.5px] mb-0 rounded-(--radius-sm) bg-transparent appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] checked:shadow-none"
            data-part="option"
            type="checkbox"
          />
          <span
            className="[.cf-todo_input:checked+&]:text-(--ink-faint) [.cf-todo_input:checked+&]:[text-decoration:line-through] [.cf-todo_input:checked+&&]:[text-decoration-color:var(--ink-faint)]"
          >
            Build components
          </span>
        </label>
        <label
          className="cf-todo flex items-start gap-2.5 text-[15px]/[25px] font-normal cursor-pointer [font-feature-settings:normal]"
        >
          <input
            className="flex-none size-4 mx-0 mt-[4.5px] mb-0 rounded-(--radius-sm) bg-transparent appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] checked:shadow-none"
            data-part="option"
            type="checkbox"
          />
          <span
            className="[.cf-todo_input:checked+&]:text-(--ink-faint) [.cf-todo_input:checked+&]:[text-decoration:line-through] [.cf-todo_input:checked+&&]:[text-decoration-color:var(--ink-faint)]"
          >
            Choose animations
          </span>
        </label>
      </div>
    </div>
  );
}
