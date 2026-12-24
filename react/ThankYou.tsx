// @ts-nocheck
"use client";
/* ThankYou from Okkernoot, https://okkernoot.dev/lib/#/c/ThankYou. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";

export function ThankYou() {
  return (
    <div className="okk" data-okk="ThankYou">
      <div
        className="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip max-[480px]:[&:has(>.cf-thx)]:p-0 max-[480px]:[&:has(>.cf-thx)]:items-stretch max-[480px]:[&:has(>.cf-thx)]:justify-items-stretch max-[480px]:[&:has(>.cf-thx)]:min-h-0!"
        style={{ minHeight: "640px" }}
      >
        <div
          className="cf-thx w-[min(420px,100%)] px-7.5 pt-8.5 pb-6.5 rounded-[38px] bg-(--surface-raised) text-[15px]/[22px] text-center font-normal text-(--ink-muted) shadow-(--shadow-pop) [font-feature-settings:normal] max-[480px]:rounded-none max-[480px]:w-full max-[480px]:shadow-none max-[480px]:px-6 max-[480px]:min-h-160 max-[480px]:pt-10 max-[480px]:pb-7 max-[480px]:flex max-[480px]:flex-col max-[480px]:items-center max-[480px]:justify-center max-[480px]:bg-transparent max-[480px]:bg-none"
        >
          <svg className="size-21.5" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle
              className="fill-(--action) origin-[center] animate-[cfThA_.7s_var(--spring-bounce)_backwards]"
              cx="24"
              cy="24"
              r="23"
            />
            <path
              className="[stroke-dasharray:1] animate-[cfThB_.5s_var(--ease-out)_.35s_backwards]"
              pathLength="1"
              d="m15.500 24.500 6 6L33 18.500"
              stroke="var(--on-action)"
              strokeWidth="2.800"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h1
            className="mx-0 mt-5 mb-1.5 text-[34px]/[38px] font-normal tracking-[-.042em] text-(--ink-strong)"
          >
            You are in
          </h1>
          <p className="mx-0 mt-0 mb-5.5">We sent the receipt to sanne@studionorth.com.</p>
          <dl
            className="grid grid-cols-[auto_1fr] gap-y-[9px] gap-x-5 mx-0 mt-0 mb-5.5 py-4.5 px-5 rounded-[22px] bg-(--surface-sunk) text-left max-[480px]:w-full"
          >
            <dt>Studio, one year</dt>
            <dd className="m-0 text-right text-(--ink-strong)">$384.00</dd>
            <dt>Order</dt>
            <dd className="m-0 text-right text-(--ink-strong)">20481</dd>
            <dt>Renews on</dt>
            <dd className="m-0 text-right text-(--ink-strong)">December 22, 2027</dd>
          </dl>
          <button
            data-part="open-your-studio"
            className="relative inline-flex items-center justify-center gap-[9px] h-11.5 w-auto py-0 px-7 rounded-full border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
            type="button"
            data-do="toast:Opens your studio"
          >
            Open your studio
          </button>
          <button
            data-part="download-receipt"
            className="relative inline-flex items-center justify-center gap-[9px] h-11.5 w-full py-0 px-2 rounded-full border-0 bg-transparent bg-none text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:text-(--ink-muted) disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
            type="button"
            style={{ marginTop: "4px" }}
            data-do="toast:receipt-20481.pdf is saved"
          >
            Download receipt
          </button>
        </div>
      </div>
    </div>
  );
}
