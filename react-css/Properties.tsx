// @ts-nocheck
"use client";
/* Properties from Okkernoot, https://okkernoot.dev/lib/#/c/Properties. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Properties.css";

export function Properties() {
  return (
    <div className="okk" data-okk="Properties">
      <div
        style={{ padding: "24px", width: "100%", maxWidth: "319px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-props">
          <div className="cf-prop__k">
            <svg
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
              <circle cx="12" cy="12" r="8" strokeDasharray="2.5 2.5" />
            </svg>Status
          </div>
          <div className="cf-prop__v"><span className="cf-tag cf-tag--dot">Not started</span></div>
          <div className="cf-prop__k">
            <svg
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
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c1-3.8 3.8-5.5 7-5.5s6 1.7 7 5.5" />
            </svg>Assigned to
          </div>
          <div className="cf-prop__v">
            <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>Nora
          </div>
          <div className="cf-prop__k">
            <svg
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
              <path d="M6 21V4M6 4h11l-2 4 2 4H6" />
            </svg>Priority
          </div>
          <div className="cf-prop__v is-empty">Empty</div>
          <div className="cf-prop__k">
            <svg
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
              <rect x="4" y="5" width="16" height="15" rx="2.5" />
              <path d="M8 3v4M16 3v4M4 10h16" />
            </svg>End date
          </div>
          <div className="cf-prop__v">December 12</div>
        </div>
      </div>
    </div>
  );
}
