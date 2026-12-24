// @ts-nocheck
"use client";
/* Rings from Okkernoot, https://okkernoot.dev/lib/#/c/Rings. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Rings() {
  return (
    <div className="okk" data-okk="Rings">
      <div
        className="flex flex-wrap items-center gap-(--space-2) p-(--space-6)"
        style={{ gap: "clamp(12px, 3vw, 36px)", padding: "32px clamp(16px, 5vw, 32px)", width: "100%", maxWidth: "424px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <div className="relative size-24">
            <svg className="transform-[rotate(-90deg)]" width="96" height="96">
              <circle className="fill-none stroke-3 stroke-(--surface-chip)" cx="48" cy="48" r="44" />
              <circle
                className="fill-none stroke-3 stroke-(--ink-strong) [stroke-linecap:round] [stroke-dasharray:276] animate-[cf-ring_1.4s_var(--ease-out)_backwards]"
                cx="48"
                cy="48"
                r="44"
                style={{ strokeDashoffset: "61", animationDelay: "0ms" }}
              />
            </svg>
            <b
              className="absolute inset-0 grid items-center justify-items-center text-[22px]/none font-light tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
            >
              78%
            </b>
          </div>
          <span
            className="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ fontSize: "13px" }}
          >
            Set up
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <div className="relative size-24">
            <svg className="transform-[rotate(-90deg)]" width="96" height="96">
              <circle className="fill-none stroke-3 stroke-(--surface-chip)" cx="48" cy="48" r="44" />
              <circle
                className="fill-none stroke-3 stroke-(--ink-strong) [stroke-linecap:round] [stroke-dasharray:276] animate-[cf-ring_1.4s_var(--ease-out)_backwards]"
                cx="48"
                cy="48"
                r="44"
                style={{ strokeDashoffset: "152", animationDelay: "150ms" }}
              />
            </svg>
            <b
              className="absolute inset-0 grid items-center justify-items-center text-[22px]/none font-light tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
            >
              45%
            </b>
          </div>
          <span
            className="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ fontSize: "13px" }}
          >
            Connected
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <div className="relative size-24">
            <svg className="transform-[rotate(-90deg)]" width="96" height="96">
              <circle className="fill-none stroke-3 stroke-(--surface-chip)" cx="48" cy="48" r="44" />
              <circle
                className="fill-none stroke-3 stroke-(--ink-strong) [stroke-linecap:round] [stroke-dasharray:276] animate-[cf-ring_1.4s_var(--ease-out)_backwards]"
                cx="48"
                cy="48"
                r="44"
                style={{ strokeDashoffset: "243", animationDelay: "300ms" }}
              />
            </svg>
            <b
              className="absolute inset-0 grid items-center justify-items-center text-[22px]/none font-light tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
            >
              12%
            </b>
          </div>
          <span
            className="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            style={{ fontSize: "13px" }}
          >
            Live
          </span>
        </div>
      </div>
    </div>
  );
}
