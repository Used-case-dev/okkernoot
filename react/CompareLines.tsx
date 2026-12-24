// @ts-nocheck
"use client";
/* CompareLines from Okkernoot, https://okkernoot.dev/lib/#/c/CompareLines. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function CompareLines() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var A = [8, 9, 30, 33, 29, 31, 40, 44, 60, 58, 46, 52, 41, 53],
      B = [3, 4, 6, 13, 14, 11, 12, 17, 22, 18, 15, 19, 16, 21],
      w = query("#cl2"),
      s = w.querySelector("svg"),
      box = w.querySelector(".cf-duo-c"),
      l = w.querySelector(".cf-duo-l"),
      t = w.querySelector(".cf-duo-t"),
      n = A.length;
    function X(i) {
      return (i * 760) / (n - 1);
    }
    function Y(v) {
      return 220 - v * 3.3;
    }
    function p(d) {
      return d
        .map(function (v, i) {
          return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v);
        })
        .join("");
    }
    var g = "";
    for (var i = 0; i < 4; i++)
      g += '<path d="M0 ' + (20 + i * 66) + 'H760" stroke="var(--line)" vector-effect="non-scaling-stroke"/>';
    s.innerHTML =
      '<defs><linearGradient id="clg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--ink-strong)" stop-opacity=".12"/><stop offset="1" stop-color="var(--ink-strong)" stop-opacity="0"/></linearGradient></defs>' +
      g +
      '<path d="' +
      p(A) +
      'V220H0Z" fill="url(#clg)"/><path d="' +
      p(B) +
      '" fill="none" stroke="var(--ink-faint)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><path d="' +
      p(A) +
      '" fill="none" stroke="var(--ink-strong)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>';
    function show(e) {
      var r = box.getBoundingClientRect(),
        i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * (n - 1)))),
        x = (i / (n - 1)) * r.width;
      l.style.left = x + "px";
      t.innerHTML = "December " + (8 + i) + "<br>" + A[i] + " new, " + B[i] + " returning";
      t.style.left = Math.max(0, Math.min(r.width - t.offsetWidth, x - t.offsetWidth / 2)) + "px";
      l.style.opacity = t.style.opacity = 1;
    }
    box.addEventListener("pointermove", show);
    box.addEventListener("pointerdown", show);
    box.addEventListener("pointerleave", function () {
      l.style.opacity = t.style.opacity = 0;
    });
  }), []);
  return (
    <div className="okk" data-okk="CompareLines" ref={root}>
      <div
        className="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
        style={{ minHeight: "440px", padding: "28px 20px" }}
      >
        <div
          className="w-[min(760px,100%)] text-[13px]/[18px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_svg]:overflow-visible [&_svg]:block [&_svg]:w-full [&_svg]:h-57.5"
          id="cl2"
        >
          <div className="m-0 text-[19px]/[26px] font-medium tracking-[-.01em] text-(--ink-strong)">Customers</div>
          <div className="flex flex-wrap gap-y-1.5 gap-x-7.5 mx-0 mt-2.5 mb-3.5">
            <span>
              <i
                className="inline-block w-3.5 h-[3px] mr-[7px] rounded-[3px] align-middle"
                style={{ background: "var(--ink-strong)" }}
              />New<b
                className="block text-[28px]/[34px] font-normal tracking-[-.04em] text-(--ink-strong) tabular-nums"
              >
                534
              </b>
            </span>
            <span>
              <i
                className="inline-block w-3.5 h-[3px] mr-[7px] rounded-[3px] align-middle"
                style={{ background: "var(--ink-faint)" }}
              />Returning<b
                className="block text-[28px]/[34px] font-normal tracking-[-.04em] text-(--ink-strong) tabular-nums"
              >
                114
              </b>
            </span>
          </div>
          <div className="cf-duo-c relative">
            <svg viewBox="0 0 760 230" preserveAspectRatio="none" />
            <div className="cf-duo-l absolute inset-y-0 w-px bg-(--ink-faint) opacity-0 pointer-events-none" />
            <div
              className="cf-duo-t absolute top-0 py-2 px-3 rounded-[12px] bg-(--action) text-[12.5px]/[18px] text-(--on-action) font-normal whitespace-nowrap pointer-events-none opacity-0 transition-opacity duration-150 ease-[ease]"
            />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
            <span>Dec 8</span>
            <span>Dec 11</span>
            <span>Dec 14</span>
            <span>Dec 17</span>
            <span>Dec 21</span>
          </div>
        </div>
      </div>
    </div>
  );
}
