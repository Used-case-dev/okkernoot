// @ts-nocheck
"use client";
/* StoryCards from Okkernoot, https://okkernoot.dev/lib/#/c/StoryCards. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./StoryCards.css";

export function StoryCards() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#sy"), g = w.querySelector(".x-sy__g"), l = [].slice.call(w.querySelectorAll("article")), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, at = -1;
    /* The one you point at becomes the wide one, and its drawing is drawn again. */
    function go(i) { if (i === at) return; at = i; g.style.setProperty("--c", l.map(function (_, k) { return k === i ? "2fr" : "1fr"; }).join(" ")); l.forEach(function (a, k) { a.classList.toggle("is-on", k === i); }); if (!calm) l[i].querySelectorAll("svg *").forEach(function (e) { var n = Math.ceil(e.getTotalLength()); e.animate([{ strokeDasharray: n, strokeDashoffset: n }, { strokeDasharray: n, strokeDashoffset: 0 }], { duration: 1300, easing: "cubic-bezier(.3,0,.1,1)" }); }); }
    l.forEach(function (a, i) { ["pointerenter", "focusin"].forEach(function (n) { a.addEventListener(n, function (e) { if (e.pointerType !== "touch") go(i); }); }); });
    /* On a phone the row slides, and the one in front is the dark one. */
    g.addEventListener("scroll", function () { var x = g.scrollLeft + g.clientWidth / 2, best = 0; l.forEach(function (a, i) { if (Math.abs(a.offsetLeft + a.offsetWidth / 2 - x) < Math.abs(l[best].offsetLeft + l[best].offsetWidth / 2 - x)) best = i; }); if (g.scrollWidth > g.clientWidth + 4) go(best); }, { passive: true });
    go(g.scrollWidth > g.clientWidth + 4 ? 0 : 1);
  }), []);
  return (
    <div className="okk" data-okk="StoryCards" ref={root}>
      <section className="x-sy" id="sy">
        <div className="x-sy__h">
          <h2>Three shops{" "}<span>and what changed in a season</span></h2>
          <a className="pill" href="#stories" data-part="all-stories">All stories</a>
        </div>
        <div className="x-sy__g">
          <article>
            <p className="x-sy__m">
              <b>Bakery</b>
              <span>4 Nov 2026</span>
            </p>
            <div className="x-sy__v">
              <svg viewBox="0 0 520 300" aria-hidden="true">
                <path
                  d="M60 300V170C60 70 460 70 460 170V300M110 118l60 130M190 98l54 140M280 95l50 140M370 106l40 120"
                />
              </svg>
              <strong style={{ fontFamily: "Georgia, serif", fontStyle: "italic", letterSpacing: "-.03em" }}>Broodhuis</strong>
            </div>
            <h3>Broodhuis Oost</h3>
            <p>One van less, and the bread still warm at the last address.</p>
            <a className="pill" href="#broodhuis" data-part="broodhuis">Read it</a>
          </article>
          <article>
            <p className="x-sy__m">
              <b>Bicycles</b>
              <span>19 Oct 2026</span>
            </p>
            <div className="x-sy__v">
              <svg viewBox="0 0 520 300" aria-hidden="true">
                <circle cx="130" cy="190" r="86" />
                <circle cx="390" cy="190" r="86" />
                <path
                  d="M130 190 200 66h150l40 124M200 66l66 124H130M266 190l84-124M180 36h44M340 36h46l-16 30"
                />
              </svg>
              <strong style={{ fontWeight: "600", letterSpacing: "-.05em", fontSize: "32px" }}>
                VELO<span style={{ fontWeight: "300", display: "contents" }}>NOORD</span>
              </strong>
            </div>
            <h3>Velo Noord</h3>
            <p>Repaired bikes go back on the same bike that brings the next one in.</p>
            <a className="pill" href="#velo" data-part="velo-noord">Read it</a>
          </article>
          <article>
            <p className="x-sy__m">
              <b>Ceramics</b>
              <span>2 Sep 2026</span>
            </p>
            <div className="x-sy__v">
              <svg viewBox="0 0 520 300" aria-hidden="true">
                <path
                  d="M200 20h120M214 20c0 60-94 84-94 190 0 50 50 90 140 90s140-40 140-90c0-106-94-130-94-190M132 160h256M121 220h278"
                />
              </svg>
              <strong style={{ font: "400 24px/1 var(--font-mono)", letterSpacing: "-.06em" }}>studio klei</strong>
            </div>
            <h3>Studio Klei</h3>
            <p>Nothing broken since the driver knows where he can park.</p>
            <a className="pill" href="#klei" data-part="studio-klei">Read it</a>
          </article>
        </div>
      </section>
    </div>
  );
}
