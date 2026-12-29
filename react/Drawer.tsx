// @ts-nocheck
"use client";
/* Drawer from Okkernoot, https://okkernoot.dev/lib/#/c/Drawer. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Drawer() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var d = query("#drw"),
      sh = d.querySelector(".cf-drawer-sheet"),
      b = query("#drwb"),
      y0 = 0,
      dy = 0,
      drag = false;
    function count() {
      var n = d.querySelectorAll(".cf-filter[aria-pressed=true]").length;
      b.textContent = "Show " + (n ? n * 4 + 2 : 31) + " classes";
    }
    function set(o) {
      d.classList.toggle("is-open", o);
      sh.style.transform = "";
    }
    d.querySelectorAll("[data-chips]").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var x = e.target.closest(".cf-filter");
        if (x) {
          x.setAttribute("aria-pressed", x.getAttribute("aria-pressed") !== "true");
          count();
        }
      });
    });
    query("#drwx").onclick = function () {
      d.querySelectorAll(".cf-filter").forEach(function (x) {
        x.setAttribute("aria-pressed", "false");
      });
      count();
    };
    query("#drwo").onclick = function () {
      set(true);
    };
    d.querySelector(".cf-scrim").onclick = function () {
      set(false);
    };
    b.onclick = function () {
      set(false);
    };
    sh.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      drag = true;
      y0 = e.clientY;
      dy = 0;
      sh.setPointerCapture(e.pointerId);
      sh.classList.add("is-drag");
    });
    sh.addEventListener("pointermove", function (e) {
      if (!drag) return;
      dy = Math.max(0, e.clientY - y0);
      sh.style.transform = "translateY(" + dy + "px)";
    });
    sh.addEventListener("pointerup", function () {
      if (!drag) return;
      drag = false;
      sh.classList.remove("is-drag");
      set(dy < 90);
    });
    count();
  }), []);
  return (
    <div className="okk" data-okk="Drawer" ref={root}>
      <div
        className="max-[480px]:p-0! max-[480px]:items-stretch! max-[480px]:justify-items-stretch!"
        style={{ padding: "20px", display: "grid", placeItems: "center" }}
      >
        <div
          className="cf-drawer is-open relative h-full overflow-hidden rounded-(--radius-xl) bg-(--surface) max-[480px]:rounded-none max-[480px]:w-full! max-[480px]:h-160!"
          id="drw"
          style={{ width: "360px", height: "580px", background: "var(--surface-sunk)" }}
        >
          <div style={{ padding: "22px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "14px" }}>
              <div
                className="m-0 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
                style={{ marginRight: "auto" }}
              >
                Classes
              </div>
              <button
                data-part="filters"
                className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                type="button"
                id="drwo"
              >
                Filters
              </button>
            </div>
            <div className="[&[hidden]]:hidden">
              <div className="flex items-center gap-(--space-3) min-h-14 py-2 px-0 [&[hidden]]:hidden">
                <div className="flex-1 min-w-0">
                  <div
                    className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                  >
                    Vinyasa flow
                  </div>
                  <div
                    className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                  >
                    Tue 07:30, Sanne
                  </div>
                </div>
              </div>
              <div
                className="flex items-center gap-(--space-3) min-h-14 py-2 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
              >
                <div className="flex-1 min-w-0">
                  <div
                    className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                  >
                    Yin yoga
                  </div>
                  <div
                    className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                  >
                    Tue 19:00, Lina
                  </div>
                </div>
              </div>
              <div
                className="flex items-center gap-(--space-3) min-h-14 py-2 px-0 shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden"
              >
                <div className="flex-1 min-w-0">
                  <div
                    className="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
                  >
                    Hatha for beginners
                  </div>
                  <div
                    className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                  >
                    Wed 09:00, Sanne
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="cf-scrim absolute inset-0 bg-[rgba(10,10,11,.18)] backdrop-blur-[2px] animate-[cf-fade_var(--dur-base)_ease_backwards] [transition:opacity_var(--dur-base)_ease] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [.cf-drawer:not(.is-open)_&]:opacity-0 [.cf-drawer:not(.is-open)_&]:pointer-events-none"
          />
          <div
            className="cf-drawer-sheet absolute inset-x-0 bottom-0 flex flex-col max-h-[86%] px-5 pt-2 pb-5 rounded-t-[24px] rounded-b-none bg-(--surface-raised) shadow-(--shadow-pop) transform-[translateY(105%)] transition-[transform] duration-420 ease-(--ease-out) touch-none [&.is-drag]:transition-none [.cf-drawer.is-open_&]:transform-[translateY(0)]"
            role="dialog"
            aria-label="Filters"
          >
            <div
              className="flex-none w-9 h-1 mx-auto mt-0 mb-3 rounded-full bg-(--surface-hover) cursor-grab"
              data-part="drawer"
              data-drag=""
            />
            <div className="overflow-auto">
              <div
                className="m-0 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
                style={{ marginBottom: "16px" }}
              >
                Filters
              </div>
              <div
                className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
                style={{ marginBottom: "8px" }}
              >
                Kind of class
              </div>
              <div className="flex flex-wrap gap-1.5" data-chips="" style={{ marginBottom: "18px" }}>
                <button
                  data-part="filter"
                  className="cf-filter h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
                  type="button"
                  aria-pressed="true"
                >
                  Vinyasa
                </button>
                <button
                  data-part="filter"
                  className="cf-filter h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
                  type="button"
                  aria-pressed="false"
                >
                  Yin
                </button>
                <button
                  data-part="filter"
                  className="cf-filter h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
                  type="button"
                  aria-pressed="true"
                >
                  Hatha
                </button>
                <button
                  data-part="filter"
                  className="cf-filter h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
                  type="button"
                  aria-pressed="false"
                >
                  Meditation
                </button>
              </div>
              <div
                className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
                style={{ marginBottom: "8px" }}
              >
                Time of day
              </div>
              <div className="flex flex-wrap gap-1.5" data-chips="" style={{ marginBottom: "18px" }}>
                <button
                  data-part="filter"
                  className="cf-filter h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
                  type="button"
                  aria-pressed="true"
                >
                  Morning
                </button>
                <button
                  data-part="filter"
                  className="cf-filter h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
                  type="button"
                  aria-pressed="false"
                >
                  Afternoon
                </button>
                <button
                  data-part="filter"
                  className="cf-filter h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
                  type="button"
                  aria-pressed="false"
                >
                  Evening
                </button>
              </div>
              <div
                className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
                style={{ marginBottom: "8px" }}
              >
                Level
              </div>
              <div className="flex flex-wrap gap-1.5" data-chips="">
                <button
                  data-part="filter"
                  className="cf-filter h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
                  type="button"
                  aria-pressed="false"
                >
                  Beginner
                </button>
                <button
                  data-part="filter"
                  className="cf-filter h-7 py-0 px-2 rounded-(--radius-sm) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [font-feature-settings:normal] active:scale-97 aria-pressed:bg-(--ink-strong) aria-pressed:text-(--surface)"
                  type="button"
                  aria-pressed="false"
                >
                  Advanced
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-4">
              <button
                data-part="clear"
                className="inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                type="button"
                id="drwx"
                style={{ marginRight: "auto" }}
              >
                Clear
              </button>
              <button
                data-part="show-classes"
                className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                type="button"
                id="drwb"
              >
                Show 14 classes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
