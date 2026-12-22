// @ts-nocheck
"use client";
/* NotFound from Okkernoot, https://okkernoot.dev/lib/#/c/NotFound. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./NotFound.css";

export function NotFound() {
  return (
    <div className="okk">
      <div className="cf-404">
        <div className="cf-meta">Page not found</div>
        <div className="cf-title" style={{ fontSize: "34px", lineHeight: "40px" }}>This page no longer exists</div>
        <p className="cf-sub" style={{ margin: "0" }}>Maybe it was moved. Search for what you need or go to one of these pages.</p>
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
          <input className="cf-input" placeholder="Search the site" aria-label="Search the site" />
        </label>
        <div className="cf-404__links">
          <a>Schedule</a>
          <a>Class card</a>
          <a>Contact</a>
        </div>
      </div>
    </div>
  );
}
