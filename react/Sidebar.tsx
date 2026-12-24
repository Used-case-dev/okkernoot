// @ts-nocheck
"use client";
/* Sidebar from Okkernoot, https://okkernoot.dev/lib/#/c/Sidebar. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./Sidebar.css";

export function Sidebar() {
  return (
    <div className="okk" data-okk="Sidebar">
      <aside
        className="cf-sidebar flex flex-col gap-0.5 w-(--sidebar-width) h-full py-3.5 px-2.5 overflow-y-auto overflow-x-hidden bg-transparent whitespace-nowrap [overscroll-behavior:contain] transition-[width] duration-280 ease-(--ease-out) [@media(orientation:landscape)_and_(max-height:520px)]:py-2.5 [@media(orientation:landscape)_and_(max-height:520px)]:px-1.5 [@media(orientation:landscape)_and_(max-height:520px)]:w-16 motion-reduce:transition-none [&.is-folded]:min-w-15 [&.is-folded]:w-15!"
        style={{ width: "100%", maxWidth: "230px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="cf-sidebar-top relative flex items-center gap-2.5 px-2 pt-1 pb-3.5 text-[15px]/[20px] text-(--ink-strong) font-medium tracking-[-.01em] [font-feature-settings:normal] [transition:color_.2s_ease,background-color_var(--dur-fast)_ease] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&]:text-transparent [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
        >
          <svg
            className="block flex-none object-contain [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-sidebar.is-folded_&]:text-(--ink)"
            viewBox="0 0 100 100"
            width="20"
            height="20"
            aria-hidden="true"
          >
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(0 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(30 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(60 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(90 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(120 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(150 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(180 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(210 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(240 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(270 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(300 50 50)"
            />
            <line
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(330 50 50)"
            />
          </svg>Time<button
            data-part="collapse-sidebar"
            className="cf-ib relative inline-grid items-center justify-items-center size-8 ml-auto rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-sidebar.is-folded_&]:text-(--ink) [.cf-sidebar.is-folded_&]:absolute [.cf-sidebar.is-folded_&]:right-2 [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
            data-tip="Collapse sidebar"
            data-tip-side="bottom"
            aria-label="Collapse sidebar"
            data-do="fold:.cf-sidebar"
          >
            <svg
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-sidebar.is-folded_&]:text-(--ink)"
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
              <rect
                className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
                x="4"
                y="5"
                width="16"
                height="14"
                rx="2.5"
              />
              <path
                className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
                d="M10 5v14"
              />
            </svg>
          </button>
        </div>
        <label
          className="cf-search relative block cursor-pointer [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
          style={{ margin: "0 2px 10px" }}
        >
          <svg
            className="absolute left-2.5 top-1/2 z-1 text-(--ink-muted) transform-[translateY(-50%)] pointer-events-none [transition:transform_var(--dur-base)_var(--ease-out),color_var(--dur-fast)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown):hover_&]:text-(--ink-strong)"
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              cx="11"
              cy="11"
              r="6.5"
            />
            <path
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              d="m20 20-4-4"
            />
          </svg>
          <input
            data-part="search"
            className="cf-input w-full h-(--control-height) py-0 pr-(--space-3) pl-8.5 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [font-feature-settings:normal] [clip-path:inset(0_0_0_0_round_var(--radius-md))] [transition:clip-path_var(--dur-base)_var(--ease-out),background-color_var(--dur-base),box-shadow_var(--dur-base)] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] placeholder:[transition:opacity_var(--dur-fast)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:bg-transparent [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:cursor-pointer [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:placeholder:text-(--ink-muted)"
            aria-label="Search"
            placeholder="Search"
            style={{ height: "32px", fontSize: "13.5px" }}
          />
        </label>
        <a
          data-part="dashboard"
          className="cf-nav relative flex items-center gap-2.5 w-full h-(--row-height) py-0 px-2.5 rounded-(--radius-pill) text-[13.5px]/[20px] font-normal text-(--ink-muted) no-underline cursor-pointer [font-feature-settings:normal] [transition:color_.2s_ease,background-color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink) aria-[current=page]:text-(--ink-strong) aria-[current=page]:bg-(--surface-hover) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&]:text-transparent [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
          aria-current="page"
        >
          <svg
            className="text-current opacity-85 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-sidebar.is-folded_&]:text-(--ink)"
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
            <path
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"
            />
          </svg>Dashboard
        </a>
        <a
          data-part="inbox"
          className="cf-nav relative flex items-center gap-2.5 w-full h-(--row-height) py-0 px-2.5 rounded-(--radius-pill) text-[13.5px]/[20px] font-normal text-(--ink-muted) no-underline cursor-pointer [font-feature-settings:normal] [transition:color_.2s_ease,background-color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink) aria-[current=page]:text-(--ink-strong) aria-[current=page]:bg-(--surface-hover) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&]:text-transparent [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
        >
          <svg
            className="text-current opacity-85 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-sidebar.is-folded_&]:text-(--ink)"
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
            <path
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              d="M4 13h4l1.5 2.5h5L16 13h4M5.5 6h13L20 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5z"
            />
          </svg>Inbox<span
            className="cf-nav-n ml-0.5 text-[12px]/[16px] font-normal tabular-nums text-(--ink-faint) [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
          >
            4
          </span>
        </a>
        <a
          data-part="tasks"
          className="cf-nav relative flex items-center gap-2.5 w-full h-(--row-height) py-0 px-2.5 rounded-(--radius-pill) text-[13.5px]/[20px] font-normal text-(--ink-muted) no-underline cursor-pointer [font-feature-settings:normal] [transition:color_.2s_ease,background-color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink) aria-[current=page]:text-(--ink-strong) aria-[current=page]:bg-(--surface-hover) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&]:text-transparent [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
        >
          <svg
            className="text-current opacity-85 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-sidebar.is-folded_&]:text-(--ink)"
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
            <path
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              d="m4 7 2 2 3-3M4 15l2 2 3-3M12 8h8M12 16h8"
            />
          </svg>Tasks<span
            className="cf-nav-n ml-0.5 text-[12px]/[16px] font-normal tabular-nums text-(--ink-faint) [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
          >
            12
          </span>
        </a>
        <a
          data-part="analytics"
          className="cf-nav relative flex items-center gap-2.5 w-full h-(--row-height) py-0 px-2.5 rounded-(--radius-pill) text-[13.5px]/[20px] font-normal text-(--ink-muted) no-underline cursor-pointer [font-feature-settings:normal] [transition:color_.2s_ease,background-color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink) aria-[current=page]:text-(--ink-strong) aria-[current=page]:bg-(--surface-hover) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&]:text-transparent [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
        >
          <svg
            className="text-current opacity-85 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-sidebar.is-folded_&]:text-(--ink)"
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
            <path
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              d="M5 20v-8M10 20V5M15 20v-6M20 20V9"
            />
          </svg>Analytics
        </a>
        <a
          data-part="documents"
          className="cf-nav relative flex items-center gap-2.5 w-full h-(--row-height) py-0 px-2.5 rounded-(--radius-pill) text-[13.5px]/[20px] font-normal text-(--ink-muted) no-underline cursor-pointer [font-feature-settings:normal] [transition:color_.2s_ease,background-color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink) aria-[current=page]:text-(--ink-strong) aria-[current=page]:bg-(--surface-hover) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&]:text-transparent [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
        >
          <svg
            className="text-current opacity-85 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-sidebar.is-folded_&]:text-(--ink)"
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
            <path
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"
            />
          </svg>Documents
        </a>
        <div
          className="cf-sidebar-label px-2.5 pt-4.5 pb-1.5 text-[12.5px]/[16px] font-medium text-(--ink-faint) [font-feature-settings:normal] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
        >
          Projects
        </div>
        <a
          data-part="project"
          className="cf-nav relative flex items-center gap-2.5 w-full h-(--row-height) py-0 px-2.5 rounded-(--radius-pill) text-[13.5px]/[20px] font-normal text-(--ink-muted) no-underline cursor-pointer [font-feature-settings:normal] [transition:color_.2s_ease,background-color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink) aria-[current=page]:text-(--ink-strong) aria-[current=page]:bg-(--surface-hover) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&]:text-transparent [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
        >
          <span
            className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
            style={{ width: "17px", display: "grid", placeItems: "center" }}
          >
            <i
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--ink-faint)" }}
            />
          </span>Opening in March
        </a>
        <a
          data-part="project"
          className="cf-nav relative flex items-center gap-2.5 w-full h-(--row-height) py-0 px-2.5 rounded-(--radius-pill) text-[13.5px]/[20px] font-normal text-(--ink-muted) no-underline cursor-pointer [font-feature-settings:normal] [transition:color_.2s_ease,background-color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink) aria-[current=page]:text-(--ink-strong) aria-[current=page]:bg-(--surface-hover) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&]:text-transparent [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
        >
          <span
            className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
            style={{ width: "17px", display: "grid", placeItems: "center" }}
          >
            <i
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--ink-faint)" }}
            />
          </span>Harbor Bikes
        </a>
        <a
          data-part="project"
          className="cf-nav relative flex items-center gap-2.5 w-full h-(--row-height) py-0 px-2.5 rounded-(--radius-pill) text-[13.5px]/[20px] font-normal text-(--ink-muted) no-underline cursor-pointer [font-feature-settings:normal] [transition:color_.2s_ease,background-color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink) aria-[current=page]:text-(--ink-strong) aria-[current=page]:bg-(--surface-hover) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&]:text-transparent [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
        >
          <span
            className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
            style={{ width: "17px", display: "grid", placeItems: "center" }}
          >
            <i
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--ink-faint)" }}
            />
          </span>Time
        </a>
        <div
          className="mt-auto [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
        >
          <a
            data-part="settings"
            className="cf-nav relative flex items-center gap-2.5 w-full h-(--row-height) py-0 px-2.5 rounded-(--radius-pill) text-[13.5px]/[20px] font-normal text-(--ink-muted) no-underline cursor-pointer [font-feature-settings:normal] [transition:color_.2s_ease,background-color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink) aria-[current=page]:text-(--ink-strong) aria-[current=page]:bg-(--surface-hover) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&]:text-transparent [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
          >
            <svg
              className="text-current opacity-85 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none [.cf-sidebar.is-folded_&]:text-(--ink)"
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
              <circle
                className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
                cx="12"
                cy="12"
                r="3"
              />
              <path
                className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
                d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
              />
            </svg>Settings
          </a>
          <div
            data-part="profile"
            className="cf-profile flex items-center gap-(--space-3) p-2 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover) [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
          >
            <span
              className="cf-av relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip) [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
            >
              <img
                className="block size-full rounded-full object-cover [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt=""
              />
            </span>
            <div
              className="flex-1 min-w-0 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
            >
              <div
                className="text-[13.5px]/[18px] font-medium text-(--ink-strong) [font-feature-settings:normal] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              >
                Nora
              </div>
              <div
                className="overflow-hidden text-[12.5px]/[16px] font-normal text-(--ink-muted) whitespace-nowrap text-ellipsis [font-feature-settings:normal] [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
              >
                nora@studionorth.com
              </div>
            </div>
            <svg
              className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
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
              <path
                className="[&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:transition-opacity [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:duration-200 [&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:ease-[ease] [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:opacity-0 [.cf-sidebar.is-folded_&:is(.cf-search,.cf-sidebar-label,.cf-nav-n,.cf-profile>:not(.cf-av),.cf-sidebar-top>svg)]:pointer-events-none"
                d="m8 10 4 4 4-4"
              />
            </svg>
          </div>
        </div>
      </aside>
    </div>
  );
}
