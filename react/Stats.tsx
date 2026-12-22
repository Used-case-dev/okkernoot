// @ts-nocheck
"use client";
/* Stats from Okkernoot, https://okkernoot.dev/lib/#/c/Stats. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Stats() {
  return (
    <div className="okk">
      <div
        style={{ padding: "28px 24px", width: "100%", maxWidth: "786px", margin: "0 auto", boxSizing: "border-box" }}
        className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-(--space-8)"
      >
        <div
          className="flex flex-col gap-1.5 min-w-0 animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
        >
          <span
            className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Users
          </span>
          <span
            className="text-[44px]/[48px] font-light tracking-[-.035em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
          >
            1,764
          </span>
          <span className="text-[12.5px]/[16px] font-medium text-(--success) [font-feature-settings:normal]">+12% this month</span>
        </div>
        <div
          className="flex flex-col gap-1.5 min-w-0 animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
        >
          <span
            className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Paying
          </span>
          <span
            className="text-[44px]/[48px] font-light tracking-[-.035em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
          >
            57<small className="ml-0.5 text-[.5em] tracking-normal text-(--ink-muted)">%</small>
          </span>
          <span className="text-[12.5px]/[16px] font-medium text-(--success) [font-feature-settings:normal]">+3%</span>
        </div>
        <div
          className="flex flex-col gap-1.5 min-w-0 animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
        >
          <span
            className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Revenue
          </span>
          <span
            className="text-[44px]/[48px] font-light tracking-[-.035em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
          >
            $6,856
          </span>
          <div className="flex flex-none items-end gap-0.5 h-7 overflow-visible">
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "30%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "42%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "38%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "50%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "46%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "58%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "40%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "52%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "61%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "48%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-faint) opacity-55" style={{ height: "55%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-strong) opacity-100" style={{ height: "70%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-strong) opacity-100" style={{ height: "64%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-strong) opacity-100" style={{ height: "80%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-strong) opacity-100" style={{ height: "72%" }} />
            <i className="flex-1 rounded-[1px] bg-(--ink-strong) opacity-100" style={{ height: "95%" }} />
          </div>
        </div>
        <div
          className="flex flex-col gap-1.5 min-w-0 animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
        >
          <span
            className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          >
            Churn
          </span>
          <span
            className="text-[44px]/[48px] font-light tracking-[-.035em] text-(--ink-strong) tabular-nums [font-feature-settings:normal]"
          >
            2.1<small className="ml-0.5 text-[.5em] tracking-normal text-(--ink-muted)">%</small>
          </span>
          <span className="text-[12.5px]/[16px] font-medium text-(--danger) [font-feature-settings:normal]">+0.4%</span>
        </div>
      </div>
    </div>
  );
}
