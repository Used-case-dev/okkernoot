// @ts-nocheck
"use client";
/* SearchResults from Okkernoot, https://okkernoot.dev/lib/#/c/SearchResults. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./SearchResults.css";

export function SearchResults() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll("[data-press]").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var c = e.target.closest("button");
        if (!c) return;
        c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true");
      });
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div
        style={{ padding: "24px 28px", width: "100%", maxWidth: "600px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <label className="cf-search relative block cursor-pointer">
          <svg
            className="absolute left-2.5 top-1/2 z-1 text-(--ink-muted) transform-[translateY(-50%)] pointer-events-none [transition:transform_var(--dur-base)_var(--ease-out),color_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown):hover_&]:text-(--ink-strong)"
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            className="cf-input w-full h-(--control-height) py-0 pr-(--space-3) pl-8.5 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [font-feature-settings:normal] [clip-path:inset(0_0_0_0_round_var(--radius-md))] [transition:clip-path_var(--dur-base)_var(--ease-out),background-color_var(--dur-base),box-shadow_var(--dur-base)] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] placeholder:[transition:opacity_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:bg-transparent [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:cursor-pointer [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:placeholder:text-(--ink-muted)"
            defaultValue="Photographer for product photos"
          />
        </label>
        <div className="flex flex-wrap gap-1.5 mx-0 mt-3 mb-1.5" data-press="">
          <button
            className="h-7 py-0 px-2.5 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[13px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
            aria-pressed="true"
          >
            Amsterdam
          </button>
          <button
            className="h-7 py-0 px-2.5 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[13px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
            aria-pressed="false"
          >
            This week
          </button>
          <button
            className="h-7 py-0 px-2.5 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[13px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
            aria-pressed="false"
          >
            Under $60
          </button>
          <button
            className="h-7 py-0 px-2.5 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[13px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
            aria-pressed="false"
          >
            With studio
          </button>
        </div>
        <div>
          <div className="flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 [&[hidden]]:hidden">
            <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt=""
              />
            </span>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Mila Jansen
              </div>
              <div
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Photographer · Amsterdam · 4.9 out of 5, 120 reviews
              </div>
            </div>
            <span
              className="ml-auto text-[14px]/[20px] font-normal tabular-nums text-(--ink-strong) text-right whitespace-nowrap [font-feature-settings:normal]"
            >
              $45 an hour
            </span>
          </div>
          <div
            className="flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
          >
            <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-joris.jpg"
                alt=""
              />
            </span>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Daan Visser
              </div>
              <div
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Video maker · Utrecht · 4.8 out of 5, 64 reviews
              </div>
            </div>
            <span
              className="ml-auto text-[14px]/[20px] font-normal tabular-nums text-(--ink-strong) text-right whitespace-nowrap [font-feature-settings:normal]"
            >
              $60 an hour
            </span>
          </div>
          <div
            className="flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
          >
            <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
              <img
                className="block size-full rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
                alt=""
              />
            </span>
            <div className="flex-1 min-w-0">
              <div
                className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
              >
                Nora el Amrani
              </div>
              <div
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Photographer · Haarlem · 5.0 out of 5, 31 reviews
              </div>
            </div>
            <span
              className="ml-auto text-[14px]/[20px] font-normal tabular-nums text-(--ink-strong) text-right whitespace-nowrap [font-feature-settings:normal]"
            >
              $50 an hour
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
