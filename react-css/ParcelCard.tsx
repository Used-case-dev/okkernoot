// @ts-nocheck
"use client";
/* ParcelCard from Okkernoot, https://okkernoot.dev/lib/#/c/ParcelCard. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ParcelCard.css";

export function ParcelCard() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    const s = query(".x-pc"),
      p = s.querySelector(".x-pc__p"),
      q = s.querySelector(".x-pc__q");
    p.onclick = () => {
      const o = s.classList.toggle("op");
      p.setAttribute("aria-expanded", o);
      p.querySelector("span").textContent = o ? "Back to the parcel" : "Show the full route";
    };
    q.onclick = () => q.setAttribute("aria-pressed", q.getAttribute("aria-pressed") !== "true");
    const N = 25,
      G = [...Array(N)].map(() => Array(N).fill(0));
    let z = 4471;
    const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) G[y][x] = rnd() > 0.52 ? 1 : 0;
    const oog = (X, Y) => {
      for (let y = -1; y < 8; y++)
        for (let x = -1; x < 8; x++) {
          const a = X + x,
            b = Y + y;
          if (a < 0 || b < 0 || a >= N || b >= N) continue;
          G[b][a] =
            x >= 0 &&
            x < 7 &&
            y >= 0 &&
            y < 7 &&
            (x === 0 || x === 6 || y === 0 || y === 6 || (x > 1 && x < 5 && y > 1 && y < 5))
              ? 1
              : 0;
        }
    };
    oog(0, 0);
    oog(N - 7, 0);
    oog(0, N - 7);
    for (let y = 0; y < 5; y++)
      for (let x = 0; x < 5; x++)
        G[16 + y][16 + x] = x === 0 || x === 4 || y === 0 || y === 4 || (x === 2 && y === 2) ? 1 : 0;
    q.innerHTML = `<svg viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges"><path fill="#17171a" d="${G.flatMap((r, y) => r.map((v, x) => (v ? `M${x} ${y}h1v1h-1Z` : ""))).join("")}"/></svg>`;
  }), []);
  return (
    <div className="okk" data-okk="ParcelCard" ref={root}>
      <section className="cf-k cf-kd x-pc">
        <div className="x-pc__k">
          <div className="x-pc__f" />
          <img className="x-pc__d" src="https://okkernoot.dev/lib/media/cutouts/box.webp" alt="Parcel" />
          <button data-part="show-full-route" className="x-pc__p" aria-expanded="false">
            <i><svg className="cf-i" viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg></i>
            <span>Show the full route</span>
          </button>
          <ul className="x-pc__v">
            <li>Packed in Ghent<span>Thu 16:20</span></li>
            <li>Sorted in Antwerp<span>Fri 2:45</span></li>
            <li>Arrived in Zwolle<span>Fri 7:10</span></li>
            <li>On Famke’s bike<span>now</span></li>
          </ul>
          <div className="x-pc__t">
            <span><i />Zwolle</span>
            <h2>Arriving today</h2>
            <p>Parcel 4471 0963 2208</p>
            <p>Between three and five</p>
            <button
              data-part="show-code-larger"
              className="x-pc__q"
              aria-pressed="false"
              aria-label="Show the code larger"
              title="Enlarge"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
