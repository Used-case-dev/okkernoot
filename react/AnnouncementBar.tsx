// @ts-nocheck
"use client";
/* AnnouncementBar from Okkernoot, https://okkernoot.dev/lib/#/c/AnnouncementBar. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function AnnouncementBar() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var a = query("#an");
    a.querySelector("a").addEventListener("click", function (e) {
      e.preventDefault();
    });
    a.querySelector(".cf-ib").onclick = function () {
      a.classList.add("is-gone");
      try {
        localStorage.setItem("cf-announce relative flex items-center justify-center gap-2 min-h-10 py-1.5 px-12 bg-(--surface-sunk) text-[14px]/[20px] font-normal text-(--ink) text-center max-[480px]:py-2 max-[480px]:justify-start max-[480px]:pr-12 max-[480px]:pl-4 max-[480px]:text-left [&_a]:gap-1 [&&_a]:text-(--ink-strong) [&&_a]:font-medium [&_a]:no-underline [&_a]:inline-flex [&_a]:items-center [&_a]:whitespace-nowrap [&_a_svg]:[transition:transform_var(--dur-base)_var(--ease-out)] [&.is-gone]:overflow-hidden [&.is-gone]:animate-[cf-announce-out_320ms_var(--ease-out)_forwards] [&_a:hover_svg]:transform-[translateX(3px)]", "claude");
      } catch (x) {}
    };
  }), []);
  return (
    <div className="okk" data-okk="AnnouncementBar" ref={root}>
      <div
        className="cf-announce relative flex items-center justify-center gap-2 min-h-10 py-1.5 px-12 bg-(--surface-sunk) text-[14px]/[20px] font-normal text-(--ink) text-center [font-feature-settings:normal] max-[480px]:py-2 max-[480px]:justify-start max-[480px]:pr-12 max-[480px]:pl-4 max-[480px]:text-left [&_a]:gap-1 [&_a]:text-(--ink-strong) [&_a]:font-medium [&_a]:no-underline [&_a]:inline-flex [&_a]:items-center [&_a]:whitespace-nowrap [&.is-gone]:overflow-hidden [&.is-gone]:animate-[cf-announce-out_320ms_var(--ease-out)_forwards]"
        id="an"
      >
        <span className="text-[12px]/[16px] font-medium text-(--accent-ink) max-[480px]:hidden">New</span>
        <span>
          Connect your own{" "}<img
            className="inline-block size-[1.2em] my-0 mr-[.45em] ml-0 object-contain [vertical-align:-.24em]"
            src="https://okkernoot.dev/lib/media/brands-color/claude.svg"
            alt=""
          />Claude to your workspace.
        </span>
        <a data-part="see-how" href="#an" data-do="toast:Opens the article">
          See how<svg
            className="[transition:transform_var(--dur-base)_var(--ease-out)] [a:hover_&]:transform-[translateX(3px)]"
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
        <button
          data-part="close"
          className="cf-ib absolute right-2 top-1/2 inline-grid items-center justify-items-center size-7 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] transform-[translateY(-50%)] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] active:scale-97 hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
          type="button"
          data-tip="Close"
          data-tip-side="bottom"
          data-tip-align="end"
          aria-label="Close"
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
      <div className="flex flex-nowrap items-center gap-5 h-14 py-0 px-4 bg-(--surface)">
        <span
          className="flex items-center gap-2 text-[16px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
        >
          <span
            className="inline-flex items-baseline gap-[.16em] max-w-full min-w-0 text-[1em]/none font-semibold tracking-[-.04em] text-inherit whitespace-nowrap"
            style={{ margin: "0" }}
          >
            <b className="min-w-0 overflow-hidden text-ellipsis [font:inherit]">northlight</b>
            <i
              className="relative inline-block flex-none w-[1.85em] h-[.3em] transform-[translateY(-.1em)] origin-[0_50%] before:absolute before:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] after:absolute after:[background:linear-gradient(90deg,#e2372b_0%,#f0612f_14%,#f7b64a_30%,#f7e7a0_44%,#b8ecf3_58%,#5cc8f2_72%,#2f5fe0_86%,rgba(47,95,224,0)_100%)_no-repeat] before:inset-0 before:[-webkit-mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] before:[mask-image:linear-gradient(90deg,#000_0%,#000_38%,transparent_64%)] after:inset-y-[-.22em] after:inset-x-0 [&&]:after:[background-size:100%_.3em] [&&]:after:[background-position:0_50%] after:[filter:blur(.09em)] after:[-webkit-mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] after:[mask-image:linear-gradient(90deg,transparent_22%,#000_46%,#000_72%,transparent_100%)] motion-reduce:animate-none! motion-reduce:transition-none!"
            />
          </span>
        </span>
        <div
          className="flex gap-1 my-0 mx-auto [&_a]:py-1.5 [&_a]:px-2 [&_a]:rounded-(--radius-md) [&_a]:text-[14px]/[20px] [&_a]:w-fit [&_a]:font-normal [&_a]:text-(--ink-muted) [&_a]:cursor-pointer [&_a]:[transition:background-color_var(--dur-fast),color_var(--dur-fast)] [&_a:hover]:bg-(--surface-hover) [&_a:hover]:text-(--ink-strong) max-[640px]:hidden"
        >
          <a data-part="product">Product</a>
          <a data-part="library">Library</a>
          <a data-part="price">Price</a>
        </div>
        <div className="flex items-center gap-1.5 ml-auto max-[640px]:ml-auto">
          <button
            data-part="sign"
            className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[14px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] max-[640px]:hidden"
            type="button"
            data-do="toast:Opens sign in"
          >
            Sign in
          </button>
          <button
            data-part="start"
            className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-do="toast:Opens the maker"
          >
            Make your package
          </button>
        </div>
      </div>
    </div>
  );
}
