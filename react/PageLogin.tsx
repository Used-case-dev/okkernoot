// @ts-nocheck
"use client";
/* PageLogin from Okkernoot, https://okkernoot.dev/lib/#/c/PageLogin. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./PageLogin.css";

export function PageLogin() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var f = query("#lf"),
      i = f.querySelectorAll("input"),
      o = f.querySelector("output"),
      b = f.querySelector("[type=submit]");
    f.onsubmit = function (e) {
      e.preventDefault();
      if (!/.+@.+\..+/.test(i[0].value)) {
        o.textContent = "Fill in your mail address, like you@studio.com.";
        return i[0].focus();
      }
      if (i[1].value.length < 8) {
        o.textContent = "Your password has at least 8 characters.";
        return i[1].focus();
      }
      o.textContent = "";
      b.innerHTML = '<span class="cf-spin size-3.5 rounded-full border border-solid border-t-current border-r-transparent border-b-current border-l-current animate-[cf-spin_.7s_linear_infinite]"></span>';
      setTimeout(function () {
        b.textContent = "Welcome back";
        setTimeout(function () {
          b.textContent = "Sign in";
        }, 1400);
      }, 800);
    };
  }), []);
  return (
    <div className="okk" data-okk="PageLogin" ref={root}>
      <main
        className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] min-h-screen p-3 bg-(--surface) text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[800px]:grid-cols-[1fr] [&_input]:py-0 [&_input]:px-4 [&_input]:rounded-[16px] [&_input]:border-0 [&_input]:text-[16px]/[20px] [&_input]:h-11 [&_input]:bg-(--surface-chip) [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:outline-none [&_input]:transition-[background-color,box-shadow] [&_input]:duration-200 [&_input]:ease-[ease] [&_output]:text-(--danger) [&_output]:text-[14px] [&_input:focus]:bg-(--surface-raised) [&_input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
      >
        <div className="grid content-center justify-items-center py-10 px-5">
          <form className="grid gap-2 w-[min(340px,100%)]" data-part="form" id="lf" noValidate>
            <b
              style={{ font: "600 20px/24px var(--font-sans)", letterSpacing: "-0.04em", color: "var(--ink-strong)" }}
            >
              Studio North
            </b>
            <h1
              className="mx-0 mt-6 mb-4 text-[40px]/[44px] font-normal tracking-[-.04em] text-(--ink-strong)"
            >
              Welcome back
            </h1>
            <button
              data-part="continue-with-google"
              className="flex items-center justify-self-start self-start justify-start gap-2 h-11 w-57.5 px-4 rounded-full border-0 bg-(--surface-chip) text-[16px]/[20px] text-(--ink-strong) font-medium cursor-pointer [transition:background-color_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover)"
              type="button"
              data-do="toast:Opens Google"
            >
              <img src="https://okkernoot.dev/lib/media/brands/google-color.svg" width="19" height="19" alt="" />Continue with Google
            </button>
            <button
              data-part="continue-with-github"
              className="flex items-center justify-self-start self-start justify-start gap-2 h-11 w-57.5 px-4 rounded-full border-0 bg-(--surface-chip) text-[16px]/[20px] text-(--ink-strong) font-medium cursor-pointer [transition:background-color_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover)"
              type="button"
              data-do="toast:Opens GitHub"
            >
              <img src="https://okkernoot.dev/lib/media/brands/github.svg" width="19" height="19" alt="" />Continue with GitHub
            </button>
            <small className="py-2 px-0 text-center text-[14px]">or with your mail</small>
            <label className="grid gap-1.5 text-[14px]/[20px] font-medium text-(--ink-strong)">
              Mail<input data-part="mail" type="email" autoComplete="email" placeholder="you@studio.com" />
            </label>
            <label className="grid gap-1.5 text-[14px]/[20px] font-medium text-(--ink-strong)">
              Password<input
                data-part="password"
                type="password"
                autoComplete="current-password"
                placeholder="At least 8 characters"
              />
            </label>
            <output aria-live="polite" />
            <button
              data-part="sign"
              className="inline-flex items-center justify-center justify-self-start self-start gap-2 h-11 w-auto mt-2 py-0 px-6 rounded-full border-0 bg-(--action) text-[16px]/[20px] text-(--on-action) font-medium no-underline whitespace-nowrap cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] hover:opacity-88 active:scale-97"
              type="submit"
            >
              Sign in
            </button>
            <div className="flex justify-between pt-1.5 text-[14px]">
              <a
                className="text-(--ink-muted) [text-underline-offset:3px]"
                data-part="forgot-password"
                href="#"
                data-do="toast:We mail you a link"
              >
                Forgot password
              </a>
              <a
                className="text-(--ink-muted) [text-underline-offset:3px]"
                data-part="go-without-account"
                href="#"
                data-do="toast:Goes on without an account"
              >
                Go on without an account
              </a>
            </div>
          </form>
        </div>
        <div className="relative overflow-hidden rounded-[32px] bg-[#d9dde2] max-[800px]:hidden">
          <img
            className="absolute inset-0 size-full object-cover object-[0_30%]"
            src="https://okkernoot.dev/lib/media/work/schedule.jpg"
            alt="The schedule of one day"
          />
        </div>
      </main>
    </div>
  );
}
