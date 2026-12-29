// @ts-nocheck
"use client";
/* RightToLeft from Okkernoot, https://okkernoot.dev/lib/#/c/RightToLeft. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function RightToLeft() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-rl"), c = w.querySelector(".x-rl-c"), s = w.querySelector(".cf-seg");
    /* Things that point the way turn around: arrows, bars, steps. A phone number, a clock and a logo stay as they are. */
    var L = [["ar", "العربية", "rtl", { h: "طلبك في الطريق", when: "يصل غدًا بين 9 و11", from: "المخبز", to: "بيتك", who: "ديفيد", go: "تتبع الطلب", call: "اتصل بديفيد", bar: "التقدم" }], ["he", "עברית", "rtl", { h: "ההזמנה שלך בדרך", when: "מגיעה מחר בין 9 ל־11", from: "המאפייה", to: "הבית שלך", who: "דוד", go: "מעקב אחר ההזמנה", call: "להתקשר לדוד", bar: "התקדמות" }], ["en", "English", "ltr", { h: "Your order is on its way", when: "Arrives tomorrow between 9 and 11", from: "The bakery", to: "Your home", who: "David", go: "Follow the order", call: "Call David", bar: "How far it is" }]];
    function show(i) { var x = L[i], t = x[3]; c.lang = x[0]; c.dir = x[2]; c.querySelector("h2").textContent = t.h; c.querySelectorAll("[data-k]").forEach(function (e) { e.textContent = t[e.dataset.k]; }); c.querySelector("[data-part=call]").setAttribute("aria-label", t.call); c.querySelector("[role=progressbar]").setAttribute("aria-label", t.bar); [].forEach.call(s.children, function (b, k) { b.setAttribute("aria-pressed", k === i); }); }
    L.forEach(function (x, i) { var b = document.createElement("button"); b.type = "button"; b.lang = x[0]; b.dataset.part = "language"; b.textContent = x[1]; b.onclick = function () { ContentFirst.smooth(function () { show(i); }); }; s.append(b); }); show(0);
    c.querySelector("[data-part=follow]").onclick = function () { ContentFirst.toast(c.querySelector("[data-k=when]").textContent); };
  }), []);
  return (
    <div className="okk" data-okk="RightToLeft" ref={root}>
      <section
        className="x-rl w-full max-w-120 my-0 mx-auto px-5 pt-10 pb-12 text-[16px]/[28px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:2px]"
        id="x-rl"
      >
        <div
          className="cf-seg relative inline-flex justify-self-start w-fit mb-8 p-1 rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base),scale_.3s_var(--spring)] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button:active]:scale-97 [&_button[aria-pressed=true]]:text-(--accent-ink)"
          role="group"
          aria-label="Language"
        />
        <div
          className="x-rl-c font-[family-name:var(--font-sans),'Segoe_UI','Geeza_Pro','Noto_Sans_Arabic','Noto_Sans_Hebrew',sans-serif] text-start [&_h2]:mx-0 [&_h2]:text-[length:clamp(24px,7vw,40px)]/[1.2] [&_h2]:mt-0 [&_h2]:mb-1 [&_h2]:font-normal [&_h2]:[font-family:inherit] [&_h2]:tracking-[-.04em] [&_h2]:text-balance [&_h2]:text-(--ink-strong) [&_button]:gap-2 [&_button]:inline-flex [&_button]:items-center [&:lang(ar)_h2]:tracking-normal [&:lang(ar)_h2]:leading-[1.35] [&:lang(he)_h2]:tracking-normal [&:lang(he)_h2]:leading-[1.35]"
        >
          <h2 />
          <p style={{ margin: "0" }} data-k="when" />
          <div
            className="h-px mt-6 mb-2 overflow-hidden bg-(--surface-chip)"
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow="68"
          >
            <i className="block w-[68%] h-full rounded-[4px] bg-(--ink-strong)" />
          </div>
          <div className="flex justify-between text-[16px]">
            <span data-k="from" />
            <span data-k="to" />
          </div>
          <div className="grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3 mt-6">
            <img
              className="size-13 rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-david.jpg"
              alt=""
            />
            <div>
              <b className="block font-medium text-(--ink-strong)" data-k="who" />
              <bdi className="tabular-nums" dir="ltr">+31 6 555 01 27</bdi>
            </div>
            <a
              className="inline-flex items-center justify-center gap-2 size-11 rounded-full border-0 bg-(--surface-chip) text-(--ink-strong) cursor-pointer hover:bg-(--surface-hover) focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
              data-part="call"
              href="tel:+3165550127"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1.500 1.500 0 0 1-1.500 1.500A15.500 15.500 0 0 1 3.500 5.500 1.500 1.500 0 0 1 5 4Z"
                />
              </svg>
            </a>
          </div>
          <button
            className="h-11 mt-8 pl-6 pr-4 rounded-full border-0 bg-(--action) text-[16px]/[20px] font-medium text-(--on-action) [font-family:inherit] cursor-pointer active:scale-97 hover:opacity-86"
            data-part="follow"
            type="button"
          >
            <span data-k="go" />
            <svg
              className="size-4.5 [[dir=rtl]_&]:transform-[scaleX(-1)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}
