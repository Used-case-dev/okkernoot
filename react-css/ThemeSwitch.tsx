// @ts-nocheck
"use client";
/* ThemeSwitch from Okkernoot, https://okkernoot.dev/lib/#/c/ThemeSwitch. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ThemeSwitch.css";

export function ThemeSwitch() {
  const root = useRef(null);
  useEffect(() => mount(root.current, () => {
    var b = document.currentScript.previousElementSibling.querySelector("button"), r = document.documentElement, dark = function () { return r.getAttribute("data-theme") === "dark"; }, show = function () { b.setAttribute("aria-checked", dark()); };
    function flip() { r.setAttribute("data-theme", dark() ? "light" : "dark"); show(); }
    /* The new look opens as a circle from the switch, over the whole page. An old browser just changes. */
    b.addEventListener("click", function () {
      if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return flip(); var q = b.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2, R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      var still = document.createElement("style"); still.textContent = "::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}"; document.head.appendChild(still); var t = document.startViewTransition(flip); t.finished.then(function () { still.remove(); });
      t.ready.then(function () { r.animate({ clipPath: ["circle(0 at " + x + "px " + y + "px)", "circle(" + R + "px at " + x + "px " + y + "px)"] }, { duration: 650, easing: "cubic-bezier(.4, 0, .1, 1)", pseudoElement: "::view-transition-new(root)" }); });
    });
    show(); new MutationObserver(show).observe(r, { attributes: true, attributeFilter: ["data-theme"] });
  }), []);
  return (
    <div className="okk" data-okk="ThemeSwitch" ref={root}>
      <div className="x-ts">
        <button data-part="dark" type="button" role="switch" aria-checked="false" aria-label="Dark">
          <svg viewBox="0 0 132 68" aria-hidden="true">
            <g className="cl" fill="#fff">
              <path opacity=".5" d="M58 68c0-13 14-17 20-10 4-13 24-13 27-1 8-9 27-4 27 11z" />
              <path d="M70 68c1-9 12-12 17-6 5-10 20-9 22 1 7-6 23-3 23 5z" />
            </g>
            <g className="sr" fill="#fff">
              <circle cx="24" cy="20" r="1.700" />
              <circle cx="44" cy="36" r="1.300" />
              <circle cx="30" cy="48" r="2" />
              <circle cx="56" cy="16" r="1.200" />
              <path d="m40 12 1.400 3.600L45 17l-3.600 1.400L40 22l-1.400-3.600L35 17l3.600-1.400z" />
            </g>
          </svg>
          <i />
        </button>
      </div>
    </div>
  );
}
