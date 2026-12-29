// @ts-nocheck
"use client";
/* OnboardingChecklist from Okkernoot, https://okkernoot.dev/lib/#/c/OnboardingChecklist. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function OnboardingChecklist() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#ob"),
      its = w.querySelectorAll(".cf-checklist-item"),
      ring = w.querySelectorAll("circle")[1],
      s = w.querySelector(".cf-checklist-head small");
    function draw() {
      var n = w.querySelectorAll(".cf-checklist-item.is-done").length;
      ring.style.strokeDashoffset = 94.2 * (1 - n / its.length);
      s.textContent = n === its.length ? "Done. You can close this list." : n + " of " + its.length + " done";
    }
    w.addEventListener("click", function (e) {
      var it = e.target.closest(".cf-checklist-item");
      if (it && e.target.closest(".dot,.cf-btn")) {
        it.classList.toggle("is-done", e.target.closest(".cf-btn") ? true : !it.classList.contains("is-done"));
        draw();
      }
      if (e.target.closest(".cf-checklist-head .cf-ib")) ContentFirst.remove(w, "Checklist hidden");
    });
    requestAnimationFrame(draw);
  }), []);
  return (
    <div className="okk" data-okk="OnboardingChecklist" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "436px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="w-[min(380px,100%)] p-4 rounded-(--radius-xl) bg-(--surface-sunk)" id="ob">
          <div className="cf-checklist-head flex items-center gap-3 mb-3">
            <svg
              className="flex-none size-8.5 [&_circle]:fill-none [&_circle]:stroke-1 [&_circle+circle]:stroke-(--ink-strong) [&_circle+circle]:[stroke-linecap:round] [&_circle+circle]:transform-[rotate(-90deg)] [&_circle+circle]:origin-[center] [&_circle+circle]:transition-[stroke-dashoffset] [&_circle+circle]:duration-600 [&_circle+circle]:ease-(--ease-out)"
              viewBox="0 0 36 36"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="15" stroke="var(--surface-hover)" />
              <circle cx="18" cy="18" r="15" strokeDasharray="94.2" strokeDashoffset="94.2" />
            </svg>
            <div className="flex-1">
              <b
                className="block text-[16px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Get started
              </b>
              <small
                className="text-[12px]/[16px] font-normal text-(--ink-muted) tabular-nums [font-feature-settings:normal]"
              />
            </div>
            <button
              data-part="hide"
              className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
              type="button"
              data-tip="Hide"
              data-tip-align="end"
              aria-label="Hide"
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div
            className="cf-checklist-item is-done flex items-center gap-3 min-h-12 my-0 -mx-2 py-1.5 px-2 rounded-(--radius-md) [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
          >
            <button
              data-part="ready"
              className="dot flex-none grid items-center justify-items-center size-5 p-0 rounded-full border-0 bg-transparent bg-none text-(--on-action) shadow-[inset_0_0_0_1px_var(--ink-faint)] [transition:background-color_var(--dur-base),box-shadow_var(--dur-base),scale_.3s_var(--spring)] cursor-pointer active:scale-97 [.cf-checklist-item.is-done_&]:bg-(--action) [.cf-checklist-item.is-done_&]:shadow-none"
              type="button"
              aria-label="Ready"
            >
              <svg
                className="opacity-0 transform-[scale(.5)] [transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] [.cf-checklist-item.is-done_&]:opacity-100 [.cf-checklist-item.is-done_&]:transform-none"
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5 9-10" />
              </svg>
            </button>
            <span
              className="flex-1 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal] [.cf-checklist-item.is-done>&]:text-(--ink-faint) [.cf-checklist-item.is-done>&]:[text-decoration:line-through] [.cf-checklist-item.is-done>&&]:[text-decoration-color:var(--ink-faint)]"
            >
              Make an account
            </span>
          </div>
          <div
            className="cf-checklist-item is-done flex items-center gap-3 min-h-12 my-0 -mx-2 py-1.5 px-2 rounded-(--radius-md) [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
          >
            <button
              data-part="ready"
              className="dot flex-none grid items-center justify-items-center size-5 p-0 rounded-full border-0 bg-transparent bg-none text-(--on-action) shadow-[inset_0_0_0_1px_var(--ink-faint)] [transition:background-color_var(--dur-base),box-shadow_var(--dur-base),scale_.3s_var(--spring)] cursor-pointer active:scale-97 [.cf-checklist-item.is-done_&]:bg-(--action) [.cf-checklist-item.is-done_&]:shadow-none"
              type="button"
              aria-label="Ready"
            >
              <svg
                className="opacity-0 transform-[scale(.5)] [transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] [.cf-checklist-item.is-done_&]:opacity-100 [.cf-checklist-item.is-done_&]:transform-none"
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5 9-10" />
              </svg>
            </button>
            <span
              className="flex-1 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal] [.cf-checklist-item.is-done>&]:text-(--ink-faint) [.cf-checklist-item.is-done>&]:[text-decoration:line-through] [.cf-checklist-item.is-done>&&]:[text-decoration-color:var(--ink-faint)]"
            >
              Add your first class
            </span>
            <button
              data-part="add"
              className="cf-btn inline-flex items-center gap-(--space-2) h-7 py-0 px-3 rounded-(--radius-pill) border-0 bg-transparent font-medium text-(--ink) whitespace-nowrap no-underline text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [.cf-checklist-item.is-done_&]:hidden"
              type="button"
            >
              Add
            </button>
          </div>
          <div
            className="cf-checklist-item flex items-center gap-3 min-h-12 my-0 -mx-2 py-1.5 px-2 rounded-(--radius-md) [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
          >
            <button
              data-part="ready"
              className="dot flex-none grid items-center justify-items-center size-5 p-0 rounded-full border-0 bg-transparent bg-none text-(--on-action) shadow-[inset_0_0_0_1px_var(--ink-faint)] [transition:background-color_var(--dur-base),box-shadow_var(--dur-base),scale_.3s_var(--spring)] cursor-pointer active:scale-97 [.cf-checklist-item.is-done_&]:bg-(--action) [.cf-checklist-item.is-done_&]:shadow-none"
              type="button"
              aria-label="Ready"
            >
              <svg
                className="opacity-0 transform-[scale(.5)] [transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] [.cf-checklist-item.is-done_&]:opacity-100 [.cf-checklist-item.is-done_&]:transform-none"
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5 9-10" />
              </svg>
            </button>
            <span
              className="flex-1 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal] [.cf-checklist-item.is-done>&]:text-(--ink-faint) [.cf-checklist-item.is-done>&]:[text-decoration:line-through] [.cf-checklist-item.is-done>&&]:[text-decoration-color:var(--ink-faint)]"
            >
              Fill in the schedule
            </span>
            <button
              data-part="fill"
              className="cf-btn inline-flex items-center gap-(--space-2) h-7 py-0 px-3 rounded-(--radius-pill) border-0 bg-transparent font-medium text-(--ink) whitespace-nowrap no-underline text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [.cf-checklist-item.is-done_&]:hidden"
              type="button"
            >
              Fill in
            </button>
          </div>
          <div
            className="cf-checklist-item flex items-center gap-3 min-h-12 my-0 -mx-2 py-1.5 px-2 rounded-(--radius-md) [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
          >
            <button
              data-part="ready"
              className="dot flex-none grid items-center justify-items-center size-5 p-0 rounded-full border-0 bg-transparent bg-none text-(--on-action) shadow-[inset_0_0_0_1px_var(--ink-faint)] [transition:background-color_var(--dur-base),box-shadow_var(--dur-base),scale_.3s_var(--spring)] cursor-pointer active:scale-97 [.cf-checklist-item.is-done_&]:bg-(--action) [.cf-checklist-item.is-done_&]:shadow-none"
              type="button"
              aria-label="Ready"
            >
              <svg
                className="opacity-0 transform-[scale(.5)] [transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] [.cf-checklist-item.is-done_&]:opacity-100 [.cf-checklist-item.is-done_&]:transform-none"
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5 9-10" />
              </svg>
            </button>
            <span
              className="flex-1 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal] [.cf-checklist-item.is-done>&]:text-(--ink-faint) [.cf-checklist-item.is-done>&]:[text-decoration:line-through] [.cf-checklist-item.is-done>&&]:[text-decoration-color:var(--ink-faint)]"
            >
              Turn on payments
            </span>
            <button
              data-part="turn"
              className="cf-btn inline-flex items-center gap-(--space-2) h-7 py-0 px-3 rounded-(--radius-pill) border-0 bg-transparent font-medium text-(--ink) whitespace-nowrap no-underline text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [.cf-checklist-item.is-done_&]:hidden"
              type="button"
            >
              Turn on
            </button>
          </div>
          <div
            className="cf-checklist-item flex items-center gap-3 min-h-12 my-0 -mx-2 py-1.5 px-2 rounded-(--radius-md) [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
          >
            <button
              data-part="ready"
              className="dot flex-none grid items-center justify-items-center size-5 p-0 rounded-full border-0 bg-transparent bg-none text-(--on-action) shadow-[inset_0_0_0_1px_var(--ink-faint)] [transition:background-color_var(--dur-base),box-shadow_var(--dur-base),scale_.3s_var(--spring)] cursor-pointer active:scale-97 [.cf-checklist-item.is-done_&]:bg-(--action) [.cf-checklist-item.is-done_&]:shadow-none"
              type="button"
              aria-label="Ready"
            >
              <svg
                className="opacity-0 transform-[scale(.5)] [transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] [.cf-checklist-item.is-done_&]:opacity-100 [.cf-checklist-item.is-done_&]:transform-none"
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 5 5 9-10" />
              </svg>
            </button>
            <span
              className="flex-1 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal] [.cf-checklist-item.is-done>&]:text-(--ink-faint) [.cf-checklist-item.is-done>&]:[text-decoration:line-through] [.cf-checklist-item.is-done>&&]:[text-decoration-color:var(--ink-faint)]"
            >
              Invite a colleague
            </span>
            <button
              data-part="invite"
              className="cf-btn inline-flex items-center gap-(--space-2) h-7 py-0 px-3 rounded-(--radius-pill) border-0 bg-transparent font-medium text-(--ink) whitespace-nowrap no-underline text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [.cf-checklist-item.is-done_&]:hidden"
              type="button"
            >
              Invite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
