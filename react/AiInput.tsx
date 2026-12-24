// @ts-nocheck
"use client";
/* AiInput from Okkernoot, https://okkernoot.dev/lib/#/c/AiInput. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./AiInput.css";

export function AiInput() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-aibar-plus").forEach(function (p) {
      var m = p.closest(".cf-aihome").querySelector(".cf-aimenu");
      p.addEventListener("click", function () {
        var o = p.getAttribute("aria-expanded") !== "true";
        p.setAttribute("aria-expanded", o);
        ContentFirst.smooth(function () {
          m.hidden = !o;
        }, ".cf-aihome h2, .cf-aibar, .cf-aimenu");
      });
    });
    queryAll(".cf-aibar-opt").forEach(function (b) {
      b.addEventListener("click", function () {
        b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="AiInput" ref={root}>
      <div
        style={{ padding: "32px 28px", maxWidth: "720px", margin: "0 auto" }}
        className="cf-aihome text-center"
      >
        <h2
          className="mx-0 mt-0 mb-5.5 text-[26px]/[32px] font-normal tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
        >
          How can I help, Nora?
        </h2>
        <div
          className="cf-aibar flex items-center gap-1.5 h-14 py-0 px-2 rounded-[20px] bg-(--surface-raised) text-left shadow-[0_0_0_1px_var(--line),0_6px_24px_-14px_rgba(10,10,11,.18)]"
        >
          <button
            data-part="add"
            className="cf-aibar-plus grid items-center justify-items-center size-10 rounded-[12px] border-0 bg-(--surface-chip) text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)]"
            aria-expanded="true"
            aria-label="Add"
          >
            <svg
              className="[transition:transform_var(--dur-base)_var(--ease-spring)] [.cf-aibar-plus[aria-expanded=true]_&]:transform-[rotate(45deg)]"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          <input
            className="flex-1 min-w-0 h-10 border-0 bg-transparent bg-none text-[15px]/[22px] font-normal text-(--ink-strong) outline-none [font-feature-settings:normal]"
            data-part="ask-question"
            placeholder="Ask a question"
          />
          <button
            data-part="think-longer"
            className="cf-aibar-opt inline-flex items-center gap-1.5 h-8.5 py-0 px-2.5 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [font-feature-settings:normal] aria-pressed:bg-(--surface-chip) aria-pressed:text-(--ink-strong)"
            aria-pressed="false"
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
              <path
                d="M9.5 4A3 3 0 0 0 6.6 7.2 3 3 0 0 0 4.5 12a3 3 0 0 0 2.1 4.8A3 3 0 0 0 12 18V5.5A2 2 0 0 0 9.5 4z"
              />
              <path d="M14.5 4a3 3 0 0 1 2.9 3.2 3 3 0 0 1 2.1 4.8 3 3 0 0 1-2.1 4.8A3 3 0 0 1 12 18" />
            </svg>
            <span className="max-[480px]:hidden">Think longer</span>
          </button>
          <button
            data-part="dictate"
            className="relative inline-grid items-center justify-items-center size-8 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-[5px] data-tip:after:px-[9px] data-tip:after:rounded-[7px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&.is-tip]:after:opacity-100 [&.is-tip]:after:transform-[translate(-50%,0)] [&.is-tip]:after:[transition-delay:0s] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden"
            data-tip="Dictate"
            aria-label="Dictate"
            data-do="press"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          </button>
          <button
            data-part="voice"
            className="grid items-center justify-items-center size-10 rounded-[12px] border-0 bg-(--action) text-(--on-action) cursor-pointer"
            aria-label="Voice"
            data-do="press"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 10v4M10 7v10M14 9v6M18 11v2" />
            </svg>
          </button>
        </div>
        <div
          className="cf-aimenu mt-2 p-1.5 rounded-[20px] bg-(--surface-raised) text-left shadow-[0_0_0_1px_var(--line),var(--shadow-pop)] origin-[top] animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [&[hidden]]:hidden [&:not([hidden])]:transition-[opacity,translate,filter] [&:not([hidden])]:duration-260 [&:not([hidden])]:ease-(--ease-out)"
        >
          <div className="flex items-center">
            <div
              data-part="menu-item"
              className="flex items-center gap-3 w-full h-9.5 py-0 px-2.5 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover)"
            >
              <svg
                className="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M21 11.5 12.5 20a5 5 0 0 1-7-7L14 4.5a3.3 3.3 0 0 1 4.7 4.7L10.2 17.7a1.7 1.7 0 0 1-2.4-2.4L15.5 7.6"
                />
              </svg>Add photos and files<span className="text-(--ink-faint) max-[480px]:hidden">Upload from your computer</span>
            </div>
          </div>
          <div className="flex items-center">
            <div
              data-part="menu-item"
              className="flex items-center gap-3 w-full h-9.5 py-0 px-2.5 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover)"
            >
              <svg
                className="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>Add from library<span className="text-(--ink-faint) max-[480px]:hidden">Browse your files</span>
            </div>
          </div>
          <div className="flex items-center">
            <div
              data-part="menu-item"
              className="flex items-center gap-3 w-full h-9.5 py-0 px-2.5 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover)"
            >
              <svg
                className="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="5" width="16" height="14" rx="2.5" />
                <circle cx="9" cy="10" r="1.5" />
                <path d="m20 16-4.5-4.5L7 19" />
              </svg>Make an image<span className="text-(--ink-faint) max-[480px]:hidden">Describe what you want to see</span>
            </div>
          </div>
          <div className="flex items-center">
            <div
              data-part="menu-item"
              className="flex items-center gap-3 w-full h-9.5 py-0 px-2.5 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover)"
            >
              <svg
                className="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>Search the web<span className="text-(--ink-faint) max-[480px]:hidden">With current sources</span>
            </div>
          </div>
          <div className="flex items-center">
            <div
              data-part="menu-item"
              className="flex items-center gap-3 w-full h-9.5 py-0 px-2.5 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover)"
            >
              <svg
                className="text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M9.5 4A3 3 0 0 0 6.6 7.2 3 3 0 0 0 4.5 12a3 3 0 0 0 2.1 4.8A3 3 0 0 0 12 18V5.5A2 2 0 0 0 9.5 4z"
                />
                <path d="M14.5 4a3 3 0 0 1 2.9 3.2 3 3 0 0 1 2.1 4.8 3 3 0 0 1-2.1 4.8A3 3 0 0 1 12 18" />
              </svg>Think<span className="text-(--ink-faint) max-[480px]:hidden">For longer answers</span>
            </div>
          </div>
          <div className="flex items-center">
            <div
              data-part="menu-item"
              className="flex items-center gap-3 w-full h-9.5 py-0 px-2.5 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover)"
            >
              <svg
                className="block text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
                />
              </svg>Gmail<span className="text-(--ink-faint) max-[480px]:hidden">Read and manage your mail</span>
            </div>
            <button
              data-part="connect"
              className="inline-flex items-center gap-(--space-2) h-7.5 ml-auto py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent font-medium text-(--ink) whitespace-nowrap no-underline text-[13px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              data-do="busy:Connected"
            >
              Connect
            </button>
          </div>
          <div className="flex items-center">
            <div
              data-part="menu-item"
              className="flex items-center gap-3 w-full h-9.5 py-0 px-2.5 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink-strong) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover)"
            >
              <svg
                className="block text-(--ink-muted)"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                />
              </svg>GitHub<span className="text-(--ink-faint) max-[480px]:hidden">Repositories and pull requests</span>
            </div>
            <button
              data-part="connect"
              className="inline-flex items-center gap-(--space-2) h-7.5 ml-auto py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent font-medium text-(--ink) whitespace-nowrap no-underline text-[13px]/[20px] cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              data-do="busy:Connected"
            >
              Connect
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
