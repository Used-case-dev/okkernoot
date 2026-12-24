// @ts-nocheck
"use client";
/* HeroFan from Okkernoot, https://okkernoot.dev/lib/#/c/HeroFan. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./HeroFan.css";

export function HeroFan() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    const w = query(".x-waai__w");
    [
      "covers/circles",
      "art/paint",
      "covers/red-chair",
      "art/anemone",
      "covers/dunes",
      "art/lemons",
      "covers/cactus",
    ].forEach((s, i) => {
      const f = document.createElement("figure");
      f.style.cssText = `--n:${i - 3};--k:${Math.abs(i - 3)}`;
      f.innerHTML = `<img src="https://okkernoot.dev/lib/media/${s}.jpg" alt="Artwork ${i + 1}">`;
      w.append(f);
    });
  }), []);
  return (
    <div className="okk" data-okk="HeroFan" ref={root}>
      <header className="cf-k x-waai">
        <nav>
          <b>Atelier Roos</b>
          <a data-part="art" href="#art">Art</a>
          <a data-part="makers" href="#makers">Makers</a>
          <a data-part="sell" href="#sell">Sell</a>
          <a data-part="log" href="#log-in">Log in</a>
        </nav>
        <h1>A place for<br />your best work</h1>
        <div className="x-waai__w">
          <span className="x-waai__t" style={{ background: "#3567e8", marginLeft: "-250px" }}>Noor</span>
          <span
            className="x-waai__t"
            style={{ background: "#2f7d55", marginLeft: "210px", borderRadius: "99px 99px 4px 99px" }}
          >
            Teun
          </span>
        </div>
        <p>Makers hang their work, buyers take it home. You keep 90 percent.</p>
        <div><a data-part="hang-your-work" className="cf-kbtn cf-kbtn--ink" href="#hang-your-work">Hang your work</a></div>
      </header>
    </div>
  );
}
