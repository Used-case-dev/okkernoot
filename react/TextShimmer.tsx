// @ts-nocheck
"use client";
/* TextShimmer from Okkernoot, https://okkernoot.dev/lib/#/c/TextShimmer. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function TextShimmer() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    /* The photo opens between the words and the sentence makes room for it. */
    var w = query("#x-wp"), p = w.firstElementChild, B = [].slice.call(w.querySelectorAll("button")), at = -1, t;
    function open(i) { at = i; p.classList.toggle("is-on", i >= 0); B.forEach(function (b, k) { b.setAttribute("aria-expanded", k === i); }); }
    function auto(ms) { clearTimeout(t); if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; t = setTimeout(function () { open((at + 1) % B.length); auto(2600); }, ms); }
    B.forEach(function (b, i) { b.onpointerenter = function (e) { if (e.pointerType === "touch") return; clearTimeout(t); open(i); }; b.onfocus = function () { if (b.matches(":focus-visible")) { clearTimeout(t); open(i); } }; b.onclick = function () { clearTimeout(t); if (matchMedia("(pointer: coarse)").matches) open(at === i ? -1 : i); auto(6000); }; });
    p.onpointerleave = function (e) { if (e.pointerType !== "touch") auto(1800); }; auto(700);
  }), []);
  return (
    <div className="okk" data-okk="TextShimmer" ref={root}>
      <div
        className="x-wp grid items-center justify-items-center w-full min-h-120 py-12 px-8 max-[600px]:py-8 max-[600px]:px-5 max-[600px]:min-h-105 [&_button]:p-0 [&_button]:border-0 [&_button]:[font:inherit] [&_button]:inline [&_button]:bg-transparent [&_button]:bg-none [&_button]:[letter-spacing:inherit] [&_button]:text-(--ink-strong) [&_button]:cursor-pointer [&_button]:whitespace-nowrap [&_button]:[-webkit-tap-highlight-color:transparent] [&_p.is-on]:text-(--ink-faint) [&_button:active]:opacity-72 [&_button:focus-visible]:rounded-[8px] [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:4px]"
        id="x-wp"
      >
        <p
          className="w-full max-w-225 m-0 font-normal tracking-[-.045em] text-(--ink-strong) transition-[color] duration-500 ease-[ease] [font-feature-settings:normal] text-[length:clamp(32px,5.4vw,64px)]/[1.26] motion-reduce:transition-none!"
        >
          A small{" "}<button
            className="motion-reduce:transition-none!"
            data-part="photo"
            type="button"
            aria-expanded="false"
          >
            <i
              className="relative inline-block w-0 h-[.92em] m-0 overflow-hidden rounded-[.2em] [vertical-align:-.13em] transition-[width,margin] duration-700 ease-(--spring) [button[aria-expanded=true]_&]:my-0 [button[aria-expanded=true]_&]:w-[1.72em] [button[aria-expanded=true]_&]:mr-[.16em] [button[aria-expanded=true]_&]:ml-[.04em] motion-reduce:transition-none!"
            >
              <img
                className="absolute left-1/2 top-0 w-[1.72em] h-full ml-[-.86em] object-cover scale-135 transition-[scale] duration-900 ease-(--ease-out) [button[aria-expanded=true]_&]:scale-100 motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/photos/dune-house.jpg"
                alt=""
              />
            </i>house in the dunes
          </button>{" "}with a{" "}<span className="motion-reduce:transition-none!" style={{ whiteSpace: "nowrap" }}>
            <button
              className="motion-reduce:transition-none!"
              data-part="photo"
              type="button"
              aria-expanded="false"
            >
              <i
                className="relative inline-block w-0 h-[.92em] m-0 overflow-hidden rounded-[.2em] [vertical-align:-.13em] transition-[width,margin] duration-700 ease-(--spring) [button[aria-expanded=true]_&]:my-0 [button[aria-expanded=true]_&]:w-[1.72em] [button[aria-expanded=true]_&]:mr-[.16em] [button[aria-expanded=true]_&]:ml-[.04em] motion-reduce:transition-none!"
              >
                <img
                  className="absolute left-1/2 top-0 w-[1.72em] h-full ml-[-.86em] object-cover scale-135 transition-[scale] duration-900 ease-(--ease-out) [button[aria-expanded=true]_&]:scale-100 motion-reduce:transition-none!"
                  src="https://okkernoot.dev/lib/media/photos/table.jpg"
                  alt=""
                />
              </i>long table
            </button>,
          </span>{" "}
          <button
            className="motion-reduce:transition-none!"
            data-part="photo"
            type="button"
            aria-expanded="false"
          >
            <i
              className="relative inline-block w-0 h-[.92em] m-0 overflow-hidden rounded-[.2em] [vertical-align:-.13em] transition-[width,margin] duration-700 ease-(--spring) [button[aria-expanded=true]_&]:my-0 [button[aria-expanded=true]_&]:w-[1.72em] [button[aria-expanded=true]_&]:mr-[.16em] [button[aria-expanded=true]_&]:ml-[.04em] motion-reduce:transition-none!"
            >
              <img
                className="absolute left-1/2 top-0 w-[1.72em] h-full ml-[-.86em] object-cover scale-135 transition-[scale] duration-900 ease-(--ease-out) [button[aria-expanded=true]_&]:scale-100 motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/photos/bread.jpg"
                alt=""
              />
            </i>bread
          </button>{" "}at eight and a{" "}<button
            className="motion-reduce:transition-none!"
            data-part="photo"
            type="button"
            aria-expanded="false"
          >
            <i
              className="relative inline-block w-0 h-[.92em] m-0 overflow-hidden rounded-[.2em] [vertical-align:-.13em] transition-[width,margin] duration-700 ease-(--spring) [button[aria-expanded=true]_&]:my-0 [button[aria-expanded=true]_&]:w-[1.72em] [button[aria-expanded=true]_&]:mr-[.16em] [button[aria-expanded=true]_&]:ml-[.04em] motion-reduce:transition-none!"
            >
              <img
                className="absolute left-1/2 top-0 w-[1.72em] h-full ml-[-.86em] object-cover scale-135 transition-[scale] duration-900 ease-(--ease-out) [button[aria-expanded=true]_&]:scale-100 motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/photos/bike-shop.jpg"
                alt=""
              />
            </i>bike
          </button>{" "}by the door.
        </p>
      </div>
    </div>
  );
}
