// @ts-nocheck
"use client";
/* Navbars from Okkernoot, https://okkernoot.dev/lib/#/c/Navbars. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";

export function Navbars() {
  return (
    <div className="okk">
      <div
        className="grid grid-cols-[minmax(0,1fr)] gap-4.5 py-7 px-[clamp(14px,3vw,28px)] text-[14.5px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
      >
        <div
          className="flex items-center gap-1.5 min-h-16 py-0 pr-3 pl-5.5 rounded-[26px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.05),0_0_0_1px_var(--line)] max-[760px]:min-w-0 max-[760px]:pl-4.5"
        >
          <b className="mr-3.5 text-[18px]/[22px] font-semibold tracking-[-.04em]">Studio North</b>
          <a
            className="py-[9px] px-[13px] rounded-full text-(--ink-muted) no-underline transition-[color,background-color] duration-200 ease-[ease] max-[760px]:hidden hover:text-(--ink-strong) [&[aria-current]]:text-(--ink-strong)"
            href="#"
            aria-current="page"
            data-do="toast:Work"
          >
            Work
          </a>
          <a
            className="py-[9px] px-[13px] rounded-full text-(--ink-muted) no-underline transition-[color,background-color] duration-200 ease-[ease] max-[760px]:hidden hover:text-(--ink-strong) [&[aria-current]]:text-(--ink-strong)"
            href="#"
            data-do="toast:Prices"
          >
            Prices
          </a>
          <a
            className="py-[9px] px-[13px] rounded-full text-(--ink-muted) no-underline transition-[color,background-color] duration-200 ease-[ease] max-[760px]:hidden hover:text-(--ink-strong) [&[aria-current]]:text-(--ink-strong)"
            href="#"
            data-do="toast:About"
          >
            About
          </a>
          <span className="ml-auto" />
          <button
            className="relative inline-flex items-center justify-center gap-[9px] h-10 py-0 px-4.5 rounded-full border-0 bg-transparent bg-none font-medium text-(--ink-strong) whitespace-nowrap text-[14.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:text-(--ink-muted) disabled:opacity-35 disabled:cursor-not-allowed max-[760px]:hidden"
            type="button"
            data-do="toast:Opens sign in"
          >
            Sign in
          </button>
          <button
            className="relative inline-flex items-center justify-center gap-[9px] h-10 py-0 px-4.5 rounded-full border-0 bg-(--action) font-medium whitespace-nowrap text-(--on-action) text-[14.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed"
            type="button"
            data-do="toast:Your free studio is ready"
          >
            Start for free
          </button>
        </div>
        <div
          className="flex items-center justify-between gap-1.5 min-h-16 py-0 pr-3 pl-5.5 rounded-[26px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.05),0_0_0_1px_var(--line)] max-[760px]:min-w-0 max-[760px]:pl-4.5"
        >
          <span className="flex-1 flex gap-0.5 last:justify-end">
            <a
              className="py-[9px] px-[13px] rounded-full text-(--ink-muted) no-underline transition-[color,background-color] duration-200 ease-[ease] max-[760px]:hidden hover:text-(--ink-strong) [&[aria-current]]:text-(--ink-strong)"
              href="#"
              data-do="toast:Lamps"
            >
              Lamps
            </a>
            <a
              className="py-[9px] px-[13px] rounded-full text-(--ink-muted) no-underline transition-[color,background-color] duration-200 ease-[ease] max-[760px]:hidden hover:text-(--ink-strong) [&[aria-current]]:text-(--ink-strong)"
              href="#"
              data-do="toast:Chairs"
            >
              Chairs
            </a>
            <a
              className="py-[9px] px-[13px] rounded-full text-(--ink-muted) no-underline transition-[color,background-color] duration-200 ease-[ease] max-[760px]:hidden hover:text-(--ink-strong) [&[aria-current]]:text-(--ink-strong)"
              href="#"
              data-do="toast:Journal"
            >
              Journal
            </a>
          </span>
          <b className="m-0 text-[18px]/[22px] font-semibold tracking-[-.04em]">GLOBE</b>
          <span className="flex-1 flex gap-0.5 last:justify-end">
            <button
              className="relative inline-flex items-center justify-center gap-[9px] size-10 p-0 rounded-full border-0 bg-transparent bg-none font-medium text-(--ink-strong) whitespace-nowrap text-[14.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 disabled:opacity-35 disabled:cursor-not-allowed"
              type="button"
              aria-label="Search"
              data-do="toast:Opens search"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4-4" />
              </svg>
            </button>
            <button
              className="relative inline-flex items-center justify-center gap-[9px] size-10 p-0 rounded-full border-0 bg-(--surface-chip) font-medium text-(--ink-strong) whitespace-nowrap text-[14.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed"
              type="button"
              aria-label="Bag"
              data-do="toast:Your bag is empty"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 8h12l1 12H5z" />
                <path d="M9 10V7a3 3 0 0 1 6 0v3" />
              </svg>
            </button>
          </span>
        </div>
        <div
          className="flex items-center gap-1.5 min-h-16 py-0 pr-3 pl-5.5 rounded-[26px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.05),0_0_0_1px_var(--line)] max-[760px]:min-w-0 max-[760px]:pl-4.5"
        >
          <b className="mr-3.5 text-[18px]/[22px] font-semibold tracking-[-.04em]">Harbor</b>
          <label
            className="flex-1 flex items-center gap-2.5 max-w-95 h-10.5 my-0 mx-auto py-0 px-4 rounded-full bg-(--surface-chip) text-(--ink-muted) max-[760px]:min-w-0 max-[760px]:max-w-none"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              className="flex-1 min-w-0 border-0 bg-transparent bg-none text-[14.5px]/[20px] font-normal text-(--ink-strong) outline-none"
              type="search"
              placeholder="Bikes, parts and repairs"
              aria-label="Search"
            />
          </label>
          <button
            className="relative inline-flex items-center justify-center gap-[9px] size-10 p-0 rounded-full border-0 bg-transparent bg-none font-medium text-(--ink-strong) whitespace-nowrap text-[14.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 disabled:opacity-35 disabled:cursor-not-allowed"
            type="button"
            aria-label="Messages"
            data-do="toast:Nothing new"
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
              <path d="M10 20.500h4" />
            </svg>
          </button>
          <span
            className="relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] ml-1.5 rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] [--s:40px] text-[length:calc(var(--s,48px)_*_.36)]/none"
          >
            <img
              className="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-joris.jpg"
              alt="Joris"
            />
          </span>
        </div>
        <div
          className="flex items-center gap-1.5 min-h-16 py-0 pr-3 pl-5.5 rounded-[26px] bg-[#111113] text-white shadow-none max-[760px]:min-w-0 max-[760px]:pl-4.5"
        >
          <b className="mr-3.5 text-[18px]/[22px] font-semibold tracking-[-.04em]">north</b>
          <a
            className="py-[9px] px-[13px] rounded-full no-underline transition-[color,background-color] duration-200 ease-[ease] max-[760px]:hidden [&[aria-current]]:text-(--ink-strong) [&&&]:text-[rgba(255,255,255,.62)] [&&]:hover:text-white"
            href="#"
            data-do="toast:Trips"
          >
            Trips
          </a>
          <a
            className="py-[9px] px-[13px] rounded-full no-underline transition-[color,background-color] duration-200 ease-[ease] max-[760px]:hidden [&[aria-current]]:text-(--ink-strong) [&&&]:text-[rgba(255,255,255,.62)] [&&]:hover:text-white"
            href="#"
            data-do="toast:Boats"
          >
            Boats
          </a>
          <a
            className="py-[9px] px-[13px] rounded-full no-underline transition-[color,background-color] duration-200 ease-[ease] max-[760px]:hidden [&[aria-current]]:text-(--ink-strong) [&&&]:text-[rgba(255,255,255,.62)] [&&]:hover:text-white"
            href="#"
            data-do="toast:Stories"
          >
            Stories
          </a>
          <span className="ml-auto" />
          <button
            className="relative inline-flex items-center justify-center gap-[9px] h-10 py-0 px-4.5 rounded-full border-0 bg-white font-medium whitespace-nowrap text-[14.5px]/[20px] text-[#0a0a0b] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed"
            type="button"
            data-do="toast:Opens the calendar"
          >
            Book
          </button>
        </div>
      </div>
    </div>
  );
}
