// @ts-nocheck
"use client";
/* MagicLink from Okkernoot, https://okkernoot.dev/lib/#/c/MagicLink. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./MagicLink.css";

export function MagicLink() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, repeat }) => {
    var w = query("#x-ml"), r = w.querySelector(".x-ml__r"), m = w.querySelector(".x-ml__m"), T = 30, t, n;
    function wait() { n = T; r.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><circle cx="10" cy="10" r="8" pathLength="1"/></svg><span></span>'; step(); t = repeat(step, 1000); }
    function step() { r.lastChild.textContent = "Send again in 0:" + String(n).padStart(2, "0"); r.firstChild.style.setProperty("--o", 1 - n / T); if (n-- <= 0) { clearInterval(t); r.innerHTML = '<button data-part=send-it-again type="button">Send it again</button>'; r.firstChild.onclick = function () { T = 60; m.style.animation = "none"; void m.offsetWidth; m.style.animation = ""; wait(); }; } }
    wait();
  }), []);
  return (
    <div className="okk" data-okk="MagicLink" ref={root}>
      <section className="x-ml" id="x-ml">
        <h1>Look in your mail</h1>
        <p>We sent a link to{" "}<b>nora@studionorth.com</b></p>
        <div className="x-ml__m">
          <i>
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12a8 8 0 0 1 16 0" />
              <path d="M4 12h16" />
              <path d="M8 16h8" />
            </svg>
          </i>
          <span><b>Halfway</b>Your link to come in</span>
          <small>now</small>
        </div>
        <div className="x-ml__o">
          <a data-part="open-gmail" href="https://mail.google.com" target="_blank" rel="noopener">
            <img src="https://okkernoot.dev/lib/media/brands-color/gmail.svg" alt="" />Open Gmail
          </a>
          <a data-part="other-mail" href="#">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5.500" width="18" height="13.500" rx="3.500" />
              <path d="m4 8 8 5.500L20 8" />
            </svg>Other mail
          </a>
        </div>
        <div className="x-ml__r" aria-live="polite" />
      </section>
    </div>
  );
}
