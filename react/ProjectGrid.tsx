// @ts-nocheck
"use client";
/* ProjectGrid from Okkernoot, https://okkernoot.dev/lib/#/c/ProjectGrid. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ProjectGrid() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    var f = query("#pf"),
      P = [].slice.call(queryAll("#pj a"));
    P.forEach(function (a) {
      a.onclick = function (e) {
        e.preventDefault();
        ContentFirst.toast("Opens " + a.querySelector("b").textContent);
      };
    });
    f.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      [].forEach.call(f.children, function (x) {
        x.setAttribute("aria-checked", x === b);
      });
      var k = b.dataset.f,
        all = [].slice.call(P);
      ContentFirst.smooth(function () {
        all.forEach(function (a) {
          a.hidden = !!k && a.dataset.k !== k;
        });
      }, all);
    });
  }), []);
  return (
    <div className="okk" data-okk="ProjectGrid" ref={root}>
      <div
        className="w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
      >
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <h2
            className="m-0 text-(--ink-strong) font-normal text-balance tracking-[-.04em] text-[length:clamp(24px,3.8vw,40px)]/[1.08]"
          >
            Selected work
          </h2>
          <div
            className="flex gap-0.5 max-w-full ml-auto p-1 overflow-x-auto rounded-full bg-(--surface-chip) [scrollbar-width:none] [&_button]:py-0 [&_button]:px-4 [&_button]:rounded-full [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:flex-none [&_button]:h-9 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_.2s,background-color_.25s,box-shadow_.25s,scale_.3s_var(--spring)] [&_button:active]:scale-97 [&_button:hover]:text-(--ink-strong) [&_button[aria-checked=true]]:bg-(--surface-raised) [&_button[aria-checked=true]]:text-(--ink-strong) [&_button[aria-checked=true]]:shadow-[0_1px_3px_rgba(10,10,11,.1)] [&_button[aria-selected=true]]:bg-(--surface-raised) [&_button[aria-selected=true]]:text-(--ink-strong) [&_button[aria-selected=true]]:shadow-[0_1px_3px_rgba(10,10,11,.1)]"
            id="pf"
            role="radiogroup"
            aria-label="Kind of work"
          >
            <button data-part="kind-of-work" type="button" role="radio" aria-checked="true" data-f="">All</button>
            <button data-part="kind-of-work" type="button" role="radio" aria-checked="false" data-f="product">Product</button>
            <button data-part="kind-of-work" type="button" role="radio" aria-checked="false" data-f="site">Website</button>
            <button data-part="kind-of-work" type="button" role="radio" aria-checked="false" data-f="print">Print</button>
          </div>
        </div>
        <div
          className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-y-8 gap-x-5 [&_b]:text-[16px]/[24px] [&_b]:font-medium [&_b]:tracking-[-.01em] [&_b]:text-(--ink-strong)"
          id="pj"
        >
          <a
            className="text-inherit no-underline [transition:opacity_.35s,scale_.6s_var(--spring)] [&[hidden]]:hidden"
            data-part="project"
            href="#"
            data-k="product"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[24px] bg-(--surface-chip)">
              <img
                className="block size-full object-cover transition-[scale] duration-1100 ease-(--ease-out) [a:hover_&]:[scale:1.035]"
                src="https://okkernoot.dev/lib/media/work/schedule.jpg"
                alt="Schedule for a home care team"
              />
            </div>
            <span className="flex justify-between gap-3 px-0.5 pt-3 pb-0"><b>Home Care West</b>2026</span>
            <p className="m-0 py-0 px-0.5 text-pretty text-[14px]/[20px]">Schedule for a team of twelve</p>
          </a>
          <a
            className="text-inherit no-underline [transition:opacity_.35s,scale_.6s_var(--spring)] [&[hidden]]:hidden"
            data-part="project"
            href="#"
            data-k="product"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[24px] bg-(--surface-chip)">
              <img
                className="block size-full object-cover transition-[scale] duration-1100 ease-(--ease-out) [a:hover_&]:[scale:1.035]"
                src="https://okkernoot.dev/lib/media/work/wallet.jpg"
                alt="Wallet app"
              />
            </div>
            <span className="flex justify-between gap-3 px-0.5 pt-3 pb-0"><b>North</b>2026</span>
            <p className="m-0 py-0 px-0.5 text-pretty text-[14px]/[20px]">Wallet app for iPhone</p>
          </a>
          <a
            className="text-inherit no-underline [transition:opacity_.35s,scale_.6s_var(--spring)] [&[hidden]]:hidden"
            data-part="project"
            href="#"
            data-k="print"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[24px] bg-(--surface-chip)">
              <img
                className="block size-full object-cover transition-[scale] duration-1100 ease-(--ease-out) [a:hover_&]:[scale:1.035]"
                src="https://okkernoot.dev/lib/media/art/halftone.jpg"
                alt="Poster"
              />
            </div>
            <span className="flex justify-between gap-3 px-0.5 pt-3 pb-0"><b>Sunday</b>2025</span>
            <p className="m-0 py-0 px-0.5 text-pretty text-[14px]/[20px]">Poster series</p>
          </a>
          <a
            className="text-inherit no-underline [transition:opacity_.35s,scale_.6s_var(--spring)] [&[hidden]]:hidden"
            data-part="project"
            href="#"
            data-k="site"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[24px] bg-(--surface-chip)">
              <img
                className="block size-full object-cover transition-[scale] duration-1100 ease-(--ease-out) [a:hover_&]:[scale:1.035]"
                src="https://okkernoot.dev/lib/media/work/shop.jpg"
                alt="Online store"
              />
            </div>
            <span className="flex justify-between gap-3 px-0.5 pt-3 pb-0"><b>Globe Lamps</b>2025</span>
            <p className="m-0 py-0 px-0.5 text-pretty text-[14px]/[20px]">Store with 40 products</p>
          </a>
          <a
            className="text-inherit no-underline [transition:opacity_.35s,scale_.6s_var(--spring)] [&[hidden]]:hidden"
            data-part="project"
            href="#"
            data-k="product"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[24px] bg-(--surface-chip)">
              <img
                className="block size-full object-cover transition-[scale] duration-1100 ease-(--ease-out) [a:hover_&]:[scale:1.035]"
                src="https://okkernoot.dev/lib/media/work/pass.jpg"
                alt="Boarding passes"
              />
            </div>
            <span className="flex justify-between gap-3 px-0.5 pt-3 pb-0"><b>Sol Air</b>2025</span>
            <p className="m-0 py-0 px-0.5 text-pretty text-[14px]/[20px]">Boarding passes in one folder</p>
          </a>
          <a
            className="text-inherit no-underline [transition:opacity_.35s,scale_.6s_var(--spring)] [&[hidden]]:hidden"
            data-part="project"
            href="#"
            data-k="site"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[24px] bg-(--surface-chip)">
              <img
                className="block size-full object-cover transition-[scale] duration-1100 ease-(--ease-out) [a:hover_&]:[scale:1.035]"
                src="https://okkernoot.dev/lib/media/work/globe.jpg"
                alt="Sales on a globe"
              />
            </div>
            <span className="flex justify-between gap-3 px-0.5 pt-3 pb-0"><b>Harbor</b>2024</span>
            <p className="m-0 py-0 px-0.5 text-pretty text-[14px]/[20px]">Live sales on a globe</p>
          </a>
        </div>
      </div>
    </div>
  );
}
