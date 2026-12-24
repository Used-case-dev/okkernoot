// @ts-nocheck
"use client";
/* ImageCompare from Okkernoot, https://okkernoot.dev/lib/#/c/ImageCompare. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ImageCompare.css";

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
          className="cf-compare"
          id="cmp"
          style={{ height: "400px" }}
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="50"
        >
          <img src="https://okkernoot.dev/lib/media/photos/home-living.jpg" alt="After the light correction" />
          <div className="cf-compare__a">
            <img
              src="https://okkernoot.dev/lib/media/photos/home-living.jpg"
              alt="Before the light correction"
              style={{ filter: "grayscale(.55) brightness(.78) contrast(.88)" }}
            />
          </div>
          <span className="cf-compare__lab" style={{ left: "12px" }}>Before</span>
          <span className="cf-compare__lab" style={{ right: "12px" }}>After</span>
          <div className="cf-compare__line">
            <span className="cf-compare__knob">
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
