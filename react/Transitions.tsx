// @ts-nocheck
"use client";
/* Transitions from Okkernoot, https://okkernoot.dev/lib/#/c/Transitions. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Transitions.css";

export function Transitions() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    var st = query("#ts"),
      mode = "blur",
      busy = false,
      showA = true;
    var A = st.querySelector(".ta"),
      B = st.querySelector(".tb");
    B.style.display = "none";
    query("#tm").addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      mode = b.getAttribute("data-m");
    });
    function swap(out, inn) {
      var o = {
        blur: ["t-out-blur", "t-in-blur", 280],
        fade: ["t-out-fade", "t-in-fade", 200],
        panel: ["t-out-panel", "t-in-panel", 260],
      }[mode];
      out.classList.add(o[0]);
      setTimeout(function () {
        out.style.display = "none";
        out.classList.remove(o[0]);
        inn.style.display = "";
        inn.classList.add(o[1]);
        setTimeout(function () {
          inn.classList.remove(o[1]);
          busy = false;
        }, 540);
      }, o[2]);
    }
    function grow(card) {
      var d = B,
        r1 = card.getBoundingClientRect(),
        r0 = st.getBoundingClientRect();
      d.style.display = "";
      var r2 = d.getBoundingClientRect();
      var sx = r1.width / r2.width,
        sy = r1.height / r2.height,
        tx = r1.left - r2.left,
        ty = r1.top - r2.top;
      d.animate(
        [
          { transform: "translate(" + tx + "px," + ty + "px) scale(" + sx + "," + sy + ")", borderRadius: "16px" },
          { transform: "none", borderRadius: "20px" },
        ],
        { duration: 520, easing: "cubic-bezier(.22,1,.36,1)" },
      );
      d.querySelectorAll("h3,p,button").forEach(function (x, i) {
        x.animate(
          [
            { opacity: 0, filter: "blur(6px)" },
            { opacity: 1, filter: "none" },
          ],
          { duration: 360, delay: 180 + i * 50, fill: "backwards", easing: "ease-out" },
        );
      });
      setTimeout(function () {
        busy = false;
      }, 540);
    }
    function go(card) {
      if (busy) return;
      busy = true;
      if (showA) {
        if (mode === "grow") {
          grow(card || A.querySelector(".cf-tcard"));
        } else swap(A, B);
      } else {
        if (mode === "grow") {
          B.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(.97)" }], {
            duration: 220,
            easing: "ease-out",
          }).onfinish = function () {
            B.style.display = "none";
            busy = false;
          };
        } else swap(B, A);
      }
      showA = !showA;
    }
    A.addEventListener("click", function (e) {
      var c = e.target.closest(".cf-tcard");
      if (c) go(c);
    });
    B.querySelector("button").addEventListener("click", function () {
      go();
    });
    query("#tp").addEventListener("click", function () {
      go();
    });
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
    <div className="okk" data-okk="Transitions" ref={root}>
      <div
        style={{ padding: "24px 28px", width: "100%", maxWidth: "680px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginBottom: "14px" }}
        >
          <div
            className="cf-seg relative inline-flex justify-self-start w-fit p-1 rounded-(--radius-pill) bg-(--surface-chip) max-[720px]:max-w-full max-[720px]:overflow-x-auto max-[720px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3 [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:relative [&_button]:z-1 [&_button]:font-medium [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-base),scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button]:rounded-(--radius-pill) max-[720px]:[&_button]:whitespace-nowrap max-[720px]:[&_button]:flex-none [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)] [&_button:active]:scale-97 [&_button[aria-pressed=true]]:text-(--accent-ink)"
            role="group"
            id="tm"
          >
            <button data-part="option" aria-pressed="true" data-m="blur">Blur up</button>
            <button data-part="option" aria-pressed="false" data-m="grow">Shape grows</button>
            <button data-part="option" aria-pressed="false" data-m="fade">Crossfade</button>
            <button data-part="option" aria-pressed="false" data-m="panel">Panel</button>
          </div>
          <button
            data-part="play"
            className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[14px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            id="tp"
            style={{ marginLeft: "auto" }}
          >
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 5v14l11-7z" />
            </svg>Play
          </button>
        </div>
        <div className="relative h-75 overflow-hidden rounded-(--radius-xl) bg-(--surface-sunk)" id="ts">
          <div className="ta absolute inset-0 p-6">
            <div
              className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
              style={{ marginBottom: "12px" }}
            >
              Projects
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div
                data-part="card"
                className="cf-tcard flex flex-col justify-between h-27.5 p-3 rounded-[16px] bg-(--surface-raised) cursor-pointer origin-[top_left] max-[480px]:px-2 max-[480px]:tracking-[-.02em]"
              >
                <span
                  className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
                >
                  Campaign
                </span>
                <b
                  className="text-[16px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
                >
                  Winter deal
                </b>
              </div>
              <div
                data-part="card"
                className="cf-tcard flex flex-col justify-between h-27.5 p-3 rounded-[16px] bg-(--surface-raised) cursor-pointer origin-[top_left] max-[480px]:px-2 max-[480px]:tracking-[-.02em]"
              >
                <span
                  className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
                >
                  Website
                </span>
                <b
                  className="text-[16px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
                >
                  Northlight
                </b>
              </div>
              <div
                data-part="card"
                className="cf-tcard flex flex-col justify-between h-27.5 p-3 rounded-[16px] bg-(--surface-raised) cursor-pointer origin-[top_left] max-[480px]:px-2 max-[480px]:tracking-[-.02em]"
              >
                <span
                  className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
                >
                  Onboarding
                </span>
                <b
                  className="text-[16px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal]"
                >
                  Time
                </b>
              </div>
            </div>
            <p
              className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              style={{ marginTop: "16px" }}
            >
              Click a card or Play.
            </p>
          </div>
          <div className="tb absolute inset-4 p-6 rounded-[24px] bg-(--surface-raised) origin-[top_left]">
            <span
              className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Campaign
            </span>
            <h3
              className="mx-0 mt-0 mb-2 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
            >
              Winter deal
            </h3>
            <p
              className="m-0 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              style={{ fontSize: "14px", marginBottom: "16px" }}
            >
              Four ads on Meta and Google, live from December 8.
            </p>
            <button
              data-part="back"
              className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-transparent text-[14px]/[20px] font-medium text-(--ink) whitespace-nowrap no-underline cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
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
                <path d="m14 6-6 6 6 6" />
              </svg>Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
