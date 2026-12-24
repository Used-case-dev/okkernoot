// @ts-nocheck
"use client";
/* HoverCard from Okkernoot, https://okkernoot.dev/lib/#/c/HoverCard. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function HoverCard() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll, onPage }) => {
    function fit(h) {
      var c = h.querySelector(".cf-hc-card");
      c.style.left = "-12px";
      var r = c.getBoundingClientRect(),
        W = document.documentElement.clientWidth;
      if (r.right > W - 12) c.style.left = -12 - (r.right - W + 12) + "px";
      r = c.getBoundingClientRect();
      if (r.left < 12) c.style.left = parseFloat(c.style.left) + 12 - r.left + "px";
    }
    onPage(window, "resize", function () {
      queryAll(".cf-hc").forEach(fit);
    });
    new ResizeObserver(function () {
      queryAll(".cf-hc").forEach(fit);
    }).observe(query(".cf-hc").parentNode);
    queryAll(".cf-hc").forEach(function (h) {
      fit(h);
      h.addEventListener("mouseenter", function () {
        fit(h);
        queryAll(".cf-hc.is-open").forEach(function (x) {
          if (x !== h) x.classList.remove("is-open");
        });
      });
      h.addEventListener("focusin", function () {
        fit(h);
        h.classList.add("is-open");
      });
      h.addEventListener("focusout", function (e) {
        if (!h.contains(e.relatedTarget)) h.classList.remove("is-open");
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="HoverCard" ref={root}>
      <div
        style={{ padding: "30px 28px", width: "100%", maxWidth: "600px", margin: "0 auto", boxSizing: "border-box", minHeight: "287px" }}
      >
        <p style={{ margin: "0", font: "400 15px/27px var(--font-sans)", color: "var(--ink)" }}>
          The new intake was written by{" "}<span className="cf-hc is-open relative inline">
            <a
              className="text-(--ink-strong) font-medium [text-decoration:underline] [text-underline-offset:3px] cursor-pointer [&&]:[text-decoration-color:var(--line)]"
              data-part="person"
              tabIndex={0}
            >
              Sanne Visser
            </a>
            <span
              className="cf-hc-card absolute -left-3 top-[calc(100%_+_8px)] z-20 w-75 p-4 rounded-(--radius-lg) bg-(--surface-raised) text-[13.5px]/[20px] font-normal text-(--ink-muted) text-left shadow-(--shadow-pop) opacity-0 transform-[translateY(-4px)_scale(.98)] pointer-events-none [transition:opacity_var(--dur-base)_var(--ease-out),transform_var(--dur-base)_var(--ease-out)] [font-feature-settings:normal] [&&]:[transition-delay:0s] [.cf-hc:hover_&]:opacity-100 [.cf-hc:hover_&]:transform-none [.cf-hc:hover_&]:pointer-events-auto [.cf-hc:hover_&]:[transition-delay:300ms] [.cf-hc.is-open_&]:opacity-100 [.cf-hc.is-open_&]:transform-none [.cf-hc.is-open_&]:pointer-events-auto [.cf-hc.is-open_&&]:[transition-delay:0s]"
              role="tooltip"
            >
              <span className="flex items-center gap-3 mb-2.5">
                <span
                  className="relative flex-none block size-14 overflow-hidden rounded-full bg-(--surface-chip)"
                >
                  <img
                    className="block size-full rounded-full object-cover"
                    src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
                    alt=""
                  />
                </span>
                <span>
                  <b className="block text-[14.5px]/[20px] font-medium text-(--ink-strong)">Sanne Visser</b>Customer care, Studio North
                </span>
              </span>
              <span style={{ display: "block" }}>Usually answers within an hour.</span>
              <span className="flex flex-wrap gap-y-1 gap-x-3.5 mt-2.5 text-[12.5px] text-(--ink-faint)">
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    viewBox="0 0 24 24"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.5V12l3 2" />
                  </svg>14:32 where she is
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    viewBox="0 0 24 24"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>Utrecht
                </span>
              </span>
              <span className="flex gap-1.5 mt-3.5">
                <button
                  data-part="send-message"
                  className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                  type="button"
                >
                  Send a message
                </button>
              </span>
            </span>
          </span>{" "}and checked by Joris. Please send feedback before Friday.
        </p>
      </div>
    </div>
  );
}
