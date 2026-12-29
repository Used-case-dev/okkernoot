// @ts-nocheck
"use client";
/* FeedPost from Okkernoot, https://okkernoot.dev/lib/#/c/FeedPost. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function FeedPost() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll("#fp [aria-pressed]").forEach(function (b) {
      b.onclick = function () {
        var o = b.getAttribute("aria-pressed") !== "true",
          s = b.querySelector("span");
        b.setAttribute("aria-pressed", o);
        if (s) s.textContent = +b.dataset.n + (o ? 1 : 0);
      };
    });
  }), []);
  return (
    <div className="okk" data-okk="FeedPost" ref={root}>
      <div
        className="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
        style={{ minHeight: "640px" }}
      >
        <article
          className="w-[min(480px,100%)] text-[16px]/[24px] font-normal text-(--ink) [font-feature-settings:normal]"
          id="fp"
        >
          <div className="flex items-center gap-2 mb-3">
            <img
              className="size-10.5 rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-joris.jpg"
              alt=""
            />
            <div style={{ flex: "1" }}>
              <b className="block text-[16px]/[20px] font-medium text-(--ink-strong)">Joris Bakker</b>
              <small className="text-[14px]/[20px] font-normal text-(--ink-muted)">2 hours ago</small>
            </div>
            <button
              data-part="more"
              className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
              type="button"
              aria-label="More"
              data-do="menu:Save|Copy link|Mute Joris"
            >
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
                <g fill="currentColor" stroke="none">
                  <circle cx="5.5" cy="12" r="1.6" />
                  <circle cx="12" cy="12" r="1.6" />
                  <circle cx="18.5" cy="12" r="1.6" />
                </g>
              </svg>
            </button>
          </div>
          <p className="mx-0 mt-0 mb-3">
            First week with the new oven. The crust finally does what I want, and the apple pie sold out before noon.
          </p>
          <div
            className="grid grid-cols-[2fr_1fr] grid-rows-[1fr_1fr] gap-1.5 h-82.5 overflow-hidden rounded-[24px]"
          >
            <img
              className="block size-full object-cover first:row-[1_/_3]"
              src="https://okkernoot.dev/lib/media/photos/bread.jpg"
              alt="Bread and croissants on a board"
            />
            <img
              className="block size-full object-cover first:row-[1_/_3]"
              src="https://okkernoot.dev/lib/media/photos/apple-pie.jpg"
              alt="Apple pie"
            />
            <img
              className="block size-full object-cover first:row-[1_/_3]"
              src="https://okkernoot.dev/lib/media/photos/cafe-latte.jpg"
              alt="Coffee in the shop"
            />
          </div>
          <div className="flex gap-1 -mx-2 mt-2 mb-0">
            <button
              className="inline-flex items-center gap-1.5 h-9 py-0 px-4 rounded-full border-0 bg-transparent bg-none text-[14px]/[20px] font-medium tabular-nums text-(--ink-muted) cursor-pointer [transition:background-color_.2s,color_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-sunk) hover:text-(--ink-strong) aria-pressed:text-[#e5484d] last:ml-auto last:aria-pressed:text-(--ink-strong)"
              data-part="like"
              type="button"
              aria-pressed="false"
              aria-label="Like"
              data-n="128"
            >
              <svg
                className="transition-[scale] duration-600 ease-(--spring-bounce) [button[aria-pressed=true]_&]:fill-current [button[aria-pressed=true]_&]:scale-115"
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 19.500S4.5 15 4.5 9.700A4 4 0 0 1 12 7.500a4 4 0 0 1 7.5 2.200C19.5 15 12 19.5 12 19.500z"
                />
              </svg>
              <span>128</span>
            </button>
            <button
              className="inline-flex items-center gap-1.5 h-9 py-0 px-4 rounded-full border-0 bg-transparent bg-none text-[14px]/[20px] font-medium tabular-nums text-(--ink-muted) cursor-pointer [transition:background-color_.2s,color_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-sunk) hover:text-(--ink-strong) aria-pressed:text-[#e5484d] last:ml-auto last:aria-pressed:text-(--ink-strong)"
              data-part="comments"
              type="button"
              data-do="toast:Opens the comments"
            >
              <svg
                className="transition-[scale] duration-600 ease-(--spring-bounce) [button[aria-pressed=true]_&]:fill-current [button[aria-pressed=true]_&]:scale-115"
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M4 6.500A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.500v7a2.5 2.5 0 0 1-2.5 2.500H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.500z"
                />
              </svg>24
            </button>
            <button
              className="inline-flex items-center gap-1.5 h-9 py-0 px-4 rounded-full border-0 bg-transparent bg-none text-[14px]/[20px] font-medium tabular-nums text-(--ink-muted) cursor-pointer [transition:background-color_.2s,color_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-sunk) hover:text-(--ink-strong) aria-pressed:text-[#e5484d] last:ml-auto last:aria-pressed:text-(--ink-strong)"
              data-part="share"
              type="button"
              data-do="copy:https://example.com/p/118"
            >
              <svg
                className="transition-[scale] duration-600 ease-(--spring-bounce) [button[aria-pressed=true]_&]:fill-current [button[aria-pressed=true]_&]:scale-115"
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 4 10.5 13.500M20 4l-6 16-3.5-6.500L4 10z" />
              </svg>Share
            </button>
            <button
              className="inline-flex items-center gap-1.5 h-9 py-0 px-4 rounded-full border-0 bg-transparent bg-none text-[14px]/[20px] font-medium tabular-nums text-(--ink-muted) cursor-pointer [transition:background-color_.2s,color_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-sunk) hover:text-(--ink-strong) aria-pressed:text-[#e5484d] last:ml-auto last:aria-pressed:text-(--ink-strong)"
              data-part="save"
              type="button"
              aria-pressed="false"
              aria-label="Save"
            >
              <svg
                className="transition-[scale] duration-600 ease-(--spring-bounce) [button[aria-pressed=true]_&]:fill-current [button[aria-pressed=true]_&]:scale-115"
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 4h10v16l-5-3.500L7 20z" />
              </svg>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
