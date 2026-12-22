// @ts-nocheck
"use client";
/* EmptyState from Okkernoot, https://okkernoot.dev/lib/#/c/EmptyState. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./EmptyState.css";

export function EmptyState() {
  return (
    <div className="okk">
      <div className="cf-empty">
        <svg
          viewBox="0 0 24 24"
          width="28"
          height="28"
          style={{ color: "var(--ink-faint)", marginBottom: "8px" }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 7h16M4 12h10M4 17h6" />
        </svg>
        <div className="cf-h2">No classes yet</div>
        <button className="cf-btn cf-btn--primary" style={{ marginTop: "12px" }} data-do="busy:Planned">Plan a class</button>
      </div>
    </div>
  );
}
