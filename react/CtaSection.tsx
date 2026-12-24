// @ts-nocheck
"use client";
/* CtaSection from Okkernoot, https://okkernoot.dev/lib/#/c/CtaSection. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function CtaSection() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    (function () { var w = query("#x-ct"), b = w.querySelector("button"); b.onpointerenter = b.onfocus = function () { w.classList.add("go"); }; b.onpointerleave = b.onblur = function () { w.classList.remove("go"); }; })();
  }), []);
  return (
    <div className="okk" data-okk="CtaSection" ref={root}>
      <section
        className="x-ct w-full max-w-240 my-0 mx-auto px-7 pt-21 pb-20 text-[16px]/[25px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal] max-[600px]:px-5 max-[600px]:pt-15 max-[600px]:pb-14"
        id="x-ct"
      >
        <h2
          className="mx-0 mt-0 mb-9.5 font-normal tracking-[-.058em] text-(--ink-strong) text-balance text-[length:clamp(36px,6.4vw,72px)]/[1.14] motion-reduce:animate-none! motion-reduce:transition-none!"
        >
          Your shop{" "}<span
            className="s relative inline-block w-[1.22em] h-[1em] my-0 mx-[.02em] [vertical-align:-.14em] cursor-pointer motion-reduce:animate-none! motion-reduce:transition-none!"
          >
            <img
              className="absolute left-1/2 top-1/2 size-[1.3em] m-[-.65em] object-contain transition-[transform] duration-700 ease-(--spring) [span:hover_&]:transform-[translateY(-.1em)_scale(1.12)] [.x-ct.go_&]:transform-[translateY(-.13em)_scale(1.12)] [.s:hover_&]:transform-[translateY(-.13em)_scale(1.12)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/realistic/storefront.webp"
              alt=""
            />
          </span>{" "}can be open in four minutes{" "}<span
            className="c relative inline-block w-[1.22em] h-[1em] my-0 mx-[.02em] [vertical-align:-.14em] cursor-pointer motion-reduce:animate-none! motion-reduce:transition-none!"
          >
            <img
              className="absolute left-1/2 top-1/2 size-[1.3em] m-[-.65em] object-contain transition-[transform] duration-700 ease-(--spring) [span:hover_&]:transform-[translateY(-.1em)_scale(1.12)] [.x-ct.go_&]:animate-[x-ct-r_.55s_linear] [.c:hover_&]:animate-[x-ct-r_.55s_linear] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/realistic/alarm-clock.webp"
              alt=""
            />
          </span>{" "}and the key{" "}<span
            className="k relative inline-block w-[1.22em] h-[1em] my-0 mx-[.02em] [vertical-align:-.14em] cursor-pointer motion-reduce:animate-none! motion-reduce:transition-none!"
          >
            <img
              className="absolute left-1/2 top-1/2 size-[1.3em] m-[-.65em] object-contain transition-[transform] duration-700 ease-(--spring) origin-[34%_34%] [span:hover_&]:transform-[translateY(-.1em)_scale(1.12)] [.x-ct.go_&]:transform-[rotate(-74deg)] [.k:hover_&]:transform-[rotate(-74deg)] motion-reduce:animate-none! motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/realistic/key.webp"
              alt=""
            />
          </span>{" "}is yours
        </h2>
        <div
          className="flex flex-wrap items-center justify-center gap-y-3 gap-x-5 motion-reduce:animate-none! motion-reduce:transition-none!"
        >
          <button
            data-part="open-my-shop"
            className="relative inline-flex items-center justify-center gap-[9px] h-13.5 py-0 px-7.5 rounded-[27px] border-0 bg-(--action) font-medium whitespace-nowrap text-(--on-action) text-[16px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s] motion-reduce:animate-none! motion-reduce:transition-none!"
            type="button"
          >
            Open my shop
          </button>
          <span className="motion-reduce:animate-none! motion-reduce:transition-none!">Free until your tenth order</span>
        </div>
      </section>
    </div>
  );
}
