// @ts-nocheck
"use client";
/* ResizablePanels from Okkernoot, https://okkernoot.dev/lib/#/c/ResizablePanels. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ResizablePanels() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var rz = query("#rz"),
      P = rz.querySelectorAll(".cf-resize-p"),
      H = rz.querySelectorAll(".cf-resize-h"),
      base = [220, 340],
      /* On a phone the panels stand under each other and the line moves up and down. */
      tall = matchMedia("(max-width: 480px)"),
      MIN = 150;
    function size(p) {
      return tall.matches ? p.offsetHeight : p.offsetWidth;
    }
    function setW(i, w) {
      var other = i === 0 ? size(P[2]) : size(P[0]),
        max = (tall.matches ? rz.clientHeight : rz.clientWidth) - other - MIN - 20;
      w = Math.max(MIN, Math.min(max, w));
      P[i === 0 ? 0 : 2].style.flexBasis = w + "px";
    }
    H.forEach(function (h, k) {
      var x0 = 0,
        w0 = 0;
      h.addEventListener("pointerdown", function (e) {
        h.setPointerCapture(e.pointerId);
        h.classList.add("is-drag");
        x0 = tall.matches ? e.clientY : e.clientX;
        w0 = size(k === 0 ? P[0] : P[2]);
      });
      h.addEventListener("pointermove", function (e) {
        if (!h.classList.contains("is-drag")) return;
        var dx = (tall.matches ? e.clientY : e.clientX) - x0;
        setW(k === 0 ? 0 : 2, k === 0 ? w0 + dx : w0 - dx);
      });
      h.addEventListener("pointerup", function () {
        h.classList.remove("is-drag");
      });
      h.addEventListener("dblclick", function () {
        P[0].style.flexBasis = base[0] + "px";
        P[2].style.flexBasis = base[1] + "px";
      });
      h.addEventListener("keydown", function (e) {
        var t = k === 0 ? P[0] : P[2],
          d = /Right|Down/.test(e.key) ? 16 : /Left|Up/.test(e.key) ? -16 : 0;
        if (!d) return;
        e.preventDefault();
        setW(k === 0 ? 0 : 2, size(t) + (k === 0 ? d : -d));
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="ResizablePanels" ref={root}>
      <div className="max-[480px]:p-0! max-[480px]:h-140!" style={{ padding: "20px", height: "420px" }}>
        <div
          className="flex h-full overflow-hidden rounded-(--radius-xl) bg-(--surface-sunk) max-[480px]:rounded-none max-[480px]:flex-col"
          id="rz"
        >
          <div
            className="cf-resize-p min-w-0 py-4.5 px-5 overflow-auto max-[480px]:first:hidden"
            style={{ flexBasis: "220px" }}
          >
            <div
              className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
              style={{ marginBottom: "10px" }}
            >
              Files
            </div>
            <div
              className="flex flex-col gap-px text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              <span className="flex items-center gap-[7px] w-fit py-1 px-2 rounded-[6px] whitespace-nowrap">light-room</span>
              <span
                className="flex items-center gap-[7px] w-fit py-1 pr-2 pl-5.5 rounded-[6px] whitespace-nowrap"
              >
                app
              </span>
              <span
                className="flex items-center gap-[7px] w-fit py-1 pr-2 pl-9 rounded-[6px] bg-(--surface-hover) whitespace-nowrap text-(--ink-strong)"
              >
                schedule.md
              </span>
              <span
                className="flex items-center gap-[7px] w-fit py-1 pr-2 pl-9 rounded-[6px] whitespace-nowrap"
              >
                members.md
              </span>
              <span
                className="flex items-center gap-[7px] w-fit py-1 pr-2 pl-5.5 rounded-[6px] whitespace-nowrap"
              >
                design
              </span>
              <span
                className="flex items-center gap-[7px] w-fit py-1 pr-2 pl-9 rounded-[6px] whitespace-nowrap"
              >
                content-first.css
              </span>
              <span
                className="flex items-center gap-[7px] w-fit py-1 pr-2 pl-5.5 rounded-[6px] whitespace-nowrap"
              >
                docs
              </span>
              <span
                className="flex items-center gap-[7px] w-fit py-1 pr-2 pl-9 rounded-[6px] whitespace-nowrap"
              >
                design.md
              </span>
            </div>
          </div>
          <div
            className="cf-resize-h relative z-2 flex-none w-[9px] my-0 -mx-1 cursor-col-resize touch-none max-[480px]:-my-3 max-[480px]:mx-0 max-[480px]:w-full max-[480px]:h-[25px] max-[480px]:[cursor:row-resize] after:inset-y-0 after:absolute after:left-1 after:w-px after:[background:var(--line)] after:[transition:background-color_var(--dur-fast),width_var(--dur-fast),left_var(--dur-fast)] max-[480px]:after:inset-x-0 max-[480px]:after:top-3 max-[480px]:after:bottom-auto max-[480px]:after:w-auto max-[480px]:after:h-px max-[480px]:after:[background:var(--line)] max-[480px]:before:rounded-[5px] max-[480px]:before:absolute max-[480px]:before:left-1/2 max-[480px]:before:top-2.5 max-[480px]:before:z-1 max-[480px]:before:w-8.5 max-[480px]:before:h-[5px] max-[480px]:before:ml-[-17px] max-[480px]:before:bg-(--ink-faint) hover:after:left-[3px] hover:after:w-[3px] hover:after:bg-(--accent) [&.is-drag]:after:left-[3px] [&.is-drag]:after:w-[3px] [&.is-drag]:after:bg-(--accent) [&&]:max-[480px]:hover:after:inset-x-0 max-[480px]:hover:after:top-3 max-[480px]:hover:after:bottom-auto [&&]:max-[480px]:hover:after:w-auto max-[480px]:hover:after:h-px [&&]:max-[480px]:hover:after:[background:var(--line)] max-[480px]:[&&.is-drag]:after:inset-x-0 max-[480px]:[&.is-drag]:after:top-3 max-[480px]:[&.is-drag]:after:bottom-auto max-[480px]:[&&.is-drag]:after:w-auto max-[480px]:[&.is-drag]:after:h-px max-[480px]:[&&.is-drag]:after:[background:var(--line)] max-[480px]:[.cf-resize-p:first-child+&]:hidden"
            data-part="edge"
            data-drag=""
            role="separator"
            aria-orientation="vertical"
            tabIndex={0}
            aria-label="Change width"
          />
          <div
            className="cf-resize-p min-w-0 py-4.5 px-5 overflow-auto max-[480px]:first:hidden"
            style={{ flex: "1 1 0" }}
          >
            <div
              className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
              style={{ marginBottom: "10px" }}
            >
              schedule.md
            </div>
            <pre
              style={{ margin: "0", font: "400 13px/22px var(--font-mono)", color: "var(--ink)", whiteSpace: "pre-wrap" }}
            >{"# Schedule January\n\n- di 07:30 Vinyasa flow, Sanne\n- di 19:00 Yin yoga, Lina\n- wo 09:00 Hatha for beginners\n- do 18:30 Meditation, 30 min"}</pre>
          </div>
          <div
            className="cf-resize-h relative z-2 flex-none w-[9px] my-0 -mx-1 cursor-col-resize touch-none max-[480px]:-my-3 max-[480px]:mx-0 max-[480px]:w-full max-[480px]:h-[25px] max-[480px]:[cursor:row-resize] after:inset-y-0 after:absolute after:left-1 after:w-px after:[background:var(--line)] after:[transition:background-color_var(--dur-fast),width_var(--dur-fast),left_var(--dur-fast)] max-[480px]:after:inset-x-0 max-[480px]:after:top-3 max-[480px]:after:bottom-auto max-[480px]:after:w-auto max-[480px]:after:h-px max-[480px]:after:[background:var(--line)] max-[480px]:before:rounded-[5px] max-[480px]:before:absolute max-[480px]:before:left-1/2 max-[480px]:before:top-2.5 max-[480px]:before:z-1 max-[480px]:before:w-8.5 max-[480px]:before:h-[5px] max-[480px]:before:ml-[-17px] max-[480px]:before:bg-(--ink-faint) hover:after:left-[3px] hover:after:w-[3px] hover:after:bg-(--accent) [&.is-drag]:after:left-[3px] [&.is-drag]:after:w-[3px] [&.is-drag]:after:bg-(--accent) [&&]:max-[480px]:hover:after:inset-x-0 max-[480px]:hover:after:top-3 max-[480px]:hover:after:bottom-auto [&&]:max-[480px]:hover:after:w-auto max-[480px]:hover:after:h-px [&&]:max-[480px]:hover:after:[background:var(--line)] max-[480px]:[&&.is-drag]:after:inset-x-0 max-[480px]:[&.is-drag]:after:top-3 max-[480px]:[&.is-drag]:after:bottom-auto max-[480px]:[&&.is-drag]:after:w-auto max-[480px]:[&.is-drag]:after:h-px max-[480px]:[&&.is-drag]:after:[background:var(--line)] max-[480px]:[.cf-resize-p:first-child+&]:hidden"
            data-part="edge"
            data-drag=""
            role="separator"
            aria-orientation="vertical"
            tabIndex={0}
            aria-label="Change width"
          />
          <div
            className="cf-resize-p min-w-0 py-4.5 px-5 overflow-auto bg-(--surface-raised) max-[480px]:first:hidden"
            style={{ flexBasis: "340px" }}
          >
            <div
              className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
              style={{ marginBottom: "10px" }}
            >
              Example
            </div>
            <div
              className="m-0 text-[28px]/[34px] font-normal tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
              style={{ marginBottom: "10px" }}
            >
              Schedule January
            </div>
            <div className="[&[hidden]]:hidden">
              <div
                className="flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 [&[hidden]]:hidden"
                style={{ minHeight: "44px" }}
              >
                <div className="flex-1 min-w-0">
                  <div
                    className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                  >
                    Vinyasa flow
                  </div>
                  <div
                    className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                  >
                    Tue 07:30, Sanne
                  </div>
                </div>
              </div>
              <div
                className="flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
                style={{ minHeight: "44px" }}
              >
                <div className="flex-1 min-w-0">
                  <div
                    className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                  >
                    Yin yoga
                  </div>
                  <div
                    className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                  >
                    Tue 19:00, Lina
                  </div>
                </div>
              </div>
              <div
                className="flex items-center gap-(--space-3) min-h-14 py-2.5 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
                style={{ minHeight: "44px" }}
              >
                <div className="flex-1 min-w-0">
                  <div
                    className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                  >
                    Hatha for beginners
                  </div>
                  <div
                    className="text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                  >
                    Wed 09:00
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
