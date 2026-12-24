// @ts-nocheck
"use client";
/* Notifications from Okkernoot, https://okkernoot.dev/lib/#/c/Notifications. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Notifications() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    query(".cf-col .cf-btn").addEventListener("click", function () {
      queryAll(".cf-unread").forEach(function (u) {
        u.remove();
      });
      this.disabled = true;
      ContentFirst.toast("Mark all read");
    });
  }), []);
  return (
    <div className="okk" data-okk="Notifications" ref={root}>
      <div
        className="cf-col flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
        style={{ gap: "0", width: "100%", maxWidth: "460px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
          <span
            className="m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
            style={{ marginRight: "auto" }}
          >
            Notifications
          </span>
          <button
            data-part="mark-all-read"
            className="cf-btn inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[13.5px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            style={{ height: "30px", fontSize: "13px" }}
          >
            Mark all read
          </button>
        </div>
        <div
          data-part="message"
          className="flex items-start gap-3 my-0 -mx-2.5 py-3 px-2.5 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
        >
          <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
            <img
              className="block size-full rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
              alt=""
            />
          </span>
          <div
            className="flex-1 min-w-0 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <b className="font-medium text-(--ink-strong)">Mila</b>{" "}commented on{" "}<b className="font-medium text-(--ink-strong)">Opening in March</b><time className="block mt-0.5 text-[12px] text-(--ink-faint)">2 hours ago</time>
          </div>
          <span className="cf-unread flex-none size-1.5 mt-2 rounded-full bg-(--accent)" />
        </div>
        <div
          data-part="message"
          className="flex items-start gap-3 my-0 -mx-2.5 py-3 px-2.5 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
        >
          <svg
            className="block mt-1.5 text-(--ink-strong)"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
            />
          </svg>
          <div
            className="flex-1 min-w-0 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <b className="font-medium text-(--ink-strong)">GitHub</b>: pull request #42 was merged<time className="block mt-0.5 text-[12px] text-(--ink-faint)">4 hours ago</time>
          </div>
          <span className="cf-unread flex-none size-1.5 mt-2 rounded-full bg-(--accent)" />
        </div>
        <div
          data-part="message"
          className="flex items-start gap-3 my-0 -mx-2.5 py-3 px-2.5 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
        >
          <svg
            className="block mt-1.5 text-(--ink-strong)"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z"
            />
          </svg>
          <div
            className="flex-1 min-w-0 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <b className="font-medium text-(--ink-strong)">Stripe</b>: new payment of $29<time className="block mt-0.5 text-[12px] text-(--ink-faint)">yesterday</time>
          </div>
        </div>
        <div
          data-part="message"
          className="flex items-start gap-3 my-0 -mx-2.5 py-3 px-2.5 rounded-(--radius-md) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover)"
        >
          <span className="relative flex-none block size-8 overflow-hidden rounded-full bg-(--surface-chip)">
            <img
              className="block size-full rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
              alt=""
            />
          </span>
          <div
            className="flex-1 min-w-0 text-[13.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            <b className="font-medium text-(--ink-strong)">Studio</b>{" "}invited you to{" "}<b className="font-medium text-(--ink-strong)">Harbor Bikes</b><time className="block mt-0.5 text-[12px] text-(--ink-faint)">Nov 28</time>
          </div>
        </div>
      </div>
    </div>
  );
}
