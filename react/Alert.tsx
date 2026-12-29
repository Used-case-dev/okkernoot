// @ts-nocheck
"use client";
/* Alert from Okkernoot, https://okkernoot.dev/lib/#/c/Alert. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Alert() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    query("#al").addEventListener("click", function (e) {
      var x = e.target.closest("[data-x]");
      if (!x) return;
      var a = x.closest(".cf-alert");
      ContentFirst.smooth(function () {
        a.remove();
      }, ".cf-alert");
    });
  }), []);
  return (
    <div className="okk" data-okk="Alert" ref={root}>
      <div
        style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "8px", width: "100%", maxWidth: "640px", margin: "0 auto", boxSizing: "border-box" }}
        id="al"
      >
        <div
          className="cf-alert flex items-start gap-3 p-3 rounded-(--radius-lg) bg-(--surface-sunk) text-[14px]/[20px] font-normal text-(--ink) animate-[cf-in_360ms_var(--ease-out)_backwards] [font-feature-settings:normal] max-[480px]:flex-wrap"
          role="status"
        >
          <svg
            className="mt-0.5 text-(--ink-muted)"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 11v5M12 8h.01" />
          </svg>
          <div className="flex-1 min-w-0 max-[480px]:flex-[1_1_calc(100%_-_76px)]">
            <b className="font-medium text-(--ink-strong)">Your trial has 5 days left.</b>{" "}Pick a plan to keep your schedule.
          </div>
          <button
            data-part="pick-plan"
            className="inline-flex items-center gap-(--space-2) h-7 -mt-1 py-0 px-3 rounded-(--radius-pill) border-0 bg-(--surface-chip) font-medium whitespace-nowrap no-underline text-(--ink-strong) text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) max-[480px]:-mt-0.5 max-[480px]:mr-0 max-[480px]:mb-0.5 max-[480px]:ml-[calc(17px_+_12px)] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-do="toast:Opens the plans"
          >
            Pick a plan
          </button>
        </div>
        <div
          className="cf-alert flex items-start gap-3 p-3 rounded-(--radius-lg) bg-(--surface-sunk) text-[14px]/[20px] font-normal text-(--ink) animate-[cf-in_360ms_var(--ease-out)_backwards] [font-feature-settings:normal] max-[480px]:flex-wrap"
          role="status"
        >
          <svg
            className="mt-0.5 text-(--success)"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="8.5" />
            <path d="m8.5 12 2.5 2.5 4.5-5" />
          </svg>
          <div className="flex-1 min-w-0 max-[480px]:flex-[1_1_calc(100%_-_76px)]">
            <b className="font-medium text-(--ink-strong)">Domain connected.</b>{" "}lightroom.com now works with https.
          </div>
          <button
            data-part="close"
            className="cf-ib relative inline-grid items-center justify-items-center size-7 -mt-0.5 -mr-0.5 mb-0 ml-0 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] active:scale-97 hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
            type="button"
            data-tip="Close"
            data-tip-align="end"
            aria-label="Close"
            data-x=""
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
          className="cf-alert flex items-start gap-3 p-3 rounded-(--radius-lg) bg-(--surface-sunk) text-[14px]/[20px] font-normal text-(--ink) animate-[cf-in_360ms_var(--ease-out)_backwards] [font-feature-settings:normal] max-[480px]:flex-wrap"
          role="status"
        >
          <svg
            className="mt-0.5 text-(--chart-mark)"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 4 2.8 19.5h18.4z" />
            <path d="M12 10v4M12 17h.01" />
          </svg>
          <div className="flex-1 min-w-0 max-[480px]:flex-[1_1_calc(100%_-_76px)]">
            <b className="font-medium text-(--ink-strong)">Your storage is 90% full.</b>{" "}New uploads stop at 10 GB.
          </div>
          <button
            data-part="make-room"
            className="inline-flex items-center gap-(--space-2) h-7 -mt-1 py-0 px-3 rounded-(--radius-pill) border-0 bg-(--surface-chip) font-medium whitespace-nowrap no-underline text-(--ink-strong) text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) max-[480px]:-mt-0.5 max-[480px]:mr-0 max-[480px]:mb-0.5 max-[480px]:ml-[calc(17px_+_12px)] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-do="toast:Opens your files"
          >
            Make room
          </button>
        </div>
        <div
          className="cf-alert flex items-start gap-3 p-3 rounded-(--radius-lg) bg-(--surface-sunk) text-[14px]/[20px] font-normal text-(--ink) animate-[cf-in_360ms_var(--ease-out)_backwards] [font-feature-settings:normal] max-[480px]:flex-wrap"
          role="alert"
        >
          <svg
            className="mt-0.5 text-(--danger)"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="8.5" />
            <path d="m9 9 6 6M15 9l-6 6" />
          </svg>
          <div className="flex-1 min-w-0 max-[480px]:flex-[1_1_calc(100%_-_76px)]">
            <b className="font-medium text-(--ink-strong)">Payment failed.</b>{" "}Your card has expired. We try again in 3 days.
          </div>
          <button
            data-part="change-card"
            className="inline-flex items-center gap-(--space-2) h-7 -mt-1 py-0 px-3 rounded-(--radius-pill) border-0 bg-(--surface-chip) font-medium whitespace-nowrap no-underline text-(--ink-strong) text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) max-[480px]:-mt-0.5 max-[480px]:mr-0 max-[480px]:mb-0.5 max-[480px]:ml-[calc(17px_+_12px)] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-do="toast:Opens your payment details"
          >
            Change card
          </button>
        </div>
      </div>
    </div>
  );
}
