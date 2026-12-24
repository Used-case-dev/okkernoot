// @ts-nocheck
"use client";
/* Timeline from Okkernoot, https://okkernoot.dev/lib/#/c/Timeline. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Timeline.css";

export function Timeline() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-seg").forEach(function (seg) {
      var pill = document.createElement("span");
      pill.className = "absolute inset-y-[3px] inset-x-0 rounded-(--radius-pill) bg-(--surface-raised) shadow-none [clip-path:inset(0_var(--pil-r)_0_var(--pil-l)_round_var(--radius-pill))] [transition:--pil-l_320ms_var(--ease-out),--pil-r_240ms_var(--ease-out)] [[data-theme=dark]_&]:bg-[#3a3a41] motion-reduce:transition-none!";
      seg.prepend(pill);
      var last = null;
      function place(anim) {
        var on = seg.querySelector('[aria-pressed="true"]');
        if (!on) return;
        var L = on.offsetLeft,
          R = seg.clientWidth - on.offsetLeft - on.offsetWidth;
        if (anim && last !== null && L !== last) {
          var lead = "240ms var(--ease-out)",
            trail = "400ms var(--ease-out) 50ms";
          pill.style.transition =
            L > last ? "--pil-r " + lead + ", --pil-l " + trail : "--pil-l " + lead + ", --pil-r " + trail;
        } else {
          pill.style.transition = "none";
        }
        pill.style.setProperty("--pil-l", L + "px");
        pill.style.setProperty("--pil-r", R + "px");
        last = L;
      }
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        seg.querySelectorAll("button").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b);
        });
        place(true);
      });
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
        place(false);
      });
      place(false);
      try {
        new ResizeObserver(function () {
          place(false);
        }).observe(seg);
      } catch (e) {}
    });
  }), []);
  return (
    <div className="okk" data-okk="Timeline" ref={root}>
      <div
        style={{ padding: "16px 28px", width: "100%", maxWidth: "640px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
          <h2
            className="m-0 text-[28px]/[34px] font-normal tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
            style={{ marginRight: "auto" }}
          >
            Timeline
          </h2>
          <div
            className="cf-seg relative inline-flex justify-self-start w-fit p-[3px] rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3.5 [&_button]:border-0 [&_button]:text-[13px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:h-7.5 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base)] [&_button]:[font-feature-settings:normal] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button[aria-pressed=true]]:text-(--accent-ink)"
            role="group"
          >
            <button data-part="option" aria-pressed="true">Day</button>
            <button data-part="option" aria-pressed="false">Week</button>
            <button data-part="option" aria-pressed="false">Month</button>
          </div>
        </div>
        <div
          className="relative pl-7 before:inset-y-2.5 before:absolute before:left-[7px] before:w-px before:[background:var(--line)]"
        >
          <div
            className="relative px-0 pt-3.5 pb-1.5 text-[15px]/[24px] font-medium text-(--ink-strong) [font-feature-settings:normal] before:size-[7px] before:rounded-full before:absolute before:-left-6 before:top-[23px] before:bg-(--ink-faint)"
          >
            Today
          </div>
          <div
            data-part="event"
            className="relative flex items-center gap-3 w-fit max-w-[calc(100%_+_10px)] -ml-2.5 py-[9px] px-2.5 rounded-(--radius-md) text-[14.5px]/[22px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:bg-(--ink-faint) before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)]"
          >
            Store images for Time made<time className="ml-1 text-[12px]/[16px] font-normal text-(--ink-faint) tabular-nums">16:40</time>
          </div>
          <div
            data-part="event"
            className="relative flex items-center gap-3 w-fit max-w-[calc(100%_+_10px)] -ml-2.5 py-[9px] px-2.5 rounded-(--radius-md) text-[14.5px]/[22px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:bg-(--ink-faint) before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)]"
          >
            Sign in animation finished<time className="ml-1 text-[12px]/[16px] font-normal text-(--ink-faint) tabular-nums">14:12</time>
          </div>
          <div
            data-part="event"
            className="relative flex items-center gap-3 w-fit max-w-[calc(100%_+_10px)] -ml-2.5 py-[9px] px-2.5 rounded-(--radius-md) text-[14.5px]/[22px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:bg-(--ink-faint) before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)]"
          >
            okkernoot v2 published<time className="ml-1 text-[12px]/[16px] font-normal text-(--ink-faint) tabular-nums">13:36</time>
          </div>
          <div
            className="relative px-0 pt-3.5 pb-1.5 text-[15px]/[24px] font-medium text-(--ink-strong) [font-feature-settings:normal] before:size-[7px] before:rounded-full before:absolute before:-left-6 before:top-[23px] before:bg-(--ink-faint)"
          >
            Yesterday
          </div>
          <div
            data-part="event"
            className="relative flex items-center gap-3 w-fit max-w-[calc(100%_+_10px)] -ml-2.5 py-[9px] px-2.5 rounded-(--radius-md) text-[14.5px]/[22px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) before:bg-(--ink-strong) before:transform-[scale(1.5)] hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)]"
          >
            Research into Composio connections<time className="ml-1 text-[12px]/[16px] font-normal text-(--ink-faint) tabular-nums">18:05</time>
          </div>
          <div
            data-part="event"
            className="relative flex items-center gap-3 w-fit max-w-[calc(100%_+_10px)] -ml-2.5 py-[9px] px-2.5 rounded-(--radius-md) text-[14.5px]/[22px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:bg-(--ink-faint) before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)]"
          >
            Demo prepared for Studio North<time className="ml-1 text-[12px]/[16px] font-normal text-(--ink-faint) tabular-nums">11:20</time>
          </div>
          <div
            data-part="event"
            className="relative flex items-center gap-3 w-fit max-w-[calc(100%_+_10px)] -ml-2.5 py-[9px] px-2.5 rounded-(--radius-md) text-[14.5px]/[22px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:bg-(--ink-faint) before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)]"
          >
            Widget for GitHub built<time className="ml-1 text-[12px]/[16px] font-normal text-(--ink-faint) tabular-nums">09:48</time>
          </div>
          <div
            className="relative px-0 pt-3.5 pb-1.5 text-[15px]/[24px] font-medium text-(--ink-strong) [font-feature-settings:normal] before:size-[7px] before:rounded-full before:absolute before:-left-6 before:top-[23px] before:bg-(--ink-faint)"
          >
            November 29, 2026
          </div>
          <div
            data-part="event"
            className="relative flex items-center gap-3 w-fit max-w-[calc(100%_+_10px)] -ml-2.5 py-[9px] px-2.5 rounded-(--radius-md) text-[14.5px]/[22px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:bg-(--ink-faint) before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)]"
          >
            Voice-over recorded with ElevenLabs<time className="ml-1 text-[12px]/[16px] font-normal text-(--ink-faint) tabular-nums">15:30</time>
          </div>
          <div
            data-part="event"
            className="relative flex items-center gap-3 w-fit max-w-[calc(100%_+_10px)] -ml-2.5 py-[9px] px-2.5 rounded-(--radius-md) text-[14.5px]/[22px] font-normal text-(--ink-muted) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast)] [font-feature-settings:normal] before:size-[5px] before:rounded-full before:absolute before:left-[-15px] before:top-1/2 before:mt-[-2.5px] before:bg-(--ink-faint) before:[transition:background-color_var(--dur-fast),transform_var(--dur-base)_var(--ease-spring)] hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:before:bg-(--ink-strong) hover:before:transform-[scale(1.5)]"
          >
            Pinterest button in the extension<time className="ml-1 text-[12px]/[16px] font-normal text-(--ink-faint) tabular-nums">10:02</time>
          </div>
        </div>
      </div>
    </div>
  );
}
