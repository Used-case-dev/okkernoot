// @ts-nocheck
"use client";
/* Carousel from Okkernoot, https://okkernoot.dev/lib/#/c/Carousel. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Carousel() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var c = query("#car"),
      t = c.querySelector(".cf-carousel-track"),
      items = t.children,
      dots = c.querySelector(".cf-carousel-dots"),
      bs = c.querySelectorAll("[data-m]");
    for (var i = 0; i < items.length; i++) dots.appendChild(document.createElement("i"));
    function cur() {
      var x = t.scrollLeft,
        best = 0;
      for (var i = 0; i < items.length; i++)
        if (Math.abs(items[i].offsetLeft - t.offsetLeft - x) < Math.abs(items[best].offsetLeft - t.offsetLeft - x))
          best = i;
      return best;
    }
    function draw() {
      var k = cur();
      dots.querySelectorAll("i").forEach(function (d, i) {
        d.classList.toggle("on", i === k);
      });
      bs[0].disabled = t.scrollLeft < 4;
      bs[1].disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
    }
    c.addEventListener("click", function (e) {
      var b = e.target.closest("[data-m]");
      if (!b) return;
      var k = Math.max(0, Math.min(items.length - 1, cur() + +b.dataset.m));
      t.scrollLeft = items[k].offsetLeft - t.offsetLeft;
    });
    t.addEventListener("scroll", function () {
      requestAnimationFrame(draw);
    });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        bs[e.key === "ArrowRight" ? 1 : 0].click();
      }
    });
    draw();
  }), []);
  return (
    <div className="okk" data-okk="Carousel" ref={root}>
      <div style={{ padding: "24px 28px" }}>
        <div className="relative" id="car">
          <div className="flex items-center gap-1 mb-3 [&>:first-child]:mr-auto">
            <div
              className="m-0 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
            >
              New in
            </div>
            <button
              data-part="previous"
              className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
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
              className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
              type="button"
              data-tip="Next"
              data-tip-align="end"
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
          <div
            className="cf-carousel-track flex gap-3 pb-0.5 overflow-x-auto [scroll-snap-type:x_mandatory] [scroll-behavior:smooth] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            tabIndex={0}
            aria-label="Products"
          >
            <div className="flex-[0_0_min(300px,78%)] snap-start">
              <img
                className="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
                src="https://okkernoot.dev/lib/media/products/chair.jpg"
                alt="Oak chair"
              />
              <b
                className="block mt-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
              >
                Oak chair
              </b>
              <span
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                $289
              </span>
            </div>
            <div className="flex-[0_0_min(300px,78%)] snap-start">
              <img
                className="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
                src="https://okkernoot.dev/lib/media/products/vase.jpg"
                alt="Clay vase"
              />
              <b
                className="block mt-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
              >
                Clay vase
              </b>
              <span
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                $64
              </span>
            </div>
            <div className="flex-[0_0_min(300px,78%)] snap-start">
              <img
                className="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
                src="https://okkernoot.dev/lib/media/products/headphones.jpg"
                alt="Headphones"
              />
              <b
                className="block mt-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
              >
                Headphones
              </b>
              <span
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                $179
              </span>
            </div>
            <div className="flex-[0_0_min(300px,78%)] snap-start">
              <img
                className="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
                src="https://okkernoot.dev/lib/media/products/plant.jpg"
                alt="Potted plant"
              />
              <b
                className="block mt-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
              >
                Potted plant
              </b>
              <span
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                $38
              </span>
            </div>
            <div className="flex-[0_0_min(300px,78%)] snap-start">
              <img
                className="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
                src="https://okkernoot.dev/lib/media/products/backpack.jpg"
                alt="Backpack"
              />
              <b
                className="block mt-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
              >
                Canvas backpack
              </b>
              <span
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                $119
              </span>
            </div>
            <div className="flex-[0_0_min(300px,78%)] snap-start">
              <img
                className="block w-full aspect-[4/5] rounded-(--radius-lg) bg-(--surface-sunk) object-cover"
                src="https://okkernoot.dev/lib/media/products/sneaker.jpg"
                alt="Sneaker"
              />
              <b
                className="block mt-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
              >
                White sneaker
              </b>
              <span
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                $139
              </span>
            </div>
          </div>
          <div
            className="cf-carousel-dots flex justify-center gap-1.5 mt-4 [&_i]:w-3.5 [&_i]:h-px [&_i]:bg-(--surface-hover) [&_i]:[transition:width_var(--dur-base)_var(--ease-out),background-color_var(--dur-base)] [&_i.on]:w-5 [&_i.on]:bg-(--ink-strong)"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
