// @ts-nocheck
"use client";
/* WalletStack from Okkernoot, https://okkernoot.dev/lib/#/c/WalletStack. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function WalletStack() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#ws"),
      b = [].slice.call(w.querySelectorAll(".cf-wst-c button")),
      O = [0, 1, 2],
      D = [
        [
          "Savings",
          12640,
          [
            ["Interest", "December", 21.4],
            ["From Everyday", "December 1", 250],
          ],
        ],
        [
          "Travel",
          1304.5,
          [
            ["Night train", "Yesterday", -86],
            ["Hotel Lido", "December 17", -214],
          ],
        ],
        [
          "Everyday",
          4850.28,
          [
            ["Bakery Smith", "Today", -7.2],
            ["Rent", "December 20", -1150],
          ],
        ],
      ],
      now = 0,
      raf = 0,
      f = function (n) {
        return (
          (n < 0 ? "-" : "") +
          "$" +
          Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        );
      };
    function lay() {
      O.forEach(function (c, i) {
        b[c].style.setProperty("--y", i * 62 + (i === 2 ? 24 : 0));
        b[c].style.setProperty("--k", 1 - (2 - i) * 0.035);
        b[c].style.zIndex = i;
        b[c].setAttribute("aria-pressed", i === 2);
      });
      var d = D[O[2]],
        a = now,
        t = performance.now();
      w.querySelector(".cf-wst-b span").textContent = d[0];
      cancelAnimationFrame(raf);
      (function go(n) {
        var p = Math.min(1, (n - t) / 600);
        p = 1 - Math.pow(1 - p, 4);
        now = a + (d[1] - a) * p;
        w.querySelector(".cf-wst-b strong").textContent = f(now);
        if (p < 1) raf = requestAnimationFrame(go);
      })(t);
      w.querySelector(".cf-wst-l").innerHTML = d[2]
        .map(function (x, i) {
          return (
            '<div style="--i:' +
            i +
            '"><div>' +
            x[0] +
            "<br><small>" +
            x[1] +
            "</small></div><span>" +
            (x[2] > 0 ? "+" : "") +
            f(x[2]) +
            "</span></div>"
          );
        })
        .join("");
    }
    b.forEach(function (x, i) {
      x.onclick = function () {
        if (O[2] === i) return ContentFirst.toast("Opens " + D[i][0]);
        O.splice(O.indexOf(i), 1);
        O.push(i);
        lay();
      };
    });
    w.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        e.key === "ArrowUp" ? O.unshift(O.pop()) : O.push(O.shift());
        lay();
        b[O[2]].focus();
      }
    });
    lay();
  }), []);
  return (
    <div className="okk" data-okk="WalletStack" ref={root}>
      <div
        className="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
        style={{ minHeight: "720px" }}
      >
        <div
          className="w-[min(360px,100%)] text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
          id="ws"
        >
          <div
            className="cf-wst-c relative h-93 [&_span]:flex [&_span]:justify-between [&_span]:items-center [&_small]:text-[14px]/[20px] [&_small]:font-normal [&_small]:font-(family-name:--font-mono) [&_small]:tracking-[.06em] [&_small]:[font-feature-settings:normal]"
          >
            <button
              data-part="account"
              type="button"
              className="d absolute inset-x-0 top-0 bottom-auto flex flex-col justify-between h-56 p-5 overflow-hidden rounded-[24px] border-0 text-[16px]/[20px] text-left font-medium font-(family-name:--font-sans) text-[#0a0a0b] cursor-pointer shadow-[0_-12px_30px_-18px_rgba(0,0,0,.5),inset_0_0_0_1px_rgba(255,255,255,.1)] [transition:transform_.75s_var(--spring),opacity_.2s] transform-[translateY(calc(var(--y)_*_1px))_scale(var(--k,1))] isolate active:opacity-72 [&:not([aria-pressed=true]):hover]:transform-[translateY(calc(var(--y)_*_1px_-_12px))_scale(var(--k,1))]"
            >
              <img
                className="absolute inset-0 -z-1 size-full object-cover scale-145"
                src="https://okkernoot.dev/lib/media/art/dune.jpg"
                alt=""
              />
              <span>
                Savings<svg
                  className="flex-none"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 9.500a12 12 0 0 1 16 0M7 13a7.5 7.5 0 0 1 10 0M10 16.300a3 3 0 0 1 4 0" />
                  <path d="M12 19h.01" />
                </svg>
              </span>
              <span>
                <small>9812</small>
                <small>04/30</small>
              </span>
            </button>
            <button
              className="absolute inset-x-0 top-0 bottom-auto flex flex-col justify-between h-56 p-5 overflow-hidden rounded-[24px] border-0 text-[16px]/[20px] text-white text-left font-medium font-(family-name:--font-sans) cursor-pointer shadow-[0_-12px_30px_-18px_rgba(0,0,0,.5),inset_0_0_0_1px_rgba(255,255,255,.1)] [transition:transform_.75s_var(--spring),opacity_.2s] transform-[translateY(calc(var(--y)_*_1px))_scale(var(--k,1))] isolate active:opacity-72 [&:not([aria-pressed=true]):hover]:transform-[translateY(calc(var(--y)_*_1px_-_12px))_scale(var(--k,1))]"
              data-part="account"
              type="button"
            >
              <img
                className="absolute inset-0 -z-1 size-full object-cover scale-145 [button:not(.d):last-child_&]:[filter:invert(1)_brightness(.9)]"
                src="https://okkernoot.dev/lib/media/art/field.jpg"
                alt=""
              />
              <span>
                Travel<svg
                  className="flex-none"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 9.500a12 12 0 0 1 16 0M7 13a7.5 7.5 0 0 1 10 0M10 16.300a3 3 0 0 1 4 0" />
                  <path d="M12 19h.01" />
                </svg>
              </span>
              <span>
                <small>1880</small>
                <small>11/28</small>
              </span>
            </button>
            <button
              className="absolute inset-x-0 top-0 bottom-auto flex flex-col justify-between h-56 p-5 overflow-hidden rounded-[24px] border-0 text-[16px]/[20px] text-white text-left font-medium font-(family-name:--font-sans) cursor-pointer shadow-[0_-12px_30px_-18px_rgba(0,0,0,.5),inset_0_0_0_1px_rgba(255,255,255,.1)] [transition:transform_.75s_var(--spring),opacity_.2s] transform-[translateY(calc(var(--y)_*_1px))_scale(var(--k,1))] isolate active:opacity-72 [&:not([aria-pressed=true]):hover]:transform-[translateY(calc(var(--y)_*_1px_-_12px))_scale(var(--k,1))]"
              data-part="account"
              type="button"
            >
              <img
                className="absolute inset-0 -z-1 size-full object-cover scale-145 [button:not(.d):last-child_&]:[filter:invert(1)_brightness(.9)]"
                src="https://okkernoot.dev/lib/media/art/ridge.jpg"
                alt=""
              />
              <span>
                Everyday<svg
                  className="flex-none"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 9.500a12 12 0 0 1 16 0M7 13a7.5 7.5 0 0 1 10 0M10 16.300a3 3 0 0 1 4 0" />
                  <path d="M12 19h.01" />
                </svg>
              </span>
              <span>
                <small>4417</small>
                <small>08/29</small>
              </span>
            </button>
          </div>
          <div className="cf-wst-b flex items-baseline justify-between px-1 pt-5 pb-2">
            <span />
            <strong
              className="text-[40px]/[44px] font-normal font-(family-name:--font-sans) tracking-[-.04em] text-(--ink-strong) tabular-nums"
            />
          </div>
          <div
            className="cf-wst-l grid [&>div]:py-2 [&>div]:px-1 [&>div]:gap-3 [&>div]:border-t [&>div]:[border-top-style:solid] [&>div]:border-t-(--line) [&>div]:flex [&>div]:items-center [&>div]:text-(--ink-strong) [&>div]:animate-[cfUp2_.5s_var(--ease-out)_backwards] [&>div]:[animation-delay:calc(var(--i)_*_45ms)] [&_small]:[font:inherit] [&_small]:text-(--ink-muted) [&>div_span]:ml-auto [&>div_span]:tabular-nums"
          />
        </div>
      </div>
    </div>
  );
}
