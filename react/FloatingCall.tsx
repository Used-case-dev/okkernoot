// @ts-nocheck
"use client";
/* FloatingCall from Okkernoot, https://okkernoot.dev/lib/#/c/FloatingCall. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./FloatingCall.css";

export function FloatingCall() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll, onPage }) => {
    /* It comes when the button on top of the page is out of sight, and goes when another button to start or the footer is in view.
       Put data-call on the button on top and data-call-end on what comes at the end. */
    (function () {
      var bar = query("#fc"), first = query("[data-call]"), ends = [].slice.call(queryAll("[data-call-end]")), on = new Set(), past = !first;
      function show() { bar.classList.toggle("is-on", past && !on.size); var d = document.documentElement; bar.classList.toggle("is-end", (d.scrollTop + innerHeight) / d.scrollHeight > .55); }
      if (first) new IntersectionObserver(function (e) { past = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; show(); }).observe(first); var o = new IntersectionObserver(function (e) { e.forEach(function (x) { on[x.isIntersecting ? "add" : "delete"](x.target); }); show(); }); ends.forEach(function (x) { o.observe(x); }); onPage(window, "scroll", show, { passive: true }); show();
    })();
  }), []);
  return (
    <div className="okk" data-okk="FloatingCall" ref={root}>
      <div
        className="min-h-screen max-w-180 my-0 mx-auto px-6 pt-16 pb-0 text-[20px]/[32px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
      >
        <h1
          className="mx-0 mt-0 mb-6 font-medium tracking-[-.045em] text-(--ink-strong) text-[length:clamp(40px,5vw,64px)]/[1.05]"
        >
          A morning with Willem
        </h1>
        <p className="mx-0 mt-0 mb-5 text-pretty">
          At six the first bread goes in the van. Willem has the round for today on his phone, forty-six addresses, and knows that he is home before noon.
        </p>
        <p className="mx-0 mt-0 mb-5 text-pretty">
          That was different last year. Then he had a list, a pen and a feeling for traffic, and the last customer got his bread at three.
        </p>
        <img
          className="block w-full h-85 my-8 mx-0 object-cover"
          src="https://okkernoot.dev/lib/media/photos/bread.jpg"
          alt="Bread and croissants on a wooden board"
        />
        <p className="mx-0 mt-0 mb-5 text-pretty">
          The difference is in the first hour. The addresses that lie next to each other now also stand next to each other in the list, and nobody has to sit down for it.
        </p>
        <p className="mx-0 mt-0 mb-5 text-pretty">
          At half past eleven the last bell rings. The door is already open, because the message came ten minutes ago.
        </p>
        <footer
          className="grid items-center justify-items-center h-65 -mx-6 mt-10 mb-0 bg-[#f2f2ef] [[data-theme=dark]_&]:bg-[#1c1c1b]"
          data-call-end=""
        >
          <a
            className="inline-flex items-center h-11 py-0 px-5 rounded-full bg-(--action) font-medium text-[16px] text-(--on-action) no-underline"
            href="#start"
            data-part="plan-a-round"
          >
            Plan a round
          </a>
        </footer>
      </div>
      <div
        className="x-fc fixed left-1/2 bottom-4.5 z-40 flex items-center gap-1 w-max p-1.5 rounded-full text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-muted) [--p:#f2f2ef] [--k:#171717] [--kk:#fff] [--l:var(--ink-strong)] [--h:color-mix(in_srgb,var(--ink-strong)_11%,transparent)] [font-feature-settings:normal] [background:var(--surface-raised,var(--surface))] shadow-(--shadow-pop) [translate:-50%_90px] opacity-0 invisible [transition:translate_.45s_cubic-bezier(.2,.8,.1,1),opacity_.25s,visibility_.45s] motion-reduce:transition-[opacity,visibility] motion-reduce:duration-200 motion-reduce:ease-[ease] motion-reduce:[translate:-50%_0] [[data-theme=dark]_&]:[--p:#1c1c1b] [[data-theme=dark]_&]:[--k:#ebebe8] [[data-theme=dark]_&]:[--kk:#0d0d0d] [&.is-on]:[translate:-50%_0] [&.is-on]:opacity-100 [&.is-on]:visible"
        id="fc"
        role="region"
        aria-label="Start"
      >
        <span
          className="grid grid-cols-[0fr] ml-1.5 transition-[grid-template-columns] duration-450 ease-[cubic-bezier(.3,0,.1,1)] [.x-fc.is-end>&]:grid-cols-[1fr] max-[480px]:[.x-fc.is-end>&&]:grid-cols-[0fr]"
        >
          <span
            className="overflow-hidden whitespace-nowrap text-[16px] text-(--ink-strong) [.x-fc.is-end>span>&]:py-0 [.x-fc.is-end>span>&]:px-2 max-[480px]:[.x-fc.is-end>span>&&]:p-0"
          >
            Ready in a quarter of an hour
          </span>
        </span>
        <a
          className="k inline-flex items-center justify-center h-11 py-0 px-5 rounded-full bg-(--action) no-underline text-[16px]/[20px] font-medium tracking-[-.01em] whitespace-nowrap text-(--on-action) transition-[background-color] duration-150 ease-[ease] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] hover:bg-[color-mix(in_srgb,var(--action)_82%,var(--surface))]"
          href="#start"
          data-part="plan-a-round"
        >
          Plan a round
        </a>
        <a
          className="inline-flex items-center justify-center h-11 py-0 px-5 rounded-full bg-[color-mix(in_srgb,var(--ink-strong)_7%,transparent)] no-underline text-[16px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) whitespace-nowrap transition-[background-color] duration-150 ease-[ease] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] hover:bg-[color-mix(in_srgb,var(--ink-strong)_12%,transparent)]"
          href="#talk"
          data-part="talk-to-us"
        >
          Talk to us
        </a>
      </div>
    </div>
  );
}
