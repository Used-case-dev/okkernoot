// @ts-nocheck
"use client";
/* WalletStack from Okkernoot, https://okkernoot.dev/lib/#/c/WalletStack. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./WalletStack.css";

export function WalletStack() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#ws"),
      b = [].slice.call(w.querySelectorAll(".cf-wst__c button")),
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
      w.querySelector(".cf-wst__b span").textContent = d[0];
      cancelAnimationFrame(raf);
      (function go(n) {
        var p = Math.min(1, (n - t) / 600);
        p = 1 - Math.pow(1 - p, 4);
        now = a + (d[1] - a) * p;
        w.querySelector(".cf-wst__b strong").textContent = f(now);
        if (p < 1) raf = requestAnimationFrame(go);
      })(t);
      w.querySelector(".cf-wst__l").innerHTML = d[2]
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
      <div className="cf-mid" style={{ minHeight: "720px" }}>
        <div className="cf-wst" id="ws">
          <div className="cf-wst__c">
            <button data-part="account" type="button" className="d">
              <img src="https://okkernoot.dev/lib/media/art/dune.jpg" alt="" />
              <span>
                Savings<svg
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
            <button data-part="account" type="button">
              <img src="https://okkernoot.dev/lib/media/art/field.jpg" alt="" />
              <span>
                Travel<svg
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
            <button data-part="account" type="button">
              <img src="https://okkernoot.dev/lib/media/art/ridge.jpg" alt="" />
              <span>
                Everyday<svg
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
          <div className="cf-wst__b">
            <span />
            <strong />
          </div>
          <div className="cf-wst__l" />
        </div>
      </div>
    </div>
  );
}
