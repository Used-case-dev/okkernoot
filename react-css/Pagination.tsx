// @ts-nocheck
"use client";
/* Pagination from Okkernoot, https://okkernoot.dev/lib/#/c/Pagination. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Pagination.css";

export function Pagination() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var N = 312,
      P = 25,
      last = Math.ceil(N / P);
    var a = query("#pg1"),
      ai = a.querySelector(".cf-pager__info"),
      p1 = 1;
    function d1() {
      var s = (p1 - 1) * P + 1,
        e = Math.min(N, p1 * P);
      ai.innerHTML = "<b>" + s + "</b> to <b>" + e + "</b> of " + N;
      a.querySelectorAll(".cf-ib")[0].disabled = p1 === 1;
      a.querySelectorAll(".cf-ib")[1].disabled = p1 === last;
    }
    a.addEventListener("click", function (e) {
      var b = e.target.closest("[data-m]");
      if (b) {
        p1 = Math.max(1, Math.min(last, p1 + +b.dataset.m));
        d1();
      }
    });
    d1();
    var b = query("#pg2"),
      ps = b.querySelector(".cf-pages"),
      p2 = 6;
    function d2() {
      var s = [1];
      if (p2 > 3) s.push("…");
      for (var i = Math.max(2, p2 - 1); i <= Math.min(last - 1, p2 + 1); i++) s.push(i);
      if (p2 < last - 2) s.push("…");
      s.push(last);
      ps.innerHTML = s
        .map(function (x) {
          return x === "…"
            ? "<span>…</span>"
            : '<button type="button"' +
                (x === p2 ? ' aria-current="page"' : "") +
                ' data-p="' +
                x +
                '">' +
                x +
                "</button>";
        })
        .join("");
    }
    b.addEventListener("click", function (e) {
      var x = e.target.closest("[data-p],[data-m]");
      if (!x) return;
      p2 = x.dataset.p ? +x.dataset.p : Math.max(1, Math.min(last, p2 + +x.dataset.m));
      d2();
    });
    d2();
    var c = query("#pg3"),
      cs = c.querySelector("span"),
      bar = c.querySelector("i"),
      bt = c.querySelector("button"),
      n = 25;
    function d3() {
      cs.textContent = n + " of " + N + " loaded";
      bar.style.transform = "scaleX(" + n / N + ")";
      bar.style.transition = "transform .5s var(--ease-out)";
      bt.hidden = n >= N;
    }
    bt.onclick = function () {
      bt.disabled = true;
      bt.textContent = "Loading";
      setTimeout(function () {
        n = Math.min(N, n + 25);
        bt.disabled = false;
        bt.textContent = "Load more";
        d3();
      }, 500);
    };
    d3();
  }), []);
  return (
    <div className="okk" ref={root}>
      <div
        style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "30px", width: "100%", maxWidth: "640px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-pager" id="pg1">
          <span className="cf-pager__info" />
          <button className="cf-ib" type="button" data-tip="Previous" aria-label="Previous" data-m="-1">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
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
          <button className="cf-ib" type="button" data-tip="Next" aria-label="Next" data-m="1">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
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
        <nav className="cf-pager" aria-label="Pages" id="pg2">
          <button className="cf-ib" type="button" aria-label="Previous page" data-m="-1">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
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
          <div className="cf-pages" />
          <button className="cf-ib" type="button" aria-label="Next page" data-m="1">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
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
        </nav>
        <div className="cf-loadmore" id="pg3">
          <span />
          <div className="cf-progress"><i style={{ animation: "none" }} /></div>
          <button className="cf-btn cf-btn--soft" type="button">Load more</button>
        </div>
      </div>
    </div>
  );
}
