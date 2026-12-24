// @ts-nocheck
"use client";
/* Skeleton from Okkernoot, https://okkernoot.dev/lib/#/c/Skeleton. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Skeleton.css";

export function Skeleton() {
  return (
    <div className="okk" data-okk="Skeleton">
      <div
        style={{ padding: "clamp(24px, 6vw, 32px)", width: "100%", maxWidth: "626px", margin: "0 auto", boxSizing: "border-box" }}
        aria-busy="true"
        aria-label="Loading"
      >
        <span className="cf-skel cf-skel--title" />
        <div style={{ display: "flex", gap: "clamp(20px, 6vw, 40px)", margin: "28px 0 36px" }}>
          <div className="cf-skel-stack" style={{ flex: "0 1 88px" }}>
            <span className="cf-skel cf-skel--stat" />
            <span className="cf-skel" style={{ width: "70px" }} />
          </div>
          <div className="cf-skel-stack" style={{ flex: "0 1 88px" }}>
            <span className="cf-skel cf-skel--stat" />
            <span className="cf-skel" style={{ width: "90px" }} />
          </div>
          <div className="cf-skel-stack" style={{ flex: "0 1 88px" }}>
            <span className="cf-skel cf-skel--stat" />
            <span className="cf-skel" style={{ width: "60px" }} />
          </div>
        </div>
        <div className="cf-skel-row">
          <span className="cf-skel cf-skel--circle" />
          <span className="cf-skel" style={{ maxWidth: "260px" }} />
          <span className="cf-skel" style={{ maxWidth: "120px" }} />
          <span className="cf-skel cf-skel--pill" />
        </div>
        <div className="cf-skel-row">
          <span className="cf-skel cf-skel--circle" />
          <span className="cf-skel" style={{ maxWidth: "200px" }} />
          <span className="cf-skel" style={{ maxWidth: "120px" }} />
          <span className="cf-skel cf-skel--pill" />
        </div>
        <div className="cf-skel-row">
          <span className="cf-skel cf-skel--circle" />
          <span className="cf-skel" style={{ maxWidth: "300px" }} />
          <span className="cf-skel" style={{ maxWidth: "120px" }} />
          <span className="cf-skel cf-skel--pill" />
        </div>
        <div className="cf-skel-row">
          <span className="cf-skel cf-skel--circle" />
          <span className="cf-skel" style={{ maxWidth: "180px" }} />
          <span className="cf-skel" style={{ maxWidth: "120px" }} />
          <span className="cf-skel cf-skel--pill" />
        </div>
        <div className="cf-skel-row">
          <span className="cf-skel cf-skel--circle" />
          <span className="cf-skel" style={{ maxWidth: "240px" }} />
          <span className="cf-skel" style={{ maxWidth: "120px" }} />
          <span className="cf-skel cf-skel--pill" />
        </div>
      </div>
    </div>
  );
}
