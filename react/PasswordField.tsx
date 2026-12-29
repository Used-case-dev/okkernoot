// @ts-nocheck
"use client";
/* PasswordField from Okkernoot, https://okkernoot.dev/lib/#/c/PasswordField. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./PasswordField.css";

export function PasswordField() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var i = query("#pwi"),
      e = query("#pwe"),
      m = query("#pwm"),
      rs = query("#pwr").querySelectorAll("li");
    var EYE =
        '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
      OFF =
        '<path d="M3 3l18 18M10.6 5.6A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.7 3.4M6.6 6.6C4 8.3 2.5 12 2.5 12S6 18.5 12 18.5c1.7 0 3.2-.5 4.4-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/>';
    var T = {
      len: function (v) {
        return v.length >= 12;
      },
      num: function (v) {
        return /\d/.test(v);
      },
      up: function (v) {
        return /[A-Z]/.test(v);
      },
      sym: function (v) {
        return /[^\w\s]/.test(v);
      },
    };
    function check() {
      var n = 0;
      rs.forEach(function (r) {
        var ok = T[r.dataset.r](i.value);
        r.classList.toggle("ok", ok);
        if (ok) n++;
      });
      m.dataset.s = i.value ? Math.max(1, n) : 0;
    }
    i.addEventListener("input", check);
    e.addEventListener("click", function () {
      var show = i.type === "password";
      i.type = show ? "text" : "password";
      e.setAttribute("aria-pressed", show);
      e.dataset.tip = show ? "Hide" : "Show";
      e.setAttribute("aria-label", show ? "Hide password" : "Show password");
      e.querySelector("svg").innerHTML = show ? OFF : EYE;
    });
    check();
  }), []);
  return (
    <div className="okk" data-okk="PasswordField" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "360px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="flex flex-col gap-1.5 [&[hidden]]:hidden">
          <label
            className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            htmlFor="pwi"
          >
            New password
          </label>
          <div className="relative">
            <input
              data-part="new-password"
              className="cf-input w-full h-(--control-height) py-0 pl-(--space-3) pr-10 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
              id="pwi"
              type="password"
              defaultValue="North2026"
              autoComplete="new-password"
            />
            <button
              data-part="show-password"
              className="cf-ib absolute right-0.5 top-0.5 inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
              type="button"
              id="pwe"
              data-tip="Show"
              aria-label="Show password"
              aria-pressed="false"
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
                <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
          <div className="cf-meter grid grid-cols-[repeat(4,1fr)] gap-1 mt-2" id="pwm">
            <i
              className="h-px rounded-full bg-(--surface-chip) [transition:background-color_var(--dur-base)_var(--ease-out)] [.cf-meter[data-s='4']_&]:bg-(--success) [.cf-meter[data-s='1']_&:nth-child(-n+1)]:[background:var(--danger)] [.cf-meter[data-s='2']_&:nth-child(-n+2)]:bg-(--chart-amber) [.cf-meter[data-s='3']_&:nth-child(-n+3)]:bg-(--ink-strong)"
            />
            <i
              className="h-px rounded-full bg-(--surface-chip) [transition:background-color_var(--dur-base)_var(--ease-out)] [.cf-meter[data-s='4']_&]:bg-(--success) [.cf-meter[data-s='1']_&:nth-child(-n+1)]:[background:var(--danger)] [.cf-meter[data-s='2']_&:nth-child(-n+2)]:bg-(--chart-amber) [.cf-meter[data-s='3']_&:nth-child(-n+3)]:bg-(--ink-strong)"
            />
            <i
              className="h-px rounded-full bg-(--surface-chip) [transition:background-color_var(--dur-base)_var(--ease-out)] [.cf-meter[data-s='4']_&]:bg-(--success) [.cf-meter[data-s='1']_&:nth-child(-n+1)]:[background:var(--danger)] [.cf-meter[data-s='2']_&:nth-child(-n+2)]:bg-(--chart-amber) [.cf-meter[data-s='3']_&:nth-child(-n+3)]:bg-(--ink-strong)"
            />
            <i
              className="h-px rounded-full bg-(--surface-chip) [transition:background-color_var(--dur-base)_var(--ease-out)] [.cf-meter[data-s='4']_&]:bg-(--success) [.cf-meter[data-s='1']_&:nth-child(-n+1)]:[background:var(--danger)] [.cf-meter[data-s='2']_&:nth-child(-n+2)]:bg-(--chart-amber) [.cf-meter[data-s='3']_&:nth-child(-n+3)]:bg-(--ink-strong)"
            />
          </div>
          <ul
            className="cf-pwrules flex flex-col gap-1 mx-0 mt-2 mb-0 p-0 text-[14px]/[20px] font-normal text-(--ink-faint) list-none [font-feature-settings:normal] [&_li]:gap-2 [&_li]:flex [&_li]:items-center [&_li]:[transition:color_var(--dur-fast)] [&_li_svg]:opacity-0 [&_li_svg]:transform-[scale(.6)] [&_li_svg]:[transition:opacity_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] [&_li.ok]:text-(--ink-strong)"
            id="pwr"
          >
            <li data-r="len">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>At least 12 characters
            </li>
            <li data-r="num">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>A digit
            </li>
            <li data-r="up">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>A capital letter
            </li>
            <li data-r="sym">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>A punctuation mark
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
