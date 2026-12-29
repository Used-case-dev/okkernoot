// @ts-nocheck
"use client";
/* QuoteCards from Okkernoot, https://okkernoot.dev/lib/#/c/QuoteCards. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function QuoteCards() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    const B = [...queryAll(".x-qc button")];
    const zo = new IntersectionObserver(
      (e) => e.forEach((x) => x.target.classList.toggle("vol", x.intersectionRatio > 0.96)),
      { root: query(".x-qc-r"), threshold: [0, 0.5, 0.96, 1] },
    );
    B.forEach((x) => zo.observe(x));
    B.forEach(
      (b) =>
        (b.onclick = () => {
          const o = b.getAttribute("aria-expanded") !== "true";
          B.forEach((x) => x.setAttribute("aria-expanded", o && x === b));
        }),
    );
  }), []);
  return (
    <div className="okk" data-okk="QuoteCards" ref={root}>
      <section className="cf-k cf-kd x-qc py-16 px-0 bg-(--surface) text-white">
        <div
          className="x-qc-r flex gap-5 py-0 px-[max(20px,calc(50%_-_500px))] overflow-x-auto [scrollbar-width:none] [scroll-snap-type:x_mandatory] [scroll-padding:0_max(20px,calc(50%_-_500px))]"
        >
          <button
            className="relative flex-[1_0_300px] h-127 overflow-hidden rounded-[24px] text-left snap-start isolate before:inset-0 before:absolute before:-z-1 before:bg-[linear-gradient(#0000004d,#0000_26%,#0000_46%,#000000b3)] active:opacity-72"
            data-part="quote"
            aria-expanded="false"
          >
            <img
              className="absolute inset-[-6%] -z-2 size-[112%] max-w-none object-cover [transition:transform_1.6s_cubic-bezier(0.2,0.7,0.2,1),filter_0.8s] [filter:blur(var(--b))] [button:hover_&]:transform-[scale(1.08)]"
              style={{ "--b": "3px" }}
              src="https://okkernoot.dev/lib/media/scenes/haze-dune.jpg"
              alt=""
            />
            <span
              className="absolute left-5.5 top-5 flex items-center gap-2 text-[14px] opacity-0 transition-opacity duration-350 ease-[ease] before:size-[7px] before:rounded-full before:bg-white [.vol_&]:opacity-100"
            >
              Northern Daily
            </span>
            <p
              className="absolute left-5.5 right-6 bottom-6 text-[20px]/[1.25] tracking-[-.02em] opacity-0 transition-opacity duration-350 ease-[ease] [.vol_&]:opacity-100"
            >
              “A thermostat you forget after a week, and that is the point.”<small
                className="grid grid-rows-[0fr] text-[14px]/[1.45] tracking-normal text-[#ffffffd9] opacity-0 transition-all duration-450 ease-[cubic-bezier(0.2,0.8,0.2,1)] [[aria-expanded=true]_&]:grid-rows-[1fr] [[aria-expanded=true]_&]:opacity-100 [[aria-expanded=true]_&]:mt-3"
              >
                <i className="min-h-0 overflow-hidden not-italic">From a test of twelve smart thermostats, 14 November.</i>
              </small>
            </p>
          </button>
          <button
            className="relative flex-[1_0_300px] h-127 overflow-hidden rounded-[24px] text-left snap-start isolate before:inset-0 before:absolute before:-z-1 before:bg-[linear-gradient(#0000004d,#0000_26%,#0000_46%,#000000b3)] active:opacity-72"
            data-part="quote"
            aria-expanded="false"
          >
            <img
              className="absolute inset-[-6%] -z-2 size-[112%] max-w-none object-cover [transition:transform_1.6s_cubic-bezier(0.2,0.7,0.2,1),filter_0.8s] [filter:blur(var(--b))] [button:hover_&]:transform-[scale(1.08)]"
              style={{ "--b": "9px" }}
              src="https://okkernoot.dev/lib/media/scenes/haze-forest.jpg"
              alt=""
            />
            <span
              className="absolute left-5.5 top-5 flex items-center gap-2 text-[14px] opacity-0 transition-opacity duration-350 ease-[ease] before:size-[7px] before:rounded-full before:bg-white [.vol_&]:opacity-100"
            >
              Home Guide
            </span>
            <p
              className="absolute left-5.5 right-6 bottom-6 text-[20px]/[1.25] tracking-[-.02em] opacity-0 transition-opacity duration-350 ease-[ease] [.vol_&]:opacity-100"
            >
              “The only one that explains why it does something.”<small
                className="grid grid-rows-[0fr] text-[14px]/[1.45] tracking-normal text-[#ffffffd9] opacity-0 transition-all duration-450 ease-[cubic-bezier(0.2,0.8,0.2,1)] [[aria-expanded=true]_&]:grid-rows-[1fr] [[aria-expanded=true]_&]:opacity-100 [[aria-expanded=true]_&]:mt-3"
              >
                <i className="min-h-0 overflow-hidden not-italic">Recommended buy in the winter issue, under 200 euros.</i>
              </small>
            </p>
          </button>
          <button
            className="relative flex-[1_0_300px] h-127 overflow-hidden rounded-[24px] text-left snap-start isolate before:inset-0 before:absolute before:-z-1 before:bg-[linear-gradient(#0000004d,#0000_26%,#0000_46%,#000000b3)] active:opacity-72"
            data-part="quote"
            aria-expanded="false"
          >
            <img
              className="absolute inset-[-6%] -z-2 size-[112%] max-w-none object-cover [transition:transform_1.6s_cubic-bezier(0.2,0.7,0.2,1),filter_0.8s] [filter:blur(var(--b))] [button:hover_&]:transform-[scale(1.08)]"
              style={{ "--b": "4px" }}
              src="https://okkernoot.dev/lib/media/scenes/haze-flower.jpg"
              alt=""
            />
            <span
              className="absolute left-5.5 top-5 flex items-center gap-2 text-[14px] opacity-0 transition-opacity duration-350 ease-[ease] before:size-[7px] before:rounded-full before:bg-white [.vol_&]:opacity-100"
            >
              Installer, Assen
            </span>
            <p
              className="absolute left-5.5 right-6 bottom-6 text-[20px]/[1.25] tracking-[-.02em] opacity-0 transition-opacity duration-350 ease-[ease] [.vol_&]:opacity-100"
            >
              “I fit four a day and never get a call back.”<small
                className="grid grid-rows-[0fr] text-[14px]/[1.45] tracking-normal text-[#ffffffd9] opacity-0 transition-all duration-450 ease-[cubic-bezier(0.2,0.8,0.2,1)] [[aria-expanded=true]_&]:grid-rows-[1fr] [[aria-expanded=true]_&]:opacity-100 [[aria-expanded=true]_&]:mt-3"
              >
                <i className="min-h-0 overflow-hidden not-italic">Jelle Postma has been fitting them in Drenthe since March.</i>
              </small>
            </p>
          </button>
        </div>
      </section>
    </div>
  );
}
