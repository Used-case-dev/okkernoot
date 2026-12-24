// @ts-nocheck
"use client";
/* CookieConsent from Okkernoot, https://okkernoot.dev/lib/#/c/CookieConsent. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./CookieConsent.css";

export function CookieConsent() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-ck"), c = w.querySelector(".x-ck-c"), m = w.querySelector(".x-ck-m"), b = w.querySelector("[data-c]"), y = w.querySelectorAll("[data-e]")[1], S = m.querySelectorAll("button");
    [].forEach.call(S, function (s) { s.tabIndex = -1; s.onclick = function () { s.setAttribute("aria-checked", s.getAttribute("aria-checked") !== "true"); }; });
    b.onclick = function () { var o = m.classList.toggle("on"); b.setAttribute("aria-expanded", o); y.textContent = o ? "Save this" : "Yes, all"; b.textContent = o ? "Back" : "Choose"; [].forEach.call(S, function (s) { s.tabIndex = o ? 0 : -1; }); };
    [].forEach.call(w.querySelectorAll("[data-e]"), function (e) { e.onclick = function () { c.classList.add("bye"); c.inert = true; w.querySelector(".x-ck-a").focus({ preventScroll: true }); }; });
    w.querySelector(".x-ck-a").onclick = function () { c.inert = false; c.style.animation = "none"; c.classList.remove("bye"); };
  }), []);
  return (
    <div className="okk" data-okk="CookieConsent" ref={root}>
      <div
        className="x-ck relative w-full h-130 overflow-hidden bg-[#cfd6da] text-[15px]/[23px] font-normal [font-feature-settings:normal] [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:2px]"
        id="x-ck"
      >
        <img
          className="size-full object-cover motion-reduce:animate-none! motion-reduce:transition-none!"
          src="https://okkernoot.dev/lib/media/photos/home-living.jpg"
          alt=""
        />
        <section
          className="x-ck-c absolute left-6 bottom-6 w-94 max-w-[calc(100%_-_48px)] px-5.5 pt-5.5 pb-5 rounded-[30px] bg-(--surface-raised) text-(--ink) shadow-[0_1px_2px_rgba(10,10,11,.08),0_20px_60px_rgba(10,10,11,.24)] [transition:transform_.6s_var(--spring),opacity_.3s] animate-[x-ck-in_.9s_var(--spring)_both_.3s] max-[480px]:left-3 max-[480px]:bottom-3 max-[480px]:max-w-[calc(100%_-_24px)] [[data-theme=glass]_&]:bg-[#3c3c41] [&.bye]:transform-[translateY(80px)_scale(.94)] [&.bye]:opacity-0 [&.bye]:pointer-events-none motion-reduce:animate-none! motion-reduce:transition-none!"
          aria-label="Cookies"
        >
          <p className="my-0 mx-1 motion-reduce:animate-none! motion-reduce:transition-none!">
            May we count how people use this shop? It helps us see what is hard to find.
          </p>
          <div
            className="x-ck-m grid grid-rows-[0fr] transition-[grid-template-rows] duration-550 ease-(--spring) [&_button]:p-0 [&_button]:rounded-[14px] [&_button]:border-0 [&_button]:relative [&_button]:flex-none [&_button]:w-11.5 [&_button]:h-7 [&_button]:bg-(--surface-hover) [&_button]:cursor-pointer [&_button]:transition-[background-color] [&_button]:duration-300 [&_button]:ease-[ease] [&_button]:before:size-5.5 [&_button]:before:rounded-full [&_button]:before:absolute [&_button]:before:left-[3px] [&_button]:before:top-[3px] [&_button]:before:bg-white [&_button]:before:shadow-[0_1px_4px_rgba(10,10,11,.22)] [&_button]:before:transition-[transform] [&_button]:before:duration-500 [&_button]:before:ease-(--spring) [&.on]:grid-rows-[1fr] motion-reduce:animate-none! motion-reduce:transition-none!"
          >
            <div
              className="overflow-hidden aria-checked:bg-(--action) aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
            >
              <label
                className="flex items-center justify-between gap-5 my-0 mx-1 py-2.5 px-0 text-(--ink-strong) cursor-pointer aria-checked:bg-(--action) first:mt-3 aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                <span
                  className="aria-checked:bg-(--action) aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
                >
                  Count visits<small
                    className="block text-[13.5px]/[19px] text-(--ink-muted) aria-checked:bg-(--action) aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
                  >
                    Without your name
                  </small>
                </span>
                <button
                  className="aria-checked:bg-(--action) aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
                  data-part="switch"
                  type="button"
                  role="switch"
                  aria-checked="false"
                />
              </label>
              <label
                className="flex items-center justify-between gap-5 my-0 mx-1 py-2.5 px-0 text-(--ink-strong) cursor-pointer aria-checked:bg-(--action) first:mt-3 aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                <span
                  className="aria-checked:bg-(--action) aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
                >
                  Remember what you looked at<small
                    className="block text-[13.5px]/[19px] text-(--ink-muted) aria-checked:bg-(--action) aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
                  >
                    To show it again next time
                  </small>
                </span>
                <button
                  className="aria-checked:bg-(--action) aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
                  data-part="switch"
                  type="button"
                  role="switch"
                  aria-checked="false"
                />
              </label>
              <label
                className="flex items-center justify-between gap-5 my-0 mx-1 py-2.5 px-0 text-(--ink-strong) cursor-pointer aria-checked:bg-(--action) first:mt-3 aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
              >
                <span
                  className="aria-checked:bg-(--action) aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
                >
                  Ads on other sites<small
                    className="block text-[13.5px]/[19px] text-(--ink-muted) aria-checked:bg-(--action) aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
                  >
                    Shared with Meta and Google
                  </small>
                </span>
                <button
                  className="aria-checked:bg-(--action) aria-checked:before:transform-[translateX(18px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113] motion-reduce:animate-none! motion-reduce:transition-none!"
                  data-part="switch"
                  type="button"
                  role="switch"
                  aria-checked="false"
                />
              </label>
            </div>
          </div>
          <div className="flex gap-2 mt-4.5 motion-reduce:animate-none! motion-reduce:transition-none!">
            <button
              data-part="no"
              className="relative inline-flex flex-1 items-center justify-center gap-[9px] h-11 py-0 px-3 rounded-[15px] border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s] last:flex-none motion-reduce:animate-none! motion-reduce:transition-none!"
              type="button"
              data-e=""
            >
              No
            </button>
            <button
              data-part="yes-all"
              className="relative inline-flex flex-1 items-center justify-center gap-[9px] h-11 py-0 px-3 rounded-[15px] border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s] last:flex-none motion-reduce:animate-none! motion-reduce:transition-none!"
              type="button"
              data-e=""
            >
              Yes, all
            </button>
            <button
              data-part="choose"
              className="relative inline-flex flex-1 items-center justify-center gap-[9px] h-11 py-0 px-3 rounded-[15px] border-0 bg-transparent bg-none text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:text-(--ink-muted) disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s] last:flex-none motion-reduce:animate-none! motion-reduce:transition-none!"
              type="button"
              data-c=""
              aria-expanded="false"
            >
              Choose
            </button>
          </div>
        </section>
        <button
          data-part="cookies"
          className="x-ck-a absolute left-6 bottom-6 h-10.5 py-0 px-[17px] rounded-[14px] border-0 bg-[rgba(255,255,255,.86)] text-[14.5px]/[20px] font-medium text-[#111113] backdrop-blur-[16px] cursor-pointer opacity-0 pointer-events-none transition-opacity duration-300 ease-[ease] delay-300 [.bye+&]:opacity-100 [.bye+&]:pointer-events-auto motion-reduce:animate-none! motion-reduce:transition-none!"
          type="button"
        >
          Cookies
        </button>
      </div>
    </div>
  );
}
