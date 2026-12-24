// @ts-nocheck
"use client";
/* FormFields from Okkernoot, https://okkernoot.dev/lib/#/c/FormFields. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./FormFields.css";

export function FormFields() {
  return (
    <div className="okk" data-okk="FormFields">
      <div
        className="cf-col"
        style={{ gap: "18px", width: "100%", maxWidth: "400px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-field">
          <label>Name</label>
          <input data-part="name" className="cf-input" defaultValue="Project framework" />
        </div>
        <div className="cf-field">
          <label>Category</label>
          <button
            data-part="saas"
            className="cf-select"
            data-do="menu:SaaS|Online store|Services|App"
            data-set=""
          >
            SaaS<svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m8 10 4 4 4-4" />
            </svg>
          </button>
        </div>
        <div className="cf-field">
          <label>Description</label>
          <textarea data-part="description" className="cf-textarea" placeholder="What is it about?" />
          <small>One or two sentences is enough.</small>
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <label className="cf-check"><input data-part="option" type="checkbox" defaultChecked />Public</label>
          <label className="cf-check"><input data-part="option" type="radio" name="r" defaultChecked />Monthly</label>
          <label className="cf-check"><input data-part="option" type="radio" name="r" />Yearly</label>
        </div>
      </div>
    </div>
  );
}
