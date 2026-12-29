// @ts-nocheck
"use client";
/* ExpandingSearch from Okkernoot, https://okkernoot.dev/lib/#/c/ExpandingSearch. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ExpandingSearch() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var x = query("#xs"),
      b = x.querySelector("button"),
      i = x.querySelector("input");
    function set(o) {
      x.classList.toggle("is-open", o);
      b.setAttribute("aria-expanded", o);
      i.tabIndex = o ? 0 : -1;
      if (o)
        setTimeout(function () {
          i.focus();
        }, 120);
    }
    b.addEventListener("click", function () {
      set(!x.classList.contains("is-open"));
    });
    i.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        i.value = "";
        set(false);
        b.focus();
      }
    });
    onPage(document, "keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        set(true);
      }
    });
    onPage(document, "click", function (e) {
      if (!x.contains(e.target) && !i.value) set(false);
    });
    setTimeout(function () {
      x.classList.add("is-open");
    }, 700);
  }), []);
  return (
    <div className="okk" data-okk="ExpandingSearch" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "696px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 6px", maxWidth: "640px" }}
        >
          <div
            className="m-0 text-[24px]/[28px] font-normal font-(family-name:--font-sans) tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
            style={{ marginRight: "auto" }}
          >
            Customers
          </div>
          <div
            style={{ display: "flex", flex: "1 1 auto", minWidth: "0", justifyContent: "flex-end", alignItems: "center", gap: "6px" }}
          >
            <div
              className="cf-xsearch inline-flex items-center size-8.5 overflow-hidden rounded-(--radius-pill) bg-transparent [transition:width_360ms_var(--ease-out),background-color_var(--dur-base)] [&>button]:size-9 [&>button]:rounded-full [&>button]:border-0 [&>button]:flex-none [&>button]:grid [&>button]:items-center [&>button]:justify-items-center [&>button]:bg-transparent [&>button]:bg-none [&>button]:text-(--ink-muted) [&>button]:cursor-pointer [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:font-normal [&_input]:font-(family-name:--font-sans) [&_input]:text-(--ink-strong) [&_input]:opacity-0 [&_input]:[transition:opacity_var(--dur-fast)] [&_input]:[font-feature-settings:normal] [&_input]:placeholder:text-(--ink-faint) [&.is-open]:w-70 [&.is-open]:max-w-full [&.is-open]:bg-(--surface-chip) [&>button:active]:scale-97 [&>button:hover]:text-(--ink-strong) [&.is-open_input]:opacity-100 [&.is-open_input]:[transition-delay:120ms]"
              id="xs"
            >
              <button data-part="search" type="button" aria-label="Search" aria-expanded="false">
                <svg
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
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="m20 20-4-4" />
                </svg>
              </button>
              <input data-part="search" placeholder="Search by name or city" tabIndex={-1} aria-label="Search" />
              <span
                className="pr-3 text-[12px]/[16px] font-medium font-(family-name:--font-mono) text-(--ink-faint) [font-feature-settings:normal] opacity-0 [transition:opacity_var(--dur-fast)] [.cf-xsearch.is-open_&]:opacity-100 [.cf-xsearch.is-open_&]:[transition-delay:120ms]"
              >
                ⌘K
              </span>
            </div>
            <button
              data-part="filter"
              className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:font-(family-name:--font-sans) data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
              data-tip="Filter"
              aria-label="Filter"
            >
              <svg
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
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
            </button>
            <button
              data-part="add-customer"
              className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
            >
              Add customer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
