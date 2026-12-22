// @ts-nocheck
"use client";
/* Pricing from Okkernoot, https://okkernoot.dev/lib/#/c/Pricing. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Pricing() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    var b = queryAll("#pb button"),
      c = queryAll("#pp strong");
    function go(y) {
      b.forEach(function (x, i) {
        x.setAttribute("aria-checked", i === (y ? 1 : 0));
      });
      c.forEach(function (s) {
        var v = "$" + s.dataset[y ? "y" : "m"],
          m = +s.dataset.m,
          n = s.nextElementSibling;
        s.innerHTML =
          '<span class="cf-roll inline-flex overflow-hidden [&_span]:inline-block [&_span]:animate-[cfRoll_.6s_var(--spring)_backwards] [&_span]:[animation-delay:calc(var(--i)_*_40ms)]" aria-hidden="true">' +
          v
            .split("")
            .map(function (k, i) {
              return '<span style="--i:' + i + '">' + k + "</span>";
            })
            .join("") +
          '</span><span style="position:absolute;clip-path:inset(50%)">' +
          v +
          "</span>";
        if (m) n.textContent = y ? "per month, you save $" + (m - s.dataset.y) * 12 + " a year" : "per month";
      });
    }
    b[0].onclick = function () {
      go(false);
    };
    b[1].onclick = function () {
      go(true);
    };
    go(false);
  }), []);
  return (
    <div className="okk" ref={root}>
      <section
        className="w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[15px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        style={{ paddingTop: "48px" }}
      >
        <div style={{ display: "grid", justifyItems: "center", textAlign: "center", gap: "22px" }}>
          <h2
            className="m-0 text-(--ink-strong) font-normal text-balance tracking-[-.042em] text-[length:clamp(28px,3.8vw,42px)]/[1.08]"
          >
            One price for the whole studio
          </h2>
          <div
            className="flex gap-0.5 max-w-full p-1 overflow-x-auto rounded-full bg-(--surface-chip) [scrollbar-width:none]"
            id="pb"
            role="radiogroup"
            aria-label="Pay per"
          >
            <button
              className="flex-none h-8.5 py-0 px-[15px] rounded-full border-0 bg-transparent bg-none text-[13.5px]/[18px] font-medium text-(--ink-muted) cursor-pointer [transition:color_.2s,background-color_.25s,box-shadow_.25s] hover:text-(--ink-strong) aria-checked:bg-(--surface-raised) aria-checked:text-(--ink-strong) aria-checked:shadow-[0_1px_3px_rgba(10,10,11,.1)] aria-selected:bg-(--surface-raised) aria-selected:text-(--ink-strong) aria-selected:shadow-[0_1px_3px_rgba(10,10,11,.1)]"
              type="button"
              role="radio"
              aria-checked="true"
            >
              Monthly
            </button>
            <button
              className="flex-none h-8.5 py-0 px-[15px] rounded-full border-0 bg-transparent bg-none text-[13.5px]/[18px] font-medium text-(--ink-muted) cursor-pointer [transition:color_.2s,background-color_.25s,box-shadow_.25s] hover:text-(--ink-strong) aria-checked:bg-(--surface-raised) aria-checked:text-(--ink-strong) aria-checked:shadow-[0_1px_3px_rgba(10,10,11,.1)] aria-selected:bg-(--surface-raised) aria-selected:text-(--ink-strong) aria-selected:shadow-[0_1px_3px_rgba(10,10,11,.1)]"
              type="button"
              role="radio"
              aria-checked="false"
            >
              Yearly
            </button>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-3 mt-8.5" id="pp">
          <div className="flex flex-col p-6.5 rounded-[30px] bg-(--surface-sunk)">
            <h3
              className="m-0 text-(--ink-strong) text-balance leading-[25px] font-medium tracking-[-.02em] text-[17px]!"
            >
              Start
            </h3>
            <strong
              className="block mx-0 mt-5 mb-0.5 text-[52px]/[56px] font-normal tracking-[-.042em] text-(--ink-strong) tabular-nums"
              data-m="0"
              data-y="0"
            />
            <span data-s="">For as long as you want</span>
            <ul className="grid flex-1 gap-[11px] mx-0 mt-6 mb-7.5 p-0 list-none [align-content:start]">
              <li className="flex gap-2.5 text-(--ink)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>10 bookings a month
              </li>
              <li className="flex gap-2.5 text-(--ink)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>One calendar
              </li>
              <li className="flex gap-2.5 text-(--ink)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>Your own page
              </li>
            </ul>
            <button
              className="inline-flex items-center justify-center justify-self-start self-start gap-2 h-11.5 w-auto py-0 px-6 rounded-full border-0 bg-(--surface-raised) text-[15px]/[20px] font-medium no-underline whitespace-nowrap text-(--ink-strong) cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] hover:opacity-88 active:scale-97"
              type="button"
              data-do="toast:Your free studio is ready"
            >
              Start for free
            </button>
          </div>
          <div className="flex flex-col p-6.5 rounded-[30px] bg-(--action) text-[rgba(255,255,255,.62)]">
            <h3
              className="m-0 text-balance leading-[25px] font-medium tracking-[-.02em] text-(--on-action) text-[17px]!"
            >
              Studio
            </h3>
            <strong
              className="block mx-0 mt-5 mb-0.5 text-[52px]/[56px] font-normal tracking-[-.042em] tabular-nums text-(--on-action)"
              data-m="39"
              data-y="32"
            />
            <span data-s="">per month</span>
            <ul className="grid flex-1 gap-[11px] mx-0 mt-6 mb-7.5 p-0 list-none [align-content:start]">
              <li className="flex gap-2.5 text-(--on-action)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>Unlimited bookings
              </li>
              <li className="flex gap-2.5 text-(--on-action)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>Five teachers
              </li>
              <li className="flex gap-2.5 text-(--on-action)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>Payments and invoices
              </li>
              <li className="flex gap-2.5 text-(--on-action)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>Your own domain
              </li>
            </ul>
            <button
              className="inline-flex items-center justify-center justify-self-start self-start gap-2 h-11.5 w-auto py-0 px-6 rounded-full border-0 bg-(--on-action) text-[15px]/[20px] font-medium no-underline whitespace-nowrap text-(--action) cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] hover:opacity-88 active:scale-97"
              type="button"
              data-do="toast:14 days for free"
            >
              Try 14 days
            </button>
          </div>
          <div className="flex flex-col p-6.5 rounded-[30px] bg-(--surface-sunk)">
            <h3
              className="m-0 text-(--ink-strong) text-balance leading-[25px] font-medium tracking-[-.02em] text-[17px]!"
            >
              Team
            </h3>
            <strong
              className="block mx-0 mt-5 mb-0.5 text-[52px]/[56px] font-normal tracking-[-.042em] text-(--ink-strong) tabular-nums"
              data-m="89"
              data-y="74"
            />
            <span data-s="">per month</span>
            <ul className="grid flex-1 gap-[11px] mx-0 mt-6 mb-7.5 p-0 list-none [align-content:start]">
              <li className="flex gap-2.5 text-(--ink)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>Everything in Studio
              </li>
              <li className="flex gap-2.5 text-(--ink)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>More than one location
              </li>
              <li className="flex gap-2.5 text-(--ink)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>Roles and permissions
              </li>
              <li className="flex gap-2.5 text-(--ink)">
                <svg
                  className="mt-[3px]"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12.5 4.5 4.500L19 7.5" />
                </svg>We move your data
              </li>
            </ul>
            <button
              className="inline-flex items-center justify-center justify-self-start self-start gap-2 h-11.5 w-auto py-0 px-6 rounded-full border-0 bg-(--surface-raised) text-[15px]/[20px] font-medium no-underline whitespace-nowrap text-(--ink-strong) cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] hover:opacity-88 active:scale-97"
              type="button"
              data-do="toast:Opens the calendar"
            >
              Plan a call
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
