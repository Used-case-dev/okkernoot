// @ts-nocheck
"use client";
/* ButtonStates from Okkernoot, https://okkernoot.dev/lib/#/c/ButtonStates. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ButtonStates.css";

export function ButtonStates() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, repeat }) => {
    var w = query("#bs"),
      SPIN = '<svg class="spin" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5" opacity=".25"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5"/></svg>',
      DONE = '<svg class="done" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M4.5 12.5l5 5 10-10.500"/></svg>';
    /* The new words measure how wide the button has to be, and it grows or shrinks to that. */
    function say(b, html) {
      var a = b.querySelector("span:not(.out)"), n = document.createElement("span"), from = b.offsetWidth;
      n.innerHTML = html; n.className = "in"; n.style.position = "absolute"; b.appendChild(n);
      var to = Math.max(52, n.offsetWidth + (html.replace(/<svg.*<\/svg>/, "") ? 52 : 32));
      b.style.width = from + "px"; b.offsetWidth; b.style.width = to + "px"; a.classList.add("out"); n.classList.remove("in"); b.setAttribute("aria-live", "polite");
      setTimeout(function () { a.remove(); n.style.position = ""; }, 320);
    }
    w.onclick = function (e) {
      var b = e.target.closest("button"); if (!b || b.busy) return; b.busy = 1;
      var first = b.first || (b.first = b.querySelector("span").innerHTML), k = b.dataset.k, back = function (ms) { setTimeout(function () { b.classList.remove("no"); say(b, first); setTimeout(function () { b.style.width = ""; b.busy = 0; b.style.setProperty("--p", 0); }, 520); }, ms); };
      if (k === "load") {
        var p = 0; say(b, "<b>0%</b>"); var t = repeat(function () { p = Math.min(1, p + .02 + Math.random() * .07); b.style.setProperty("--p", p); var n = b.querySelector("b"); if (n) n.textContent = Math.round(p * 100) + "%"; if (p === 1) { clearInterval(t); setTimeout(function () { say(b, DONE + "In your downloads"); back(1900); }, 260); } }, 90);
      } else if (k === "pay" && !b.tried) {
        b.tried = 1; say(b, SPIN); setTimeout(function () { b.classList.add("no"); say(b, "Card refused, try again"); back(2000); }, 1300);
      } else {
        say(b, SPIN); setTimeout(function () { say(b, DONE + (k === "pay" ? "Paid" : k === "sub" ? "You get an email" : "Sent")); back(1900); }, 1200);
      }
    };
  }), []);
  return (
    <div className="okk" data-okk="ButtonStates" ref={root}>
      <div className="x-bs" id="bs">
        <button data-part="send-invoice" type="button" data-k="send">
          <span>
            <svg
              className="ok-send"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              overflow="visible"
              aria-hidden="true"
            >
              <path
                d="M20.5 3.5 10 14M20.5 3.5 14 20.5l-4-6.5-6.5-4z"
                className="o"
                style={{ "--m": "2px -2px" }}
              />
            </svg>Send invoice
          </span>
        </button>{" "}
        <button data-part="download" type="button" data-k="load" className="bar">
          <span>
            <svg
              className="ok-download"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              overflow="visible"
              aria-hidden="true"
            >
              <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" className="o" style={{ "--m": "0 2.4px" }} />
              <path d="M4.5 16v2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2" />
            </svg>Download, 48 MB
          </span>
        </button>{" "}
        <button data-part="pay" type="button" data-k="pay"><span>Pay $24.00</span></button>{" "}
        <button data-part="tell-me-when" type="button" data-k="sub" className="bar" style={{ "--p": "0" }}>
          <span>
            <svg
              className="ok-bell"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              overflow="visible"
              aria-hidden="true"
            >
              <path
                d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"
                className="w"
                style={{ transformOrigin: "12px 4px" }}
              />
              <path
                d="M10.2 21.5h3.6"
                className="w"
                style={{ transformOrigin: "12px 4px", animationDelay: "0.06s" }}
              />
              <path d="M12 5V3" className="w" style={{ transformOrigin: "12px 4px" }} />
            </svg>Tell me when it is back
          </span>
        </button>
      </div>
    </div>
  );
}
