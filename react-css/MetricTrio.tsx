// @ts-nocheck
"use client";
/* MetricTrio from Okkernoot, https://okkernoot.dev/lib/#/c/MetricTrio. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./MetricTrio.css";

export function MetricTrio() {
  return (
    <div className="okk">
      <div className="cf-mid" style={{ minHeight: "340px" }}>
        <div className="cf-metric3">
          <div>
            Finished tasks<b>85%</b><svg viewBox="0 0 200 90">
              <path className="l" pathLength="1" d="M2 80C30 78 40 16 78 14H198" />
              <path d="M2 80C30 78 40 16 78 14H198V90H2Z" fill="var(--ink-strong)" fillOpacity=".06" />
              <circle cx="198" cy="14" r="4.5" fill="var(--ink-strong)" />
            </svg>Reached before the end of the month
          </div>
          <div>
            New members<b>130%</b><svg viewBox="0 0 200 90">
              <path className="l" pathLength="1" d="M2 74C30 74 34 60 52 62S92 12 118 12s34 56 80 58" />
              <circle cx="118" cy="12" r="4.5" fill="var(--ink-strong)" />
            </svg>Best week was the open day
          </div>
          <div>
            Return on ads<b>360%</b><svg viewBox="0 0 200 90">
              <path className="l" pathLength="1" d="M2 82C80 80 130 66 196 10" />
              <circle cx="196" cy="10" r="4.5" fill="var(--ink-strong)" />
            </svg>For every dollar, $3.60 came back
          </div>
        </div>
      </div>
    </div>
  );
}
