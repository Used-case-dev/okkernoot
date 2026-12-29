// @ts-nocheck
"use client";
/* InputGroup from Okkernoot, https://okkernoot.dev/lib/#/c/InputGroup. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function InputGroup() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var s = query("#igs");
    s.addEventListener("input", function () {
      s.value = s.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
    });
    var e = query("#ige"),
      b = query("#igb"),
      m = query("#igm");
    b.onclick = function () {
      if (!/^\S+@\S+\.\S+$/.test(e.value)) {
        m.textContent = "Enter a mail address, like name@company.com.";
        e.focus();
        return;
      }
      m.textContent = "Invitation sent to " + e.value + ".";
      e.value = "";
    };
    var c = query("#igc"),
      k = query("#igk"),
      I = c.innerHTML;
    c.onclick = function () {
      try {
        navigator.clipboard.writeText(k.value);
      } catch (x) {}
      c.dataset.tip = "Copied";
      c.classList.add("is-tip");
      c.innerHTML =
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
      setTimeout(function () {
        c.dataset.tip = "Copy";
        c.classList.remove("is-tip");
        c.innerHTML = I;
      }, 1400);
    };
  }), []);
  return (
    <div className="okk" data-okk="InputGroup" ref={root}>
      <div
        style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%", maxWidth: "520px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="flex flex-col gap-1.5 [&[hidden]]:hidden">
          <label
            className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            htmlFor="igs"
          >
            Address of your page
          </label>
          <div
            className="flex items-center min-w-0 h-(--control-height) overflow-hidden rounded-(--radius-md) bg-(--surface-chip) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [&_input]:py-0 [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:pr-3 [&_input]:pl-1.5 [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:tabular-nums [&_input]:[font-feature-settings:normal] [&>span+input]:pl-1 focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)] [&[hidden]]:hidden"
          >
            <span
              className="py-0 pr-0 pl-3 text-[14px]/[20px] font-normal text-(--ink-muted) whitespace-nowrap [font-feature-settings:normal] last:py-0 last:pr-3 last:pl-0"
            >
              https://
            </span>
            <input data-part="size" id="igs" defaultValue="lightroom" autoComplete="off" />
            <span
              className="py-0 pr-0 pl-3 text-[14px]/[20px] font-normal text-(--ink-muted) whitespace-nowrap [font-feature-settings:normal] last:py-0 last:pr-3 last:pl-0"
            >
              .okkernoot.dev
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 [&[hidden]]:hidden">
          <label
            className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            htmlFor="ige"
          >
            Invite a colleague
          </label>
          <div
            className="flex items-center min-w-0 h-(--control-height) overflow-hidden rounded-(--radius-md) bg-(--surface-chip) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [&_input]:py-0 [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:pr-3 [&_input]:pl-1.5 [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:tabular-nums [&_input]:[font-feature-settings:normal] [&>span+input]:pl-1 focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)] [&[hidden]]:hidden"
          >
            <input data-part="invite-colleague" id="ige" type="email" placeholder="name@company.com" />
            <button
              data-part="invite"
              className="inline-flex flex-none items-center gap-(--space-2) h-7 mr-0.5 py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              id="igb"
            >
              Invite
            </button>
          </div>
          <small
            className="text-[12px]/[16px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            id="igm"
          >
            They get a mail with a link that works for 7 days.
          </small>
        </div>
        <div className="flex flex-col gap-1.5 [&[hidden]]:hidden">
          <label
            className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            htmlFor="igk"
          >
            Public key
          </label>
          <div
            className="flex items-center min-w-0 h-(--control-height) overflow-hidden rounded-(--radius-md) bg-(--surface-chip) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [&_input]:py-0 [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:pr-3 [&_input]:pl-1.5 [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:tabular-nums [&_input]:[font-feature-settings:normal] [&>span+input]:pl-1 focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)] [&[hidden]]:hidden"
          >
            <input
              data-part="public-key"
              id="igk"
              readOnly
              defaultValue="pk_live_51Hx8sQ2eZvKYlo2C"
              style={{ fontFamily: "var(--font-mono)", fontSize: "14px", color: "var(--ink-muted)" }}
            />
            <button
              data-part="copy"
              className="cf-ib relative inline-grid flex-none items-center justify-items-center size-9 mr-0.5 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]:not(.is-tip)]:after:hidden"
              type="button"
              data-tip="Copy"
              data-tip-align="end"
              aria-label="Copy"
              id="igc"
            >
              <svg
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
                <rect x="8" y="8" width="12" height="12" rx="2.5" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
