// @ts-nocheck
"use client";
/* ParcelCard from Okkernoot, https://okkernoot.dev/lib/#/c/ParcelCard. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ParcelCard() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    const s = query(".x-pc"),
      p = s.querySelector(".x-pc-p"),
      q = s.querySelector(".x-pc-q");
    p.onclick = () => {
      const o = s.classList.toggle("op");
      p.setAttribute("aria-expanded", o);
      p.querySelector("span").textContent = o ? "Back to the parcel" : "Show the full route";
    };
    q.onclick = () => q.setAttribute("aria-pressed", q.getAttribute("aria-pressed") !== "true");
    const N = 25,
      G = [...Array(N)].map(() => Array(N).fill(0));
    let z = 4471;
    const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) G[y][x] = rnd() > 0.52 ? 1 : 0;
    const oog = (X, Y) => {
      for (let y = -1; y < 8; y++)
        for (let x = -1; x < 8; x++) {
          const a = X + x,
            b = Y + y;
          if (a < 0 || b < 0 || a >= N || b >= N) continue;
          G[b][a] =
            x >= 0 &&
            x < 7 &&
            y >= 0 &&
            y < 7 &&
            (x === 0 || x === 6 || y === 0 || y === 6 || (x > 1 && x < 5 && y > 1 && y < 5))
              ? 1
              : 0;
        }
    };
    oog(0, 0);
    oog(N - 7, 0);
    oog(0, N - 7);
    for (let y = 0; y < 5; y++)
      for (let x = 0; x < 5; x++)
        G[16 + y][16 + x] = x === 0 || x === 4 || y === 0 || y === 4 || (x === 2 && y === 2) ? 1 : 0;
    q.innerHTML = `<svg viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges"><path fill="#17171a" d="${G.flatMap((r, y) => r.map((v, x) => (v ? `M${x} ${y}h1v1h-1Z` : ""))).join("")}"/></svg>`;
  }), []);
  return (
    <div className="okk" data-okk="ParcelCard" ref={root}>
      <section
        className="cf-k cf-kd x-pc grid items-center justify-items-center h-180 py-0 px-3.5 bg-(--surface) text-(--ink-strong) max-[480px]:p-0 max-[480px]:items-stretch max-[480px]:justify-items-stretch max-[480px]:h-160"
      >
        <div
          className="relative w-[min(440px,100%)] h-140 overflow-hidden rounded-[26px] bg-(--surface-raised) shadow-[0_1px_3px_#0000000f,0_24px_40px_-30px_#00000038] max-[480px]:rounded-none max-[480px]:w-full max-[480px]:h-160 max-[480px]:shadow-none"
        >
          <div
            className="absolute inset-x-0 top-0 bottom-50 bg-[linear-gradient(28deg,#fcfcfd_28%,#e2effa_44%,#cde4f7_58%,#e8f3fb_72%,#fcfcfd_88%)] before:inset-0 before:absolute before:bg-[repeating-linear-gradient(28deg,#fff0_0_9px,#ffffffb3_9px_11px)] before:[-webkit-mask:linear-gradient(#0000,#000_30%,#000_70%,#0000)] before:[mask:linear-gradient(#0000,#000_30%,#000_70%,#0000)] after:inset-x-0 after:absolute after:top-auto after:bottom-0 after:h-22.5 after:bg-[linear-gradient(#fcfcfd00,#fcfcfd)]"
          />
          <img
            className="absolute left-1/2 top-26 w-53.5 ml-[-107px] [filter:sepia(1)_hue-rotate(176deg)_saturate(1.3)_brightness(1.06)_drop-shadow(0_26px_18px_#5b8fb84d)] [transition:transform_0.7s_cubic-bezier(0.2,1.2,0.3,1),opacity_0.3s] [.x-pc.op_&]:transform-[translateY(30px)_scale(0.7)] [.x-pc.op_&]:opacity-0"
            src="https://okkernoot.dev/lib/media/cutouts/box.webp"
            alt="Parcel"
          />
          <button
            data-part="show-full-route"
            className="x-pc-p absolute! left-1/2 top-5.5 z-3 flex items-center gap-3 h-12 py-0 pr-5 pl-3.5 rounded-full bg-(--surface-raised) text-[17px] text-(--ink-muted) whitespace-nowrap transform-[translateX(-50%)] shadow-[0_6px_14px_-8px_#2f5f8a66,0_0_3px_#0000000f] [&_svg]:size-4.5 [&_svg]:[stroke-width:1.8]"
            aria-expanded="false"
          >
            <i className="grid items-center justify-items-center size-5">
              <svg
                className="flex-none size-5 fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 24 24"
              >
                <path d="m6 12.5 4 4 8-9" />
              </svg>
            </i>
            <span>Show the full route</span>
          </button>
          <ul
            className="absolute inset-x-7 top-23 z-2 grid gap-0 opacity-0 transform-[translateY(-10px)] transition-all duration-350 ease-[cubic-bezier(0.2,0.8,0.2,1)] pointer-events-none [&_span]:text-(--ink-muted) [&_span]:text-[14px] [&_span]:tabular-nums [.x-pc.op_&]:opacity-100 [.x-pc.op_&]:transform-none"
          >
            <li
              className="grid grid-cols-[16px_1fr_auto] items-center gap-3 py-[9px] px-0 text-[15.5px] before:size-[9px] before:rounded-full before:bg-[#1fc36a] before:ml-[3px] last:before:bg-(--surface-raised) last:before:shadow-[0_0_0_1px_#1fc36a]"
            >
              Packed in Ghent<span>Thu 16:20</span>
            </li>
            <li
              className="grid grid-cols-[16px_1fr_auto] items-center gap-3 py-[9px] px-0 text-[15.5px] before:size-[9px] before:rounded-full before:bg-[#1fc36a] before:ml-[3px] last:before:bg-(--surface-raised) last:before:shadow-[0_0_0_1px_#1fc36a]"
            >
              Sorted in Antwerp<span>Fri 2:45</span>
            </li>
            <li
              className="grid grid-cols-[16px_1fr_auto] items-center gap-3 py-[9px] px-0 text-[15.5px] before:size-[9px] before:rounded-full before:bg-[#1fc36a] before:ml-[3px] last:before:bg-(--surface-raised) last:before:shadow-[0_0_0_1px_#1fc36a]"
            >
              Arrived in Zwolle<span>Fri 7:10</span>
            </li>
            <li
              className="grid grid-cols-[16px_1fr_auto] items-center gap-3 py-[9px] px-0 text-[15.5px] before:size-[9px] before:rounded-full before:bg-[#1fc36a] before:ml-[3px] last:before:bg-(--surface-raised) last:before:shadow-[0_0_0_1px_#1fc36a]"
            >
              On Famke’s bike<span>now</span>
            </li>
          </ul>
          <div
            className="absolute inset-x-6.5 bottom-6.5 max-[420px]:left-5 max-[420px]:right-4.5 [&>span]:py-0 [&>span]:gap-2.5 [&>span]:rounded-[13px] [&>span]:inline-flex [&>span]:items-center [&>span]:h-10 [&>span]:pr-[15px] [&>span]:pl-3 [&>span]:bg-(--surface-raised) [&>span]:shadow-[0_5px_12px_-8px_#0004,0_0_3px_#00000012] [&>span]:text-[16px] [&>span]:text-(--ink-muted) [&>span]:-ml-1"
          >
            <span>
              <i
                className="w-[25px] h-[17px] rounded-[3px] bg-[linear-gradient(#ae1c28_33%,#fff_33%_66%,#21468b_66%)] shadow-[0_0_1px_#0006]"
              />Zwolle
            </span>
            <h2 className="my-3.5 mx-0 text-[31px] font-medium tracking-[-0.042em] max-[420px]:text-[27px]">Arriving today</h2>
            <p className="text-[16px]/[1.5] text-(--ink-muted) tabular-nums max-[420px]:text-[14.5px]">Parcel 4471 0963 2208</p>
            <p className="text-[16px]/[1.5] text-(--ink-muted) tabular-nums max-[420px]:text-[14.5px]">Between three and five</p>
            <button
              data-part="show-code-larger"
              className="x-pc-q absolute right-0 bottom-0.5 z-4 size-29 p-[11px] rounded-[15px] bg-white shadow-[0_8px_16px_-10px_#0004,0_0_3px_#00000014] transition-[transform] duration-500 ease-[cubic-bezier(0.2,1.2,0.3,1)] origin-[100%_100%] max-[420px]:size-25 [&_svg]:size-full aria-pressed:transform-[scale(2.3)]"
              aria-pressed="false"
              aria-label="Show the code larger"
              title="Enlarge"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
