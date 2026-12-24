// @ts-nocheck
"use client";
/* Typography from Okkernoot, https://okkernoot.dev/lib/#/c/Typography. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Typography.css";

export function Typography() {
  return (
    <div className="okk" data-okk="Typography">
      <div
        className="cf-col cf-stagger"
        style={{ gap: "14px", width: "100%", maxWidth: "487px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-meta">Typography</div>
        <h1 className="cf-display">We grow with<br />our people.</h1>
        <h2 className="cf-title">Project framework</h2>
        <p className="cf-sub">Thin titles, one family, never a serif. The content carries the page.</p>
      </div>
    </div>
  );
}
