// @ts-nocheck
"use client";
/* StoryCards from Okkernoot, https://okkernoot.dev/lib/#/c/StoryCards. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function StoryCards() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#sy"), g = w.querySelector(".x-sy-g"), l = [].slice.call(w.querySelectorAll("article")), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, at = -1;
    /* The one you point at becomes the wide one, and its drawing is drawn again. */
    function go(i) { if (i === at) return; at = i; g.style.setProperty("--c", l.map(function (_, k) { return k === i ? "2fr" : "1fr"; }).join(" ")); l.forEach(function (a, k) { a.classList.toggle("is-on", k === i); }); if (!calm) l[i].querySelectorAll("svg *").forEach(function (e) { var n = Math.ceil(e.getTotalLength()); e.animate([{ strokeDasharray: n, strokeDashoffset: n }, { strokeDasharray: n, strokeDashoffset: 0 }], { duration: 1300, easing: "cubic-bezier(.3,0,.1,1)" }); }); }
    l.forEach(function (a, i) { ["pointerenter", "focusin"].forEach(function (n) { a.addEventListener(n, function (e) { if (e.pointerType !== "touch") go(i); }); }); });
    /* On a phone the row slides, and the one in front is the dark one. */
    g.addEventListener("scroll", function () { var x = g.scrollLeft + g.clientWidth / 2, best = 0; l.forEach(function (a, i) { if (Math.abs(a.offsetLeft + a.offsetWidth / 2 - x) < Math.abs(l[best].offsetLeft + l[best].offsetWidth / 2 - x)) best = i; }); if (g.scrollWidth > g.clientWidth + 4) go(best); }, { passive: true });
    go(g.scrollWidth > g.clientWidth + 4 ? 0 : 1);
  }), []);
  return (
    <div className="okk" data-okk="StoryCards" ref={root}>
      <section
        className="relative max-w-290 my-0 mx-auto py-[clamp(28px,5vw,64px)] px-6 text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-muted) [--p:#f2f2ef] [--k:#171717] [--kk:#fff] [--l:var(--ink-strong)] [--h:color-mix(in_srgb,var(--ink-strong)_11%,transparent)] [font-feature-settings:normal] max-[860px]:py-8 max-[860px]:px-0 [&_article]:relative [&_article]:min-w-0 max-[860px]:[&_article]:flex-[0_0_82%] max-[860px]:[&_article]:snap-start [[data-theme=dark]_&]:[--p:#1c1c1b] [[data-theme=dark]_&]:[--k:#ebebe8] [[data-theme=dark]_&]:[--kk:#0d0d0d]"
        id="sy"
      >
        <div
          className="flex items-end justify-between gap-5 max-[860px]:py-0 max-[860px]:px-4 motion-reduce:transition-none!"
        >
          <h2
            className="m-0 p-0 font-medium tracking-[-.035em] text-(--ink-strong) text-balance text-[length:clamp(24px,2.6vw,32px)]/[1.13] motion-reduce:transition-none!"
          >
            Three shops{" "}<span className="block text-(--ink-faint) motion-reduce:transition-none!">and what changed in a season</span>
          </h2>
          <a
            className="inline-flex items-center justify-center h-11 py-0 px-5 rounded-full bg-[color-mix(in_srgb,var(--ink-strong)_7%,transparent)] no-underline text-[16px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) whitespace-nowrap transition-[background-color] duration-150 ease-[ease] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] hover:bg-[color-mix(in_srgb,var(--ink-strong)_12%,transparent)] motion-reduce:transition-none!"
            href="#stories"
            data-part="all-stories"
          >
            All stories
          </a>
        </div>
        <div
          className="x-sy-g grid grid-cols-[var(--c,1fr_2fr_1fr)] gap-4 mt-10 transition-[grid-template-columns] duration-600 ease-[cubic-bezier(.3,0,.1,1)] max-[860px]:py-0 max-[860px]:px-4 max-[860px]:gap-3 max-[860px]:flex max-[860px]:mt-6 max-[860px]:overflow-x-auto max-[860px]:[scroll-snap-type:x_mandatory] max-[860px]:[scroll-padding:16px] max-[860px]:[scrollbar-width:none] motion-reduce:transition-none!"
        >
          <article className="motion-reduce:transition-none!">
            <p
              className="flex justify-between gap-3 mx-0 mt-0 mb-2 p-0 overflow-hidden text-[16px] whitespace-nowrap last-of-type:overflow-hidden last-of-type:[display:-webkit-box] last-of-type:min-h-12 last-of-type:max-w-[30em] last-of-type:[-webkit-box-orient:vertical] last-of-type:[-webkit-line-clamp:2] motion-reduce:transition-none!"
            >
              <b className="font-medium text-(--ink-strong) motion-reduce:transition-none!">Bakery</b>
              <span className="overflow-hidden text-ellipsis motion-reduce:transition-none!">4 Nov 2026</span>
            </p>
            <div
              className="relative block h-75 overflow-hidden bg-(--p) transition-[background-color] duration-400 ease-[ease] max-[860px]:h-62.5 [.is-on_&]:bg-(--k) motion-reduce:transition-none!"
            >
              <svg
                className="absolute left-1/2 top-1/2 block w-130 h-75 -mt-37.5 mr-0 mb-0 -ml-65 fill-none stroke-(--l) stroke-1 [stroke-opacity:.16] [.is-on_&]:stroke-(--kk) [.is-on_&]:[stroke-opacity:.3] motion-reduce:transition-none!"
                viewBox="0 0 520 300"
                aria-hidden="true"
              >
                <path
                  className="[stroke-dasharray:var(--n,0)] motion-reduce:transition-none!"
                  d="M60 300V170C60 70 460 70 460 170V300M110 118l60 130M190 98l54 140M280 95l50 140M370 106l40 120"
                />
              </svg>
              <strong
                className="absolute inset-0 grid items-center justify-items-center text-[24px]/none text-(--ink-strong) whitespace-nowrap transition-[color] duration-400 ease-[ease] [.is-on_&]:text-(--kk) motion-reduce:transition-none!"
                style={{ fontFamily: "Georgia, serif", fontStyle: "italic", letterSpacing: "-.03em" }}
              >
                Broodhuis
              </strong>
            </div>
            <h3
              className="mx-0 mb-0 mt-4 p-0 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong) motion-reduce:transition-none!"
            >
              Broodhuis Oost
            </h3>
            <p
              className="m-0 p-0 last-of-type:overflow-hidden last-of-type:[display:-webkit-box] last-of-type:min-h-12 last-of-type:max-w-[30em] last-of-type:[-webkit-box-orient:vertical] last-of-type:[-webkit-line-clamp:2] motion-reduce:transition-none!"
            >
              One van less, and the bread still warm at the last address.
            </p>
            <a
              className="inline-flex items-center justify-center h-11 mt-4 py-0 px-5 rounded-full bg-[color-mix(in_srgb,var(--ink-strong)_7%,transparent)] no-underline text-[16px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) whitespace-nowrap transition-[background-color] duration-150 ease-[ease] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] after:inset-0 after:absolute hover:bg-[color-mix(in_srgb,var(--ink-strong)_12%,transparent)] motion-reduce:transition-none!"
              href="#broodhuis"
              data-part="broodhuis"
            >
              Read it
            </a>
          </article>
          <article className="motion-reduce:transition-none!">
            <p
              className="flex justify-between gap-3 mx-0 mt-0 mb-2 p-0 overflow-hidden text-[16px] whitespace-nowrap last-of-type:overflow-hidden last-of-type:[display:-webkit-box] last-of-type:min-h-12 last-of-type:max-w-[30em] last-of-type:[-webkit-box-orient:vertical] last-of-type:[-webkit-line-clamp:2] motion-reduce:transition-none!"
            >
              <b className="font-medium text-(--ink-strong) motion-reduce:transition-none!">Bicycles</b>
              <span className="overflow-hidden text-ellipsis motion-reduce:transition-none!">19 Oct 2026</span>
            </p>
            <div
              className="relative block h-75 overflow-hidden bg-(--p) transition-[background-color] duration-400 ease-[ease] max-[860px]:h-62.5 [.is-on_&]:bg-(--k) motion-reduce:transition-none!"
            >
              <svg
                className="absolute left-1/2 top-1/2 block w-130 h-75 -mt-37.5 mr-0 mb-0 -ml-65 fill-none stroke-(--l) stroke-1 [stroke-opacity:.16] [.is-on_&]:stroke-(--kk) [.is-on_&]:[stroke-opacity:.3] motion-reduce:transition-none!"
                viewBox="0 0 520 300"
                aria-hidden="true"
              >
                <circle
                  className="[stroke-dasharray:var(--n,0)] motion-reduce:transition-none!"
                  cx="130"
                  cy="190"
                  r="86"
                />
                <circle
                  className="[stroke-dasharray:var(--n,0)] motion-reduce:transition-none!"
                  cx="390"
                  cy="190"
                  r="86"
                />
                <path
                  className="[stroke-dasharray:var(--n,0)] motion-reduce:transition-none!"
                  d="M130 190 200 66h150l40 124M200 66l66 124H130M266 190l84-124M180 36h44M340 36h46l-16 30"
                />
              </svg>
              <strong
                className="absolute inset-0 grid items-center justify-items-center text-[24px]/none text-(--ink-strong) whitespace-nowrap transition-[color] duration-400 ease-[ease] [.is-on_&]:text-(--kk) motion-reduce:transition-none!"
                style={{ fontWeight: "600", letterSpacing: "-.05em", fontSize: "32px" }}
              >
                VELO<span
                  className="motion-reduce:transition-none!"
                  style={{ fontWeight: "300", display: "contents" }}
                >
                  NOORD
                </span>
              </strong>
            </div>
            <h3
              className="mx-0 mb-0 mt-4 p-0 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong) motion-reduce:transition-none!"
            >
              Velo Noord
            </h3>
            <p
              className="m-0 p-0 last-of-type:overflow-hidden last-of-type:[display:-webkit-box] last-of-type:min-h-12 last-of-type:max-w-[30em] last-of-type:[-webkit-box-orient:vertical] last-of-type:[-webkit-line-clamp:2] motion-reduce:transition-none!"
            >
              Repaired bikes go back on the same bike that brings the next one in.
            </p>
            <a
              className="inline-flex items-center justify-center h-11 mt-4 py-0 px-5 rounded-full bg-[color-mix(in_srgb,var(--ink-strong)_7%,transparent)] no-underline text-[16px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) whitespace-nowrap transition-[background-color] duration-150 ease-[ease] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] after:inset-0 after:absolute hover:bg-[color-mix(in_srgb,var(--ink-strong)_12%,transparent)] motion-reduce:transition-none!"
              href="#velo"
              data-part="velo-noord"
            >
              Read it
            </a>
          </article>
          <article className="motion-reduce:transition-none!">
            <p
              className="flex justify-between gap-3 mx-0 mt-0 mb-2 p-0 overflow-hidden text-[16px] whitespace-nowrap last-of-type:overflow-hidden last-of-type:[display:-webkit-box] last-of-type:min-h-12 last-of-type:max-w-[30em] last-of-type:[-webkit-box-orient:vertical] last-of-type:[-webkit-line-clamp:2] motion-reduce:transition-none!"
            >
              <b className="font-medium text-(--ink-strong) motion-reduce:transition-none!">Ceramics</b>
              <span className="overflow-hidden text-ellipsis motion-reduce:transition-none!">2 Sep 2026</span>
            </p>
            <div
              className="relative block h-75 overflow-hidden bg-(--p) transition-[background-color] duration-400 ease-[ease] max-[860px]:h-62.5 [.is-on_&]:bg-(--k) motion-reduce:transition-none!"
            >
              <svg
                className="absolute left-1/2 top-1/2 block w-130 h-75 -mt-37.5 mr-0 mb-0 -ml-65 fill-none stroke-(--l) stroke-1 [stroke-opacity:.16] [.is-on_&]:stroke-(--kk) [.is-on_&]:[stroke-opacity:.3] motion-reduce:transition-none!"
                viewBox="0 0 520 300"
                aria-hidden="true"
              >
                <path
                  className="[stroke-dasharray:var(--n,0)] motion-reduce:transition-none!"
                  d="M200 20h120M214 20c0 60-94 84-94 190 0 50 50 90 140 90s140-40 140-90c0-106-94-130-94-190M132 160h256M121 220h278"
                />
              </svg>
              <strong
                className="absolute inset-0 grid items-center justify-items-center text-[24px]/none text-(--ink-strong) whitespace-nowrap transition-[color] duration-400 ease-[ease] [.is-on_&]:text-(--kk) motion-reduce:transition-none!"
                style={{ font: "400 24px/1 var(--font-mono)", letterSpacing: "-.06em" }}
              >
                studio klei
              </strong>
            </div>
            <h3
              className="mx-0 mb-0 mt-4 p-0 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong) motion-reduce:transition-none!"
            >
              Studio Klei
            </h3>
            <p
              className="m-0 p-0 last-of-type:overflow-hidden last-of-type:[display:-webkit-box] last-of-type:min-h-12 last-of-type:max-w-[30em] last-of-type:[-webkit-box-orient:vertical] last-of-type:[-webkit-line-clamp:2] motion-reduce:transition-none!"
            >
              Nothing broken since the driver knows where he can park.
            </p>
            <a
              className="inline-flex items-center justify-center h-11 mt-4 py-0 px-5 rounded-full bg-[color-mix(in_srgb,var(--ink-strong)_7%,transparent)] no-underline text-[16px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) whitespace-nowrap transition-[background-color] duration-150 ease-[ease] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] after:inset-0 after:absolute hover:bg-[color-mix(in_srgb,var(--ink-strong)_12%,transparent)] motion-reduce:transition-none!"
              href="#klei"
              data-part="studio-klei"
            >
              Read it
            </a>
          </article>
        </div>
      </section>
    </div>
  );
}
