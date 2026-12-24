// @ts-nocheck
"use client";
/* Input from Okkernoot, https://okkernoot.dev/lib/#/c/Input. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Input.css";

export function Input() {
  return (
    <div className="okk" data-okk="Input">
      <div
        className="cf-col"
        style={{ width: "100%", maxWidth: "380px", margin: "0 auto", boxSizing: "border-box" }}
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
          <input data-part="search" className="cf-input" aria-label="Search" placeholder="Search" />
        </label>
        <input data-part="mail" className="cf-input" placeholder="Mail" />
        <input data-part="input" className="cf-input" defaultValue="Nora" />
      </div>
    </div>
  );
}
