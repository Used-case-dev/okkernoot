// @ts-nocheck
"use client";
/* CtaSection from Okkernoot, https://okkernoot.dev/lib/#/c/CtaSection. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./CtaSection.css";

export function CtaSection() {
  return (
    <div className="okk">
      <div className="cf-cta">
        <div className="cf-title">Your schedule online, today</div>
        <p className="cf-sub">Put your classes in and share the link. Members book and pay themselves.</p>
        <button className="cf-btn cf-btn--primary cf-btn--lg" type="button" data-do="toast:Opens sign up">Start for free</button>
        <div className="cf-cta__facts">
          <span>
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12 4 4 10-10" />
            </svg>No credit card needed
          </span>
          <span>
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12 4 4 10-10" />
            </svg>Cancel any month
          </span>
          <span>
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12 4 4 10-10" />
            </svg>Your members stay yours
          </span>
        </div>
      </div>
    </div>
  );
}
