// @ts-nocheck
"use client";
/* PlaneFaq from Okkernoot, https://okkernoot.dev/lib/#/c/PlaneFaq. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function PlaneFaq() {
  return (
    <div className="okk" data-okk="PlaneFaq">
      <section
        className="relative grid grid-cols-2 gap-y-8 gap-x-6 max-w-290 my-0 mx-auto py-[clamp(28px,5vw,64px)] px-6 text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-muted) [--p:#f2f2ef] [--k:#171717] [--kk:#fff] [--l:var(--ink-strong)] [--h:color-mix(in_srgb,var(--ink-strong)_11%,transparent)] [font-feature-settings:normal] [interpolate-size:allow-keywords] max-[860px]:py-8 max-[860px]:px-4 max-[860px]:grid-cols-[minmax(0,1fr)] [[data-theme=dark]_&]:[--p:#1c1c1b] [[data-theme=dark]_&]:[--k:#ebebe8] [[data-theme=dark]_&]:[--kk:#0d0d0d]"
        id="pf"
      >
        <div className="motion-reduce:transition-none first:gap-5 first:flex first:flex-col first:items-start">
          <h2
            className="m-0 p-0 font-medium tracking-[-.035em] text-(--ink-strong) text-balance text-[length:clamp(24px,2.6vw,32px)]/[1.13] motion-reduce:transition-none"
          >
            What shops ask{" "}<span className="block text-(--ink-faint) motion-reduce:transition-none">before the first round</span>
          </h2>
          <a
            className="inline-flex items-center justify-center h-11 py-0 px-5 rounded-full bg-[color-mix(in_srgb,var(--ink-strong)_7%,transparent)] no-underline text-[16px]/[20px] font-medium tracking-[-.01em] text-(--ink-strong) whitespace-nowrap motion-reduce:transition-none [&&]:transition-[background-color] [&&]:duration-150 [&&]:ease-[ease] focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px] hover:bg-[color-mix(in_srgb,var(--ink-strong)_12%,transparent)]"
            href="#talk"
            data-part="ask-something-else"
          >
            Ask something else
          </a>
        </div>
        <div
          className="motion-reduce:transition-none max-[860px]:my-0 max-[860px]:-mx-4 first:gap-5 first:flex first:flex-col first:items-start"
        >
          <details
            className="py-0 px-4 motion-reduce:transition-none [&&]:transition-[background-color] [&&]:duration-250 [&&]:ease-[ease] max-[860px]:py-0 max-[860px]:px-4 [&::details-content]:overflow-clip [&::details-content]:h-0 [&::details-content]:[transition:height_.35s_cubic-bezier(.3,0,.1,1),content-visibility_.35s_allow-discrete] motion-reduce:[&&::details-content]:transition-none open:bg-(--p) [&[open]::details-content]:h-auto"
            name="pf"
            open
          >
            <summary
              className="flex items-center justify-between gap-4 py-3 px-0 font-medium text-(--ink-strong) cursor-pointer list-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
              data-part="how-many-stops"
            >
              From how many stops does it pay?<i
                className="relative flex-none size-3 motion-reduce:transition-none before:absolute before:left-0 before:top-[5.5px] before:w-3 before:h-px before:bg-(--l) before:transition-[transform] before:duration-300 before:ease-[cubic-bezier(.3,0,.1,1)] after:absolute after:left-0 after:top-[5.5px] after:w-3 after:h-px after:bg-(--l) after:transition-[transform] after:duration-300 after:ease-[cubic-bezier(.3,0,.1,1)] after:transform-[rotate(90deg)] [[open]_&]:after:transform-none"
              />
            </summary>
            <p className="max-w-[32em] m-0 pt-0 pr-8 pb-4 pl-0 text-pretty motion-reduce:transition-none">
              From about eight a day. With fewer you see the shortest round yourself, and then a list on paper is faster.
            </p>
          </details>
          <details
            className="py-0 px-4 motion-reduce:transition-none [&&]:transition-[background-color] [&&]:duration-250 [&&]:ease-[ease] max-[860px]:py-0 max-[860px]:px-4 [&::details-content]:overflow-clip [&::details-content]:h-0 [&::details-content]:[transition:height_.35s_cubic-bezier(.3,0,.1,1),content-visibility_.35s_allow-discrete] motion-reduce:[&&::details-content]:transition-none open:bg-(--p) [&[open]::details-content]:h-auto"
            name="pf"
          >
            <summary
              className="flex items-center justify-between gap-4 py-3 px-0 font-medium text-(--ink-strong) cursor-pointer list-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
              data-part="does-the-driver-need-an-app"
            >
              Does the driver need an app?<i
                className="relative flex-none size-3 motion-reduce:transition-none before:absolute before:left-0 before:top-[5.5px] before:w-3 before:h-px before:bg-(--l) before:transition-[transform] before:duration-300 before:ease-[cubic-bezier(.3,0,.1,1)] after:absolute after:left-0 after:top-[5.5px] after:w-3 after:h-px after:bg-(--l) after:transition-[transform] after:duration-300 after:ease-[cubic-bezier(.3,0,.1,1)] after:transform-[rotate(90deg)] [[open]_&]:after:transform-none"
              />
            </summary>
            <p className="max-w-[32em] m-0 pt-0 pr-8 pb-4 pl-0 text-pretty motion-reduce:transition-none">
              No. He gets a link by text message and opens it on his own phone. It also works in a street without a signal.
            </p>
          </details>
          <details
            className="py-0 px-4 motion-reduce:transition-none [&&]:transition-[background-color] [&&]:duration-250 [&&]:ease-[ease] max-[860px]:py-0 max-[860px]:px-4 [&::details-content]:overflow-clip [&::details-content]:h-0 [&::details-content]:[transition:height_.35s_cubic-bezier(.3,0,.1,1),content-visibility_.35s_allow-discrete] motion-reduce:[&&::details-content]:transition-none open:bg-(--p) [&[open]::details-content]:h-auto"
            name="pf"
          >
            <summary
              className="flex items-center justify-between gap-4 py-3 px-0 font-medium text-(--ink-strong) cursor-pointer list-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
              data-part="can-i-change-the-round"
            >
              Can I still change the round myself?<i
                className="relative flex-none size-3 motion-reduce:transition-none before:absolute before:left-0 before:top-[5.5px] before:w-3 before:h-px before:bg-(--l) before:transition-[transform] before:duration-300 before:ease-[cubic-bezier(.3,0,.1,1)] after:absolute after:left-0 after:top-[5.5px] after:w-3 after:h-px after:bg-(--l) after:transition-[transform] after:duration-300 after:ease-[cubic-bezier(.3,0,.1,1)] after:transform-[rotate(90deg)] [[open]_&]:after:transform-none"
              />
            </summary>
            <p className="max-w-[32em] m-0 pt-0 pr-8 pb-4 pl-0 text-pretty motion-reduce:transition-none">
              Always. Drag a stop to another place, and the times of everyone behind it change along.
            </p>
          </details>
          <details
            className="py-0 px-4 motion-reduce:transition-none [&&]:transition-[background-color] [&&]:duration-250 [&&]:ease-[ease] max-[860px]:py-0 max-[860px]:px-4 [&::details-content]:overflow-clip [&::details-content]:h-0 [&::details-content]:[transition:height_.35s_cubic-bezier(.3,0,.1,1),content-visibility_.35s_allow-discrete] motion-reduce:[&&::details-content]:transition-none open:bg-(--p) [&[open]::details-content]:h-auto"
            name="pf"
          >
            <summary
              className="flex items-center justify-between gap-4 py-3 px-0 font-medium text-(--ink-strong) cursor-pointer list-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
              data-part="nobody-home"
            >
              What if nobody is home?<i
                className="relative flex-none size-3 motion-reduce:transition-none before:absolute before:left-0 before:top-[5.5px] before:w-3 before:h-px before:bg-(--l) before:transition-[transform] before:duration-300 before:ease-[cubic-bezier(.3,0,.1,1)] after:absolute after:left-0 after:top-[5.5px] after:w-3 after:h-px after:bg-(--l) after:transition-[transform] after:duration-300 after:ease-[cubic-bezier(.3,0,.1,1)] after:transform-[rotate(90deg)] [[open]_&]:after:transform-none"
              />
            </summary>
            <p className="max-w-[32em] m-0 pt-0 pr-8 pb-4 pl-0 text-pretty motion-reduce:transition-none">
              You choose that per customer: to the neighbours, in a safe place with a photo, or back in the van for tomorrow.
            </p>
          </details>
          <details
            className="py-0 px-4 motion-reduce:transition-none [&&]:transition-[background-color] [&&]:duration-250 [&&]:ease-[ease] max-[860px]:py-0 max-[860px]:px-4 [&::details-content]:overflow-clip [&::details-content]:h-0 [&::details-content]:[transition:height_.35s_cubic-bezier(.3,0,.1,1),content-visibility_.35s_allow-discrete] motion-reduce:[&&::details-content]:transition-none open:bg-(--p) [&[open]::details-content]:h-auto"
            name="pf"
          >
            <summary
              className="flex items-center justify-between gap-4 py-3 px-0 font-medium text-(--ink-strong) cursor-pointer list-none motion-reduce:transition-none [&::-webkit-details-marker]:hidden focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:2px]"
              data-part="who-sees-the-addresses"
            >
              Who gets to see the addresses?<i
                className="relative flex-none size-3 motion-reduce:transition-none before:absolute before:left-0 before:top-[5.5px] before:w-3 before:h-px before:bg-(--l) before:transition-[transform] before:duration-300 before:ease-[cubic-bezier(.3,0,.1,1)] after:absolute after:left-0 after:top-[5.5px] after:w-3 after:h-px after:bg-(--l) after:transition-[transform] after:duration-300 after:ease-[cubic-bezier(.3,0,.1,1)] after:transform-[rotate(90deg)] [[open]_&]:after:transform-none"
              />
            </summary>
            <p className="max-w-[32em] m-0 pt-0 pr-8 pb-4 pl-0 text-pretty motion-reduce:transition-none">
              You and the driver of that day. Three months after the delivery the name and the house number are erased.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
