// @ts-nocheck
"use client";
/* Steps from Okkernoot, https://okkernoot.dev/lib/#/c/Steps. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Steps.css";

export function Steps() {
  return (
    <div className="okk" data-okk="Steps">
      <div
        className="cf-col"
        style={{ width: "100%", maxWidth: "420px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-meta">Step 2 of 4</div>
        <div className="cf-h2">Choose your apps</div>
        <div className="cf-steps">
          <i className="on" />
          <i className="on" />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}
