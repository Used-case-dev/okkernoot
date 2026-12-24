// @ts-nocheck
"use client";
/* PaymentDone from Okkernoot, https://okkernoot.dev/lib/#/c/PaymentDone. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function PaymentDone() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    query("#pd .cf-okc").addEventListener("click", function () {
      var n = this.cloneNode(true),
        o = this;
      n.addEventListener("click", function () {
        n.style.animation = "none";
        n.offsetWidth;
        n.style.animation = "";
        var p = n.querySelector("path");
        p.style.animation = "none";
        p.getBoundingClientRect();
        p.style.animation = "";
      });
      o.replaceWith(n);
    });
  }), []);
  return (
    <div className="okk" data-okk="PaymentDone" ref={root}>
      <div
        className="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip max-[480px]:[&:has(>.cf-ph)]:p-0"
        style={{ minHeight: "800px" }}
      >
        <div
          className="cf-ph relative w-88 h-179 p-[11px] rounded-[54px] bg-[#0a0a0b] shadow-[0_30px_70px_rgba(10,10,11,.24)] max-[480px]:p-0 max-[480px]:rounded-none max-[480px]:w-full max-[480px]:h-[max(100vh,700px)] max-[480px]:shadow-none"
          id="pd"
        >
          <div
            className="relative flex flex-col h-full px-5 pt-12.5 pb-5.5 overflow-hidden rounded-[43px] bg-(--surface) text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal] max-[480px]:px-5 max-[480px]:rounded-none max-[480px]:pt-6.5 max-[480px]:pb-6 before:rounded-[20px] before:absolute before:z-9 before:left-1/2 before:top-2.5 before:w-23 before:h-[27px] before:-ml-11.5 before:bg-[#0a0a0b] max-[480px]:before:hidden before:hidden"
            style={{ alignItems: "center", textAlign: "center" }}
          >
            <div
              className="absolute inset-x-0 top-0 bottom-auto z-20 flex justify-between items-center h-12 pt-1.5 pr-6 pb-0 pl-7 text-[15px]/[20px] font-semibold font-(family-name:--font-sans) text-(--ink-strong) pointer-events-none before:rounded-[20px] before:absolute before:left-1/2 before:w-23 before:h-[27px] before:[translate:-50%_0] before:bg-black max-[480px]:hidden before:top-2.5"
              aria-hidden="true"
            >
              <span>9:41</span>
              <svg className="h-3 w-auto" viewBox="0 0 78 13" fill="currentColor">
                <path
                  d="M1 8.5h2.600a.8.8 0 0 1 .8.8v2.400a.8.8 0 0 1-.8.8H1a.8.8 0 0 1-.8-.8V9.300a.8.8 0 0 1 .8-.8zM6.300 6h2.600a.8.8 0 0 1 .8.8v4.900a.8.8 0 0 1-.8.8H6.300a.8.8 0 0 1-.8-.8V6.800a.8.8 0 0 1 .8-.8zM11.700 3.300h2.600a.8.8 0 0 1 .8.8v7.600a.8.8 0 0 1-.8.8h-2.600a.8.8 0 0 1-.8-.8V4.100a.8.8 0 0 1 .8-.8zM17 .5h2.600a.8.8 0 0 1 .8.8v10.400a.8.8 0 0 1-.8.8H17a.8.8 0 0 1-.8-.8V1.300a.8.8 0 0 1 .8-.8zM34.500 2.600c2.300 0 4.400.9 6 2.400l1.200-1.200A10.300 10.300 0 0 0 34.500.9c-2.800 0-5.300 1.100-7.200 2.900l1.200 1.200c1.600-1.500 3.700-2.400 6-2.400zm0 3.900c1.200 0 2.400.5 3.200 1.300l1.200-1.200a6.300 6.300 0 0 0-8.800 0l1.200 1.200c.8-.8 2-1.300 3.200-1.300zm0 3.900c-.7 0-1.200.3-1.600.7l1.600 1.600 1.600-1.600c-.4-.4-.9-.7-1.600-.7z"
                />
                <rect
                  x="50.500"
                  y="1"
                  width="22"
                  height="11"
                  rx="3.300"
                  fill="none"
                  stroke="currentColor"
                  opacity=".4"
                />
                <rect x="52" y="2.500" width="19" height="8" rx="2" />
                <path d="M74 4.700v3.600c.8-.3 1.300-1 1.300-1.800s-.5-1.500-1.300-1.800z" opacity=".5" />
              </svg>
            </div>
            <i
              className="absolute left-1/2 bottom-[7px] z-20 w-31 h-[5px] rounded-[5px] bg-current text-(--ink-strong) [translate:-50%_0] pointer-events-none max-[480px]:hidden"
              aria-hidden="true"
            />
            <button
              data-part="paid"
              className="cf-okc grid items-center justify-items-center size-23 m-0 p-0 rounded-full border-0 bg-(--action) text-(--on-action) [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] animate-[cf-okpop_.6s_cubic-bezier(.3,1.6,.5,1)_backwards] motion-reduce:animate-none [&_path]:[stroke-dasharray:1] [&_path]:animate-[cf-drawl_.5s_.3s_var(--ease-out)_both] motion-reduce:[&&_path]:animate-none focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
              type="button"
              aria-label="Paid"
              style={{ marginTop: "70px" }}
            >
              <svg
                viewBox="0 0 24 24"
                width="42"
                height="42"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path pathLength="1" d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </button>
            <div
              className="text-[48px]/[54px] font-normal font-(family-name:--font-sans) tracking-[-.042em] text-(--ink-strong) tabular-nums"
              style={{ marginTop: "22px" }}
            >
              $36.75
            </div>
            <p style={{ margin: "4px 0 28px", maxWidth: "230px" }}>Sent to Emma Jansen. She sees it right away.</p>
            <div className="w-full p-4.5 rounded-[24px] bg-(--surface-sunk)" style={{ textAlign: "left" }}>
              <dl className="grid grid-cols-[1fr_auto] gap-2.5 m-0">
                <dt>For</dt>
                <dd className="m-0 text-(--ink-strong)">Dinner on Saturday</dd>
                <dt>From</dt>
                <dd className="m-0 text-(--ink-strong)">Everyday 4417</dd>
                <dt>When</dt>
                <dd className="m-0 text-(--ink-strong)">Today, 21:14</dd>
                <dt>Number</dt>
                <dd
                  className="m-0 text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-strong)"
                >
                  QQ-20418
                </dd>
              </dl>
            </div>
            <div style={{ width: "100%", display: "grid", gap: "8px", marginTop: "auto" }}>
              <button
                data-part="share-receipt"
                className="inline-flex items-center justify-center justify-self-center gap-(--space-2) h-12 py-0 px-8.5! rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                type="button"
                data-do="copy:https://studionorth.com/r/QQ-20418"
              >
                Share receipt
              </button>
              <button
                data-part="done"
                className="inline-flex items-center justify-center justify-self-center gap-(--space-2) h-12 py-0 px-8.5! rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                type="button"
                data-do="toast:Back to your home screen"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
