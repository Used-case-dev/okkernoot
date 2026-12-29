// @ts-nocheck
"use client";
/* Logo from Okkernoot, https://okkernoot.dev/lib/#/c/Logo. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Logo.css";

export function Logo() {
  return (
    <div className="okk" data-okk="Logo">
      <div
        style={{ padding: "clamp(20px, 6vw, 28px)", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "32px" }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: "clamp(20px, 6vw, 40px)", flexWrap: "wrap" }}
        >
          <span
            className="cf-wordmark"
            style={{ fontSize: "clamp(40px, 10.5vw, 48px)", color: "var(--ink-strong)" }}
          >
            <b>northlight</b>
            <i />
          </span>{" "}
          <span className="cf-wordmark" style={{ fontSize: "24px", color: "var(--ink-strong)" }}>
            <b>northlight</b>
            <i />
          </span>{" "}
          <span className="cf-wordmark" style={{ fontSize: "16px", color: "var(--ink-strong)" }}>
            <b>northlight</b>
            <i />
          </span>
        </div>
        <div
          style={{ display: "flex", alignItems: "center", gap: "clamp(20px, 6vw, 40px)", flexWrap: "wrap", padding: "28px", borderRadius: "16px", background: "#0b0b0c" }}
        >
          <span className="cf-wordmark" style={{ fontSize: "clamp(40px, 10.5vw, 48px)", color: "#fff" }}>
            <b>northlight</b>
            <i />
          </span>{" "}
          <span className="cf-wordmark" style={{ fontSize: "24px", color: "#fff" }}>
            <b>northlight</b>
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}
