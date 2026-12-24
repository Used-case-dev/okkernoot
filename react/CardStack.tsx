// @ts-nocheck
"use client";
/* CardStack from Okkernoot, https://okkernoot.dev/lib/#/c/CardStack. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function CardStack() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    var s = query("#cs"),
      cards = [].slice.call(s.children);
    function lay() {
      cards.forEach(function (c, i) {
        c.style.zIndex = cards.length - i;
        c.style.transform = "translateY(" + i * 12 + "px) scale(" + (1 - i * 0.05) + ")";
        c.style.opacity = i > 3 ? 0 : 1;
      });
    }
    function next(dir) {
      var top = cards[0];
      top.style.transform = "translateX(" + dir * 120 + "%) rotate(" + dir * 12 + "deg)";
      top.style.opacity = 0;
      setTimeout(function () {
        cards.push(cards.shift());
        lay();
      }, 260);
    }
    function prev() {
      cards.unshift(cards.pop());
      var c = cards[0];
      c.style.transition = "none";
      c.style.transform = "translateX(-120%) rotate(-12deg)";
      c.style.opacity = 0;
      c.offsetWidth;
      c.style.transition = "";
      lay();
    }
    var x0 = 0,
      dx = 0,
      drag = null;
    s.addEventListener("pointerdown", function (e) {
      drag = cards[0];
      x0 = e.clientX;
      dx = 0;
      drag.setPointerCapture(e.pointerId);
      drag.classList.add("is-drag");
    });
    s.addEventListener("pointermove", function (e) {
      if (!drag) return;
      dx = e.clientX - x0;
      drag.style.transform = "translateX(" + dx + "px) rotate(" + dx / 20 + "deg)";
    });
    s.addEventListener("pointerup", function () {
      if (!drag) return;
      drag.classList.remove("is-drag");
      var d = drag;
      drag = null;
      if (Math.abs(dx) > 80) next(dx > 0 ? 1 : -1);
      else lay();
    });
    queryAll("[data-m]").forEach(function (b) {
      b.onclick = function () {
        if (+b.dataset.m > 0) next(1);
        else prev();
      };
    });
    lay();
  }), []);
  return (
    <div className="okk" data-okk="CardStack" ref={root}>
      <div
        style={{ padding: "28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}
      >
        <div className="relative w-70 h-85" id="cs">
          <figure
            className="absolute inset-0 overflow-hidden rounded-[20px] bg-(--surface-sunk) shadow-[0_10px_30px_rgba(10,10,11,.1)] [transition:transform_460ms_var(--ease-out),opacity_300ms] touch-none cursor-grab [&.is-drag]:transition-none [&.is-drag]:cursor-grabbing"
            data-part="card"
            data-drag=""
            style={{ margin: "0" }}
          >
            <img
              className="block size-full object-cover pointer-events-none"
              src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg"
              alt=""
            />
            <figcaption
              className="absolute inset-x-0 bottom-0 px-4 pt-10 pb-3.5 bg-[linear-gradient(to_top,rgba(0,0,0,.55),transparent)] text-[15px]/[20px] text-white font-normal [font-feature-settings:normal]"
            >
              Morning class in the sun<span className="block text-[12.5px] opacity-80">Every Tuesday 07:30</span>
            </figcaption>
          </figure>
          <figure
            className="absolute inset-0 overflow-hidden rounded-[20px] bg-(--surface-sunk) shadow-[0_10px_30px_rgba(10,10,11,.1)] [transition:transform_460ms_var(--ease-out),opacity_300ms] touch-none cursor-grab [&.is-drag]:transition-none [&.is-drag]:cursor-grabbing"
            data-part="card"
            data-drag=""
            style={{ margin: "0" }}
          >
            <img
              className="block size-full object-cover pointer-events-none"
              src="https://okkernoot.dev/lib/media/photos/sky-woman.jpg"
              alt=""
            />
            <figcaption
              className="absolute inset-x-0 bottom-0 px-4 pt-10 pb-3.5 bg-[linear-gradient(to_top,rgba(0,0,0,.55),transparent)] text-[15px]/[20px] text-white font-normal [font-feature-settings:normal]"
            >
              Breathwork on the roof<span className="block text-[12.5px] opacity-80">Friday 18:00</span>
            </figcaption>
          </figure>
          <figure
            className="absolute inset-0 overflow-hidden rounded-[20px] bg-(--surface-sunk) shadow-[0_10px_30px_rgba(10,10,11,.1)] [transition:transform_460ms_var(--ease-out),opacity_300ms] touch-none cursor-grab [&.is-drag]:transition-none [&.is-drag]:cursor-grabbing"
            data-part="card"
            data-drag=""
            style={{ margin: "0" }}
          >
            <img
              className="block size-full object-cover pointer-events-none"
              src="https://okkernoot.dev/lib/media/photos/home-living.jpg"
              alt=""
            />
            <figcaption
              className="absolute inset-x-0 bottom-0 px-4 pt-10 pb-3.5 bg-[linear-gradient(to_top,rgba(0,0,0,.55),transparent)] text-[15px]/[20px] text-white font-normal [font-feature-settings:normal]"
            >
              Yin by candlelight<span className="block text-[12.5px] opacity-80">Sunday 19:30</span>
            </figcaption>
          </figure>
          <figure
            className="absolute inset-0 overflow-hidden rounded-[20px] bg-(--surface-sunk) shadow-[0_10px_30px_rgba(10,10,11,.1)] [transition:transform_460ms_var(--ease-out),opacity_300ms] touch-none cursor-grab [&.is-drag]:transition-none [&.is-drag]:cursor-grabbing"
            data-part="card"
            data-drag=""
            style={{ margin: "0" }}
          >
            <img
              className="block size-full object-cover pointer-events-none"
              src="https://okkernoot.dev/lib/media/photos/cafe-latte.jpg"
              alt=""
            />
            <figcaption
              className="absolute inset-x-0 bottom-0 px-4 pt-10 pb-3.5 bg-[linear-gradient(to_top,rgba(0,0,0,.55),transparent)] text-[15px]/[20px] text-white font-normal [font-feature-settings:normal]"
            >
              Tea after class<span className="block text-[12.5px] opacity-80">Every day</span>
            </figcaption>
          </figure>
        </div>
        <div style={{ display: "flex", gap: "6px" }}>
          <button
            data-part="previous"
            className="cf-ib relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
            type="button"
            data-tip="Previous"
            aria-label="Previous"
            data-m="-1"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m14 6-6 6 6 6" />
            </svg>
          </button>
          <button
            data-part="next"
            className="cf-ib relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
            type="button"
            data-tip="Next"
            aria-label="Next"
            data-m="1"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m10 6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
