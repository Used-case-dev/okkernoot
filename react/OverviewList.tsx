// @ts-nocheck
"use client";
/* OverviewList from Okkernoot, https://okkernoot.dev/lib/#/c/OverviewList. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./OverviewList.css";

export function OverviewList() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-orow input").forEach(function (c) {
      c.addEventListener("click", function (e) {
        e.stopPropagation();
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="OverviewList" ref={root}>
      <div
        style={{ padding: "20px 28px", width: "100%", maxWidth: "680px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          data-part="row"
          className="cf-orow grid grid-cols-[auto_150px_minmax(0,1fr)_96px] items-center gap-3.5 h-12 shadow-[inset_0_-1px_0_var(--line)] cursor-pointer max-[480px]:py-[11px] max-[480px]:px-0 max-[480px]:grid-cols-[auto_minmax(0,1fr)_auto] max-[480px]:grid-rows-[auto_auto] max-[480px]:gap-y-0 max-[480px]:gap-x-3 max-[480px]:h-auto"
        >
          <input
            className="size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer max-[480px]:row-[1_/_3] max-[480px]:[align-self:start] max-[480px]:mt-0.5"
            data-part="option"
            type="checkbox"
          />
          <span
            className="overflow-hidden text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) whitespace-nowrap text-ellipsis [font-feature-settings:normal] first-of-type:font-medium first-of-type:text-(--ink-strong)"
          >
            Sanne de Vries
          </span>
          <span
            className="overflow-hidden text-[14px]/[20px] whitespace-nowrap text-ellipsis font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal] max-[480px]:col-[2_/_4] max-[480px]:row-2 max-[480px]:text-(--ink-muted)"
          >
            Images for the winter deal{" "}<span className="text-(--ink-faint)">· the 4:5 version is in there too</span>
          </span>
          <div className="cf-orow-end relative flex justify-self-end items-center h-8 max-[480px]:h-5">
            <time
              className="text-[12.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [transition:opacity_var(--dur-fast)] [font-feature-settings:normal] [.cf-orow:hover_&]:opacity-0 max-[480px]:[.cf-orow:hover_&&]:opacity-100"
            >
              10:42
            </time>
            <div
              className="absolute right-0 top-0 flex opacity-0 transform-[translateX(4px)] [transition:opacity_var(--dur-fast),transform_var(--dur-fast)] max-[480px]:hidden [.cf-orow:hover_.cf-orow-end>&]:opacity-100 [.cf-orow:hover_.cf-orow-end>&]:transform-none"
            >
              <button
                data-part="archive"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Archive"
                aria-label="Archive"
                data-do="remove:.cf-orow:Archived"
              >
                <svg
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
                  <rect x="3" y="4" width="18" height="4" rx="1" />
                  <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" />
                </svg>
              </button>
              <button
                data-part="later"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Later"
                aria-label="Later"
                data-do="remove:.cf-orow:Comes back tomorrow"
              >
                <svg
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
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l3 2" />
                </svg>
              </button>
              <button
                data-part="delete"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Delete"
                aria-label="Delete"
                data-do="remove:.cf-orow:Deleted"
              >
                <svg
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div
          data-part="row"
          className="cf-orow grid grid-cols-[auto_150px_minmax(0,1fr)_96px] items-center gap-3.5 h-12 shadow-[inset_0_-1px_0_var(--line)] cursor-pointer max-[480px]:py-[11px] max-[480px]:px-0 max-[480px]:grid-cols-[auto_minmax(0,1fr)_auto] max-[480px]:grid-rows-[auto_auto] max-[480px]:gap-y-0 max-[480px]:gap-x-3 max-[480px]:h-auto"
        >
          <input
            className="size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer max-[480px]:row-[1_/_3] max-[480px]:[align-self:start] max-[480px]:mt-0.5"
            data-part="option"
            type="checkbox"
          />
          <span
            className="overflow-hidden text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) whitespace-nowrap text-ellipsis [font-feature-settings:normal] first-of-type:font-medium first-of-type:text-(--ink-strong)"
          >
            Joris Bakker
          </span>
          <span
            className="overflow-hidden text-[14px]/[20px] whitespace-nowrap text-ellipsis font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal] max-[480px]:col-[2_/_4] max-[480px]:row-2 max-[480px]:text-(--ink-muted)"
          >
            Plan for next week{" "}<span className="text-(--ink-faint)">· can we call on Tuesday</span>
          </span>
          <div className="cf-orow-end relative flex justify-self-end items-center h-8 max-[480px]:h-5">
            <time
              className="text-[12.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [transition:opacity_var(--dur-fast)] [font-feature-settings:normal] [.cf-orow:hover_&]:opacity-0 max-[480px]:[.cf-orow:hover_&&]:opacity-100"
            >
              09:15
            </time>
            <div
              className="absolute right-0 top-0 flex opacity-0 transform-[translateX(4px)] [transition:opacity_var(--dur-fast),transform_var(--dur-fast)] max-[480px]:hidden [.cf-orow:hover_.cf-orow-end>&]:opacity-100 [.cf-orow:hover_.cf-orow-end>&]:transform-none"
            >
              <button
                data-part="archive"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Archive"
                aria-label="Archive"
                data-do="remove:.cf-orow:Archived"
              >
                <svg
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
                  <rect x="3" y="4" width="18" height="4" rx="1" />
                  <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" />
                </svg>
              </button>
              <button
                data-part="later"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Later"
                aria-label="Later"
                data-do="remove:.cf-orow:Comes back tomorrow"
              >
                <svg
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
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l3 2" />
                </svg>
              </button>
              <button
                data-part="delete"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Delete"
                aria-label="Delete"
                data-do="remove:.cf-orow:Deleted"
              >
                <svg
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div
          data-part="row"
          className="cf-orow grid grid-cols-[auto_150px_minmax(0,1fr)_96px] items-center gap-3.5 h-12 shadow-[inset_0_-1px_0_var(--line)] cursor-pointer max-[480px]:py-[11px] max-[480px]:px-0 max-[480px]:grid-cols-[auto_minmax(0,1fr)_auto] max-[480px]:grid-rows-[auto_auto] max-[480px]:gap-y-0 max-[480px]:gap-x-3 max-[480px]:h-auto"
        >
          <input
            className="size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer max-[480px]:row-[1_/_3] max-[480px]:[align-self:start] max-[480px]:mt-0.5"
            data-part="option"
            type="checkbox"
          />
          <span
            className="overflow-hidden text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) whitespace-nowrap text-ellipsis [font-feature-settings:normal]"
          >
            Lina Haddad
          </span>
          <span
            className="overflow-hidden text-[14px]/[20px] whitespace-nowrap text-ellipsis font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal] max-[480px]:col-[2_/_4] max-[480px]:row-2 max-[480px]:text-(--ink-muted)"
          >
            Invoice November{" "}<span className="text-(--ink-faint)">· you will find it attached</span>
          </span>
          <div className="cf-orow-end relative flex justify-self-end items-center h-8 max-[480px]:h-5">
            <time
              className="text-[12.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [transition:opacity_var(--dur-fast)] [font-feature-settings:normal] [.cf-orow:hover_&]:opacity-0 max-[480px]:[.cf-orow:hover_&&]:opacity-100"
            >
              Yesterday
            </time>
            <div
              className="absolute right-0 top-0 flex opacity-0 transform-[translateX(4px)] [transition:opacity_var(--dur-fast),transform_var(--dur-fast)] max-[480px]:hidden [.cf-orow:hover_.cf-orow-end>&]:opacity-100 [.cf-orow:hover_.cf-orow-end>&]:transform-none"
            >
              <button
                data-part="archive"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Archive"
                aria-label="Archive"
                data-do="remove:.cf-orow:Archived"
              >
                <svg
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
                  <rect x="3" y="4" width="18" height="4" rx="1" />
                  <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" />
                </svg>
              </button>
              <button
                data-part="later"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Later"
                aria-label="Later"
                data-do="remove:.cf-orow:Comes back tomorrow"
              >
                <svg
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
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l3 2" />
                </svg>
              </button>
              <button
                data-part="delete"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Delete"
                aria-label="Delete"
                data-do="remove:.cf-orow:Deleted"
              >
                <svg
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div
          data-part="row"
          className="cf-orow grid grid-cols-[auto_150px_minmax(0,1fr)_96px] items-center gap-3.5 h-12 shadow-[inset_0_-1px_0_var(--line)] cursor-pointer max-[480px]:py-[11px] max-[480px]:px-0 max-[480px]:grid-cols-[auto_minmax(0,1fr)_auto] max-[480px]:grid-rows-[auto_auto] max-[480px]:gap-y-0 max-[480px]:gap-x-3 max-[480px]:h-auto"
        >
          <input
            className="size-4 m-0 rounded-(--radius-sm) appearance-none shadow-[inset_0_0_0_1px_var(--ink-strong)] cursor-pointer max-[480px]:row-[1_/_3] max-[480px]:[align-self:start] max-[480px]:mt-0.5"
            data-part="option"
            type="checkbox"
          />
          <span
            className="overflow-hidden text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) whitespace-nowrap text-ellipsis [font-feature-settings:normal]"
          >
            Mila Jansen
          </span>
          <span
            className="overflow-hidden text-[14px]/[20px] whitespace-nowrap text-ellipsis font-normal font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal] max-[480px]:col-[2_/_4] max-[480px]:row-2 max-[480px]:text-(--ink-muted)"
          >
            New texts{" "}<span className="text-(--ink-faint)">· three versions of the headline</span>
          </span>
          <div className="cf-orow-end relative flex justify-self-end items-center h-8 max-[480px]:h-5">
            <time
              className="text-[12.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [transition:opacity_var(--dur-fast)] [font-feature-settings:normal] [.cf-orow:hover_&]:opacity-0 max-[480px]:[.cf-orow:hover_&&]:opacity-100"
            >
              Yesterday
            </time>
            <div
              className="absolute right-0 top-0 flex opacity-0 transform-[translateX(4px)] [transition:opacity_var(--dur-fast),transform_var(--dur-fast)] max-[480px]:hidden [.cf-orow:hover_.cf-orow-end>&]:opacity-100 [.cf-orow:hover_.cf-orow-end>&]:transform-none"
            >
              <button
                data-part="archive"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Archive"
                aria-label="Archive"
                data-do="remove:.cf-orow:Archived"
              >
                <svg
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
                  <rect x="3" y="4" width="18" height="4" rx="1" />
                  <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" />
                </svg>
              </button>
              <button
                data-part="later"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Later"
                aria-label="Later"
                data-do="remove:.cf-orow:Comes back tomorrow"
              >
                <svg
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
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l3 2" />
                </svg>
              </button>
              <button
                data-part="delete"
                className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
                data-tip="Delete"
                aria-label="Delete"
                data-do="remove:.cf-orow:Deleted"
              >
                <svg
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="h-px my-8 mx-0 [background:var(--line)]" style={{ margin: "24px 0 0" }} />
        <div
          className="mx-0 mt-4.5 mb-1 text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
        >
          Today
        </div>
        <div
          className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 h-11.5 shadow-[inset_0_-1px_0_var(--line)]"
        >
          <svg
            className="text-(--ink-muted)"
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
            <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
          </svg>
          <span
            className="text-[14px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            style={{ fontWeight: "400" }}
          >
            Brief winter deal
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          >
            <span
              className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip)"
              style={{ width: "18px", height: "18px" }}
            >
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
                alt=""
              />
            </span>Sanne
          </span>
          <span
            className="text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]"
          >
            10:20
          </span>
        </div>
        <div
          className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 h-11.5 shadow-[inset_0_-1px_0_var(--line)]"
        >
          <svg
            className="block text-(--ink-muted)"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"
            />
          </svg>
          <span
            className="text-[14px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            style={{ fontWeight: "400" }}
          >
            Images December
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          >
            <span
              className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip)"
              style={{ width: "18px", height: "18px" }}
            >
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt=""
              />
            </span>Mila
          </span>
          <span
            className="text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]"
          >
            09:02
          </span>
        </div>
        <div
          className="mx-0 mt-4.5 mb-1 text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
        >
          Earlier this week
        </div>
        <div
          className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 h-11.5 shadow-[inset_0_-1px_0_var(--line)]"
        >
          <svg
            className="block text-(--ink-muted)"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"
            />
          </svg>
          <span
            className="text-[14px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            style={{ fontWeight: "400" }}
          >
            Plan Q1
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          >
            <span
              className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip)"
              style={{ width: "18px", height: "18px" }}
            >
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-joris.jpg"
                alt=""
              />
            </span>Joris
          </span>
          <span
            className="text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]"
          >
            Mon
          </span>
        </div>
        <div
          className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 h-11.5 shadow-[inset_0_-1px_0_var(--line)]"
        >
          <svg
            className="text-(--ink-muted)"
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
            <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
          </svg>
          <span
            className="text-[14px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            style={{ fontWeight: "400" }}
          >
            Offer Studio North
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          >
            <span
              className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip)"
              style={{ width: "18px", height: "18px" }}
            >
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
                alt=""
              />
            </span>Nora
          </span>
          <span
            className="text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]"
          >
            Mon
          </span>
        </div>
        <div
          className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 h-11.5 shadow-[inset_0_-1px_0_var(--line)]"
        >
          <svg
            className="block text-(--ink-muted)"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"
            />
          </svg>
          <span
            className="text-[14px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            style={{ fontWeight: "400" }}
          >
            Logo versions
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          >
            <span
              className="relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip)"
              style={{ width: "18px", height: "18px" }}
            >
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt=""
              />
            </span>Mila
          </span>
          <span
            className="text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]"
          >
            Sun
          </span>
        </div>
      </div>
    </div>
  );
}
