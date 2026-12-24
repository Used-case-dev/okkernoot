// @ts-nocheck
"use client";
/* Sessions from Okkernoot, https://okkernoot.dev/lib/#/c/Sessions. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Sessions() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var L = query("#ssl");
    function out(r) {
      r.remove();
    }
    L.addEventListener("click", function (e) {
      var b = e.target.closest(".cf-btn");
      if (b)
        ContentFirst.smooth(function () {
          out(b.closest(".cf-device"));
        }, ".cf-device");
    });
    query("#sso").onclick = function () {
      ContentFirst.smooth(function () {
        L.querySelectorAll("[data-x]").forEach(out);
      }, ".cf-device");
      this.disabled = true;
      this.textContent = "Signed out everywhere else";
    };
  }), []);
  return (
    <div className="okk" data-okk="Sessions" ref={root}>
      <div
        style={{ padding: "22px 28px", width: "100%", maxWidth: "680px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="flex flex-wrap items-center gap-3 mb-3.5">
          <div
            className="m-0 text-[28px]/[34px] font-normal tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal] first:mr-auto"
          >
            Devices
          </div>
          <button
            data-part="sign-out-everywhere"
            className="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[13.5px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none first:mr-auto [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            id="sso"
          >
            Sign out everywhere else
          </button>
        </div>
        <div id="ssl">
          <div className="cf-device flex items-center gap-3.5 min-h-15">
            <svg
              className="text-(--ink-muted)"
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
              <rect x="3" y="5" width="18" height="11" rx="2" />
              <path d="M1.5 19h21" />
            </svg>
            <div className="flex-1 min-w-0">
              <b
                className="flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
              >
                MacBook, Chrome<span
                  className="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-blue-bg) text-[12.5px]/[20px] font-medium whitespace-nowrap text-(--tag-gray-ink) [--dot:var(--tag-blue-ink)]"
                >
                  This device
                </span>
              </b>
              <small
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Utrecht, Netherlands, active now
              </small>
            </div>
          </div>
          <div
            className="cf-device flex items-center gap-3.5 min-h-15 shadow-[0_-1px_0_var(--line)]"
            data-x=""
          >
            <svg
              className="text-(--ink-muted)"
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
              <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
              <path d="M11 18.5h2" />
            </svg>
            <div className="flex-1 min-w-0">
              <b
                className="flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
              >
                iPhone, Safari
              </b>
              <small
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Utrecht, Netherlands, 2 hours ago
              </small>
            </div>
            <button
              data-part="sign-out"
              className="cf-btn inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              style={{ fontWeight: "400", color: "var(--ink-muted)" }}
            >
              Sign out
            </button>
          </div>
          <div
            className="cf-device flex items-center gap-3.5 min-h-15 shadow-[0_-1px_0_var(--line)]"
            data-x=""
          >
            <svg
              className="text-(--ink-muted)"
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
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M8 20h8M12 16v4" />
            </svg>
            <div className="flex-1 min-w-0">
              <b
                className="flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
              >
                Windows, Edge
              </b>
              <small
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Amsterdam, Netherlands, 3 days ago
              </small>
            </div>
            <button
              data-part="sign-out"
              className="cf-btn inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              style={{ fontWeight: "400", color: "var(--ink-muted)" }}
            >
              Sign out
            </button>
          </div>
          <div
            className="cf-device flex items-center gap-3.5 min-h-15 shadow-[0_-1px_0_var(--line)]"
            data-x=""
          >
            <svg
              className="text-(--ink-muted)"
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
              <rect x="5" y="2.5" width="14" height="19" rx="2.5" />
              <path d="M11 18.5h2" />
            </svg>
            <div className="flex-1 min-w-0">
              <b
                className="flex items-center gap-2 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
              >
                iPad, Safari
              </b>
              <small
                className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              >
                Lisbon, Portugal, 12 days ago
              </small>
            </div>
            <button
              data-part="sign-out"
              className="cf-btn inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[13.5px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              style={{ fontWeight: "400", color: "var(--ink-muted)" }}
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
