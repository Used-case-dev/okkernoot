// @ts-nocheck
"use client";
/* Typography from Okkernoot, https://okkernoot.dev/lib/#/c/Typography. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Typography() {
  return (
    <div className="okk" data-okk="Typography">
      <div
        className="flex flex-col gap-(--space-3) max-w-95 p-(--space-6)"
        style={{ gap: "12px", width: "100%", maxWidth: "487px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="text-[14px]/[20px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal] animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
        >
          Typography
        </div>
        <h1
          className="m-0 font-normal tracking-[-.045em] text-(--ink-strong) text-balance [font-feature-settings:normal] animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] text-[length:clamp(40px,11vw,64px)]/none [@media(orientation:landscape)_and_(max-height:520px)]:text-[40px] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
        >
          We grow with<br />our people.
        </h1>
        <h2
          className="m-0 text-[40px]/[44px] font-normal tracking-[-.04em] text-(--ink-strong) text-balance [font-feature-settings:normal] animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] [@media(orientation:landscape)_and_(max-height:520px)]:text-[24px]/[28px] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
        >
          Project framework
        </h2>
        <p
          className="m-0 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] animate-[cf-in_var(--dur-slow)_var(--ease-out)_backwards] [&:nth-child(2)]:[animation-delay:60ms] [&:nth-child(3)]:[animation-delay:120ms] [&:nth-child(4)]:[animation-delay:180ms] [&:nth-child(5)]:[animation-delay:240ms] [&:nth-child(n+6)]:[animation-delay:300ms]"
        >
          Thin titles, one family, never a serif. The content carries the page.
        </p>
      </div>
    </div>
  );
}
