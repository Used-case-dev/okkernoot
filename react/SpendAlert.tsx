// @ts-nocheck
"use client";
/* SpendAlert from Okkernoot, https://okkernoot.dev/lib/#/c/SpendAlert. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./SpendAlert.css";

export function SpendAlert() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var T = query("#st"),
      P = query("#sap"),
      B = query("#sab"),
      spent = 64.2;
    function marks() {
      T.querySelectorAll(".cf-spend-mark").forEach(function (m) {
        m.remove();
      });
      P.querySelectorAll("[aria-pressed=true]").forEach(function (b) {
        var p = +b.dataset.p;
        T.insertAdjacentHTML(
          "beforeend",
          '<span class="cf-spend-mark absolute -inset-y-1 w-px rounded-[1px] bg-(--ink-faint) [&&_span]:text-[12px]/[16px] [&_span]:absolute [&_span]:top-4.5 [&_span]:left-1/2 [&_span]:transform-[translateX(-50%)] [&_span]:font-normal [&&_span]:text-(--ink-faint) [&_span]:whitespace-nowrap [&_span]:[font-feature-settings:normal]" style="left:calc(' + p + '% - 1px)"><span>' + p + "%</span></span>",
        );
      });
      var bud = +B.value || 100;
      T.querySelector("i").style.width = Math.min(100, (spent / bud) * 100) + "%";
      query("#sat").textContent = "of $" + bud;
    }
    P.addEventListener("click", function (e) {
      var b = e.target.closest("[data-p]");
      if (b) {
        b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
        marks();
      }
    });
    B.addEventListener("input", function () {
      B.value = B.value.replace(/\D/g, "");
      marks();
    });
    var seg = query("#sas"),
      pill = document.createElement("span");
    pill.className = "absolute inset-y-[3px] inset-x-0 rounded-(--radius-pill) bg-(--surface-raised) shadow-none [clip-path:inset(0_var(--pil-r)_0_var(--pil-l)_round_var(--radius-pill))] [transition:--pil-l_320ms_var(--ease-out),--pil-r_240ms_var(--ease-out)] [[data-theme=dark]_&]:bg-[#3a3a41] motion-reduce:transition-none!";
    seg.prepend(pill);
    function place() {
      var on = seg.querySelector('[aria-pressed="true"]');
      pill.style.setProperty("--pil-l", on.offsetLeft + "px");
      pill.style.setProperty("--pil-r", seg.clientWidth - on.offsetLeft - on.offsetWidth + "px");
    }
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      seg.querySelectorAll("button").forEach(function (x) {
        x.setAttribute("aria-pressed", x === b);
      });
      query("#sam").textContent = b.dataset.t;
      place();
    });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
    place();
    marks();
  }), []);
  return (
    <div className="okk" data-okk="SpendAlert" ref={root}>
      <div
        style={{ padding: "22px 28px", width: "100%", maxWidth: "600px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="m-0 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
          style={{ marginBottom: "12px" }}
        >
          Budget for AI
        </div>
        <div
          className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        >
          December
        </div>
        <div
          className="flex items-baseline gap-2 mx-0 mt-1 mb-2 [&_span]:text-[14px]/[20px] [&_span]:font-normal [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal]"
        >
          <b
            className="text-[40px]/[44px] font-light tracking-[-.04em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
          >
            $64.20
          </b>
          <span id="sat">of $100</span>
        </div>
        <div
          className="relative h-px mx-0 mt-1.5 mb-6 rounded-full bg-(--surface-chip) [&>i]:inset-y-0 [&>i]:rounded-[4px] [&>i]:absolute [&>i]:left-0 [&>i]:bg-(--ink-strong)"
          id="st"
        >
          <i style={{ width: "64.2%" }} />
        </div>
        <div
          className="cf-setrow flex flex-wrap items-center gap-y-2 gap-x-4 min-h-14 py-1.5 px-0 [.cf-setrow+&]:shadow-[0_-1px_0_var(--line)]"
        >
          <div className="flex-1 min-w-50">
            <b
              className="block text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >
              Budget per month
            </b>
          </div>
          <div
            className="flex flex-1 items-center h-(--control-height) min-w-50 overflow-hidden rounded-(--radius-md) bg-(--surface-chip) [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [&>span]:py-0 [&>span]:text-[14px]/[20px] [&>span]:pr-0 [&>span]:pl-3 [&>span]:font-normal [&>span]:text-(--ink-muted) [&>span]:whitespace-nowrap [&>span]:[font-feature-settings:normal] [&_input]:py-0 [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-full [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:pr-3 [&_input]:pl-1.5 [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:tabular-nums [&_input]:[font-feature-settings:normal] [&>span+input]:pl-1 focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)] [&[hidden]]:hidden [&>span:last-child]:py-0 [&>span:last-child]:pr-3 [&>span:last-child]:pl-0"
            style={{ width: "140px", flex: "none" }}
          >
            <span>$</span>
            <input
              data-part="budget-per-month"
              id="sab"
              inputMode="numeric"
              defaultValue="100"
              aria-label="Budget per month"
            />
          </div>
        </div>
        <div
          className="cf-setrow flex flex-wrap items-center gap-y-2 gap-x-4 min-h-14 py-1.5 px-0 shadow-[0_-1px_0_var(--line)]"
        >
          <div className="flex-1 min-w-50">
            <b
              className="block text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >
              Warn me at
            </b>
            <small
              className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              By mail and in the app
            </small>
          </div>
          <div className="flex flex-wrap flex-1 gap-1.5 min-w-50" id="sap">
            <button
              data-part="filter"
              className="h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
              type="button"
              aria-pressed="true"
              data-p="50"
            >
              50%
            </button>
            <button
              data-part="filter"
              className="h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
              type="button"
              aria-pressed="true"
              data-p="80"
            >
              80%
            </button>
            <button
              data-part="filter"
              className="h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
              type="button"
              aria-pressed="true"
              data-p="100"
            >
              100%
            </button>
          </div>
        </div>
        <div
          className="cf-setrow flex flex-wrap items-center gap-y-2 gap-x-4 min-h-14 py-1.5 px-0 shadow-[0_-1px_0_var(--line)]"
        >
          <div className="flex-1 min-w-50">
            <b
              className="block text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
            >
              At the limit
            </b>
            <small
              className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              id="sam"
            >
              Stop until next month
            </small>
          </div>
          <div
            className="relative inline-flex flex-1 justify-self-start w-fit min-w-50 p-1 rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button:active]:scale-97 [&_button[aria-pressed=true]]:text-(--accent-ink)"
            role="group"
            id="sas"
          >
            <button data-part="stop" aria-pressed="true" data-t="Stop until next month">Stop</button>
            <button data-part="keep-going" aria-pressed="false" data-t="Keep going, with a message every $10">Keep going</button>
          </div>
        </div>
      </div>
    </div>
  );
}
