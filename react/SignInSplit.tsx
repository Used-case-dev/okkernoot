// @ts-nocheck
"use client";
/* SignInSplit from Okkernoot, https://okkernoot.dev/lib/#/c/SignInSplit. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./SignInSplit.css";

export function SignInSplit() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    query("#a2").addEventListener("submit", function (e) {
      e.preventDefault();
      var m = e.target.querySelector("input").value;
      e.target.innerHTML = '<h1>Check your mail</h1><p class="cf-auth2-s mx-0 mt-2.5 mb-0 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]" style="margin:0"></p>';
      e.target.querySelector("p").textContent = "We sent a link to " + m + ". It works for 15 minutes.";
    });
  }), []);
  return (
    <div className="okk" data-okk="SignInSplit" ref={root}>
      <div
        className="grid grid-cols-[1fr_1fr] min-h-160 bg-(--surface) max-[760px]:grid-cols-[1fr] [&_h1]:mx-0 [&_h1]:text-[32px]/[38px] [&_h1]:mt-0 [&_h1]:mb-1.5 [&_h1]:font-normal [&_h1]:tracking-[-.042em] [&_h1]:text-(--ink-strong) [&_h1]:[font-feature-settings:normal]"
      >
        <div
          className="relative flex flex-col justify-between my-3.5 mr-0 ml-3.5 p-7 overflow-hidden rounded-[26px] text-white [background:#0a0a0b_center/cover] [&>*]:relative max-[760px]:p-5 max-[760px]:mx-3 max-[760px]:mt-3 max-[760px]:mb-0 max-[760px]:min-h-47.5 before:inset-0 before:absolute before:bg-[linear-gradient(transparent_40%,rgba(10,10,11,.7))] [&_p]:m-0 [&_p]:text-[28px]/[34px] [&_p]:max-w-95 [&_p]:font-normal [&_p]:tracking-[-.035em] [&_p]:[font-feature-settings:normal] max-[760px]:[&&_p]:text-[22px]/[27px]"
          style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/photos/cafe-latte.jpg)" }}
        >
          <span style={{ font: "500 16px/20px var(--font-sans)" }}>Studio North</span>
          <p>The rent is paid, the class is full and it is only ten o'clock.</p>
        </div>
        <div className="grid py-10 px-6 [place-content:center]">
          <form className="grid gap-2.5 w-80 max-w-[calc(100vw_-_48px)]" data-part="form" id="a2">
            <h1>Sign in</h1>
            <button
              data-part="continue-with-google"
              className="inline-flex items-center justify-center gap-(--space-2) h-11 py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              data-do="busy:Signed in"
            >
              <img
                className="mr-1"
                src="https://okkernoot.dev/lib/media/brands/google-color.svg"
                width="18"
                height="18"
                alt=""
              />Continue with Google
            </button>
            <button
              data-part="continue-with-github"
              className="inline-flex items-center justify-center gap-(--space-2) h-11 py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              data-do="busy:Signed in"
            >
              <img
                className="mr-1"
                src="https://okkernoot.dev/lib/media/brands/github.svg"
                width="18"
                height="18"
                alt=""
              />Continue with GitHub
            </button>
            <div
              className="py-1.5 px-0 text-[13px]/[18px] text-center font-normal text-(--ink-faint) [font-feature-settings:normal]"
            >
              or with your mail
            </div>
            <input
              data-part="mail-address"
              className="cf-input w-full h-11 py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
              type="email"
              placeholder="you@studio.com"
              aria-label="Mail address"
              autoComplete="email"
              required
            />
            <button
              data-part="send-me-link"
              className="inline-flex items-center justify-center justify-self-start gap-(--space-2) h-11 py-0 px-6! rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="submit"
            >
              Send me a link
            </button>
            <p
              className="cf-auth2-s mx-0 mt-2.5 mb-0 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              New here? You can use the same link to start.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
