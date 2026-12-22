// @ts-nocheck
"use client";
/* Tag from Okkernoot, https://okkernoot.dev/lib/#/c/Tag. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Tag.css";

export function Tag() {
  return (
    <div className="okk">
      <div
        className="cf-row"
        style={{ width: "100%", maxWidth: "620px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <span className="cf-tag cf-tag--dot">Not started</span>
        <span className="cf-tag cf-tag--dot cf-tag--blue">Doing</span>
        <span className="cf-tag cf-tag--dot cf-tag--green">Ready</span>
        <span className="cf-tag cf-tag--orange">High</span>
        <span className="cf-tag cf-tag--red">Blocked</span>
        <span className="cf-tag">Backend</span>
      </div>
    </div>
  );
}
