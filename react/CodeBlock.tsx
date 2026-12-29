// @ts-nocheck
"use client";
/* CodeBlock from Okkernoot, https://okkernoot.dev/lib/#/c/CodeBlock. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function CodeBlock() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var b = query("#cp");
    b.addEventListener("click", function () {
      b.setAttribute("data-tip", "Copied");
      b.classList.add("is-tip");
      setTimeout(function () {
        b.setAttribute("data-tip", "Copy");
        b.classList.remove("is-tip");
      }, 1400);
    });
  }), []);
  return (
    <div className="okk" data-okk="CodeBlock" ref={root}>
      <div
        style={{ padding: "24px", width: "100%", maxWidth: "620px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="relative rounded-(--radius-lg) bg-(--surface-sunk) text-[14px]/[20px] font-normal font-(family-name:--font-mono) text-(--ink) [font-feature-settings:normal]"
        >
          <div className="flex items-center gap-2 pt-2 pr-2 pb-0 pl-4">
            <span className="text-[12px]/[16px] font-medium font-(family-name:--font-sans) text-(--ink-faint)">JavaScript</span>
            <button
              data-part="copy"
              className="cf-ib relative inline-grid items-center justify-items-center size-9 ml-auto rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
              id="cp"
              data-tip="Copy"
              aria-label="Copy"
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
                <rect x="8" y="8" width="12" height="12" rx="2.5" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
              </svg>
            </button>
          </div>
          <pre className="m-0 px-4 pt-1.5 pb-4 overflow-x-auto [counter-reset:ln]"><span className="block [counter-increment:ln] before:content-[counter(ln)] before:inline-block before:w-5.5 before:mr-3 before:text-right before:text-(--ink-faint) before:opacity-60"><span className="text-(--ink-faint)">{"// Load the system on every page"}</span></span><span className="block [counter-increment:ln] before:content-[counter(ln)] before:inline-block before:w-5.5 before:mr-3 before:text-right before:text-(--ink-faint) before:opacity-60"><span className="text-(--ink-strong) font-medium">{"import"}</span>{" "}<span className="text-(--tag-green-ink)">{"\"./tokens.css\""}</span>{";"}</span><span className="block [counter-increment:ln] before:content-[counter(ln)] before:inline-block before:w-5.5 before:mr-3 before:text-right before:text-(--ink-faint) before:opacity-60"><span className="text-(--ink-strong) font-medium">{"import"}</span>{" "}<span className="text-(--tag-green-ink)">{"\"./bundle.css\""}</span>{";"}</span><span className="block [counter-increment:ln] before:content-[counter(ln)] before:inline-block before:w-5.5 before:mr-3 before:text-right before:text-(--ink-faint) before:opacity-60"></span><span className="block [counter-increment:ln] before:content-[counter(ln)] before:inline-block before:w-5.5 before:mr-3 before:text-right before:text-(--ink-faint) before:opacity-60"><span className="text-(--ink-strong) font-medium">{"const"}</span>{" page = document."}<span className="text-(--tag-blue-ink)">{"querySelector"}</span>{"("}<span className="text-(--tag-green-ink)">{"\".cf-page\""}</span>{");"}</span><span className="block [counter-increment:ln] before:content-[counter(ln)] before:inline-block before:w-5.5 before:mr-3 before:text-right before:text-(--ink-faint) before:opacity-60">{"page.classList."}<span className="text-(--tag-blue-ink)">{"add"}</span>{"("}<span className="text-(--tag-green-ink)">{"\"cf-stagger\""}</span>{");"}</span></pre>
        </div>
        <p
          className="m-0 text-[16px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          style={{ fontSize: "14px", marginTop: "14px" }}
        >
          Inline: put{" "}<code
            style={{ font: "400 14px/20px var(--font-mono)", background: "var(--surface-chip)", borderRadius: "4px", padding: "1px 5px" }}
          >
            cf-stagger
          </code>{" "}on a list.
        </p>
      </div>
    </div>
  );
}
