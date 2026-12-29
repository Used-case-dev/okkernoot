// @ts-nocheck
"use client";
/* PasswordReset from Okkernoot, https://okkernoot.dev/lib/#/c/PasswordReset. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./PasswordReset.css";

export function PasswordReset() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, showAs }) => {
    var w = query("#x-pr"), v = [].slice.call(w.children), mail = v[0].querySelector("input"), said = v[0].querySelector("output"), pw = v[2].querySelector("input"), eye = pw.nextElementSibling, bar = w.querySelector(".x-pr-b"), rule = v[2].querySelector("output"), out = v[2].querySelector("[type=checkbox]"), MIN = 12, at = 0;
    /* The words come first for who can't see them slide in, so the focus goes to the heading or to the field. */
    function go(n) { w.classList.toggle("is-back", n < at); v[at].hidden = true; v[at = n].hidden = false; (n === 2 ? pw : n === 0 ? mail : v[n].querySelector("h1")).focus({ preventScroll: true }); }
    v[0].onsubmit = function (e) { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(mail.value.trim())) { showAs(said, "no", "no"); said.textContent = "Enter a full email address, like you@studio.com."; mail.focus(); return; } said.textContent = ""; v[1].querySelector("b").textContent = mail.value.trim(); go(1); };
    /* Never say whether somebody has an account: the text is the same for both. */
    var sent = v[1].querySelector("output"), again = v[1].querySelector("[data-part=send-again]");
    function mailed() { sent.textContent = ""; setTimeout(function () { sent.textContent = "Sent again, just now."; }, 60); again.disabled = true; setTimeout(function () { again.disabled = false; }, 30000); }
    again.onclick = mailed; v[1].querySelector("[data-part=open-link]").onclick = function () { go(2); }; v[1].querySelector("[data-part=open-old-link]").onclick = function () { go(4); }; v[4].querySelector("button").onclick = function () { go(1); mailed(); }; v[1].querySelector("[data-part=other-address]").onclick = function () { go(0); };
    function count() { var n = pw.value.length, left = MIN - n; bar.style.setProperty("--v", Math.min(1, n / MIN)); bar.classList.toggle("ok", left <= 0); showAs(rule, "", "no"); rule.textContent = left <= 0 ? "Long enough" : n ? left + (left === 1 ? " more character" : " more characters") : "At least 12 characters"; return left <= 0; }
    pw.oninput = count; count();
    eye.onclick = function () { var on = pw.type === "password"; pw.type = on ? "text" : "password"; eye.setAttribute("aria-pressed", on); eye.dataset.tip = on ? "Hide the password" : "Show the password"; eye.setAttribute("aria-label", eye.dataset.tip); };
    v[2].onsubmit = function (e) { e.preventDefault(); if (!count()) { showAs(rule, "no", "no"); pw.focus(); return; } v[3].querySelector("p").textContent = out.checked ? "We signed you out on 2 other devices. On this one you are signed in." : "You are signed in on this device. Your other devices stay signed in too."; go(3); };
    v[3].querySelector("button").onclick = function () { v[2].reset(); eye.setAttribute("aria-pressed", "false"); pw.type = "password"; count(); go(0); };
  }), []);
  return (
    <div className="okk" data-okk="PasswordReset" ref={root}>
      <main
        className="x-pr grid content-center w-full max-w-105 min-h-140 my-0 mx-auto py-10 px-6 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_h1]:mx-0 [&_h1]:text-[32px]/[36px] [&_h1]:mt-0 [&_h1]:mb-2 [&_h1]:font-normal [&_h1]:tracking-[-.035em] [&_h1]:text-balance [&_h1]:text-(--ink-strong) [&_p]:m-0 [&_p]:text-pretty [&_output]:text-[14px]/[22px] [&_output]:block [&_output]:min-h-5.5 [&_output]:mt-2 [&_output]:font-normal [&_output]:text-(--ink-muted) [&_p_b]:font-medium [&_p_b]:[overflow-wrap:anywhere] [&_p_b]:text-(--ink-strong) [&_h1:focus]:outline-none [&_output.no]:text-(--danger)"
        id="x-pr"
      >
        <form
          className="self-center [grid-area:1_/_1] [&[hidden]]:hidden [&:not([hidden])]:animate-[x-pr_.6s_var(--ease-out)_both] [.x-pr.is-back>&:not([hidden])]:[--x:-28px] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none! motion-reduce:[&:not([hidden])]:animate-none!"
          data-part="ask"
          noValidate
        >
          <h1
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            tabIndex={-1}
          >
            Forgot your password?
          </h1>
          <p
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            Enter the email you signed up with. We'll send you a link to choose a new password.
          </p>
          <label
            className="block mt-8 text-[14px]/[20px] font-medium text-(--ink-strong) [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            Email<span
              className="relative block mt-2 [&_input]:py-0 [&_input]:px-4 [&_input]:rounded-[16px] [&_input]:border-0 [&_input]:text-[16px]/[24px] [&_input]:w-full [&_input]:h-11 [&_input]:bg-(--surface-chip) [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:transition-[background-color,box-shadow] [&_input]:duration-200 [&_input]:ease-[ease] [&_button]:size-11 [&_button]:rounded-[12px] [&_button]:border-0 [&_button]:absolute [&_button]:right-0 [&_button]:top-0 [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_input]:placeholder:text-(--ink-muted) [&_input:focus]:outline-none [&_input:focus]:bg-(--surface-raised) [&_input:focus]:shadow-[0_0_0_1px_var(--ink-strong)] [&_input[type=password]]:pr-16 [&_input[data-eye]]:pr-16 [&_button:hover]:bg-(--surface-hover) [&_button:hover]:text-(--ink-strong) [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            >
              <input
                className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
                data-part="mail"
                type="email"
                autoComplete="email"
                placeholder="you@studio.com"
              />
            </span>
          </label>
          <output
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            aria-live="polite"
          />
          <div
            className="flex flex-wrap items-center gap-y-3 gap-x-5 mt-5 [&>button]:py-0 [&>button]:px-5 [&>button]:rounded-full [&>button]:border-0 [&>button]:text-[16px]/[44px] [&>button]:h-11 [&>button]:bg-(--action) [&>button]:font-medium [&>button]:text-(--on-action) [&>button]:no-underline [&>button]:whitespace-nowrap [&>button]:cursor-pointer [&>button]:[transition:opacity_.2s,scale_.4s_var(--spring)] [&>button:hover]:opacity-86 [&>button:active]:scale-97 [&&>button:disabled]:opacity-40 [&>button:disabled]:cursor-default [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            <button
              className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              data-part="send-link"
              type="submit"
            >
              Send me a link
            </button>
            <a
              data-part="back-to-sign-in"
              className="h-auto py-1 px-0 rounded-full border-0 bg-transparent font-medium no-underline whitespace-nowrap text-[16px]/[22px] text-(--ink-strong) cursor-pointer [transition:opacity_.2s,scale_.4s_var(--spring)] hover:[text-decoration:underline] hover:[text-underline-offset:4px] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              href="#"
            >
              Back to sign in
            </a>
          </div>
        </form>
        <section
          className="self-center [grid-area:1_/_1] [&[hidden]]:hidden [&:not([hidden])]:animate-[x-pr_.6s_var(--ease-out)_both] [.x-pr.is-back>&:not([hidden])]:[--x:-28px] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none! motion-reduce:[&:not([hidden])]:animate-none!"
          hidden
        >
          <h1
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            tabIndex={-1}
          >
            Check your email
          </h1>
          <p
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            If there is an account for{" "}<b
              className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            />, the link arrives within a minute. It works once, for 30 minutes.
          </p>
          <output
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            role="status"
          />
          <div
            className="flex flex-wrap items-center gap-y-3 gap-x-5 mt-5 [&>button]:py-0 [&>button]:px-5 [&>button]:rounded-full [&>button]:border-0 [&>button]:text-[16px]/[44px] [&>button]:h-11 [&>button]:bg-(--action) [&>button]:font-medium [&>button]:text-(--on-action) [&>button]:no-underline [&>button]:whitespace-nowrap [&>button]:cursor-pointer [&>button]:[transition:opacity_.2s,scale_.4s_var(--spring)] [&>button:hover]:opacity-86 [&>button:active]:scale-97 [&&>button:disabled]:opacity-40 [&>button:disabled]:cursor-default [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            <button
              className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              data-part="send-again"
              type="button"
            >
              Send it again
            </button>
            <button
              data-part="other-address"
              className="bg-none [&&]:py-1 [&&]:px-0 [&&]:h-auto [&&]:bg-transparent [&&]:leading-[22px] [&&]:text-(--ink-strong) hover:[text-decoration:underline] hover:[text-underline-offset:4px] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              type="button"
            >
              Use another address
            </button>
          </div>
          <div
            className="flex gap-4 mt-10 text-[14px]/[20px] [&_button]:p-0 [&_button]:border-0 [&_button]:[font:inherit] [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:[text-decoration:underline] [&_button]:[text-underline-offset:3px] [&_button]:cursor-pointer [&_button:hover]:text-(--ink-strong) [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            <button
              className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              data-part="open-link"
              type="button"
            >
              Open the link
            </button>
            <button
              className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              data-part="open-old-link"
              type="button"
            >
              Open an old link
            </button>
          </div>
        </section>
        <form
          className="self-center [grid-area:1_/_1] [&[hidden]]:hidden [&:not([hidden])]:animate-[x-pr_.6s_var(--ease-out)_both] [.x-pr.is-back>&:not([hidden])]:[--x:-28px] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none! motion-reduce:[&:not([hidden])]:animate-none!"
          data-part="change"
          hidden
          noValidate
        >
          <h1
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            tabIndex={-1}
          >
            Choose a new password
          </h1>
          <p
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            Four words you remember are stronger than one with a 3 in it.
          </p>
          <label
            className="block mt-8 text-[14px]/[20px] font-medium text-(--ink-strong) [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            New password<span
              className="relative block mt-2 [&_input]:py-0 [&_input]:px-4 [&_input]:rounded-[16px] [&_input]:border-0 [&_input]:text-[16px]/[24px] [&_input]:w-full [&_input]:h-11 [&_input]:bg-(--surface-chip) [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:transition-[background-color,box-shadow] [&_input]:duration-200 [&_input]:ease-[ease] [&_button]:size-11 [&_button]:rounded-[12px] [&_button]:border-0 [&_button]:absolute [&_button]:right-0 [&_button]:top-0 [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_input]:placeholder:text-(--ink-muted) [&_input:focus]:outline-none [&_input:focus]:bg-(--surface-raised) [&_input:focus]:shadow-[0_0_0_1px_var(--ink-strong)] [&_input[type=password]]:pr-16 [&_input[data-eye]]:pr-16 [&_button:hover]:bg-(--surface-hover) [&_button:hover]:text-(--ink-strong) [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            >
              <input
                className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
                data-part="new-password"
                type="password"
                autoComplete="new-password"
                data-eye=""
              />
              <button
                className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
                data-part="show"
                type="button"
                aria-label="Show the password"
                data-tip="Show the password"
                data-tip-align="end"
                aria-pressed="false"
              >
                <svg
                  className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
                    d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12M12 14.800a2.800 2.800 0 1 0 0-5.600 2.800 2.800 0 0 0 0 5.600"
                  />
                  <path
                    className="[stroke-dasharray:26] [stroke-dashoffset:26] transition-[stroke-dashoffset] duration-300 ease-(--ease-out) [[aria-pressed=false]_&]:[stroke-dashoffset:0] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
                    d="M4 3.500 20.500 20.500"
                  />
                </svg>
              </button>
            </span>
          </label>
          <span
            className="x-pr-b block h-px mt-3 overflow-hidden bg-(--surface-hover) before:rounded-[2px] before:block before:h-full before:bg-(--ink-strong) before:transform-[scaleX(var(--v,0))] before:origin-[0_0] before:[transition:transform_.5s_var(--spring),background-color_.3s] [&.ok]:before:bg-[#2f8f5b] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            aria-hidden="true"
          />
          <output
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            aria-live="polite"
          />
          <label
            className="x-pr-c flex items-center gap-3 mt-2 text-[16px]/[24px] font-normal text-(--ink) cursor-pointer [&_input]:m-0 [&_input]:size-5 [&_input]:[accent-color:var(--action)] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            <input
              className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              data-part="sign-out-others"
              type="checkbox"
              defaultChecked
            />Sign out on my other devices
          </label>
          <div
            className="flex flex-wrap items-center gap-y-3 gap-x-5 mt-5 [&>button]:py-0 [&>button]:px-5 [&>button]:rounded-full [&>button]:border-0 [&>button]:text-[16px]/[44px] [&>button]:h-11 [&>button]:bg-(--action) [&>button]:font-medium [&>button]:text-(--on-action) [&>button]:no-underline [&>button]:whitespace-nowrap [&>button]:cursor-pointer [&>button]:[transition:opacity_.2s,scale_.4s_var(--spring)] [&>button:hover]:opacity-86 [&>button:active]:scale-97 [&&>button:disabled]:opacity-40 [&>button:disabled]:cursor-default [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            <button
              className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              data-part="save"
              type="submit"
            >
              Save password
            </button>
          </div>
        </form>
        <section
          className="self-center [grid-area:1_/_1] [&[hidden]]:hidden [&:not([hidden])]:animate-[x-pr_.6s_var(--ease-out)_both] [.x-pr.is-back>&:not([hidden])]:[--x:-28px] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none! motion-reduce:[&:not([hidden])]:animate-none!"
          hidden
        >
          <svg
            className="size-14 mt-0 mr-0 mb-6 -ml-1 text-(--ink-strong) [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            viewBox="0 0 56 56"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              className="[stroke-dasharray:1] animate-[x-pr-k_.7s_.25s_var(--ease-out)_both] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              pathLength="1"
              d="m10 30 12 12 24-28"
            />
          </svg>
          <h1
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            tabIndex={-1}
          >
            Your new password works
          </h1>
          <p
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          />
          <div
            className="flex flex-wrap items-center gap-y-3 gap-x-5 mt-5 [&>button]:py-0 [&>button]:px-5 [&>button]:rounded-full [&>button]:border-0 [&>button]:text-[16px]/[44px] [&>button]:h-11 [&>button]:bg-(--action) [&>button]:font-medium [&>button]:text-(--on-action) [&>button]:no-underline [&>button]:whitespace-nowrap [&>button]:cursor-pointer [&>button]:[transition:opacity_.2s,scale_.4s_var(--spring)] [&>button:hover]:opacity-86 [&>button:active]:scale-97 [&&>button:disabled]:opacity-40 [&>button:disabled]:cursor-default [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            <button
              className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              data-part="go-on"
              type="button"
            >
              Go to your studio
            </button>
          </div>
        </section>
        <section
          className="self-center [grid-area:1_/_1] [&[hidden]]:hidden [&:not([hidden])]:animate-[x-pr_.6s_var(--ease-out)_both] [.x-pr.is-back>&:not([hidden])]:[--x:-28px] [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none! motion-reduce:[&:not([hidden])]:animate-none!"
          hidden
        >
          <h1
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
            tabIndex={-1}
          >
            This link no longer works
          </h1>
          <p
            className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            It was used already, or it is older than 30 minutes.
          </p>
          <div
            className="flex flex-wrap items-center gap-y-3 gap-x-5 mt-5 [&>button]:py-0 [&>button]:px-5 [&>button]:rounded-full [&>button]:border-0 [&>button]:text-[16px]/[44px] [&>button]:h-11 [&>button]:bg-(--action) [&>button]:font-medium [&>button]:text-(--on-action) [&>button]:no-underline [&>button]:whitespace-nowrap [&>button]:cursor-pointer [&>button]:[transition:opacity_.2s,scale_.4s_var(--spring)] [&>button:hover]:opacity-86 [&>button:active]:scale-97 [&&>button:disabled]:opacity-40 [&>button:disabled]:cursor-default [&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
          >
            <button
              className="[&:is(button,a,.x-pr-c_input):focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&:is(button,a,.x-pr-c_input):focus-visible]:[outline-offset:3px] motion-reduce:animate-none!"
              data-part="new-link"
              type="button"
            >
              Send me a new link
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
