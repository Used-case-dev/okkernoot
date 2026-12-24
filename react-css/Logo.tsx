// @ts-nocheck
"use client";
/* Logo from Okkernoot, https://okkernoot.dev/lib/#/c/Logo. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Logo.css";

export function Logo() {
  return (
    <div className="okk" data-okk="Logo">
      <div
        style={{ padding: "clamp(20px, 6vw, 28px)", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "28px" }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: "clamp(20px, 6vw, 40px)", flexWrap: "wrap" }}
        >
          <span
            className="cf-wordmark"
            style={{ fontSize: "clamp(36px, 10.5vw, 46px)", color: "var(--ink-strong)" }}
          >
            <b>northlight</b>
            <i />
          </span>{" "}
          <span className="cf-wordmark" style={{ fontSize: "27px", color: "var(--ink-strong)" }}>
            <b>northlight</b>
            <i />
          </span>{" "}
          <span className="cf-wordmark" style={{ fontSize: "17px", color: "var(--ink-strong)" }}>
            <b>northlight</b>
            <i />
          </span>
        </div>
        <div
          style={{ display: "flex", alignItems: "center", gap: "clamp(20px, 6vw, 40px)", flexWrap: "wrap", padding: "28px", borderRadius: "16px", background: "#0b0b0c" }}
        >
          <span className="cf-wordmark" style={{ fontSize: "clamp(36px, 10.5vw, 46px)", color: "#fff" }}>
            <b>northlight</b>
            <i />
          </span>{" "}
          <span className="cf-wordmark" style={{ fontSize: "27px", color: "#fff" }}>
            <b>northlight</b>
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}
