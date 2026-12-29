// @ts-nocheck
"use client";
/* Upload from Okkernoot, https://okkernoot.dev/lib/#/c/Upload. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Upload() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var d = query(".cf-drop");
    ["dragenter", "dragover"].forEach(function (t) {
      d.addEventListener(t, function (e) {
        e.preventDefault();
        d.classList.add("is-over");
      });
    });
    ["dragleave", "drop"].forEach(function (t) {
      d.addEventListener(t, function (e) {
        e.preventDefault();
        d.classList.remove("is-over");
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="Upload" ref={root}>
      <div
        className="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
        style={{ width: "100%", maxWidth: "440px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          data-part="drop-file"
          className="cf-drop flex flex-col items-center gap-1.5 py-8 px-4 rounded-(--radius-lg) bg-(--surface-sunk) text-center cursor-pointer [transition:background-color_var(--dur-base)] hover:bg-(--surface-hover) [&.is-over]:bg-(--surface-hover)"
        >
          <svg
            className="mb-1.5 text-(--ink-muted)"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 16V5M8 9l4-4 4 4M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" />
          </svg>
          <div style={{ font: "500 14px/20px var(--font-sans)", color: "var(--ink-strong)" }}>Drop files here</div>
          <div
            className="m-0 text-[16px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
            style={{ fontSize: "14px" }}
          >
            or{" "}<a
              data-part="choose-computer"
              className="text-(--ink-strong) [text-decoration:underline] [text-underline-offset:3px] cursor-pointer [transition:text-decoration-color_var(--dur-fast)] [&&]:[text-decoration-color:color-mix(in_srgb,var(--ink-strong)_25%,transparent)] [&&]:hover:[text-decoration-color:var(--ink-strong)]"
            >
              choose from your computer
            </a>
          </div>
        </div>
        <div>
          <div className="cf-file flex items-center gap-3 py-2 px-0">
            <img
              src="https://okkernoot.dev/lib/media/photos/cafe-latte.jpg"
              alt=""
              width="32"
              height="32"
              style={{ borderRadius: "8px", objectFit: "cover" }}
            />
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
                style={{ fontWeight: "400" }}
              >
                store-image-1.png
              </div>
              <div className="h-px mt-1.5 overflow-hidden rounded-full bg-(--surface-chip)">
                <i
                  className="block h-full rounded-[2px] bg-(--accent) origin-[left] animate-[cf-load_1.2s_var(--ease-out)_backwards]"
                  style={{ width: "72%" }}
                />
              </div>
            </div>
            <span
              className="text-[12px]/[16px] font-medium font-(family-name:--font-mono) text-(--ink-faint) [font-feature-settings:normal]"
            >
              72%
            </span>
          </div>
          <div className="cf-file flex items-center gap-3 py-2 px-0 shadow-[0_-1px_0_var(--line)]">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
            </svg>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) [font-feature-settings:normal]"
                style={{ fontWeight: "400" }}
              >
                framework.pdf
              </div>
              <div
                className="text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
              >
                2.4 MB
              </div>
            </div>
            <button
              data-part="delete"
              className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
              data-tip="Delete"
              aria-label="Delete"
              data-do="remove:.cf-file:File deleted"
            >
              <svg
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
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
