// @ts-nocheck
"use client";
/* Toggle from Okkernoot, https://okkernoot.dev/lib/#/c/Toggle. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Toggle() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-to");
    w.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || b.disabled) return;
      var on = b.getAttribute("aria-checked") !== "true"; b.setAttribute("aria-checked", on);
      var r = b.parentElement, l = r.querySelector("[data-l]"), n = r.querySelector("[data-n]"); if (l) l.textContent = on ? "A soft bell for every booking" : "Quiet until you turn it on"; if (n) n.textContent = on ? "By night" : "By day";
    });
  }), []);
  return (
    <div className="okk" data-okk="Toggle" ref={root}>
      <div
        className="x-to grid w-full max-w-110 my-0 mx-auto py-9 px-7 text-[14.5px]/[21px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        id="x-to"
      >
        <label
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-4 px-0 cursor-pointer [&:has(:disabled)]:opacity-45 [&:has(:disabled)]:cursor-default motion-reduce:transition-none! motion-reduce:before:transition-none!"
        >
          <span className="motion-reduce:transition-none! motion-reduce:before:transition-none!">
            <b
              className="block text-[16px]/[23px] font-medium tracking-[-.016em] text-(--ink-strong) motion-reduce:transition-none! motion-reduce:before:transition-none!"
            >
              Tell me about new bookings
            </b>On your phone, right away
          </span>
          <button
            data-part="option"
            className="relative flex-none w-13 h-8 p-0 rounded-[16px] border-0 bg-(--surface-hover) cursor-[inherit] transition-[background-color] duration-350 ease-[ease] before:size-6.5 before:rounded-[13px] before:absolute before:left-[3px] before:top-[3px] before:bg-white before:shadow-[0_1px_2px_rgba(10,10,11,.2),0_3px_8px_rgba(10,10,11,.14)] before:[transition:transform_.55s_var(--spring),width_.3s_var(--ease-out)] aria-checked:bg-(--action) focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] aria-checked:before:transform-[translateX(20px)] active:before:w-8 active:aria-checked:before:transform-[translateX(14px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] [[data-theme=glass]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:transition-none! motion-reduce:before:transition-none!"
            type="button"
            role="switch"
            aria-checked="true"
            aria-label="Tell me about new bookings"
          />
        </label>{" "}
        <label
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-4 px-0 cursor-pointer [&:has(:disabled)]:opacity-45 [&:has(:disabled)]:cursor-default motion-reduce:transition-none! motion-reduce:before:transition-none!"
        >
          <span className="motion-reduce:transition-none! motion-reduce:before:transition-none!">
            <b
              className="block text-[16px]/[23px] font-medium tracking-[-.016em] text-(--ink-strong) motion-reduce:transition-none! motion-reduce:before:transition-none!"
            >
              Sound
            </b>
            <span className="motion-reduce:transition-none! motion-reduce:before:transition-none!" data-l="">
              Quiet until you turn it on
            </span>
          </span>
          <button
            data-part="option"
            className="relative flex-none w-13 h-8 p-0 rounded-[16px] border-0 bg-(--surface-hover) cursor-[inherit] transition-[background-color] duration-350 ease-[ease] before:size-6.5 before:rounded-[13px] before:absolute before:left-[3px] before:top-[3px] before:bg-white before:shadow-[0_1px_2px_rgba(10,10,11,.2),0_3px_8px_rgba(10,10,11,.14)] before:[transition:transform_.55s_var(--spring),width_.3s_var(--ease-out)] aria-checked:bg-(--action) focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] aria-checked:before:transform-[translateX(20px)] active:before:w-8 active:aria-checked:before:transform-[translateX(14px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] [[data-theme=glass]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:transition-none! motion-reduce:before:transition-none!"
            type="button"
            role="switch"
            aria-checked="false"
            aria-label="Sound"
          />
        </label>{" "}
        <label
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-4 px-0 cursor-pointer [&:has(:disabled)]:opacity-45 [&:has(:disabled)]:cursor-default motion-reduce:transition-none! motion-reduce:before:transition-none!"
        >
          <span className="motion-reduce:transition-none! motion-reduce:before:transition-none!">
            <b
              className="block text-[16px]/[23px] font-medium tracking-[-.016em] text-(--ink-strong) motion-reduce:transition-none! motion-reduce:before:transition-none!"
              data-n=""
            >
              By day
            </b>Lights and colors go along
          </span>
          <button
            data-part="option"
            className="x-to-s relative flex-none w-21 h-11 p-0 overflow-hidden rounded-[22px] border-0 bg-[linear-gradient(#5aa2e6,#a9d2f5)] bg-transparent cursor-[inherit] transition-[background-color] duration-350 ease-[ease] before:absolute before:size-8.5 before:rounded-[17px] before:left-[5px] before:top-[5px] before:z-1 before:bg-[#ffd66b] before:shadow-[0_0_0_1px_rgba(255,255,255,.5)] before:[transition:transform_.7s_var(--spring),background-color_.5s,width_.3s_var(--ease-out)] after:inset-0 after:absolute after:opacity-0 after:[background:radial-gradient(circle_at_16%_30%,#fff_1.2px,transparent_1.8px),radial-gradient(circle_at_34%_62%,#fff_.9px,transparent_1.5px),radial-gradient(circle_at_26%_82%,#fff_1.1px,transparent_1.7px),radial-gradient(circle_at_46%_24%,#fff_1.3px,transparent_1.9px),linear-gradient(#141a34,#2d3a68)] after:transition-opacity after:duration-500 after:ease-[ease] aria-checked:bg-(--action) focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] aria-checked:before:transform-[translateX(40px)] aria-checked:before:bg-[#e9edf5] aria-checked:before:shadow-[inset_-7px_-5px_0_rgba(120,132,160,.32)] aria-checked:after:opacity-100 active:before:w-10 [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] [[data-theme=glass]_&[aria-checked=true]]:before:bg-[#111113] active:aria-checked:before:transform-[translateX(34px)] motion-reduce:transition-none! motion-reduce:before:transition-none!"
            type="button"
            role="switch"
            aria-checked="false"
            aria-label="Night"
          >
            <i
              className="absolute inset-0 [background:radial-gradient(circle_at_78%_92%,#fff_13px,transparent_14px),radial-gradient(circle_at_62%_104%,#fff_15px,transparent_16px),radial-gradient(circle_at_94%_108%,#fff_17px,transparent_18px)] transition-[transform] duration-700 ease-(--spring) [.x-to-s[aria-checked=true]_&]:transform-[translateY(44px)] motion-reduce:transition-none! motion-reduce:before:transition-none!"
            />
          </button>
        </label>{" "}
        <label
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-4 px-0 cursor-pointer [&:has(:disabled)]:opacity-45 [&:has(:disabled)]:cursor-default motion-reduce:transition-none! motion-reduce:before:transition-none!"
        >
          <span className="motion-reduce:transition-none! motion-reduce:before:transition-none!">
            <b
              className="block text-[16px]/[23px] font-medium tracking-[-.016em] text-(--ink-strong) motion-reduce:transition-none! motion-reduce:before:transition-none!"
            >
              Backup
            </b>Comes with a plan
          </span>
          <button
            data-part="option"
            className="relative flex-none w-13 h-8 p-0 rounded-[16px] border-0 bg-(--surface-hover) cursor-[inherit] transition-[background-color] duration-350 ease-[ease] before:size-6.5 before:rounded-[13px] before:absolute before:left-[3px] before:top-[3px] before:bg-white before:shadow-[0_1px_2px_rgba(10,10,11,.2),0_3px_8px_rgba(10,10,11,.14)] before:[transition:transform_.55s_var(--spring),width_.3s_var(--ease-out)] aria-checked:bg-(--action) focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] aria-checked:before:transform-[translateX(20px)] active:before:w-8 active:aria-checked:before:transform-[translateX(14px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] [[data-theme=glass]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:transition-none! motion-reduce:before:transition-none!"
            type="button"
            role="switch"
            aria-checked="false"
            aria-label="Backup"
            disabled
          />
        </label>
      </div>
    </div>
  );
}
