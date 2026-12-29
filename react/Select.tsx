// @ts-nocheck
"use client";
/* Select from Okkernoot, https://okkernoot.dev/lib/#/c/Select. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Select.css";

export function Select() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll, onPage }) => {
    queryAll("[data-select]").forEach(function (dd) {
      var b = dd.querySelector(".cf-select"),
        p = dd.querySelector(".cf-pop"),
        v = b.querySelector("span"),
        opts = [].slice.call(p.querySelectorAll("[role=option]")),
        ai = -1;
      function mark() {
        opts.forEach(function (x, i) {
          x.classList.toggle("is-active", i === ai);
        });
        if (opts[ai]) opts[ai].scrollIntoView({ block: "nearest" });
      }
      function open(o) {
        p.hidden = !o;
        b.setAttribute("aria-expanded", o);
        if (o) {
          ai = opts.findIndex(function (x) {
            return x.getAttribute("aria-selected") === "true";
          });
          mark();
        }
      }
      function pick(o) {
        opts.forEach(function (x) {
          x.setAttribute("aria-selected", x === o);
        });
        v.textContent = o.dataset.v;
        open(false);
        b.focus();
      }
      b.addEventListener("click", function () {
        open(p.hidden);
      });
      p.addEventListener("click", function (e) {
        var o = e.target.closest("[role=option]");
        if (o) pick(o);
      });
      dd.addEventListener("keydown", function (e) {
        if (p.hidden) {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            open(true);
          }
          return;
        }
        if (e.key === "ArrowDown") {
          e.preventDefault();
          ai = Math.min(opts.length - 1, ai + 1);
          mark();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          ai = Math.max(0, ai - 1);
          mark();
        } else if (e.key === "Enter" && opts[ai]) {
          e.preventDefault();
          pick(opts[ai]);
        } else if (e.key === "Escape") {
          open(false);
          b.focus();
        }
      });
      onPage(document, "click", function (e) {
        if (!dd.contains(e.target)) open(false);
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="Select" ref={root}>
      <div
        style={{ padding: "28px", display: "flex", gap: "40px", alignItems: "flex-start", flexWrap: "wrap", width: "100%", maxWidth: "616px", margin: "0 auto", boxSizing: "border-box", minHeight: "262px" }}
      >
        <div className="flex flex-col gap-1.5 [&[hidden]]:hidden" style={{ width: "260px" }}>
          <label
            className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            id="sl1"
          >
            Time zone
          </label>
          <div className="relative w-full max-w-75" data-select="">
            <button
              data-part="city"
              className="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&>span]:overflow-hidden [&>span]:text-ellipsis [&>span]:whitespace-nowrap active:opacity-72 focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
              type="button"
              aria-haspopup="listbox"
              aria-expanded="false"
              aria-labelledby="sl1"
            >
              <span>Amsterdam</span>
              <svg
                className="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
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
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div
              className="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 min-w-full p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
              role="listbox"
              hidden
            >
              <div className="max-h-54 overflow-auto [scrollbar-width:thin]">
                <div
                  className="px-2 pt-2 pb-1 text-[12px]/[16px] font-medium text-(--ink-faint) [font-feature-settings:normal]"
                >
                  Europe
                </div>
                <button
                  data-part="option"
                  className="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)"
                  role="option"
                  aria-selected="false"
                  data-v="Londen"
                >
                  <svg
                    className={"size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100"}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>London{" "}<small className="text-[12px]/[16px] font-normal text-(--ink-faint)">GMT</small>
                </button>
                <button
                  data-part="option"
                  className="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)"
                  role="option"
                  aria-selected="true"
                  data-v="Amsterdam"
                >
                  <svg
                    className={"size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100"}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>Amsterdam{" "}<small className="text-[12px]/[16px] font-normal text-(--ink-faint)">CET</small>
                </button>
                <button
                  data-part="option"
                  className="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)"
                  role="option"
                  aria-selected="false"
                  data-v="Berlijn"
                >
                  <svg
                    className={"size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100"}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>Berlin{" "}<small className="text-[12px]/[16px] font-normal text-(--ink-faint)">CET</small>
                </button>
                <button
                  data-part="option"
                  className="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)"
                  role="option"
                  aria-selected="false"
                  data-v="Helsinki"
                >
                  <svg
                    className={"size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100"}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>Helsinki{" "}<small className="text-[12px]/[16px] font-normal text-(--ink-faint)">EET</small>
                </button>
                <div
                  className="px-2 pt-2 pb-1 text-[12px]/[16px] font-medium text-(--ink-faint) [font-feature-settings:normal]"
                >
                  America
                </div>
                <button
                  data-part="option"
                  className="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)"
                  role="option"
                  aria-selected="false"
                  data-v="New York"
                >
                  <svg
                    className={"size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100"}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>New York{" "}<small className="text-[12px]/[16px] font-normal text-(--ink-faint)">EST</small>
                </button>
                <button
                  data-part="option"
                  className="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)"
                  role="option"
                  aria-selected="false"
                  data-v="San Francisco"
                >
                  <svg
                    className={"size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100"}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4 10-10" />
                  </svg>San Francisco{" "}<small className="text-[12px]/[16px] font-normal text-(--ink-faint)">PST</small>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 [&[hidden]]:hidden" style={{ width: "260px" }}>
          <label
            className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            id="sl2"
          >
            Role
          </label>
          <div className="relative w-full max-w-75" data-select="">
            <button
              data-part="role"
              className="cf-select inline-flex items-center justify-between gap-2 w-full h-(--control-height) py-0 pr-2 pl-3 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [font-feature-settings:normal] [&>span]:overflow-hidden [&>span]:text-ellipsis [&>span]:whitespace-nowrap active:opacity-72 focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] aria-expanded:bg-(--surface-raised) aria-expanded:shadow-[0_0_0_1px_var(--control-line)]"
              type="button"
              aria-haspopup="listbox"
              aria-expanded="true"
              aria-labelledby="sl2"
            >
              <span>Editor</span>
              <svg
                className="text-(--ink-muted) last:[transition:transform_var(--dur-base)_var(--ease-out)] [.cf-select[aria-expanded=true]_&:last-child]:transform-[rotate(180deg)]"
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
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div
              className="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 min-w-full p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
              role="listbox"
            >
              <button
                data-part="option"
                className="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)"
                role="option"
                aria-selected="false"
                data-v="Eigenaar"
              >
                <svg
                  className={"size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100"}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Owner{" "}<small className="text-[12px]/[16px] font-normal text-(--ink-faint)">payments too</small>
              </button>
              <button
                data-part="option"
                className="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)"
                role="option"
                aria-selected="false"
                data-v="Beheerder"
              >
                <svg
                  className={"size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100"}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Admin{" "}<small className="text-[12px]/[16px] font-normal text-(--ink-faint)">members and settings</small>
              </button>
              <button
                data-part="option"
                className="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)"
                role="option"
                aria-selected="true"
                data-v="Bewerker"
              >
                <svg
                  className={"size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100"}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Editor{" "}<small className="text-[12px]/[16px] font-normal text-(--ink-faint)">make and change</small>
              </button>
              <button
                data-part="option"
                className="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)"
                role="option"
                aria-selected="false"
                data-v="Lezer"
              >
                <svg
                  className={"size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100"}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Viewer{" "}<small className="text-[12px]/[16px] font-normal text-(--ink-faint)">only look</small>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
