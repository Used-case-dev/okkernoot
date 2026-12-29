// @ts-nocheck
"use client";
/* Collapsible from Okkernoot, https://okkernoot.dev/lib/#/c/Collapsible. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Collapsible() {
  return (
    <div className="okk" data-okk="Collapsible">
      <div
        className="w-[min(440px,100%)] my-0 mx-auto p-6 text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-strong) [interpolate-size:allow-keywords] [font-feature-settings:normal]"
      >
        <details
          className="rounded-[24px] bg-(--surface-sunk) [&::details-content]:overflow-clip [&::details-content]:h-0 [&::details-content]:[transition:height_.4s_cubic-bezier(.32,.72,0,1),content-visibility_.4s_allow-discrete] motion-reduce:[&&::details-content]:transition-none [&[open]::details-content]:h-auto motion-reduce:transition-none!"
          open
        >
          <summary
            className="flex items-center gap-3 p-4 rounded-[24px] font-medium list-none cursor-pointer [&::-webkit-details-marker]:hidden focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] motion-reduce:transition-none!"
            data-part="order"
          >
            Your order<span
              className="ml-auto font-normal text-(--ink-muted) tabular-nums motion-reduce:transition-none!"
            >
              $96
            </span><svg
              className="size-4.5 fill-none stroke-current [stroke-width:1.7] [stroke-linecap:round] [stroke-linejoin:round] transition-[rotate] duration-350 ease-[cubic-bezier(.32,.72,0,1)] [[open]_&]:rotate-180 motion-reduce:transition-none!"
              viewBox="0 0 18 18"
              aria-hidden="true"
            >
              <path className="motion-reduce:transition-none!" d="m4.500 7 4.500 4.500L13.500 7" />
            </svg>
          </summary>
          <dl
            className="grid grid-cols-[1fr_auto] gap-y-2 gap-x-0 m-0 px-4 pt-1 pb-5 motion-reduce:transition-none!"
          >
            <dt
              className="text-(--ink-muted) [&:nth-last-child(-n+2)]:border-t [&:nth-last-child(-n+2)]:[border-top-style:solid] [&:nth-last-child(-n+2)]:border-t-(--line) [&:nth-last-child(-n+2)]:pt-3 [&:nth-last-child(-n+2)]:font-medium [&:nth-last-child(-n+2)]:text-(--ink-strong) motion-reduce:transition-none!"
            >
              Vase, sand
            </dt>
            <dd
              className="m-0 text-right tabular-nums [&:nth-last-child(-n+2)]:border-t [&:nth-last-child(-n+2)]:[border-top-style:solid] [&:nth-last-child(-n+2)]:border-t-(--line) [&:nth-last-child(-n+2)]:pt-3 [&:nth-last-child(-n+2)]:font-medium [&:nth-last-child(-n+2)]:text-(--ink-strong) motion-reduce:transition-none!"
            >
              $64
            </dd>
            <dt
              className="text-(--ink-muted) [&:nth-last-child(-n+2)]:border-t [&:nth-last-child(-n+2)]:[border-top-style:solid] [&:nth-last-child(-n+2)]:border-t-(--line) [&:nth-last-child(-n+2)]:pt-3 [&:nth-last-child(-n+2)]:font-medium [&:nth-last-child(-n+2)]:text-(--ink-strong) motion-reduce:transition-none!"
            >
              Two cups
            </dt>
            <dd
              className="m-0 text-right tabular-nums [&:nth-last-child(-n+2)]:border-t [&:nth-last-child(-n+2)]:[border-top-style:solid] [&:nth-last-child(-n+2)]:border-t-(--line) [&:nth-last-child(-n+2)]:pt-3 [&:nth-last-child(-n+2)]:font-medium [&:nth-last-child(-n+2)]:text-(--ink-strong) motion-reduce:transition-none!"
            >
              $26
            </dd>
            <dt
              className="text-(--ink-muted) [&:nth-last-child(-n+2)]:border-t [&:nth-last-child(-n+2)]:[border-top-style:solid] [&:nth-last-child(-n+2)]:border-t-(--line) [&:nth-last-child(-n+2)]:pt-3 [&:nth-last-child(-n+2)]:font-medium [&:nth-last-child(-n+2)]:text-(--ink-strong) motion-reduce:transition-none!"
            >
              Sending it
            </dt>
            <dd
              className="m-0 text-right tabular-nums [&:nth-last-child(-n+2)]:border-t [&:nth-last-child(-n+2)]:[border-top-style:solid] [&:nth-last-child(-n+2)]:border-t-(--line) [&:nth-last-child(-n+2)]:pt-3 [&:nth-last-child(-n+2)]:font-medium [&:nth-last-child(-n+2)]:text-(--ink-strong) motion-reduce:transition-none!"
            >
              $6
            </dd>
            <dt
              className="text-(--ink-muted) [&:nth-last-child(-n+2)]:border-t [&:nth-last-child(-n+2)]:[border-top-style:solid] [&:nth-last-child(-n+2)]:border-t-(--line) [&:nth-last-child(-n+2)]:pt-3 [&:nth-last-child(-n+2)]:font-medium [&:nth-last-child(-n+2)]:text-(--ink-strong) motion-reduce:transition-none!"
            >
              Together
            </dt>
            <dd
              className="m-0 text-right tabular-nums [&:nth-last-child(-n+2)]:border-t [&:nth-last-child(-n+2)]:[border-top-style:solid] [&:nth-last-child(-n+2)]:border-t-(--line) [&:nth-last-child(-n+2)]:pt-3 [&:nth-last-child(-n+2)]:font-medium [&:nth-last-child(-n+2)]:text-(--ink-strong) motion-reduce:transition-none!"
            >
              $96
            </dd>
          </dl>
        </details>
      </div>
    </div>
  );
}
