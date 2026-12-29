// @ts-nocheck
"use client";
/* RadioGroup from Okkernoot, https://okkernoot.dev/lib/#/c/RadioGroup. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function RadioGroup() {
  return (
    <div className="okk" data-okk="RadioGroup">
      <fieldset
        className="w-[min(420px,100%)] my-0 mx-auto p-8 border-0 text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
      >
        <legend className="mb-2 p-0 font-medium text-[20px] tracking-[-.02em]">When should it arrive?</legend>
        <label
          className="relative grid grid-cols-[22px_1fr_auto] items-center gap-y-0 gap-x-3 my-0 -mx-3 p-3 rounded-[16px] cursor-pointer transition-[background-color] duration-150 ease-[ease] hover:bg-(--surface-hover) [&:has(:disabled)]:text-(--ink-faint) [&:has(:disabled)]:cursor-default [&:has(:disabled)]:bg-transparent [&:has(:disabled)]:bg-none"
        >
          <input
            className="grid items-center justify-items-center size-5.5 m-0 rounded-full appearance-none shadow-[inset_0_0_0_1px_var(--ink-faint)] cursor-pointer transition-[box-shadow] duration-250 ease-[cubic-bezier(.32,.72,0,1)] checked:shadow-[inset_0_0_0_7px_var(--action)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] disabled:opacity-40"
            data-part="when"
            type="radio"
            name="rg"
            value="tomorrow"
          />Tomorrow, before noon<b className="font-normal tabular-nums">$9</b><small className="col-2 text-[14px]/[20px] text-(--ink-muted)">Order before eleven tonight</small>
        </label>
        <label
          className="relative grid grid-cols-[22px_1fr_auto] items-center gap-y-0 gap-x-3 my-0 -mx-3 p-3 rounded-[16px] cursor-pointer transition-[background-color] duration-150 ease-[ease] hover:bg-(--surface-hover) [&:has(:disabled)]:text-(--ink-faint) [&:has(:disabled)]:cursor-default [&:has(:disabled)]:bg-transparent [&:has(:disabled)]:bg-none"
        >
          <input
            className="grid items-center justify-items-center size-5.5 m-0 rounded-full appearance-none shadow-[inset_0_0_0_1px_var(--ink-faint)] cursor-pointer transition-[box-shadow] duration-250 ease-[cubic-bezier(.32,.72,0,1)] checked:shadow-[inset_0_0_0_7px_var(--action)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] disabled:opacity-40"
            data-part="when"
            type="radio"
            name="rg"
            value="week"
            defaultChecked
          />This week<b className="font-normal tabular-nums">Free</b><small className="col-2 text-[14px]/[20px] text-(--ink-muted)">We send you the hour in the morning</small>
        </label>
        <label
          className="relative grid grid-cols-[22px_1fr_auto] items-center gap-y-0 gap-x-3 my-0 -mx-3 p-3 rounded-[16px] cursor-pointer transition-[background-color] duration-150 ease-[ease] hover:bg-(--surface-hover) [&:has(:disabled)]:text-(--ink-faint) [&:has(:disabled)]:cursor-default [&:has(:disabled)]:bg-transparent [&:has(:disabled)]:bg-none"
        >
          <input
            className="grid items-center justify-items-center size-5.5 m-0 rounded-full appearance-none shadow-[inset_0_0_0_1px_var(--ink-faint)] cursor-pointer transition-[box-shadow] duration-250 ease-[cubic-bezier(.32,.72,0,1)] checked:shadow-[inset_0_0_0_7px_var(--action)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] disabled:opacity-40"
            data-part="when"
            type="radio"
            name="rg"
            value="pick"
          />I’ll pick it up<b className="font-normal tabular-nums">Free</b><small className="col-2 text-[14px]/[20px] text-(--ink-muted)">Canal Street 4, open until six</small>
        </label>
        <label
          className="relative grid grid-cols-[22px_1fr_auto] items-center gap-y-0 gap-x-3 my-0 -mx-3 p-3 rounded-[16px] cursor-pointer transition-[background-color] duration-150 ease-[ease] hover:bg-(--surface-hover) [&:has(:disabled)]:text-(--ink-faint) [&:has(:disabled)]:cursor-default [&:has(:disabled)]:bg-transparent [&:has(:disabled)]:bg-none"
        >
          <input
            className="grid items-center justify-items-center size-5.5 m-0 rounded-full appearance-none shadow-[inset_0_0_0_1px_var(--ink-faint)] cursor-pointer transition-[box-shadow] duration-250 ease-[cubic-bezier(.32,.72,0,1)] checked:shadow-[inset_0_0_0_7px_var(--action)] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] disabled:opacity-40"
            data-part="when"
            type="radio"
            name="rg"
            value="today"
            disabled
          />Today<b className="font-normal tabular-nums">Full</b>
        </label>
      </fieldset>
    </div>
  );
}
