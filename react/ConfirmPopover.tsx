// @ts-nocheck
"use client";
/* ConfirmPopover from Okkernoot, https://okkernoot.dev/lib/#/c/ConfirmPopover. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ConfirmPopover() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var L = query("#cfp"),
      open = L.querySelector(".cf-confirm"),
      T = open.outerHTML;
    function close() {
      L.querySelectorAll(".cf-confirm").forEach(function (c) {
        c.remove();
      });
      L.querySelectorAll(".cf-ib").forEach(function (b) {
        b.removeAttribute("aria-expanded");
        b.dataset.tip = "Revoke";
      });
    }
    L.addEventListener("click", function (e) {
      var y = e.target.closest("[data-yes]"),
        n = e.target.closest("[data-no]"),
        b = e.target.closest(".cf-ib");
      if (n) {
        close();
        return;
      }
      if (y) {
        var r = y.closest(".cf-rowx");
        close();
        r.classList.add("is-gone");
        setTimeout(function () {
          r.remove();
        }, 360);
        return;
      }
      if (b) {
        var was = b.getAttribute("aria-expanded") === "true";
        close();
        if (!was) {
          b.setAttribute("aria-expanded", "true");
          b.removeAttribute("data-tip");
          b.insertAdjacentHTML("afterend", T);
        }
      }
    });
    onPage(document, "click", function (e) {
      if (!L.contains(e.target)) close();
    });
  }), []);
  return (
    <div className="okk" data-okk="ConfirmPopover" ref={root}>
      <div
        style={{ padding: "24px 28px", width: "100%", maxWidth: "560px", margin: "0 auto", boxSizing: "border-box", minHeight: "288px" }}
      >
        <div
          className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          style={{ marginBottom: "6px" }}
        >
          Keys
        </div>
        <div className="[&>*+*]:shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden" id="cfp">
          <div
            className="cf-rowx relative flex items-center gap-3 min-h-13 [&.is-gone]:animate-[cf-row-out_360ms_var(--ease-out)_forwards]"
          >
            <div style={{ flex: "1" }}>
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Website
              </div>
              <div
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                style={{ fontFamily: "var(--font-mono)", fontSize: "12px" }}
              >
                sk_live_…4f2a
              </div>
            </div>
            <span className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]">used yesterday</span>
            <div style={{ position: "relative" }}>
              <button
                data-part="revoke"
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
                type="button"
                data-tip="Revoke"
                aria-label="Revoke"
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
          <div
            className="cf-rowx relative flex items-center gap-3 min-h-13 [&.is-gone]:animate-[cf-row-out_360ms_var(--ease-out)_forwards]"
          >
            <div style={{ flex: "1" }}>
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Zapier
              </div>
              <div
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                style={{ fontFamily: "var(--font-mono)", fontSize: "12px" }}
              >
                sk_live_…9c71
              </div>
            </div>
            <span className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]">never used</span>
            <div style={{ position: "relative" }}>
              <button
                data-part="revoke"
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
                type="button"
                aria-label="Revoke"
                aria-expanded="true"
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
              <div
                className="cf-confirm absolute -right-1.5 top-[calc(100%_+_6px)] z-20 w-65 p-3 rounded-(--radius-lg) bg-(--surface-raised) text-[14px]/[20px] font-normal text-(--ink-muted) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_right] [font-feature-settings:normal] [&&]:shadow-(--shadow-pop) [&[hidden]]:hidden"
                role="alertdialog"
              >
                <b className="block mb-0.5 font-medium text-(--ink-strong)">Revoke this key?</b>Whatever uses it stops right away.{" "}<div className="flex justify-end gap-1.5 mt-3">
                  <button
                    data-part="cancel"
                    className="inline-flex items-center gap-(--space-2) h-7 py-0 px-3 rounded-(--radius-pill) border-0 bg-transparent font-medium text-(--ink) whitespace-nowrap no-underline text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                    type="button"
                    data-no=""
                  >
                    Cancel
                  </button>
                  <button
                    data-part="revoke"
                    className="inline-flex items-center gap-(--space-2) h-7 py-0 px-3 rounded-(--radius-pill) border-0 bg-(--surface-chip) font-medium whitespace-nowrap no-underline text-(--danger) text-[14px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                    type="button"
                    data-yes=""
                  >
                    Revoke
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div
            className="cf-rowx relative flex items-center gap-3 min-h-13 [&.is-gone]:animate-[cf-row-out_360ms_var(--ease-out)_forwards]"
          >
            <div style={{ flex: "1" }}>
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Test
              </div>
              <div
                className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                style={{ fontFamily: "var(--font-mono)", fontSize: "12px" }}
              >
                sk_test_…01be
              </div>
            </div>
            <span className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]">3 days ago</span>
            <div style={{ position: "relative" }}>
              <button
                data-part="revoke"
                className="cf-ib relative inline-grid items-center justify-items-center size-9 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden [[data-tips]_&[data-tip]]:after:hidden"
                type="button"
                data-tip="Revoke"
                aria-label="Revoke"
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
