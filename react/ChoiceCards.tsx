// @ts-nocheck
"use client";
/* ChoiceCards from Okkernoot, https://okkernoot.dev/lib/#/c/ChoiceCards. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ChoiceCards() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    (function () { var g = query("#x-cc .x-cc-g"); g.onchange = function (e) { g.style.setProperty("--at", [].indexOf.call(g.querySelectorAll("input"), e.target)); }; })();
  }), []);
  return (
    <div className="okk" data-okk="ChoiceCards" ref={root}>
      <fieldset
        className="w-full max-w-130 my-0 mx-auto py-9 px-6 text-[14.5px]/[21px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_input]:absolute [&_input]:opacity-0"
        id="x-cc"
        style={{ border: "0" }}
      >
        <h2
          className="mt-0 mr-0 mb-3.5 ml-4.5 text-[26px]/[34px] font-normal tracking-[-.044em] text-(--ink-strong) motion-reduce:transition-none!"
        >
          How do you want it?
        </h2>
        <div className="x-cc-g relative motion-reduce:transition-none!" style={{ "--at": "1" }}>
          <i
            className="absolute inset-x-0 top-0 h-21 rounded-[26px] bg-(--surface-raised) shadow-(--shadow-pop) transform-[translateY(calc(var(--at)_*_84px))] transition-[transform] duration-550 ease-(--spring) motion-reduce:transition-none!"
          />{" "}
          <label
            className="relative grid grid-cols-[54px_minmax(0,1fr)_auto] items-center gap-[15px] h-21 py-0 pr-5.5 pl-4 cursor-pointer [&:has(:focus-visible)]:rounded-[26px] [&:has(:focus-visible)]:[outline:1px_solid_var(--ink-strong)] [&&:has(:focus-visible)]:[outline-offset:-1px] motion-reduce:transition-none!"
          >
            <input className="motion-reduce:transition-none!" data-part="option" type="radio" name="how" />
            <img
              className="size-13.5 object-contain transition-[scale] duration-600 ease-(--spring) [label:has(:checked)_&]:scale-114 [label:active_&&]:scale-95 motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/realistic/bicycle.webp"
              alt=""
            />
            <span
              className="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
            >
              <b
                className="block text-[16.5px]/[23px] font-medium tracking-[-.02em] text-(--ink-strong) normal-nums motion-reduce:transition-none!"
              >
                By bike
              </b>Tonight before nine
            </span>
            <span
              className="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
            >
              $6
            </span>
          </label>{" "}
          <label
            className="relative grid grid-cols-[54px_minmax(0,1fr)_auto] items-center gap-[15px] h-21 py-0 pr-5.5 pl-4 cursor-pointer [&:has(:focus-visible)]:rounded-[26px] [&:has(:focus-visible)]:[outline:1px_solid_var(--ink-strong)] [&&:has(:focus-visible)]:[outline-offset:-1px] motion-reduce:transition-none!"
          >
            <input
              className="motion-reduce:transition-none!"
              data-part="option"
              type="radio"
              name="how"
              defaultChecked
            />
            <img
              className="size-13.5 object-contain transition-[scale] duration-600 ease-(--spring) [label:has(:checked)_&]:scale-114 [label:active_&&]:scale-95 motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/realistic/delivery-van.webp"
              alt=""
            />
            <span
              className="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
            >
              <b
                className="block text-[16.5px]/[23px] font-medium tracking-[-.02em] text-(--ink-strong) normal-nums motion-reduce:transition-none!"
              >
                By van
              </b>Tomorrow, between ten and twelve
            </span>
            <span
              className="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
            >
              $3
            </span>
          </label>{" "}
          <label
            className="relative grid grid-cols-[54px_minmax(0,1fr)_auto] items-center gap-[15px] h-21 py-0 pr-5.5 pl-4 cursor-pointer [&:has(:focus-visible)]:rounded-[26px] [&:has(:focus-visible)]:[outline:1px_solid_var(--ink-strong)] [&&:has(:focus-visible)]:[outline-offset:-1px] motion-reduce:transition-none!"
          >
            <input className="motion-reduce:transition-none!" data-part="option" type="radio" name="how" />
            <img
              className="size-13.5 object-contain transition-[scale] duration-600 ease-(--spring) [label:has(:checked)_&]:scale-114 [label:active_&&]:scale-95 motion-reduce:transition-none!"
              src="https://okkernoot.dev/lib/media/emoji3d/realistic/storefront.webp"
              alt=""
            />
            <span
              className="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
            >
              <b
                className="block text-[16.5px]/[23px] font-medium tracking-[-.02em] text-(--ink-strong) normal-nums motion-reduce:transition-none!"
              >
                I come and get it
              </b>Ready in an hour
            </span>
            <span
              className="last:text-[16px]/[22px] last:font-normal last:text-(--ink-strong) last:tabular-nums motion-reduce:transition-none!"
            >
              Free
            </span>
          </label>
        </div>
      </fieldset>
    </div>
  );
}
