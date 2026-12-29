// @ts-nocheck
"use client";
/* ButtonGroup from Okkernoot, https://okkernoot.dev/lib/#/c/ButtonGroup. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ButtonGroup() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var sb = query("#sb"),
      main = sb.querySelector("button span"),
      more = sb.querySelectorAll("button")[1],
      m = sb.querySelector(".cf-menu");
    function open(o) {
      m.hidden = !o;
      more.setAttribute("aria-expanded", o);
    }
    more.onclick = function (e) {
      e.stopPropagation();
      open(m.hidden);
    };
    m.addEventListener("click", function (e) {
      var it = e.target.closest("[data-a]");
      if (it) {
        main.textContent = it.dataset.a;
        open(false);
      }
    });
    sb.querySelector("button").onclick = function () {
      var t = main.textContent;
      main.textContent = t === "Schedule" ? "Scheduled" : t === "Save draft" ? "Kept" : "Published";
      setTimeout(function () {
        main.textContent = t;
      }, 1400);
    };
    onPage(document, "click", function (e) {
      if (!sb.contains(e.target)) open(false);
    });
    var bg = query("#bg"),
      w = query("#bgw"),
      M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      d = new Date(2026, 11, 21);
    function draw() {
      var e = new Date(d);
      e.setDate(e.getDate() + 6);
      w.textContent = M[d.getMonth()] + " " + d.getDate() + " to " + (d.getMonth() === e.getMonth() ? "" : M[e.getMonth()] + " ") + e.getDate();
    }
    bg.addEventListener("click", function (e) {
      var b = e.target.closest("[data-d]");
      if (!b) return;
      if (+b.dataset.d === 0) d = new Date(2026, 11, 21);
      else d.setDate(d.getDate() + +b.dataset.d);
      draw();
    });
    draw();
    var c = query("#cpb");
    c.onclick = function () {
      try {
        navigator.clipboard.writeText("https://studionorth.okkernoot.dev/r/january");
      } catch (x) {}
      c.classList.add("is-done");
      setTimeout(function () {
        c.classList.remove("is-done");
      }, 1400);
    };
  }), []);
  return (
    <div className="okk" data-okk="ButtonGroup" ref={root}>
      <div
        style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "flex-start", width: "100%", maxWidth: "460px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 3.5vw, 16px)" }}>
          <span
            className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ width: "clamp(60px, 18vw, 90px)" }}
          >
            Split
          </span>
          <div
            className="relative inline-flex items-stretch h-(--control-height) rounded-(--radius-pill) bg-(--action) text-(--on-action) [&>button]:gap-2 [&>button]:rounded-(--radius-pill) [&>button]:border-0 [&>button]:text-[14px]/[20px] [&>button]:inline-flex [&>button]:items-center [&>button]:bg-transparent [&>button]:text-inherit [&>button]:font-medium [&>button]:cursor-pointer [&>button]:[transition:background-color_var(--dur-fast),scale_.3s_var(--spring)] [&>button]:[font-feature-settings:normal] [&>button:active]:scale-97 [&>button:first-child]:py-0 [&>button:first-child]:pr-3 [&>button:first-child]:pl-4 [&>button:last-of-type]:py-0 [&>button:last-of-type]:relative [&>button:last-of-type]:pr-3 [&>button:last-of-type]:pl-2 [&>button:hover]:bg-[color-mix(in_srgb,var(--on-action)_12%,transparent)] [&>button:last-of-type]:before:inset-y-[9px] [&>button:last-of-type]:before:absolute [&>button:last-of-type]:before:left-0 [&>button:last-of-type]:before:w-px [&>button:last-of-type]:before:bg-[color-mix(in_srgb,var(--on-action)_28%,transparent)]"
            id="sb"
          >
            <button data-part="publish" type="button"><span>Publish</span></button>
            <button
              data-part="more-options"
              type="button"
              aria-label="More options"
              aria-haspopup="menu"
              aria-expanded="false"
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div
              className="cf-menu absolute right-0 top-[calc(100%_+_6px)] z-20 w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) text-(--ink) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] origin-[top_right] [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px] [&[hidden]]:hidden"
              hidden
              style={{ width: "230px" }}
            >
              <div
                data-part="menu-item"
                className="flex items-center gap-2 w-full h-8 py-0 px-2 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                data-a="Publish"
              >
                <svg
                  className="text-(--ink-muted)"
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
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>Publish now
              </div>
              <div
                data-part="menu-item"
                className="flex items-center gap-2 w-full h-8 py-0 px-2 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                data-a="Schedule"
              >
                <svg
                  className="text-(--ink-muted)"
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
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="M12 7.5V12l3 2" />
                </svg>Schedule
              </div>
              <div
                data-part="menu-item"
                className="flex items-center gap-2 w-full h-8 py-0 px-2 rounded-(--radius-md) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                data-a="Save draft"
              >
                <svg
                  className="text-(--ink-muted)"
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
                  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                  <path d="M14 3v5h5" />
                </svg>Keep as draft
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 3.5vw, 16px)" }}>
          <span
            className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ width: "clamp(60px, 18vw, 90px)" }}
          >
            Together
          </span>
          <div
            className="inline-flex items-center gap-0.5 p-1 rounded-(--radius-pill) bg-(--surface-chip) [&>button]:py-0 [&>button]:px-3 [&>button]:rounded-(--radius-pill) [&>button]:border-0 [&>button]:text-[14px]/none [&>button]:h-7.5 [&>button]:min-w-7.5 [&>button]:inline-grid [&>button]:items-center [&>button]:justify-items-center [&>button]:bg-transparent [&>button]:bg-none [&>button]:font-medium [&>button]:text-(--ink) [&>button]:cursor-pointer [&>button]:[transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast),scale_.3s_var(--spring)] [&>button]:[font-feature-settings:normal] [&>button:active]:scale-97 [&>button:hover]:bg-(--surface-raised) [&>button:hover]:shadow-[0_1px_2px_rgba(10,10,11,.08)]"
            id="bg"
          >
            <button
              data-part="previous-week"
              className="cf-ib relative inline-grid items-center justify-items-center h-9 w-7.5 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] [&&]:p-0 hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden active:scale-97 [[data-tips]_&[data-tip]]:after:hidden"
              type="button"
              aria-label="Previous week"
              data-d="-7"
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m14 6-6 6 6 6" />
              </svg>
            </button>
            <button data-part="today" type="button" data-d="0">Today</button>
            <button
              data-part="next-week"
              className="cf-ib relative inline-grid items-center justify-items-center h-9 w-7.5 rounded-(--radius-md) border-0 bg-transparent text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast)_ease,color_var(--dur-fast)_ease,scale_.3s_var(--spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) aria-pressed:bg-(--surface-hover) aria-pressed:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] data-tip:after:py-1 data-tip:after:px-2 data-tip:after:rounded-[8px] data-tip:after:text-[12px]/[16px] data-tip:after:content-[attr(data-tip)] data-tip:after:absolute data-tip:after:left-1/2 data-tip:after:bottom-[calc(100%_+_8px)] data-tip:after:transform-[translate(-50%,4px)] data-tip:after:bg-(--action) data-tip:after:text-(--on-action) data-tip:after:font-medium data-tip:after:whitespace-nowrap data-tip:after:opacity-0 data-tip:after:pointer-events-none data-tip:after:[transition:opacity_var(--dur-fast)_ease,transform_var(--dur-base)_var(--ease-out)] [&&]:data-tip:after:[transition-delay:0s] data-tip:after:z-5 data-tip:after:[font-feature-settings:normal] [&&]:data-[tip-side=bottom]:after:transform-[translate(-50%,-4px)] [&&]:data-[tip-side=bottom]:after:bottom-auto data-[tip-side=bottom]:after:top-[calc(100%_+_8px)] [&&]:data-[tip-align=start]:after:left-0 [&&&]:data-[tip-align=start]:after:transform-[translate(0,4px)] [&&]:data-[tip-align=end]:after:left-auto data-[tip-align=end]:after:right-0 [&&&]:data-[tip-align=end]:after:transform-[translate(0,4px)] [&&]:p-0 hover:data-tip:after:opacity-100 [&&]:hover:data-tip:after:transform-[translate(-50%,0)] [&&]:hover:data-tip:after:[transition-delay:350ms] focus-visible:data-tip:after:opacity-100 [&&]:focus-visible:data-tip:after:transform-[translate(-50%,0)] [&&]:focus-visible:data-tip:after:[transition-delay:350ms] [&&&]:hover:data-tip-align:after:transform-[translate(0,0)] [&&&]:focus-visible:data-tip-align:after:transform-[translate(0,0)] [[data-touch]_&[data-tip]]:after:hidden active:scale-97 [[data-tips]_&[data-tip]]:after:hidden"
              type="button"
              aria-label="Next week"
              data-d="7"
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m10 6 6 6-6 6" />
              </svg>
            </button>
          </div>
          <span
            className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            id="bgw"
            style={{ whiteSpace: "nowrap" }}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 3.5vw, 16px)" }}>
          <span
            className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ width: "clamp(60px, 18vw, 90px)" }}
          >
            Copy
          </span>
          <button
            data-part="copy-link-copied"
            className="cf-copybtn relative inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 overflow-hidden rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            id="cpb"
          >
            <span
              className="inline-flex items-center gap-2 [transition:transform_320ms_var(--ease-out),opacity_200ms] [.cf-copybtn.is-done>&:first-child]:transform-[translateY(-100%)] [.cf-copybtn.is-done>&:first-child]:opacity-0"
            >
              <svg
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
                <path
                  d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"
                />
              </svg>Copy link
            </span>
            <span
              className="absolute inset-0 inline-flex items-center justify-center gap-2 [transition:transform_320ms_var(--ease-out),opacity_200ms] transform-[translateY(100%)] opacity-0 [.cf-copybtn.is-done>&]:transform-none [.cf-copybtn.is-done>&]:opacity-100 [.cf-copybtn.is-done>&:first-child]:transform-[translateY(-100%)] [.cf-copybtn.is-done>&:first-child]:opacity-0"
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>Copied
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
