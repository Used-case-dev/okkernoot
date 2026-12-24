// @ts-nocheck
"use client";
/* ImageCompare from Okkernoot, https://okkernoot.dev/lib/#/c/ImageCompare. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ImageCompare() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ byId }) => {
    (function(){var c=byId('cmp'),v=50;function set(x){v=Math.max(0,Math.min(100,x));c.style.setProperty('--x',v+'%');c.setAttribute('aria-valuenow',Math.round(v))}
    function at(e){var r=c.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)}
    c.addEventListener('pointerdown',function(e){c.setPointerCapture(e.pointerId);at(e);c.onpointermove=at});c.addEventListener('pointerup',function(){c.onpointermove=null});
    c.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();set(v+5)}if(e.key==='ArrowLeft'){e.preventDefault();set(v-5)}});
    var t0=performance.now();(function intro(t){var k=(t-t0)/1600;if(k>1)return;set(50+Math.sin(k*Math.PI*2)*14);requestAnimationFrame(intro)})(t0);})();
  }), []);
  return (
    <div className="okk" data-okk="ImageCompare" ref={root}>
      <div
        style={{ padding: "24px 28px", width: "100%", maxWidth: "720px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          data-part="compare-before-after"
          className="relative overflow-hidden rounded-(--radius-lg) bg-(--surface-sunk) select-none touch-none cursor-ew-resize"
          id="cmp"
          style={{ height: "400px" }}
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="50"
        >
          <img
            className="block size-full object-cover pointer-events-none"
            src="https://okkernoot.dev/lib/media/photos/home-living.jpg"
            alt="After the light correction"
          />
          <div className="absolute inset-0 [clip-path:inset(0_calc(100%_-_var(--x,50%))_0_0)]">
            <img
              className="block size-full object-cover pointer-events-none"
              src="https://okkernoot.dev/lib/media/photos/home-living.jpg"
              alt="Before the light correction"
              style={{ filter: "grayscale(.55) brightness(.78) contrast(.88)" }}
            />
          </div>
          <span
            className="absolute top-3 py-1 px-[9px] rounded-[7px] bg-[rgba(255,255,255,.82)] text-[12px]/[16px] font-medium text-[#111] backdrop-blur-[8px] [font-feature-settings:normal]"
            style={{ left: "12px" }}
          >
            Before
          </span>
          <span
            className="absolute top-3 py-1 px-[9px] rounded-[7px] bg-[rgba(255,255,255,.82)] text-[12px]/[16px] font-medium text-[#111] backdrop-blur-[8px] [font-feature-settings:normal]"
            style={{ right: "12px" }}
          >
            After
          </span>
          <div
            className="absolute inset-y-0 left-[var(--x,50%)] w-0.5 -ml-px bg-white shadow-[0_0_12px_rgba(0,0,0,.25)]"
          >
            <span
              className="absolute top-1/2 left-1/2 grid items-center justify-items-center size-9 -mt-4.5 mr-0 mb-0 -ml-4.5 rounded-full bg-white text-[#111] shadow-[0_2px_10px_rgba(0,0,0,.2)]"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
