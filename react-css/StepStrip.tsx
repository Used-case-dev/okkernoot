// @ts-nocheck
"use client";
/* StepStrip from Okkernoot, https://okkernoot.dev/lib/#/c/StepStrip. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./StepStrip.css";

export function StepStrip() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    const s = query(".x-strip"),
      o = s.querySelector("ol"),
      k = s.querySelector(".x-strip__k"),
      [a, b] = s.querySelectorAll(".x-strip__p button");
    o.innerHTML = [
      ["Tap the jars that are running low. We remember your size.", "jar-reach"],
      ["We fill them from big drums in Zwolle. No plastic.", "jars-fill"],
      ["The box fits through the letterbox, no need to be home.", "mailbox"],
      ["Empties go back in the same box. The sticker is included.", "box-closed"],
      ["We wash and refill them. Thirty times on average.", "jars-ready"],
    ]
      .map(
        ([t, i], n) => `<li><b>Step ${n + 1} of 5</b><p>${t}</p><img src="https://okkernoot.dev/lib/media/art/line/${i}.webp" alt=""></li>`,
      )
      .join("");
    let n = 0;
    const max = () => 5 - Math.round(k.clientWidth / o.children[0].clientWidth),
      place = (d) => {
        n = Math.max(0, Math.min(max(), n + d));
        s.style.setProperty("--n", n);
        a.disabled = !n;
        b.disabled = n >= max();
      };
    a.onclick = () => place(-1);
    b.onclick = () => place(1);
    s.querySelector(".x-strip__n button").onclick = (e) => e.currentTarget.closest(".x-strip__n").classList.add("gone");
    let m = 0;
    s.querySelector("[data-m]").onclick = () => (s.querySelector("nav i").textContent = ++m);
    s.querySelectorAll("[data-w]").forEach((w, i) => (w.onclick = () => place(i ? 5 : -5)));
  }), []);
  return (
    <div className="okk" data-okk="StepStrip" ref={root}>
      <section className="cf-k cf-kd x-strip">
        <div className="x-strip__v">
          <nav>
            <button data-part="shop" data-w="">Shop</button>
            <button data-part="story" data-w="">Story</button>
            <b>jarful</b>
            <button data-part="basket" data-m="">Basket<i>0</i></button>
          </nav>
          <div className="x-strip__l">
            <h2>How it works</h2>
            <div className="x-strip__n">
              Jar broken? Put it in the glass bin and ask for a new one. It costs nothing.{" "}<div>
                <svg className="cf-i" viewBox="0 0 24 24"><path d="M8 4h8v3H8ZM7 7h10v12.5H7ZM11 11l2.5 2-3 2 2 2" /></svg>
                <button data-part="remove-the-note" aria-label="Remove the note" title="Remove">
                  <svg className="cf-i" viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17" /></svg>
                </button>
              </div>
            </div>
          </div>
          <div className="x-strip__k"><ol /></div>
          <div className="x-strip__p">
            <button data-part="previous-step" aria-label="Previous step" disabled>
              <svg className="cf-i" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <button data-part="next-step" aria-label="Next step">
              <svg className="cf-i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
