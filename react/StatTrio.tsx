// @ts-nocheck
"use client";
/* StatTrio from Okkernoot, https://okkernoot.dev/lib/#/c/StatTrio. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function StatTrio() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#s3"),
      b = w.querySelector(".cf-s3-b"),
      A = [21, 24, 19, 30, 34, 42, 47, 54],
      na = w.querySelector("[data-a]"),
      B = [2.1, 2.3, 2, 2.6, 3.1, 2.9, 3.6, 3.4, 4.1, 4.3, 4.8],
      nb = w.querySelector("[data-b]"),
      c = w.querySelector("[data-c]"),
      u = c.querySelector("u"),
      P = c.querySelectorAll("path");
    b.innerHTML = A.map(function (v, i) {
      return (
        '<button data-part=period type="button" style="--h:' +
        v / 54 +
        ";--i:" +
        i +
        '" class="' +
        (i === A.length - 1 ? "on" : "") +
        '" aria-label="Week ' +
        (44 + i) +
        ", " +
        v +
        ' requests"></button>'
      );
    }).join("");
    function pick(i) {
      na.textContent = A[i];
      [].forEach.call(b.children, function (x, j) {
        x.classList.toggle("on", j === i);
      });
    }
    b.addEventListener("pointerover", function (e) {
      var i = [].indexOf.call(b.children, e.target);
      if (i >= 0) pick(i);
    });
    b.addEventListener("focusin", function (e) {
      pick([].indexOf.call(b.children, e.target));
    });
    b.addEventListener("pointerleave", function () {
      pick(A.length - 1);
    });
    function y(v) {
      return 100 - ((v - 1.4) / 3.6) * 100;
    }
    var n = B.length - 1,
      d = "M0 " + y(B[0]);
    for (var i = 1; i <= n; i++) {
      var x0 = ((i - 1) / n) * 100,
        x1 = (i / n) * 100;
      d += "C" + (x0 + x1) / 2 + " " + y(B[i - 1]) + " " + (x0 + x1) / 2 + " " + y(B[i]) + " " + x1 + " " + y(B[i]);
    }
    P[1].setAttribute("d", d);
    P[0].setAttribute("d", d + "L100 100L0 100Z");
    function at(f) {
      f = Math.max(0, Math.min(1, f));
      var i = Math.min(n - 1, Math.floor(f * n)),
        t = f * n - i;
      t = t * t * (3 - 2 * t);
      var v = B[i] + (B[i + 1] - B[i]) * t;
      u.style.setProperty("--x", f);
      u.style.setProperty("--y", y(v) / 100);
      nb.textContent = v.toFixed(1);
    }
    at(1);
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      at((e.clientX - r.left) / r.width);
    });
    c.addEventListener("pointerleave", function () {
      at(1);
    });
  }), []);
  return (
    <div className="okk" data-okk="StatTrio" ref={root}>
      <div
        className="grid grid-cols-3 gap-3 w-full max-w-270 my-0 mx-auto p-5 text-[15px]/[21px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[820px]:p-3.5 max-[820px]:grid-cols-[minmax(0,1fr)]"
        id="s3"
      >
        <article
          className="flex flex-col min-w-0 h-101 px-6 pt-6 pb-5.5 rounded-[30px] bg-(--surface-sunk) [--bg:#dfe9ff] [--fg:#1c4796] [--sd:#2a64dc] max-[820px]:h-89 [[data-theme=dark]_&]:[--bg:#1b2b49] [[data-theme=dark]_&]:[--fg:#b9d0ff] [[data-theme=dark]_&]:[--sd:#2f68de]"
        >
          <h3 className="m-0 text-[15px]/[21px] font-normal">Requests a week</h3>
          <b
            className="text-[46px]/[54px] font-normal tracking-[-.06em] text-(--ink-strong) tabular-nums"
            data-a=""
          >
            54
          </b>
          <p className="mx-0 mt-0.5 mb-0 text-(--ink-strong) text-balance">Since the form has only three questions.</p>
          <div
            className="cf-s3-b relative flex-1 flex items-end gap-[5px] min-h-0 mt-5.5 touch-pan-y [&_button]:p-0 [&_button]:rounded-[9px] [&_button]:border-0 [&_button]:flex-1 [&_button]:h-[calc(var(--h)_*_100%)] [&_button]:bg-(--bg) [&_button]:cursor-pointer [&_button]:origin-[bottom] [&_button]:animate-[cfS3_.7s_var(--ease-out)_backwards] [&_button]:[animation-delay:calc(var(--i)_*_45ms)] [&_button]:transition-[background-color] [&_button]:duration-200 [&_button]:ease-[ease] [&_u]:inset-y-0 [&_u]:absolute [&_u]:left-[calc(var(--x)_*_100%)] [&_u]:w-[1.5px] [&_u]:ml-[-.75px] [&_u]:bg-(--ink-faint) motion-reduce:[&&_button]:animate-none [&_svg_path]:fill-none [&_svg_path]:stroke-(--sd) [&_svg_path]:[stroke-width:2.5] [&_svg_path]:[stroke-linecap:round] [&_svg_path]:[stroke-linejoin:round] [&_svg_path]:[vector-effect:non-scaling-stroke] [&_u]:before:size-3 [&_u]:before:rounded-full [&_u]:before:absolute [&_u]:before:left-1/2 [&_u]:before:top-[calc(var(--y)_*_100%)] [&_u]:before:-mt-1.5 [&_u]:before:mr-0 [&_u]:before:mb-0 [&_u]:before:-ml-1.5 [&_u]:before:bg-(--sd) [&_u]:before:shadow-[0_0_0_4px_var(--surface-raised)] [&_button.on]:bg-(--sd)"
            role="group"
            aria-label="Requests per week"
          />
        </article>
        <article
          className="flex flex-col min-w-0 h-101 px-6 pt-6 pb-5.5 rounded-[30px] bg-(--surface-sunk) [--bg:#d8f1e0] [--fg:#175c38] [--sd:#1a7d4c] max-[820px]:h-89 [[data-theme=dark]_&]:[--bg:#17352a] [[data-theme=dark]_&]:[--fg:#a9e3c3] [[data-theme=dark]_&]:[--sd:#1d8050]"
        >
          <h3 className="m-0 text-[15px]/[21px] font-normal">Minutes on the page</h3>
          <b
            className="text-[46px]/[54px] font-normal tracking-[-.06em] text-(--ink-strong) tabular-nums"
            data-b=""
          >
            4.8
          </b>
          <p className="mx-0 mt-0.5 mb-0 text-(--ink-strong) text-balance">People stay for the photos of the work.</p>
          <div
            className="relative flex-1 min-h-0 mt-5.5 touch-pan-y [&_u]:inset-y-0 [&_u]:absolute [&_u]:left-[calc(var(--x)_*_100%)] [&_u]:w-[1.5px] [&_u]:ml-[-.75px] [&_u]:bg-(--ink-faint) [&_svg_path]:fill-none [&_svg_path]:stroke-(--sd) [&_svg_path]:[stroke-width:2.5] [&_svg_path]:[stroke-linecap:round] [&_svg_path]:[stroke-linejoin:round] [&_svg_path]:[vector-effect:non-scaling-stroke] [&_u]:before:size-3 [&_u]:before:rounded-full [&_u]:before:absolute [&_u]:before:left-1/2 [&_u]:before:top-[calc(var(--y)_*_100%)] [&_u]:before:-mt-1.5 [&_u]:before:mr-0 [&_u]:before:mb-0 [&_u]:before:-ml-1.5 [&_u]:before:bg-(--sd) [&_u]:before:shadow-[0_0_0_4px_var(--surface-raised)]"
            data-c=""
          >
            <svg
              className="absolute inset-0 size-full overflow-visible"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="[&&]:fill-(--bg) [&&]:stroke-none" />
              <path />
            </svg>
            <u />
          </div>
        </article>
        <article
          className="flex flex-col min-w-0 h-101 px-6 pt-6 pb-5.5 rounded-[30px] bg-(--surface-sunk) [--bg:#ffe5cc] [--fg:#8a4211] [--sd:#b94d0c] max-[820px]:h-89 [[data-theme=dark]_&]:[--bg:#41291a] [[data-theme=dark]_&]:[--fg:#ffcda3] [[data-theme=dark]_&]:[--sd:#b95813]"
        >
          <h3 className="m-0 text-[15px]/[21px] font-normal">Found through friends</h3>
          <b className="text-[46px]/[54px] font-normal tracking-[-.06em] text-(--ink-strong) tabular-nums">61%</b>
          <p className="mx-0 mt-0.5 mb-0 text-(--ink-strong) text-balance">More than all ads together.</p>
          <div
            className="relative flex-1 grid gap-3 min-h-0 mt-5.5 touch-pan-y [align-content:end] [&_u]:inset-y-0 [&_u]:absolute [&_u]:left-[calc(var(--x)_*_100%)] [&_u]:w-[1.5px] [&_u]:ml-[-.75px] [&_u]:bg-(--ink-faint) [&_svg_path]:fill-none [&_svg_path]:stroke-(--sd) [&_svg_path]:[stroke-width:2.5] [&_svg_path]:[stroke-linecap:round] [&_svg_path]:[stroke-linejoin:round] [&_svg_path]:[vector-effect:non-scaling-stroke] [&_u]:before:size-3 [&_u]:before:rounded-full [&_u]:before:absolute [&_u]:before:left-1/2 [&_u]:before:top-[calc(var(--y)_*_100%)] [&_u]:before:-mt-1.5 [&_u]:before:mr-0 [&_u]:before:mb-0 [&_u]:before:-ml-1.5 [&_u]:before:bg-(--sd) [&_u]:before:shadow-[0_0_0_4px_var(--surface-raised)]"
          >
            <div
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center h-11.5 py-0 px-[15px] rounded-[8px] bg-[linear-gradient(90deg,var(--bg)_calc(var(--v)_*_100%),var(--surface-sunk)_0)] text-(--fg) font-medium tabular-nums"
              style={{ "--v": "0.61" }}
            >
              <span>
                <img
                  className="inline-block size-[1.2em] my-0 mr-[.45em] ml-0 object-contain [vertical-align:-.24em]"
                  src="https://okkernoot.dev/lib/media/brands-color/whatsapp.svg"
                  alt=""
                />WhatsApp
              </span>61%
            </div>
            <div
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center h-11.5 mt-[-5px] py-0 px-[15px] rounded-[8px] bg-[linear-gradient(90deg,var(--bg)_calc(var(--v)_*_100%),var(--surface-sunk)_0)] text-(--fg) font-medium tabular-nums"
              style={{ "--v": "0.27" }}
            >
              <span>
                <img
                  className="inline-block size-[1.2em] my-0 mr-[.45em] ml-0 object-contain [vertical-align:-.24em]"
                  src="https://okkernoot.dev/lib/media/brands-color/google.svg"
                  alt=""
                />Google
              </span>27%
            </div>
            <div
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center h-11.5 mt-[-5px] py-0 px-[15px] rounded-[8px] bg-[linear-gradient(90deg,var(--bg)_calc(var(--v)_*_100%),var(--surface-sunk)_0)] text-(--fg) font-medium tabular-nums"
              style={{ "--v": "0.12" }}
            >
              <span>
                <img
                  className="inline-block size-[1.2em] my-0 mr-[.45em] ml-0 object-contain [vertical-align:-.24em]"
                  src="https://okkernoot.dev/lib/media/brands-color/instagram.svg"
                  alt=""
                />Instagram ads
              </span>12%
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
