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
          className="cf-orow grid grid-cols-[auto_150px_minmax(0,1fr)_96px] items-center gap-3 h-12 shadow-[inset_0_-1px_0_var(--line)] cursor-pointer max-[480px]:py-2 max-[480px]:px-0 max-[480px]:grid-cols-[auto_minmax(0,1fr)_auto] max-[480px]:grid-rows-[auto_auto] max-[480px]:gap-y-0 max-[480px]:gap-x-3 max-[480px]:h-auto"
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
              className="text-[12px]/[16px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [transition:opacity_var(--dur-fast)] [font-feature-settings:normal] [.cf-orow:hover_&]:opacity-0 max-[480px]:[.cf-orow:hover_&&]:opacity-100"
            >
              10:42
            </time>
            <div
              className="absolute right-0 top-0 flex opacity-0 transform-[translateX(4px)] [transition:opacity_var(--dur-fast),transform_var(--dur-fast)] max-[480px]:hidden [.cf-orow:hover_.cf-orow-end>&]:opacity-100 [.cf-orow:hover_.cf-orow-end>&]:transform-none"
            >
              <button
                data-part="archive"
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
          className="cf-orow grid grid-cols-[auto_150px_minmax(0,1fr)_96px] items-center gap-3 h-12 shadow-[inset_0_-1px_0_var(--line)] cursor-pointer max-[480px]:py-2 max-[480px]:px-0 max-[480px]:grid-cols-[auto_minmax(0,1fr)_auto] max-[480px]:grid-rows-[auto_auto] max-[480px]:gap-y-0 max-[480px]:gap-x-3 max-[480px]:h-auto"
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
              className="text-[12px]/[16px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [transition:opacity_var(--dur-fast)] [font-feature-settings:normal] [.cf-orow:hover_&]:opacity-0 max-[480px]:[.cf-orow:hover_&&]:opacity-100"
            >
              09:15
            </time>
            <div
              className="absolute right-0 top-0 flex opacity-0 transform-[translateX(4px)] [transition:opacity_var(--dur-fast),transform_var(--dur-fast)] max-[480px]:hidden [.cf-orow:hover_.cf-orow-end>&]:opacity-100 [.cf-orow:hover_.cf-orow-end>&]:transform-none"
            >
              <button
                data-part="archive"
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
          className="cf-orow grid grid-cols-[auto_150px_minmax(0,1fr)_96px] items-center gap-3 h-12 shadow-[inset_0_-1px_0_var(--line)] cursor-pointer max-[480px]:py-2 max-[480px]:px-0 max-[480px]:grid-cols-[auto_minmax(0,1fr)_auto] max-[480px]:grid-rows-[auto_auto] max-[480px]:gap-y-0 max-[480px]:gap-x-3 max-[480px]:h-auto"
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
              className="text-[12px]/[16px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [transition:opacity_var(--dur-fast)] [font-feature-settings:normal] [.cf-orow:hover_&]:opacity-0 max-[480px]:[.cf-orow:hover_&&]:opacity-100"
            >
              Yesterday
            </time>
            <div
              className="absolute right-0 top-0 flex opacity-0 transform-[translateX(4px)] [transition:opacity_var(--dur-fast),transform_var(--dur-fast)] max-[480px]:hidden [.cf-orow:hover_.cf-orow-end>&]:opacity-100 [.cf-orow:hover_.cf-orow-end>&]:transform-none"
            >
              <button
                data-part="archive"
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
          className="cf-orow grid grid-cols-[auto_150px_minmax(0,1fr)_96px] items-center gap-3 h-12 shadow-[inset_0_-1px_0_var(--line)] cursor-pointer max-[480px]:py-2 max-[480px]:px-0 max-[480px]:grid-cols-[auto_minmax(0,1fr)_auto] max-[480px]:grid-rows-[auto_auto] max-[480px]:gap-y-0 max-[480px]:gap-x-3 max-[480px]:h-auto"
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
              className="text-[12px]/[16px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [transition:opacity_var(--dur-fast)] [font-feature-settings:normal] [.cf-orow:hover_&]:opacity-0 max-[480px]:[.cf-orow:hover_&&]:opacity-100"
            >
              Yesterday
            </time>
            <div
              className="absolute right-0 top-0 flex opacity-0 transform-[translateX(4px)] [transition:opacity_var(--dur-fast),transform_var(--dur-fast)] max-[480px]:hidden [.cf-orow:hover_.cf-orow-end>&]:opacity-100 [.cf-orow:hover_.cf-orow-end>&]:transform-none"
            >
              <button
                data-part="archive"
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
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
          className="mx-0 mt-4 mb-1 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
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
            className="inline-flex items-center gap-1.5 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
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
            className="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]"
          >
            10:20
          </span>
        </div>
        <div
          className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 h-11.5 shadow-[inset_0_-1px_0_var(--line)]"
        >
          <img
            className="block flex-none text-(--ink-muted) object-contain"
            src="https://okkernoot.dev/lib/media/brands-color/figma.svg"
            alt=""
            width="17"
            height="17"
          />
          <span
            className="text-[14px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            style={{ fontWeight: "400" }}
          >
            Images December
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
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
            className="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]"
          >
            09:02
          </span>
        </div>
        <div
          className="mx-0 mt-4 mb-1 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
        >
          Earlier this week
        </div>
        <div
          className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 h-11.5 shadow-[inset_0_-1px_0_var(--line)]"
        >
          <img
            className="block flex-none text-(--ink-muted) object-contain"
            src="https://okkernoot.dev/lib/media/brands-color/notion.svg"
            alt=""
            width="17"
            height="17"
          />
          <span
            className="text-[14px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            style={{ fontWeight: "400" }}
          >
            Plan Q1
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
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
            className="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]"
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
            className="inline-flex items-center gap-1.5 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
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
            className="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]"
          >
            Mon
          </span>
        </div>
        <div
          className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 h-11.5 shadow-[inset_0_-1px_0_var(--line)]"
        >
          <img
            className="block flex-none text-(--ink-muted) object-contain"
            src="https://okkernoot.dev/lib/media/brands-color/figma.svg"
            alt=""
            width="17"
            height="17"
          />
          <span
            className="text-[14px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
            style={{ fontWeight: "400" }}
          >
            Logo versions
          </span>
          <span
            className="inline-flex items-center gap-1.5 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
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
            className="text-[12px]/[16px] font-normal font-(family-name:--font-mono) text-(--ink-muted) [font-feature-settings:normal]"
          >
            Sun
          </span>
        </div>
      </div>
    </div>
  );
}
