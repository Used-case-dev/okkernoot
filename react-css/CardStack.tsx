// @ts-nocheck
"use client";
/* CardStack from Okkernoot, https://okkernoot.dev/lib/#/c/CardStack. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./CardStack.css";

export function CardStack() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    var s = query("#cs"),
      cards = [].slice.call(s.children);
    function lay() {
      cards.forEach(function (c, i) {
        c.style.zIndex = cards.length - i;
        c.style.transform = "translateY(" + i * 12 + "px) scale(" + (1 - i * 0.05) + ")";
        c.style.opacity = i > 3 ? 0 : 1;
      });
    }
    function next(dir) {
      var top = cards[0];
      top.style.transform = "translateX(" + dir * 120 + "%) rotate(" + dir * 12 + "deg)";
      top.style.opacity = 0;
      setTimeout(function () {
        cards.push(cards.shift());
        lay();
      }, 260);
    }
    function prev() {
      cards.unshift(cards.pop());
      var c = cards[0];
      c.style.transition = "none";
      c.style.transform = "translateX(-120%) rotate(-12deg)";
      c.style.opacity = 0;
      c.offsetWidth;
      c.style.transition = "";
      lay();
    }
    var x0 = 0,
      dx = 0,
      drag = null;
    s.addEventListener("pointerdown", function (e) {
      drag = cards[0];
      x0 = e.clientX;
      dx = 0;
      drag.setPointerCapture(e.pointerId);
      drag.classList.add("is-drag");
    });
    s.addEventListener("pointermove", function (e) {
      if (!drag) return;
      dx = e.clientX - x0;
      drag.style.transform = "translateX(" + dx + "px) rotate(" + dx / 20 + "deg)";
    });
    s.addEventListener("pointerup", function () {
      if (!drag) return;
      drag.classList.remove("is-drag");
      var d = drag;
      drag = null;
      if (Math.abs(dx) > 80) next(dx > 0 ? 1 : -1);
      else lay();
    });
    queryAll("[data-m]").forEach(function (b) {
      b.onclick = function () {
        if (+b.dataset.m > 0) next(1);
        else prev();
      };
    });
    lay();
  }), []);
  return (
    <div className="okk" data-okk="CardStack" ref={root}>
      <div
        style={{ padding: "28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}
      >
        <div className="cf-cstack" id="cs">
          <figure className="cf-cstack__c" data-part="card" data-drag="" style={{ margin: "0" }}>
            <img src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg" alt="" />
            <figcaption>Morning class in the sun<span>Every Tuesday 07:30</span></figcaption>
          </figure>
          <figure className="cf-cstack__c" data-part="card" data-drag="" style={{ margin: "0" }}>
            <img src="https://okkernoot.dev/lib/media/photos/sky-woman.jpg" alt="" />
            <figcaption>Breathwork on the roof<span>Friday 18:00</span></figcaption>
          </figure>
          <figure className="cf-cstack__c" data-part="card" data-drag="" style={{ margin: "0" }}>
            <img src="https://okkernoot.dev/lib/media/photos/home-living.jpg" alt="" />
            <figcaption>Yin by candlelight<span>Sunday 19:30</span></figcaption>
          </figure>
          <figure className="cf-cstack__c" data-part="card" data-drag="" style={{ margin: "0" }}>
            <img src="https://okkernoot.dev/lib/media/photos/cafe-latte.jpg" alt="" />
            <figcaption>Tea after class<span>Every day</span></figcaption>
          </figure>
        </div>
        <div style={{ display: "flex", gap: "6px" }}>
          <button
            data-part="previous"
            className="cf-ib"
            type="button"
            data-tip="Previous"
            aria-label="Previous"
            data-m="-1"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m14 6-6 6 6 6" />
            </svg>
          </button>
          <button
            data-part="next"
            className="cf-ib"
            type="button"
            data-tip="Next"
            aria-label="Next"
            data-m="1"
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m10 6 6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
