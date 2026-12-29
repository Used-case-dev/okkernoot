// @ts-nocheck
"use client";
/* Popover from Okkernoot, https://okkernoot.dev/lib/#/c/Popover. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Popover.css";

export function Popover() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var w = query("#pv"),
      dd = w.querySelector(".cf-dd"),
      b = dd.querySelector(".cf-ib"),
      p = dd.querySelector(".cf-pop"),
      due = dd.parentNode.querySelector(".cf-due");
    function open(o) {
      p.hidden = !o;
      b.setAttribute("aria-expanded", o);
    }
    b.addEventListener("click", function () {
      open(p.hidden);
    });
    p.addEventListener("click", function (e) {
      var x = e.target.closest("[data-d]");
      if (!x) return;
      if (x.dataset.d === "pick") {
        var di = p.querySelector("input");
        di.onchange = function () {
          var d = new Date(di.value + "T12:00");
          due.textContent =
            d.getDate() +
            " " +
            ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()];
          open(false);
        };
        try {
          di.showPicker();
        } catch (q) {
          di.focus();
        }
        x.setAttribute("aria-pressed", "true");
        return;
      }
      due.textContent = x.dataset.d;
      open(false);
    });
    onPage(document, "click", function (e) {
      if (!dd.contains(e.target)) open(false);
    });
    onPage(document, "keydown", function (e) {
      if (e.key === "Escape") open(false);
    });
  }), []);
  return (
    <div className="okk" data-okk="Popover" ref={root}>
      <div
        style={{ padding: "24px 28px", width: "100%", maxWidth: "540px", margin: "0 auto", boxSizing: "border-box", minHeight: "344px" }}
      >
        <div className="[&[hidden]]:hidden" id="pv">
          <div
            className="flex items-center gap-2 h-11 py-0 px-2 rounded-(--radius-md) hover:bg-(--surface-hover)"
          >
            <label
              className="cf-check flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="ready" type="checkbox" aria-label="Ready" />
            </label>
            <span
              className="flex-1 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >
              Check the homepage texts
            </span>
            <small
              className="cf-due text-[12px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Today
            </small>
          </div>
          <div
            className="flex items-center gap-2 h-11 py-0 px-2 rounded-(--radius-md) shadow-[0_-1px_0_var(--line)] hover:bg-(--surface-hover)"
          >
            <label
              className="cf-check flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="ready" type="checkbox" aria-label="Ready" />
            </label>
            <span
              className="flex-1 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >
              Send the December invoice
            </span>
            <small
              className="cf-due text-[12px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            />
            <div className="cf-dd relative w-full max-w-75" style={{ width: "auto", maxWidth: "none" }}>
              <button
                data-part="pick-deadline"
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
                type="button"
                aria-expanded="true"
                aria-label="Pick a deadline"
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
                  <rect x="4" y="5" width="16" height="15" rx="2.5" />
                  <path d="M8 3v4M16 3v4M4 10h16" />
                </svg>
              </button>
              <div
                className="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 w-72 min-w-0 p-3 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
                style={{ left: "auto", right: "0", transformOrigin: "top right" }}
              >
                <div
                  className="flex items-center justify-between mb-2 text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                >
                  Deadline<button
                    data-part="clear"
                    className="inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                    type="button"
                    data-d=""
                    style={{ fontWeight: "400", color: "var(--ink-muted)" }}
                  >
                    Clear
                  </button>
                </div>
                <div className="flex flex-col gap-0.5 my-0 -mx-1.5">
                  <button
                    className="flex items-center gap-2 w-full h-9 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover)"
                    data-part="quick-day"
                    type="button"
                    data-d="Today"
                  >
                    <svg
                      className="text-(--ink-muted)"
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="4" />
                      <path
                        d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"
                      />
                    </svg>Today{" "}<span className="text-(--ink-faint) text-[12px]">Mon</span>
                  </button>
                  <button
                    className="flex items-center gap-2 w-full h-9 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover)"
                    data-part="quick-day"
                    type="button"
                    data-d="Tomorrow"
                  >
                    <svg
                      className="text-(--ink-muted)"
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 6v6l4 2" />
                      <circle cx="12" cy="12" r="8.5" />
                    </svg>Tomorrow{" "}<span className="text-(--ink-faint) text-[12px]">Tue Dec 22</span>
                  </button>
                  <button
                    className="flex items-center gap-2 w-full h-9 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover)"
                    data-part="quick-day"
                    type="button"
                    data-d="28 dec"
                  >
                    <svg
                      className="text-(--ink-muted)"
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>Next week{" "}<span className="text-(--ink-faint) text-[12px]">Mon Dec 28</span>
                  </button>
                  <input
                    data-part="date"
                    type="date"
                    min="2026-12-21"
                    aria-label="Date"
                    style={{ position: "absolute", opacity: "0", pointerEvents: "none", width: "1px", height: "1px", right: "20px", bottom: "10px" }}
                  />
                  <button
                    className="flex items-center gap-2 w-full h-9 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover)"
                    data-part="pick-date"
                    type="button"
                    data-d="pick"
                  >
                    <svg
                      className="text-(--ink-muted)"
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="4" y="5" width="16" height="15" rx="2.5" />
                      <path d="M8 3v4M16 3v4M4 10h16" />
                    </svg>Pick a date
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div
            className="flex items-center gap-2 h-11 py-0 px-2 rounded-(--radius-md) shadow-[0_-1px_0_var(--line)] hover:bg-(--surface-hover)"
          >
            <label
              className="cf-check flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&_input]:m-0 [&_input]:size-4 [&_input]:rounded-(--radius-sm) [&_input]:appearance-none [&_input]:flex-none [&_input]:shadow-[inset_0_0_0_1px_var(--ink-strong)] [&_input]:cursor-pointer [&_input]:[transition:background-color_var(--dur-fast)] [&_input]:relative [&_input]:before:-inset-2 [&_input]:before:absolute [&_input[type=radio]]:rounded-[50%] [&&_input:checked]:bg-(--action) [&_input:checked]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:indeterminate]:shadow-[inset_0_0_0_1px_var(--action)] [&_input:focus-visible]:outline-none [&&_input:focus-visible]:shadow-[inset_0_0_0_1px_var(--ink-strong),0_0_0_1px_var(--ink-strong)] [&_input[type=radio]:checked]:bg-(--surface) [&_input[type=radio]:checked]:shadow-[inset_0_0_0_5px_var(--action)]"
            >
              <input data-part="ready" type="checkbox" aria-label="Ready" />
            </label>
            <span
              className="flex-1 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >
              Share the January schedule
            </span>
            <small
              className="cf-due text-[12px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Jan 2
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}
