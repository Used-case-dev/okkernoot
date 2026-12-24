// @ts-nocheck
"use client";
/* ButtonStates from Okkernoot, https://okkernoot.dev/lib/#/c/ButtonStates. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ButtonStates.css";

export function ButtonStates() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, repeat, showAs }) => {
    var w = query("#bs"),
      SPIN = '<svg class="spin [.x-bs_&]:animate-[xbs_.8s_linear_infinite]" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5" opacity=".25"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5"/></svg>',
      DONE = '<svg class="done [.x-bs_&_path]:[stroke-dasharray:1] [.x-bs_&&_path]:animate-[xdr_.4s_.05s_var(--ease-out)_both]" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M4.5 12.5l5 5 10-10.500"/></svg>';
    /* The new words measure how wide the button has to be, and it grows or shrinks to that. */
    function say(b, html) {
      var a = b.querySelector("span:not(.out)"), n = document.createElement("span"), from = b.offsetWidth;
      n.innerHTML = html; showAs(n, "in", "in"); n.style.position = "absolute"; b.appendChild(n);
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
      <div
        className="x-bs flex flex-wrap justify-center gap-4.5 py-9 px-5 [&_button]:py-0 [&_button]:px-6.5 [&_button]:overflow-hidden [&_button]:rounded-[26px] [&_button]:border-0 [&_button]:text-[16px]/[20px] [&_button]:relative [&_button]:inline-flex [&_button]:items-center [&_button]:justify-center [&_button]:h-13 [&_button]:min-w-13 [&_button]:bg-(--action) [&_button]:font-medium [&_button]:tracking-[-.012em] [&_button]:text-(--on-action) [&_button]:whitespace-nowrap [&_button]:cursor-pointer [&_button]:[transition:width_.5s_cubic-bezier(.3,1.2,.4,1),background-color_.3s,transform_.16s] [&_button]:[font-feature-settings:normal] [&_span]:gap-[9px] [&_span]:relative [&_span]:z-1 [&_span]:inline-flex [&_span]:items-center [&_span]:[transition:opacity_.2s,translate_.35s_var(--ease-out),filter_.2s] [&_svg]:flex-none [&&_.no]:[background:var(--danger-fill,var(--danger))] [&&_.no]:text-white [&&_.no]:animate-[xno_.42s_var(--ease-out)] [&_button:active]:transform-[scale(.965)] [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:3px] [&_span.out]:opacity-0 [&_span.out]:[translate:0_-10px] [&_span.out]:blur-[3px] [&_span.in]:opacity-0 [&&_span.in]:[translate:0_10px] [&_span.in]:blur-[3px] [&_span.in]:transition-none motion-reduce:[&_svg_*]:animate-none!"
        id="bs"
      >
        <button data-part="send-invoice" type="button" data-k="send">
          <span>
            <svg
              className="ok-send [&_*]:origin-[12px_12px]"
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
                className="o [button:hover_&&]:animate-[ok-o_0.6s_cubic-bezier(.4,0,.2,1)_both]"
                style={{ "--m": "2px -2px" }}
              />
            </svg>Send invoice
          </span>
        </button>{" "}
        <button
          data-part="download"
          type="button"
          data-k="load"
          className="[&&]:bg-(--surface-chip) [&&]:text-(--ink-strong) before:inset-0 before:absolute before:bg-(--ink-strong) before:opacity-13 before:origin-[0_50%] before:[scale:var(--p,0)_1] [&_b]:font-medium [&_b]:tabular-nums"
        >
          <span>
            <svg
              className="ok-download [&_*]:origin-[12px_12px]"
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
                d="M12 4v11M7.5 10.5 12 15l4.5-4.5"
                className="o [button:hover_&&]:animate-[ok-o_0.6s_cubic-bezier(.4,0,.2,1)_both]"
                style={{ "--m": "0 2.4px" }}
              />
              <path d="M4.5 16v2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2" />
            </svg>Download, 48 MB
          </span>
        </button>{" "}
        <button data-part="pay" type="button" data-k="pay"><span>Pay $24.00</span></button>{" "}
        <button
          data-part="tell-me-when"
          type="button"
          data-k="sub"
          className="[&&]:bg-(--surface-chip) [&&]:text-(--ink-strong) before:inset-0 before:absolute before:bg-(--ink-strong) before:opacity-13 before:origin-[0_50%] before:[scale:var(--p,0)_1] [&_b]:font-medium [&_b]:tabular-nums"
          style={{ "--p": "0" }}
        >
          <span>
            <svg
              className="ok-bell [&_*]:origin-[12px_12px]"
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
                className="w [button:hover_&&]:animate-[ok-w_0.7s_cubic-bezier(.4,0,.2,1)_both]"
                style={{ transformOrigin: "12px 4px" }}
              />
              <path
                d="M10.2 21.5h3.6"
                className="w [button:hover_&&]:animate-[ok-w_0.7s_cubic-bezier(.4,0,.2,1)_both]"
                style={{ transformOrigin: "12px 4px", animationDelay: "0.06s" }}
              />
              <path
                d="M12 5V3"
                className="w [button:hover_&&]:animate-[ok-w_0.7s_cubic-bezier(.4,0,.2,1)_both]"
                style={{ transformOrigin: "12px 4px" }}
              />
            </svg>Tell me when it is back
          </span>
        </button>
      </div>
    </div>
  );
}
