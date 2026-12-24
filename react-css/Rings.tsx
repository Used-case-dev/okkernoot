// @ts-nocheck
"use client";
/* Rings from Okkernoot, https://okkernoot.dev/lib/#/c/Rings. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Rings.css";

export function Rings() {
  return (
    <div className="okk" data-okk="Rings">
      <div
        className="cf-row"
        style={{ gap: "clamp(12px, 3vw, 36px)", padding: "32px clamp(16px, 5vw, 32px)", width: "100%", maxWidth: "424px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <div className="cf-ring">
            <svg width="96" height="96">
              <circle className="bg" cx="48" cy="48" r="44" />
              <circle
                className="fg"
                cx="48"
                cy="48"
                r="44"
                style={{ strokeDashoffset: "61", animationDelay: "0ms" }}
              />
            </svg>
            <b>78%</b>
          </div>
          <span className="cf-sub" style={{ fontSize: "13px" }}>Set up</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <div className="cf-ring">
            <svg width="96" height="96">
              <circle className="bg" cx="48" cy="48" r="44" />
              <circle
                className="fg"
                cx="48"
                cy="48"
                r="44"
                style={{ strokeDashoffset: "152", animationDelay: "150ms" }}
              />
            </svg>
            <b>45%</b>
          </div>
          <span className="cf-sub" style={{ fontSize: "13px" }}>Connected</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <div className="cf-ring">
            <svg width="96" height="96">
              <circle className="bg" cx="48" cy="48" r="44" />
              <circle
                className="fg"
                cx="48"
                cy="48"
                r="44"
                style={{ strokeDashoffset: "243", animationDelay: "300ms" }}
              />
            </svg>
            <b>12%</b>
          </div>
          <span className="cf-sub" style={{ fontSize: "13px" }}>Live</span>
        </div>
      </div>
    </div>
  );
}
