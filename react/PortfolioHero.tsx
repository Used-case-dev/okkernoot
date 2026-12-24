// @ts-nocheck
"use client";
/* PortfolioHero from Okkernoot, https://okkernoot.dev/lib/#/c/PortfolioHero. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";

export function PortfolioHero() {
  return (
    <div className="okk" data-okk="PortfolioHero">
      <section
        className="w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[15px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        style={{ paddingTop: "48px" }}
      >
        <div
          className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-center gap-12 max-[720px]:gap-7 max-[720px]:grid-cols-[1fr]"
        >
          <div>
            <span
              className="inline-flex items-center gap-2 mb-5.5 text-[14px]/[20px] font-medium text-(--ink-strong) before:size-2 before:rounded-full before:bg-[#2ea36a] before:shadow-[0_0_0_4px_rgba(46,163,106,.16)]"
            >
              Free from January 12
            </span>
            <h1
              className="m-0 text-(--ink-strong) font-normal text-balance tracking-[-.042em] text-[length:clamp(36px,5.6vw,60px)]/[1.03]"
            >
              I design the app and the site you launch with
            </h1>
            <p className="max-w-107.5 mx-0 mt-4.5 mb-6.5 text-pretty text-[18px]/[27px]">
              Eight years of product design for small teams. You work with me, not with an agency.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                data-part="plan-call"
                className="inline-flex items-center gap-2 h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] text-(--on-action) font-medium no-underline whitespace-nowrap cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] hover:opacity-88 active:scale-97"
                type="button"
                data-do="toast:Opens the calendar"
              >
                Plan a call
              </button>
              <button
                data-part="see-the-work"
                className="inline-flex items-center gap-2 h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium no-underline whitespace-nowrap text-(--ink-strong) cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-100 hover:bg-(--surface-hover)"
                type="button"
                data-do="toast:Goes to the work"
              >
                See the work
              </button>
            </div>
          </div>
          <img
            className="block w-full aspect-[4/5] rounded-[30px] object-cover max-[720px]:-order-1 max-[720px]:aspect-square"
            src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
            alt="Sanne Visser"
          />
        </div>
      </section>
    </div>
  );
}
