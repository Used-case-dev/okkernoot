// @ts-nocheck
"use client";
/* MagicLink from Okkernoot, https://okkernoot.dev/lib/#/c/MagicLink. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function MagicLink() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, repeat }) => {
    var w = query("#x-ml"), r = w.querySelector(".x-ml-r"), m = w.querySelector(".x-ml-m"), T = 30, t, n;
    function wait() { n = T; r.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><circle cx="10" cy="10" r="8" pathLength="1"/></svg><span></span>'; step(); t = repeat(step, 1000); }
    function step() { r.lastChild.textContent = "Send again in 0:" + String(n).padStart(2, "0"); r.firstChild.style.setProperty("--o", 1 - n / T); if (n-- <= 0) { clearInterval(t); r.innerHTML = '<button data-part=send-it-again type="button">Send it again</button>'; r.firstChild.onclick = function () { T = 60; m.style.animation = "none"; void m.offsetWidth; m.style.animation = ""; wait(); }; } }
    wait();
  }), []);
  return (
    <div className="okk" data-okk="MagicLink" ref={root}>
      <section
        className="x-ml grid justify-items-center content-center w-full max-w-115 min-h-130 my-0 mx-auto py-10 px-6 text-[16px]/[25px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal] motion-reduce:[&_*]:animate-none!"
        id="x-ml"
      >
        <h1 className="mx-0 mt-0 mb-2 text-[34px]/[42px] font-normal tracking-[-.05em] text-(--ink-strong)">Look in your mail</h1>
        <p className="m-0">We sent a link to{" "}<b className="font-medium text-(--ink-strong)">nora@studionorth.com</b></p>
        <div
          className="x-ml-m grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-[13px] w-full mx-0 mt-8.5 mb-7.5 py-3.5 pr-4.5 pl-3.5 rounded-[24px] bg-(--surface-raised) text-[14.5px]/[20px] text-left shadow-(--shadow-pop) animate-[x-ml-in_.9s_var(--spring)_both_.35s] [&_span]:overflow-hidden [&_span]:whitespace-nowrap [&_span]:text-ellipsis"
        >
          <i
            className="grid items-center justify-items-center size-11 rounded-[14px] bg-(--ink-strong) text-(--surface)"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12a8 8 0 0 1 16 0" />
              <path d="M4 12h16" />
              <path d="M8 16h8" />
            </svg>
          </i>
          <span>
            <b className="block text-[15px]/[21px] font-medium tracking-[-.012em] text-(--ink-strong)">Halfway</b>Your link to come in
          </span>
          <small className="text-[13px]/[21px] [align-self:start]">now</small>
        </div>
        <div className="flex gap-2">
          <a
            className="inline-flex items-center gap-2.5 h-12 py-0 pr-4.5 pl-[15px] rounded-[16px] bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) no-underline [transition:background-color_.2s,scale_.4s_var(--spring)] hover:bg-(--surface-hover) active:scale-97"
            data-part="open-gmail"
            href="https://mail.google.com"
            target="_blank"
            rel="noopener"
          >
            <img className="size-[21px]" src="https://okkernoot.dev/lib/media/brands-color/gmail.svg" alt="" />Open Gmail
          </a>
          <a
            className="inline-flex items-center gap-2.5 h-12 py-0 pr-4.5 pl-[15px] rounded-[16px] bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) no-underline [transition:background-color_.2s,scale_.4s_var(--spring)] hover:bg-(--surface-hover) active:scale-97"
            data-part="other-mail"
            href="#"
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5.500" width="18" height="13.500" rx="3.500" />
              <path d="m4 8 8 5.500L20 8" />
            </svg>Other mail
          </a>
        </div>
        <div
          className="x-ml-r flex items-center justify-center gap-[9px] h-10 mt-6.5 [&_button]:py-2 [&_button]:px-3 [&_button]:rounded-[12px] [&_button]:border-0 [&_button]:text-[15px]/[22px] [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:text-(--ink-strong) [&_button]:cursor-pointer [&_svg]:size-5 [&_svg]:transform-[rotate(-90deg)] [&_circle]:fill-none [&_circle]:stroke-(--surface-hover) [&_circle]:[stroke-width:2.5] [&_span]:tabular-nums [&_circle+circle]:stroke-(--ink-strong) [&_circle+circle]:[stroke-linecap:round] [&_circle+circle]:[stroke-dasharray:1] [&_circle+circle]:[stroke-dashoffset:var(--o,0)] [&_circle+circle]:transition-[stroke-dashoffset] [&_circle+circle]:duration-1000 [&_circle+circle]:ease-linear [&_button:hover]:bg-(--surface-chip)"
          aria-live="polite"
        />
      </section>
    </div>
  );
}
