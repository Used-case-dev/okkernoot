// @ts-nocheck
"use client";
/* QuoteCards from Okkernoot, https://okkernoot.dev/lib/#/c/QuoteCards. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./QuoteCards.css";

export function QuoteCards() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    const B = [...queryAll(".x-qc button")];
    const zo = new IntersectionObserver(
      (e) => e.forEach((x) => x.target.classList.toggle("vol", x.intersectionRatio > 0.96)),
      { root: query(".x-qc__r"), threshold: [0, 0.5, 0.96, 1] },
    );
    B.forEach((x) => zo.observe(x));
    B.forEach(
      (b) =>
        (b.onclick = () => {
          const o = b.getAttribute("aria-expanded") !== "true";
          B.forEach((x) => x.setAttribute("aria-expanded", o && x === b));
        }),
    );
  }), []);
  return (
    <div className="okk" data-okk="QuoteCards" ref={root}>
      <section className="cf-k cf-kd x-qc">
        <div className="x-qc__r">
          <button data-part="quote" aria-expanded="false">
            <img style={{ "--b": "3px" }} src="https://okkernoot.dev/lib/media/scenes/haze-dune.jpg" alt="" />
            <span>Northern Daily</span>
            <p>
              “A thermostat you forget after a week, and that is the point.”<small><i>From a test of twelve smart thermostats, 14 November.</i></small>
            </p>
          </button>
          <button data-part="quote" aria-expanded="false">
            <img style={{ "--b": "9px" }} src="https://okkernoot.dev/lib/media/scenes/haze-forest.jpg" alt="" />
            <span>Home Guide</span>
            <p>
              “The only one that explains why it does something.”<small><i>Recommended buy in the winter issue, under 200 euros.</i></small>
            </p>
          </button>
          <button data-part="quote" aria-expanded="false">
            <img style={{ "--b": "4px" }} src="https://okkernoot.dev/lib/media/scenes/haze-flower.jpg" alt="" />
            <span>Installer, Assen</span>
            <p>
              “I fit four a day and never get a call back.”<small><i>Jelle Postma has been fitting them in Drenthe since March.</i></small>
            </p>
          </button>
        </div>
      </section>
    </div>
  );
}
