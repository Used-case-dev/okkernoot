// @ts-nocheck
"use client";
/* SearchResults from Okkernoot, https://okkernoot.dev/lib/#/c/SearchResults. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./SearchResults.css";

export function SearchResults() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll("[data-press]").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var c = e.target.closest("button");
        if (!c) return;
        c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true");
      });
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div
        style={{ padding: "24px 28px", width: "100%", maxWidth: "600px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <label className="cf-search">
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4-4" />
          </svg>
          <input className="cf-input" defaultValue="Photographer for product photos" />
        </label>
        <div className="cf-filters" data-press="">
          <button className="cf-filter" aria-pressed="true">Amsterdam</button>
          <button className="cf-filter" aria-pressed="false">This week</button>
          <button className="cf-filter" aria-pressed="false">Under $60</button>
          <button className="cf-filter" aria-pressed="false">With studio</button>
        </div>
        <div className="cf-list">
          <div className="cf-item">
            <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>
            <div>
              <div className="cf-item__t">Mila Jansen</div>
              <div className="cf-item__s">Photographer · Amsterdam · 4.9 out of 5, 120 reviews</div>
            </div>
            <span className="cf-amt">$45 an hour</span>
          </div>
          <div className="cf-item">
            <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="" /></span>
            <div>
              <div className="cf-item__t">Daan Visser</div>
              <div className="cf-item__s">Video maker · Utrecht · 4.8 out of 5, 64 reviews</div>
            </div>
            <span className="cf-amt">$60 an hour</span>
          </div>
          <div className="cf-item">
            <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" /></span>
            <div>
              <div className="cf-item__t">Nora el Amrani</div>
              <div className="cf-item__s">Photographer · Haarlem · 5.0 out of 5, 31 reviews</div>
            </div>
            <span className="cf-amt">$50 an hour</span>
          </div>
        </div>
      </div>
    </div>
  );
}
