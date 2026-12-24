// @ts-nocheck
"use client";
/* Lightbox from Okkernoot, https://okkernoot.dev/lib/#/c/Lightbox. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Lightbox.css";

export function Lightbox() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var W = [
        ["art/ridge", "Ridge no. 4", "Ink on paper, 2026"],
        ["art/halftone", "Sunday", "Screen print, 2025"],
        ["art/field", "Red hour", "Pigment, 2026"],
        ["art/cutout", "Five leaves", "Cut paper, 2024"],
        ["art/moire", "Two centers", "Screen print, 2025"],
        ["art/dune", "Before night", "Risograph, 2026"],
      ],
      w = query("#lb"),
      s = w.querySelector(".cf-lbx__s"),
      t = w.querySelector(".cf-lbx__t"),
      B = w.querySelectorAll(".cf-rbn"),
      n = W.length,
      cur = 1;
    W.forEach(function (x, i) {
      var f = document.createElement("figure"); f.dataset.part = "photo";
      f.innerHTML = '<img src="https://okkernoot.dev/lib/media/' + x[0] + '.jpg" alt="' + x[1] + '" draggable="false">';
      f.onclick = function () {
        if (f.dataset.p !== "0") go(i);
      };
      s.appendChild(f);
      var b = document.createElement("button"); b.dataset.part = "photo";
      b.type = "button";
      b.setAttribute("aria-label", x[1]);
      b.innerHTML = '<img src="https://okkernoot.dev/lib/media/' + x[0] + '.jpg" alt="">';
      b.onclick = function () {
        go(i);
      };
      t.appendChild(b);
    });
    function go(i) {
      cur = (i + n) % n;
      [].forEach.call(s.children, function (f, k) {
        var d = ((k - cur + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
        f.dataset.p = Math.abs(d) > 1 ? "x" : d;
      });
      [].forEach.call(t.children, function (b, k) {
        k === cur ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
      });
      w.querySelector("b").textContent = W[cur][1];
      w.querySelector(".cf-lbx__b span").textContent = W[cur][2] + ", " + (cur + 1) + " of " + n;
    }
    B[0].onclick = function () {
      go(cur - 1);
    };
    B[1].onclick = function () {
      go(cur + 1);
    };
    w.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(cur - 1);
      if (e.key === "ArrowRight") go(cur + 1);
    });
    var x = null;
    s.addEventListener("pointerdown", function (e) {
      x = e.clientX;
    });
    s.addEventListener("pointerup", function (e) {
      if (x === null) return;
      var d = e.clientX - x;
      x = null;
      if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1));
    });
    go(1);
  }), []);
  return (
    <div className="okk" data-okk="Lightbox" ref={root}>
      <div className="cf-lbx" id="lb" tabIndex={0} aria-roledescription="gallery" aria-label="Works on paper">
        <div className="cf-lbx__s" />
        <div className="cf-lbx__b">
          <div aria-live="polite">
            <b />
            <span />
          </div>
          <button data-part="previous" className="cf-rbn" type="button" aria-label="Previous">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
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
          <button data-part="next" className="cf-rbn" type="button" aria-label="Next">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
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
        <div className="cf-lbx__t" />
      </div>
    </div>
  );
}
