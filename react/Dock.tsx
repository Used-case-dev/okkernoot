// @ts-nocheck
"use client";
/* Dock from Okkernoot, https://okkernoot.dev/lib/#/c/Dock. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Dock() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var d = query("#dk"),
      it = [].slice.call(d.querySelectorAll("button")),
      B = 48,
      M = 78,
      R = 140,
      c = null,
      fine = matchMedia("(hover:hover) and (min-width:521px)");
    function rest() {
      c = it.map(function (b) {
        var r = b.getBoundingClientRect();
        return r.left + r.width / 2;
      });
    }
    function size(x) {
      it.forEach(function (b, i) {
        if (x === null) {
          b.style.removeProperty("--s");
          return;
        }
        var k = Math.max(0, 1 - Math.abs(x - c[i]) / R);
        k = k * k * (3 - 2 * k);
        b.style.setProperty("--s", (B + (M - B) * k).toFixed(1) + "px");
      });
    }
    d.addEventListener("pointerenter", function () {
      if (fine.matches) rest();
    });
    d.addEventListener("pointermove", function (e) {
      if (e.pointerType === "mouse" && fine.matches && c) size(e.clientX);
    });
    d.addEventListener("pointerleave", function () {
      size(null);
    });
    it.forEach(function (b) {
      b.addEventListener("click", function () {
        b.classList.remove("is-hop");
        b.offsetWidth;
        b.classList.add("is-hop", "is-open");
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="Dock" ref={root}>
      <div
        className="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
        style={{ minHeight: "300px", alignContent: "end" }}
      >
        <nav
          className="cf-dock flex items-end gap-2 h-17 max-w-full px-3 pt-0 pb-2 rounded-[24px] bg-(--surface-raised) shadow-(--shadow-pop) max-[520px]:gap-1.5 [&_button]:size-[var(--s,48px)] [&_button]:rounded-[26%] [&_button]:relative [&_button]:flex-none [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:bg-(--surface-sunk) [&_button]:[transition:width_.14s_ease-out,height_.14s_ease-out,transform_.3s_var(--ease-out),scale_.3s_var(--spring)] max-[520px]:[&_button]:[--s:42px] [&_button]:after:size-1 [&_button]:after:rounded-full [&_button]:after:absolute [&_button]:after:bottom-[-7px] [&_button]:after:left-1/2 [&_button]:after:-ml-0.5 [&_button]:after:bg-(--ink-muted) [&_button]:after:opacity-0 [&_button]:after:transition-opacity [&_button]:after:duration-300 [&_button]:after:ease-[ease] [&_button:active]:scale-97 [&_button.is-hop]:animate-[cf-dockhop_.7s_var(--ease-out)] max-[520px]:[&_button:nth-child(n+7)]:hidden motion-reduce:[&&_button.is-hop]:animate-none [&_button.is-open]:after:opacity-100"
          id="dk"
          aria-label="Apps"
        >
          <button
            data-part="app"
            className="is-open m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] active:scale-97 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
            type="button"
          >
            <img
              className="size-[54%] object-contain"
              src="https://okkernoot.dev/lib/media/brands-color/notion.svg"
              width="28"
              height="28"
              alt=""
            />
            <span
              className="absolute bottom-[calc(100%_+_12px)] left-1/2 py-1 px-2 rounded-[8px] bg-(--action) text-[12px]/[16px] text-(--on-action) font-normal whitespace-nowrap transform-[translate(-50%,4px)] opacity-0 pointer-events-none transition-[opacity,transform] duration-150 ease-[ease] [.cf-dock_button:hover>&]:opacity-100 [.cf-dock_button:hover>&]:transform-[translate(-50%,0)] [.cf-dock_button:focus-visible>&]:opacity-100 [.cf-dock_button:focus-visible>&]:transform-[translate(-50%,0)]"
            >
              Notion
            </span>
          </button>
          <button
            data-part="app"
            className="m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] active:scale-97 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
            type="button"
          >
            <img
              className="size-[54%] object-contain"
              src="https://okkernoot.dev/lib/media/brands-color/slack.svg"
              width="28"
              height="28"
              alt=""
            />
            <span
              className="absolute bottom-[calc(100%_+_12px)] left-1/2 py-1 px-2 rounded-[8px] bg-(--action) text-[12px]/[16px] text-(--on-action) font-normal whitespace-nowrap transform-[translate(-50%,4px)] opacity-0 pointer-events-none transition-[opacity,transform] duration-150 ease-[ease] [.cf-dock_button:hover>&]:opacity-100 [.cf-dock_button:hover>&]:transform-[translate(-50%,0)] [.cf-dock_button:focus-visible>&]:opacity-100 [.cf-dock_button:focus-visible>&]:transform-[translate(-50%,0)]"
            >
              Slack
            </span>
          </button>
          <button
            data-part="app"
            className="is-open m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] active:scale-97 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
            type="button"
          >
            <img
              className="size-[54%] object-contain"
              src="https://okkernoot.dev/lib/media/brands-color/figma.svg"
              width="28"
              height="28"
              alt=""
            />
            <span
              className="absolute bottom-[calc(100%_+_12px)] left-1/2 py-1 px-2 rounded-[8px] bg-(--action) text-[12px]/[16px] text-(--on-action) font-normal whitespace-nowrap transform-[translate(-50%,4px)] opacity-0 pointer-events-none transition-[opacity,transform] duration-150 ease-[ease] [.cf-dock_button:hover>&]:opacity-100 [.cf-dock_button:hover>&]:transform-[translate(-50%,0)] [.cf-dock_button:focus-visible>&]:opacity-100 [.cf-dock_button:focus-visible>&]:transform-[translate(-50%,0)]"
            >
              Figma
            </span>
          </button>
          <button
            data-part="app"
            className="m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] active:scale-97 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
            type="button"
          >
            <img
              className="size-[54%] object-contain"
              src="https://okkernoot.dev/lib/media/brands-color/linear.svg"
              width="28"
              height="28"
              alt=""
            />
            <span
              className="absolute bottom-[calc(100%_+_12px)] left-1/2 py-1 px-2 rounded-[8px] bg-(--action) text-[12px]/[16px] text-(--on-action) font-normal whitespace-nowrap transform-[translate(-50%,4px)] opacity-0 pointer-events-none transition-[opacity,transform] duration-150 ease-[ease] [.cf-dock_button:hover>&]:opacity-100 [.cf-dock_button:hover>&]:transform-[translate(-50%,0)] [.cf-dock_button:focus-visible>&]:opacity-100 [.cf-dock_button:focus-visible>&]:transform-[translate(-50%,0)]"
            >
              Linear
            </span>
          </button>
          <button
            data-part="app"
            className="m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] active:scale-97 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
            type="button"
          >
            <img
              className="size-[54%] object-contain"
              src="https://okkernoot.dev/lib/media/brands-color/github.svg"
              width="28"
              height="28"
              alt=""
            />
            <span
              className="absolute bottom-[calc(100%_+_12px)] left-1/2 py-1 px-2 rounded-[8px] bg-(--action) text-[12px]/[16px] text-(--on-action) font-normal whitespace-nowrap transform-[translate(-50%,4px)] opacity-0 pointer-events-none transition-[opacity,transform] duration-150 ease-[ease] [.cf-dock_button:hover>&]:opacity-100 [.cf-dock_button:hover>&]:transform-[translate(-50%,0)] [.cf-dock_button:focus-visible>&]:opacity-100 [.cf-dock_button:focus-visible>&]:transform-[translate(-50%,0)]"
            >
              GitHub
            </span>
          </button>
          <button
            data-part="app"
            className="m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] active:scale-97 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
            type="button"
          >
            <img
              className="size-[54%] object-contain"
              src="https://okkernoot.dev/lib/media/brands-color/gmail.svg"
              width="28"
              height="28"
              alt=""
            />
            <span
              className="absolute bottom-[calc(100%_+_12px)] left-1/2 py-1 px-2 rounded-[8px] bg-(--action) text-[12px]/[16px] text-(--on-action) font-normal whitespace-nowrap transform-[translate(-50%,4px)] opacity-0 pointer-events-none transition-[opacity,transform] duration-150 ease-[ease] [.cf-dock_button:hover>&]:opacity-100 [.cf-dock_button:hover>&]:transform-[translate(-50%,0)] [.cf-dock_button:focus-visible>&]:opacity-100 [.cf-dock_button:focus-visible>&]:transform-[translate(-50%,0)]"
            >
              Gmail
            </span>
          </button>
          <button
            data-part="app"
            className="m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] active:scale-97 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
            type="button"
          >
            <img
              className="size-[54%] object-contain"
              src="https://okkernoot.dev/lib/media/brands-color/stripe.svg"
              width="28"
              height="28"
              alt=""
            />
            <span
              className="absolute bottom-[calc(100%_+_12px)] left-1/2 py-1 px-2 rounded-[8px] bg-(--action) text-[12px]/[16px] text-(--on-action) font-normal whitespace-nowrap transform-[translate(-50%,4px)] opacity-0 pointer-events-none transition-[opacity,transform] duration-150 ease-[ease] [.cf-dock_button:hover>&]:opacity-100 [.cf-dock_button:hover>&]:transform-[translate(-50%,0)] [.cf-dock_button:focus-visible>&]:opacity-100 [.cf-dock_button:focus-visible>&]:transform-[translate(-50%,0)]"
            >
              Stripe
            </span>
          </button>
          <button
            data-part="app"
            className="m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] active:scale-97 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]"
            type="button"
          >
            <img
              className="size-[54%] object-contain"
              src="https://okkernoot.dev/lib/media/brands-color/zoom.svg"
              width="28"
              height="28"
              alt=""
            />
            <span
              className="absolute bottom-[calc(100%_+_12px)] left-1/2 py-1 px-2 rounded-[8px] bg-(--action) text-[12px]/[16px] text-(--on-action) font-normal whitespace-nowrap transform-[translate(-50%,4px)] opacity-0 pointer-events-none transition-[opacity,transform] duration-150 ease-[ease] [.cf-dock_button:hover>&]:opacity-100 [.cf-dock_button:hover>&]:transform-[translate(-50%,0)] [.cf-dock_button:focus-visible>&]:opacity-100 [.cf-dock_button:focus-visible>&]:transform-[translate(-50%,0)]"
            >
              Zoom
            </span>
          </button>
        </nav>
      </div>
    </div>
  );
}
