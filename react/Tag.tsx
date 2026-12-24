// @ts-nocheck
"use client";
/* Tag from Okkernoot, https://okkernoot.dev/lib/#/c/Tag. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Tag() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-tg"), S = [["Not started", ""], ["Doing", "#2d6be0"], ["Waiting for Emma", "#d98a1c"], ["Done", "#2f8f5b"]], at = 0, b = w.querySelector("[data-state]"), h = b.querySelector(".x-tg-w"), d = b.querySelector("i"), X = ["Bread", "Coffee", "Outside", "Open day"], x = w.querySelector("[data-x]");
    function put() { h.innerHTML = '<span class="in [.x-tg-w_&]:animate-[x-tg-in_.4s_var(--ease-out)]">' + S[at][0] + "</span>"; d.style.setProperty("--c", S[at][1] || "var(--ink-faint)"); h.style.width = h.firstElementChild.offsetWidth + "px"; b.setAttribute("aria-label", "State: " + S[at][0] + ". Tap for the next one"); }
    b.onclick = function () { at = (at + 1) % S.length; put(); }; put(); if (document.fonts) document.fonts.ready.then(put);
    w.querySelector("[data-f]").onclick = function (e) { var t = e.target.closest("button"); if (t) t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") !== "true"); };
    function fill() { x.innerHTML = X.map(function (t) { return '<span class="x-tg-t inline-flex items-center gap-2 h-7.5 py-0 px-[11px] rounded-[9px] border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-strong) whitespace-nowrap">' + t + '<button data-part=take-away class="x [.x-tg_&]:p-0 [.x-tg_&]:size-4.5 [.x-tg_&]:rounded-[5px] [.x-tg_&]:border-0 [.x-tg_&]:relative [.x-tg_&]:grid [.x-tg_&]:items-center [.x-tg_&]:justify-items-center [.x-tg_&]:mr-[-5px] [.x-tg_&]:bg-transparent [.x-tg_&]:bg-none [.x-tg_&]:text-(--ink-faint) [.x-tg_&]:cursor-pointer [.x-tg_&]:before:-inset-y-2 [.x-tg_&]:before:-inset-x-1.5 [.x-tg_&]:before:absolute [.x-tg_&:hover]:bg-(--surface-hover) [.x-tg_&:hover]:text-(--ink-strong)" type="button" aria-label="Take away ' + t + '"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>'; }).join(""); }
    x.onclick = function (e) { var t = e.target.closest(".x"); if (!t) return; var p = t.parentElement; p.classList.add("off"); setTimeout(function () { p.remove(); if (!x.children.length) { x.innerHTML = '<button data-part=option class="x-tg-t inline-flex items-center gap-2 h-7.5 py-0 px-[11px] rounded-[9px] border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,scale_.35s_var(--spring)] hover:bg-(--surface-hover) active:scale-94 aria-pressed:bg-(--action) aria-pressed:text-(--on-action)" type="button">Put them back</button>'; x.firstElementChild.onclick = fill; } }, 260); }; fill();
  }), []);
  return (
    <div className="okk" data-okk="Tag" ref={root}>
      <div
        className="x-tg grid grid-cols-[118px_minmax(0,1fr)] items-center gap-y-6.5 gap-x-6 w-full max-w-165 my-0 mx-auto py-10 px-7 text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal] max-[520px]:py-7 max-[520px]:px-5 max-[520px]:gap-2.5 max-[520px]:grid-cols-[minmax(0,1fr)] [&_i]:size-2 [&_i]:rounded-full [&_i]:[background:var(--c,var(--ink-faint))] [&_i]:transition-[background-color] [&_i]:duration-300 [&_i]:ease-[ease] [&&_.off]:animate-[x-tg-off_.28s_var(--ease-in-out)_forwards]"
        id="x-tg"
      >
        <span>State, tap it</span>
        <div className="flex flex-wrap items-center gap-2 min-h-8.5 max-[520px]:mb-4">
          <button
            data-part="option"
            className="x-tg-t inline-flex items-center gap-2 h-7.5 py-0 px-[11px] rounded-[9px] border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,scale_.35s_var(--spring)] hover:bg-(--surface-hover) active:scale-94 aria-pressed:bg-(--action) aria-pressed:text-(--on-action)"
            type="button"
            data-state=""
          >
            <i />
            <span
              className="x-tg-w grid overflow-hidden transition-[width] duration-500 ease-(--spring) [&_span]:[grid-area:1_/_1] [&_span]:w-max"
            />
          </button>
        </div>
        <span>Who</span>
        <div className="flex flex-wrap items-center gap-2 min-h-8.5 max-[520px]:mb-4">
          <span
            className="x-tg-t inline-flex items-center gap-2 h-7.5 py-0 px-[11px] rounded-[9px] border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-strong) whitespace-nowrap"
          >
            <img
              className="size-5 -ml-1 rounded-[6px] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
              alt=""
            />Emma
          </span>
          <span
            className="x-tg-t inline-flex items-center gap-2 h-7.5 py-0 px-[11px] rounded-[9px] border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-strong) whitespace-nowrap"
          >
            <img
              className="size-5 -ml-1 rounded-[6px] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg"
              alt=""
            />Arjun
          </span>
        </div>
        <span>Filter</span>
        <div className="flex flex-wrap items-center gap-2 min-h-8.5 max-[520px]:mb-4" data-f="">
          <button
            data-part="option"
            className="x-tg-t inline-flex items-center gap-2 h-7.5 py-0 px-[11px] rounded-[9px] border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,scale_.35s_var(--spring)] hover:bg-(--surface-hover) active:scale-94 aria-pressed:bg-(--action) aria-pressed:text-(--on-action)"
            type="button"
            aria-pressed="true"
          >
            Design{" "}<em
              className="text-[13px]/[18px] font-normal font-(family-name:--font-mono) not-italic opacity-62"
            >
              12
            </em>
          </button>
          <button
            data-part="option"
            className="x-tg-t inline-flex items-center gap-2 h-7.5 py-0 px-[11px] rounded-[9px] border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,scale_.35s_var(--spring)] hover:bg-(--surface-hover) active:scale-94 aria-pressed:bg-(--action) aria-pressed:text-(--on-action)"
            type="button"
            aria-pressed="false"
          >
            Website{" "}<em
              className="text-[13px]/[18px] font-normal font-(family-name:--font-mono) not-italic opacity-62"
            >
              4
            </em>
          </button>
          <button
            data-part="option"
            className="x-tg-t inline-flex items-center gap-2 h-7.5 py-0 px-[11px] rounded-[9px] border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,scale_.35s_var(--spring)] hover:bg-(--surface-hover) active:scale-94 aria-pressed:bg-(--action) aria-pressed:text-(--on-action)"
            type="button"
            aria-pressed="false"
          >
            Photos{" "}<em
              className="text-[13px]/[18px] font-normal font-(family-name:--font-mono) not-italic opacity-62"
            >
              31
            </em>
          </button>
        </div>
        <span>To take away</span>
        <div className="flex flex-wrap items-center gap-2 min-h-8.5 max-[520px]:mb-4" data-x="" />
      </div>
    </div>
  );
}
