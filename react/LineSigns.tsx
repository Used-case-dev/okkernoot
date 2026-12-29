// @ts-nocheck
"use client";
/* LineSigns from Okkernoot, https://okkernoot.dev/lib/#/c/LineSigns. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function LineSigns() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    /* A phone cannot point at something, so there the drawing in the middle of the screen moves. */
    (function () { if (matchMedia("(hover: hover)").matches) return; var o = new IntersectionObserver(function (e) { e.forEach(function (x) { x.target.classList.toggle("is-on", x.isIntersecting); }); }, { rootMargin: "-35% 0px -35% 0px" }); queryAll("#ls li").forEach(function (l) { o.observe(l); }); })();
  }), []);
  return (
    <div className="okk" data-okk="LineSigns" ref={root}>
      <section
        className="relative grid grid-cols-4 gap-4 max-w-290 my-0 mx-auto py-[clamp(28px,5vw,64px)] px-6 text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-muted) [--p:#f2f2ef] [--k:#171717] [--kk:#fff] [--l:var(--ink-strong)] [--h:color-mix(in_srgb,var(--ink-strong)_11%,transparent)] [font-feature-settings:normal] max-[860px]:py-8 max-[860px]:px-4 max-[860px]:block [[data-theme=dark]_&]:[--p:#1c1c1b] [[data-theme=dark]_&]:[--k:#ebebe8] [[data-theme=dark]_&]:[--kk:#0d0d0d]"
        id="ls"
      >
        <h2
          className="sticky top-10 m-0 p-0 font-medium tracking-[-.035em] text-(--ink-strong) text-balance [align-self:start] text-[length:clamp(24px,2.3vw,32px)]/[1.13] max-[860px]:static"
        >
          Why shops drive their own rounds{" "}<span className="block text-(--ink-faint)">instead of handing them over</span>
        </h2>
        <ul
          className="grid grid-cols-3 col-[2_/_5] gap-y-16 gap-x-4 m-0 p-0 list-none max-[860px]:grid-cols-2 max-[860px]:gap-y-8 max-[860px]:gap-x-3 max-[860px]:mt-8"
        >
          <li
            className="flex flex-col justify-between min-h-60 pt-4 shadow-[0_-1px_0_var(--h)] max-[860px]:gap-5 max-[860px]:min-h-59"
          >
            <div
              className="data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
            >
              <h3
                className="m-0 p-0 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong) data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                You choose the order
              </h3>
              <p
                className="max-w-[17em] m-0 p-0 text-[16px]/[24px] text-pretty data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                Fresh bread first, the heavy boxes last, or whatever suits you.
              </p>
            </div>
            <svg
              className="block w-32 h-26 overflow-visible fill-none stroke-(--l) stroke-1 data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              viewBox="0 0 128 104"
              aria-hidden="true"
            >
              <path
                className="[stroke-dasharray:5_5] [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M20 58C20 16 64 16 64 58M64 80c0 32 44 32 44 0"
              />
              <path
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M59 52l5 6 5-6M103 86l5-6 5 6"
                strokeLinejoin="round"
              />
              <g
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                data-m=""
                style={{ "--m": "translateX(44px)" }}
              >
                <rect
                  x="4"
                  y="58"
                  width="32"
                  height="22"
                  className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
                <path
                  className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                  d="M16 58v7h8v-7"
                />
              </g>
              <g
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                data-m=""
                style={{ "--m": "translateX(44px)" }}
              >
                <rect
                  x="48"
                  y="58"
                  width="32"
                  height="22"
                  className="fill-(--l) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
              </g>
              <g
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                data-m=""
                style={{ "--m": "translateX(-88px)" }}
              >
                <rect
                  x="92"
                  y="58"
                  width="32"
                  height="22"
                  className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
              </g>
            </svg>
          </li>
          <li
            className="flex flex-col justify-between min-h-60 pt-4 shadow-[0_-1px_0_var(--h)] max-[860px]:gap-5 max-[860px]:min-h-59"
          >
            <div
              className="data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
            >
              <h3
                className="m-0 p-0 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong) data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                Your own face at the door
              </h3>
              <p
                className="max-w-[17em] m-0 p-0 text-[16px]/[24px] text-pretty data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                Customers see the person who made it, and not a courier in a hurry.
              </p>
            </div>
            <svg
              className="block w-32 h-26 overflow-visible fill-none stroke-(--l) stroke-1 data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              viewBox="0 0 128 104"
              aria-hidden="true"
            >
              <path
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M20 104V6h62v98M0 104H128"
              />
              <path
                className="[stroke-dasharray:5_5] [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M20 6h62v98"
              />
              <path
                className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                data-m=""
                style={{ "--m": "skewY(0deg) scaleX(.62)", transformOrigin: "20px 50px", transformBox: "view-box" }}
                d="M20 6h62v98H20z"
              />
              <circle
                cx="104"
                cy="62"
                r="9"
                className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              />
              <path
                className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M88 104c0-16 6-26 16-26s16 10 16 26z"
              />
              <g
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                data-m=""
                style={{ "--m": "translateX(-24px)" }}
              >
                <circle
                  cx="72"
                  cy="58"
                  r="2.500"
                  className="fill-(--l) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
              </g>
            </svg>
          </li>
          <li
            className="flex flex-col justify-between min-h-60 pt-4 shadow-[0_-1px_0_var(--h)] max-[860px]:gap-5 max-[860px]:min-h-59"
          >
            <div
              className="data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
            >
              <h3
                className="m-0 p-0 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong) data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                Everything on one road
              </h3>
              <p
                className="max-w-[17em] m-0 p-0 text-[16px]/[24px] text-pretty data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                Web shop, market and regulars go along in the same van.
              </p>
            </div>
            <svg
              className="block w-32 h-26 overflow-visible fill-none stroke-(--l) stroke-1 data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              viewBox="0 0 128 104"
              aria-hidden="true"
            >
              <path
                className="[transform-box:view-box] [stroke-dasharray:5_5] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] [li:hover_&]:animate-[xls_.7s_linear_infinite] [li.is-on_&]:animate-[xls_.7s_linear_infinite] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M0 12H30C58 12 50 52 78 52M0 92H30C58 92 50 52 78 52"
              />
              <path
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M0 52H128"
              />
              <circle
                cx="4"
                cy="12"
                r="4"
                className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              />
              <circle
                cx="4"
                cy="52"
                r="4"
                className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              />
              <circle
                cx="4"
                cy="92"
                r="4"
                className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              />
              <g
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                data-m=""
                style={{ "--m": "translateX(18px)" }}
              >
                <path
                  className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                  d="M74 38h24v22H74zM98 45h8l5 7v8H98z"
                />
                <circle
                  cx="82"
                  cy="61"
                  r="4"
                  className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
                <circle
                  cx="103"
                  cy="61"
                  r="4"
                  className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
              </g>
            </svg>
          </li>
          <li
            className="flex flex-col justify-between min-h-60 pt-4 shadow-[0_-1px_0_var(--h)] max-[860px]:gap-5 max-[860px]:min-h-59"
          >
            <div
              className="data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
            >
              <h3
                className="m-0 p-0 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong) data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                Close by comes first
              </h3>
              <p
                className="max-w-[17em] m-0 p-0 text-[16px]/[24px] text-pretty data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                The tool looks for neighbours, so you do not drive back for one box.
              </p>
            </div>
            <svg
              className="block w-32 h-26 overflow-visible fill-none stroke-(--l) stroke-1 data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              viewBox="0 0 128 104"
              aria-hidden="true"
            >
              <path
                className="[transform-box:view-box] [stroke-dasharray:5_5] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] [li:hover_&]:animate-[xls_.7s_linear_infinite] [li.is-on_&]:animate-[xls_.7s_linear_infinite] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M22 78C2 58 14 22 42 20s44-4 58 18 6 52-22 54-42-2-56-14z"
              />
              <g
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                strokeLinejoin="round"
              >
                <path
                  className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                  d="M28 52l10-9 10 9v14H28zM56 38l10-9 10 9v14H56zM76 68l10-9 10 9v14H76z"
                />
                <path
                  className="fill-(--l) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                  d="M50 74l7-6 7 6v10H50z"
                />
              </g>
              <g
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                data-m=""
                style={{ "--m": "translate(-12px, 10px)" }}
              >
                <path
                  className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                  d="M112 8l8-7 8 7v11h-16z"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </li>
          <li
            className="flex flex-col justify-between min-h-60 pt-4 shadow-[0_-1px_0_var(--h)] max-[860px]:gap-5 max-[860px]:min-h-59"
          >
            <div
              className="data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
            >
              <h3
                className="m-0 p-0 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong) data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                Room for one more
              </h3>
              <p
                className="max-w-[17em] m-0 p-0 text-[16px]/[24px] text-pretty data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                An order at nine can still come along at ten, if it fits.
              </p>
            </div>
            <svg
              className="block w-32 h-26 overflow-visible fill-none stroke-(--l) stroke-1 data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              viewBox="0 0 128 104"
              aria-hidden="true"
            >
              <path
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M8 34v62h112V34"
              />
              <rect
                x="16"
                y="62"
                width="30"
                height="34"
                className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              />
              <rect
                x="46"
                y="48"
                width="36"
                height="48"
                className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              />
              <path
                className="[stroke-dasharray:5_5] [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M82 62h30v34H82z"
              />
              <g
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                data-m=""
                style={{ "--m": "translateY(62px)" }}
              >
                <rect
                  x="82"
                  y="0"
                  width="30"
                  height="34"
                  className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
                <path
                  className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                  d="M93 0v10h8V0"
                />
              </g>
            </svg>
          </li>
          <li
            className="flex flex-col justify-between min-h-60 pt-4 shadow-[0_-1px_0_var(--h)] max-[860px]:gap-5 max-[860px]:min-h-59"
          >
            <div
              className="data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
            >
              <h3
                className="m-0 p-0 text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong) data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                Grows van by van
              </h3>
              <p
                className="max-w-[17em] m-0 p-0 text-[16px]/[24px] text-pretty data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                Start with a cargo bike. A second driver is one line in the list.
              </p>
            </div>
            <svg
              className="block w-32 h-26 overflow-visible fill-none stroke-(--l) stroke-1 data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              viewBox="0 0 128 104"
              aria-hidden="true"
            >
              <path
                className="[stroke-dasharray:5_5] [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                d="M8 96 120 12"
              />
              <rect
                x="0"
                y="84"
                width="20"
                height="20"
                className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
              />
              <g
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                data-m=""
                style={{ "--m": "translate(6px, -14px)" }}
              >
                <rect
                  x="40"
                  y="58"
                  width="26"
                  height="26"
                  className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
              </g>
              <g
                className="[transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                data-m=""
                style={{ "--m": "translate(4px, -22px)" }}
              >
                <rect
                  x="82"
                  y="30"
                  width="34"
                  height="34"
                  className="fill-(--surface) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
                <rect
                  x="95"
                  y="43"
                  width="8"
                  height="8"
                  className="fill-(--l) [transform-box:view-box] data-m:transition-[transform] data-m:duration-700 data-m:ease-[cubic-bezier(.3,0,.1,1)] [li:hover_&[data-m]]:[transform:var(--m)] [li.is-on_&[data-m]]:[transform:var(--m)] motion-reduce:animate-none! motion-reduce:transition-none!"
                />
              </g>
            </svg>
          </li>
        </ul>
      </section>
    </div>
  );
}
