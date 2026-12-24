// @ts-nocheck
"use client";
/* Waitlist from Okkernoot, https://okkernoot.dev/lib/#/c/Waitlist. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Waitlist.css";

export function Waitlist() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#wl");
    w.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = w.querySelector("input").value.trim();
      if (!/^\S+@\S+\.\S+$/.test(v)) {
        w.querySelector("input").focus();
        return;
      }
      w.innerHTML =
        '<div class="cf-wait-done max-w-110 mt-5.5 animate-[cf-thanks-in_420ms_var(--ease-out)_backwards] [&_b]:text-[44px]/[48px] [&_b]:font-light [&_b]:tracking-[-.03em] [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal]"><div class="cf-meta text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]">You are number</div><b>215</b><p class="cf-sub m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]" style="font-size:14px;margin:6px 0 14px">Share your link. For every maker who signs up through you, you move up ten places.</p><div class="cf-affix flex items-center min-w-0 h-(--control-height) overflow-hidden rounded-(--radius-md) bg-(--surface-chip) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [&>span]:py-0 [&>span]:text-[14px]/[20px] [&>span]:pr-0 [&>span]:pl-3 [&>span]:font-normal [&>span]:text-(--ink-muted) [&>span]:whitespace-nowrap [&>span]:[font-feature-settings:normal] [&_input]:py-0 [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:pr-3 [&_input]:pl-1.5 [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:tabular-nums [&_input]:[font-feature-settings:normal] [&_select]:py-0 [&_select]:rounded-none [&_select]:border-0 [&_select]:text-[14px]/[20px] [&_select]:appearance-none [&_select]:flex-none [&_select]:h-full [&_select]:pr-4.5 [&_select]:pl-3 [&_select]:font-normal [&_select]:text-(--ink-strong) [&_select]:outline-none [&_select]:cursor-pointer [&_select]:[font-feature-settings:normal] [&>span+input]:pl-1 focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)] [&[hidden]]:hidden [&>span:last-child]:py-0 [&>span:last-child]:pr-3 [&>span:last-child]:pl-0"><input data-part=your-link readonly value="testlist.app/w/nora-7k2" aria-label="Your link" style="font-family:var(--font-mono);font-size:13px"><button data-part=copy class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [.cf-affix>&]:mr-[3px] [.cf-affix>&]:flex-none [.cf-affix>&]:h-7.5 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button" id="wlc">Copy</button></div></div>';
      query("#wlc").onclick = function () {
        try {
          navigator.clipboard.writeText("https://testlist.app/w/nora-7k2");
        } catch (x) {}
        this.textContent = "Copied";
      };
    });
  }), []);
  return (
    <div className="okk" data-okk="Waitlist" ref={root}>
      <div
        className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-12 max-w-280 my-0 mx-auto py-14 px-10 max-[820px]:py-9 max-[820px]:px-6 max-[820px]:gap-7 max-[820px]:grid-cols-[1fr] [&_form]:gap-2 [&_form]:flex [&_form]:mt-5.5 [&_form]:max-w-105"
      >
        <div>
          <span
            className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium text-(--tag-gray-ink) whitespace-nowrap [font-feature-settings:normal]"
          >
            Opens in February
          </span>
          <div
            className="m-0 font-normal text-(--ink-strong) text-balance tracking-[-.035em] [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[28px]/[32px] [&&]:text-[46px]/[50px] [&&&]:max-[560px]:text-[34px]/[38px]"
            style={{ marginTop: "14px" }}
          >
            Have your MVP tested by real people
          </div>
          <p
            className="cf-sub m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ marginTop: "12px", fontSize: "16px", maxWidth: "440px" }}
          >
            Put your idea or half finished app online. Testers sign up and you get feedback per screen.
          </p>
          <div id="wl">
            <form data-part="form">
              <input
                data-part="mail-address"
                className="cf-input w-full h-(--control-height) py-0 px-(--space-3) rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
                type="email"
                placeholder="you@example.com"
                aria-label="Mail address"
                autoComplete="email"
              />
              <button
                data-part="put-me-list"
                className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                type="submit"
              >
                Put me on the list
              </button>
            </form>
            <div
              className="flex items-center gap-2.5 mt-4.5 text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              <span className="cf-avs flex">
                <span
                  className="cf-av relative flex-none block size-6 overflow-hidden rounded-full bg-(--surface-chip) shadow-[0_0_0_2px_var(--surface)] [.cf-avs_.cf-av+&]:-ml-2"
                >
                  <img
                    className="block size-full rounded-full object-cover"
                    src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
                    alt=""
                  />
                </span>
                <span
                  className="cf-av relative flex-none block size-6 -ml-2 overflow-hidden rounded-full bg-(--surface-chip) shadow-[0_0_0_2px_var(--surface)]"
                >
                  <img
                    className="block size-full rounded-full object-cover"
                    src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg"
                    alt=""
                  />
                </span>
                <span
                  className="cf-av relative flex-none block size-6 -ml-2 overflow-hidden rounded-full bg-(--surface-chip) shadow-[0_0_0_2px_var(--surface)]"
                >
                  <img
                    className="block size-full rounded-full object-cover"
                    src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                    alt=""
                  />
                </span>
              </span>214 makers are on it
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-(--radius-xl) bg-(--surface-sunk)">
          <img
            className="block w-full h-95 object-cover"
            src="https://okkernoot.dev/lib/media/photos/desk-laptop.jpg"
            alt="A laptop with a product in development"
          />
        </div>
      </div>
    </div>
  );
}
