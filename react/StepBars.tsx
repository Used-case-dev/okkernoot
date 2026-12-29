// @ts-nocheck
"use client";
/* StepBars from Okkernoot, https://okkernoot.dev/lib/#/c/StepBars. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function StepBars() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var D = [
        ["Started", 650],
        ["Authorized", 540],
        ["Successful", 471],
        ["Paid out", 410],
        ["Kept", 388],
      ],
      C = [100, 82, 64, 46, 30],
      w = query("#sb"),
      b = w.querySelector(".cf-steps3-b"),
      p = w.querySelector("p"),
      M = 205;
    b.innerHTML = D.map(function (d, i) {
      var h = (d[1] / 650) * M,
        n = D[i + 1] ? (D[i + 1][1] / 650) * M : h;
      return (
        '<button data-part=step class="cf-gbtn m-0 p-0 border-0 bg-transparent bg-none text-inherit [font:inherit] appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] active:scale-97 focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px]" type="button" data-i="' +
        i +
        '" style="--h:' +
        h +
        "px;--hh:" +
        h +
        ";--ph:" +
        (i ? (D[i - 1][1] / 650) * M : h) +
        "px;--n:" +
        n +
        ";--c:color-mix(in srgb, var(--data) " +
        C[i] +
        '%, var(--surface))"><i></i><s></s><span><b>' +
        Math.round(d[1] / 6.5) +
        "%</b>" +
        d[0] +
        "</span></button>"
      );
    }).join("");
    function say(i) {
      p.textContent =
        i === 0
          ? "650 payments started, $41,540 in total."
          : D[i][1] +
            " payments. " +
            (D[i - 1][1] - D[i][1]) +
            " stopped before this step, " +
            Math.round((1 - D[i][1] / D[i - 1][1]) * 100) +
            " percent.";
    }
    b.onclick = function (e) {
      var x = e.target.closest("[data-i]");
      if (x) say(+x.dataset.i);
    };
    b.addEventListener("pointerover", function (e) {
      var x = e.target.closest("[data-i]");
      if (x) say(+x.dataset.i);
    });
    say(0);
  }), []);
  return (
    <div className="okk" data-okk="StepBars" ref={root}>
      <div
        className="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
        style={{ minHeight: "460px", padding: "28px 20px" }}
      >
        <div
          className="w-[min(760px,100%)] text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_p]:mx-0 [&_p]:text-[14px]/[20px] [&_p]:mt-3 [&_p]:mb-0 [&_p]:min-h-5 [&_p]:font-normal [&_p]:text-(--ink) [&_p]:[font-feature-settings:normal]"
          id="sb"
        >
          <div className="m-0 text-[20px]/[28px] font-medium tracking-[-.02em] text-(--ink-strong)">Payments this week</div>
          <div
            className="cf-steps3-b grid grid-cols-[repeat(5,1fr)] items-end h-70 mt-4 [&_button]:relative [&_button]:h-full [&_button]:text-left [&_i]:inset-x-0 [&_i]:rounded-t-[12px] [&_i]:rounded-b-none [&_i]:absolute [&_i]:bottom-0 [&_i]:h-(--h) [&_i]:bg-[linear-gradient(180deg,var(--c),color-mix(in_srgb,var(--c)_40%,var(--surface)))] [&_i]:bg-transparent [&_i]:transition-[height] [&_i]:duration-600 [&_i]:ease-(--ease-out) [&_s]:absolute [&_s]:left-full [&_s]:bottom-0 [&_s]:w-full [&_s]:h-(--h) [&_s]:bg-[linear-gradient(90deg,color-mix(in_srgb,var(--c)_18%,transparent),transparent)] [&_s]:bg-transparent [&_s]:[clip-path:polygon(0_0,100%_calc(100%_-_var(--n)_/_var(--hh)_*_100%),100%_100%,0_100%)] [&_span]:text-[14px]/[20px] [&_span]:absolute [&_span]:z-1 [&_span]:left-3 [&_span]:bottom-[calc(var(--ph)_+_10px)] [&_span]:whitespace-nowrap [&_span]:font-normal [&_span]:text-(--ink-muted) [&_span]:[font-feature-settings:normal] [&_b]:text-[24px]/[32px] [&_b]:block [&_b]:font-normal [&_b]:tracking-[-.025em] [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] max-[560px]:[&&_span]:text-[12px]/[16px] max-[560px]:[&&_span]:left-0.5 max-[560px]:[&&_span]:whitespace-normal max-[560px]:[&&_b]:text-[16px]/[20px] max-[560px]:[&&_i]:rounded-t-[8px] max-[560px]:[&_i]:rounded-b-none [&_button:active]:scale-97 [&_button:last-child_s]:hidden"
          />
          <p aria-live="polite" />
        </div>
      </div>
    </div>
  );
}
