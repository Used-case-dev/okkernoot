// @ts-nocheck
"use client";
/* GradientOrbs from Okkernoot, https://okkernoot.dev/lib/#/c/GradientOrbs. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./GradientOrbs.css";

export function GradientOrbs() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    const s = query(".x-orb__g");
    [
      ["Fjord", "linear-gradient(140deg,#5b8fc4,#8fc4e8 26%,#dbeaf4 42%,#4f9ad0 56%,#a8d8ea 74%,#e9d0dc)"],
      ["Night", "linear-gradient(150deg,#0b1430,#12314a 34%,#4fa8b8 52%,#1b3a72 72%,#0f1a40)"],
      ["Glow", "linear-gradient(130deg,#ff7a2a,#f5402c 34%,#a5122c 56%,#ff5a3a 74%,#ffb04a)"],
      ["Moss", "linear-gradient(145deg,#dff5c2,#97dd9c 30%,#3fae80 54%,#1f7f6e 74%,#a9e3a0)"],
      ["Mist", "linear-gradient(140deg,#8a97a3,#d3dbe1 34%,#f7f8f9 48%,#a7b3bd 66%,#4a5762)"],
      ["Evening", "linear-gradient(150deg,#1a2433,#7d2a2c 28%,#ec5a3c 52%,#f9a45c 74%,#ffe3b8)"],
    ].forEach(([n, g], i) => {
      const b = document.createElement("button");
      b.style.setProperty("--g", g);
      b.innerHTML = `<span>${n}</span><i><u></u></i><small>0${i + 1}</small>`;
      const t = b.querySelector("span");
      b.onclick = () => {
        navigator.clipboard?.writeText(`background: ${g};`).catch(() => {});
        t.textContent = "Copied";
        setTimeout(() => (t.textContent = n), 1200);
      };
      s.append(b);
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <section className="cf-k cf-kd x-orb"><div className="x-orb__g" /></section>
    </div>
  );
}
