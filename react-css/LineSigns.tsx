// @ts-nocheck
"use client";
/* LineSigns from Okkernoot, https://okkernoot.dev/lib/#/c/LineSigns. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./LineSigns.css";

export function LineSigns() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    /* A phone cannot point at something, so there the drawing in the middle of the screen moves. */
    (function () { if (matchMedia("(hover: hover)").matches) return; var o = new IntersectionObserver(function (e) { e.forEach(function (x) { x.target.classList.toggle("is-on", x.isIntersecting); }); }, { rootMargin: "-35% 0px -35% 0px" }); queryAll("#ls li").forEach(function (l) { o.observe(l); }); })();
  }), []);
  return (
    <div className="okk" data-okk="LineSigns" ref={root}>
      <section className="x-ls" id="ls">
        <h2>Why shops drive their own rounds{" "}<span>instead of handing them over</span></h2>
        <ul className="x-ls__g">
          <li>
            <div>
              <h3>You choose the order</h3>
              <p>Fresh bread first, the heavy boxes last, or whatever suits you.</p>
            </div>
            <svg viewBox="0 0 128 104" aria-hidden="true">
              <path className="d" d="M20 58C20 16 64 16 64 58M64 80c0 32 44 32 44 0" />
              <path d="M59 52l5 6 5-6M103 86l5-6 5 6" strokeLinejoin="round" />
              <g data-m="" style={{ "--m": "translateX(44px)" }}>
                <rect x="4" y="58" width="32" height="22" className="w" />
                <path d="M16 58v7h8v-7" />
              </g>
              <g data-m="" style={{ "--m": "translateX(44px)" }}><rect x="48" y="58" width="32" height="22" className="k" /></g>
              <g data-m="" style={{ "--m": "translateX(-88px)" }}><rect x="92" y="58" width="32" height="22" className="w" /></g>
            </svg>
          </li>
          <li>
            <div>
              <h3>Your own face at the door</h3>
              <p>Customers see the person who made it, and not a courier in a hurry.</p>
            </div>
            <svg viewBox="0 0 128 104" aria-hidden="true">
              <path d="M20 104V6h62v98M0 104H128" />
              <path className="d" d="M20 6h62v98" />
              <path
                className="w"
                data-m=""
                style={{ "--m": "skewY(0deg) scaleX(.62)", transformOrigin: "20px 50px", transformBox: "view-box" }}
                d="M20 6h62v98H20z"
              />
              <circle cx="104" cy="62" r="9" className="w" />
              <path className="w" d="M88 104c0-16 6-26 16-26s16 10 16 26z" />
              <g data-m="" style={{ "--m": "translateX(-24px)" }}><circle cx="72" cy="58" r="2.500" className="k" /></g>
            </svg>
          </li>
          <li>
            <div>
              <h3>Everything on one road</h3>
              <p>Web shop, market and regulars go along in the same van.</p>
            </div>
            <svg viewBox="0 0 128 104" aria-hidden="true">
              <path className="flow" d="M0 12H30C58 12 50 52 78 52M0 92H30C58 92 50 52 78 52" />
              <path d="M0 52H128" />
              <circle cx="4" cy="12" r="4" className="w" />
              <circle cx="4" cy="52" r="4" className="w" />
              <circle cx="4" cy="92" r="4" className="w" />
              <g data-m="" style={{ "--m": "translateX(18px)" }}>
                <path className="w" d="M74 38h24v22H74zM98 45h8l5 7v8H98z" />
                <circle cx="82" cy="61" r="4" className="w" />
                <circle cx="103" cy="61" r="4" className="w" />
              </g>
            </svg>
          </li>
          <li>
            <div>
              <h3>Close by comes first</h3>
              <p>The tool looks for neighbours, so you do not drive back for one box.</p>
            </div>
            <svg viewBox="0 0 128 104" aria-hidden="true">
              <path className="flow" d="M22 78C2 58 14 22 42 20s44-4 58 18 6 52-22 54-42-2-56-14z" />
              <g strokeLinejoin="round">
                <path className="w" d="M28 52l10-9 10 9v14H28zM56 38l10-9 10 9v14H56zM76 68l10-9 10 9v14H76z" />
                <path className="k" d="M50 74l7-6 7 6v10H50z" />
              </g>
              <g data-m="" style={{ "--m": "translate(-12px, 10px)" }}>
                <path className="w" d="M112 8l8-7 8 7v11h-16z" strokeLinejoin="round" />
              </g>
            </svg>
          </li>
          <li>
            <div>
              <h3>Room for one more</h3>
              <p>An order at nine can still come along at ten, if it fits.</p>
            </div>
            <svg viewBox="0 0 128 104" aria-hidden="true">
              <path d="M8 34v62h112V34" />
              <rect x="16" y="62" width="30" height="34" className="w" />
              <rect x="46" y="48" width="36" height="48" className="w" />
              <path className="d" d="M82 62h30v34H82z" />
              <g data-m="" style={{ "--m": "translateY(62px)" }}>
                <rect x="82" y="0" width="30" height="34" className="w" />
                <path d="M93 0v10h8V0" />
              </g>
            </svg>
          </li>
          <li>
            <div>
              <h3>Grows van by van</h3>
              <p>Start with a cargo bike. A second driver is one line in the list.</p>
            </div>
            <svg viewBox="0 0 128 104" aria-hidden="true">
              <path className="d" d="M8 96 120 12" />
              <rect x="0" y="84" width="20" height="20" className="w" />
              <g data-m="" style={{ "--m": "translate(6px, -14px)" }}><rect x="40" y="58" width="26" height="26" className="w" /></g>
              <g data-m="" style={{ "--m": "translate(4px, -22px)" }}>
                <rect x="82" y="30" width="34" height="34" className="w" />
                <rect x="95" y="43" width="8" height="8" className="k" />
              </g>
            </svg>
          </li>
        </ul>
      </section>
    </div>
  );
}
