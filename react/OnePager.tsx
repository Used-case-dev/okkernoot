// @ts-nocheck
"use client";
/* OnePager from Okkernoot, https://okkernoot.dev/lib/#/c/OnePager. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function OnePager() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#op"),
      b = w.querySelector(".cf-1pg-t button");
    b.onclick = function () {
      var o = w.classList.toggle("is-notes");
      b.setAttribute("aria-pressed", o);
      b.textContent = o ? "Hide notes" : "Show notes";
    };
  }), []);
  return (
    <div className="okk" ref={root}>
      <div className="cf-1pg bg-(--surface)" id="op">
        <nav
          className="flex items-center gap-7 h-17 py-0 px-[clamp(18px,4vw,40px)] text-[14.5px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
        >
          <b className="text-[18px]/[22px] font-semibold tracking-[-.04em]">Studio North</b>
          <a
            className="text-inherit no-underline opacity-72 transition-opacity duration-200 ease-[ease] max-[720px]:hidden hover:opacity-100"
            href="#"
            data-do="toast:Product"
          >
            Product
          </a>
          <a
            className="text-inherit no-underline opacity-72 transition-opacity duration-200 ease-[ease] max-[720px]:hidden hover:opacity-100"
            href="#"
            data-do="toast:Price"
          >
            Price
          </a>
          <button
            className="inline-flex items-center gap-2 h-10 ml-auto py-0 px-4.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] text-(--on-action) font-medium no-underline whitespace-nowrap cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] hover:opacity-88 active:scale-97"
            type="button"
            data-do="toast:Your free studio is ready"
          >
            Start for free
          </button>
        </nav>
        <section
          className="relative grid justify-items-center px-5 pt-[clamp(36px,7vw,76px)] pb-0 text-[18px]/[27px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal]"
        >
          <span
            className="absolute left-5 top-2.5 z-4 max-w-50 py-2 px-[13px] rounded-[14px] bg-(--action) text-[13px]/[18px] text-(--on-action) font-medium text-left animate-[cfHro_.9s_var(--ease-out)_backwards] [animation-delay:calc(var(--i,0)_*_80ms)] opacity-0 scale-90 origin-[0_0] [transition:opacity_.3s,scale_.5s_var(--spring)] pointer-events-none [.cf-1pg.is-notes_&]:opacity-100 [.cf-1pg.is-notes_&]:scale-100"
          >
            1. The promise, in eight words, and one button
          </span>
          <h1
            className="max-w-215 m-0 font-normal tracking-[-.042em] text-(--ink-strong) text-balance animate-[cfHro_.9s_var(--ease-out)_backwards] [animation-delay:calc(var(--i,0)_*_80ms)] text-[length:clamp(40px,6.6vw,76px)]/none"
          >
            Your whole team on one schedule
          </h1>
          <p
            className="max-w-120 mx-0 mt-5 mb-6.5 text-balance animate-[cfHro_.9s_var(--ease-out)_backwards] [animation-delay:calc(var(--i,0)_*_80ms)]"
            style={{ "--i": "1" }}
          >
            Drag a visit to someone who has time. Their phone knows it before you let go.
          </p>
          <button
            className="inline-flex items-center gap-2 h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] text-(--on-action) font-medium no-underline whitespace-nowrap cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] animate-[cfHro_.9s_var(--ease-out)_backwards] [animation-delay:calc(var(--i,0)_*_80ms)] hover:opacity-88 active:scale-97"
            style={{ "--i": "2" }}
            type="button"
            data-do="toast:Your free studio is ready"
          >
            Start for free
          </button>
        </section>
        <section className="relative" style={{ paddingTop: "clamp(36px, 5vw, 60px)" }}>
          <span
            className="absolute left-5 top-2.5 z-4 max-w-50 py-2 px-[13px] rounded-[14px] bg-(--action) text-[13px]/[18px] text-(--on-action) font-medium text-left opacity-0 scale-90 origin-[0_0] [transition:opacity_.3s,scale_.5s_var(--spring)] pointer-events-none [font-feature-settings:normal] [.cf-1pg.is-notes_&]:opacity-100 [.cf-1pg.is-notes_&]:scale-100"
          >
            2. The product itself, large
          </span>
          <div
            className="relative w-[min(1080px,92%)] mx-auto mt-[clamp(36px,5vw,60px)] mb-0 overflow-hidden rounded-t-[24px] rounded-b-none bg-white shadow-[0_0_0_1px_var(--line),0_-30px_80px_-30px_rgba(10,10,11,.18)] animate-[cfHro_1.1s_var(--ease-out)_.25s_backwards] max-[480px]:w-[calc(100%_-_32px)]"
            style={{ marginTop: "0", borderRadius: "24px", boxShadow: "0 0 0 1px var(--line), 0 40px 80px -50px rgba(10, 10, 11, 0.35)" }}
          >
            <img
              className="block w-full max-[480px]:w-auto max-[480px]:max-w-none max-[480px]:h-90"
              src="https://okkernoot.dev/lib/media/work/schedule.jpg"
              alt="The schedule"
            />
          </div>
        </section>
        <section
          className="relative w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[15px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          style={{ paddingTop: "70px" }}
        >
          <span
            className="absolute left-5 top-2.5 z-4 max-w-50 py-2 px-[13px] rounded-[14px] bg-(--action) text-[13px]/[18px] text-(--on-action) font-medium text-left opacity-0 scale-90 origin-[0_0] [transition:opacity_.3s,scale_.5s_var(--spring)] pointer-events-none [.cf-1pg.is-notes_&]:opacity-100 [.cf-1pg.is-notes_&]:scale-100"
          >
            3. Three reasons, each with a picture
          </span>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4">
            <div
              className="relative flex flex-col justify-between aspect-[4/5] p-6 overflow-hidden rounded-[28px] text-[15px]/[20px] text-white font-medium isolate after:inset-0 after:absolute after:-z-1 after:bg-[linear-gradient(180deg,rgba(0,0,0,.35),transparent_34%,transparent_46%,rgba(0,0,0,.66))]"
            >
              <img
                className="absolute inset-0 -z-2 block size-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/barber.jpg"
                alt=""
              />
              <span className="flex justify-between" />
              <strong className="text-[38px]/[39px] font-normal tracking-[-.042em] text-balance">Nobody shows up twice</strong>
            </div>
            <div
              className="relative flex flex-col justify-between aspect-[4/5] p-6 overflow-hidden rounded-[28px] bg-[#f0efec] text-[15px]/[20px] font-medium text-[#0a0a0b] isolate"
            >
              <img
                className="static inset-0 z-0 block w-full h-auto aspect-[4/2.7] rounded-[8px] object-cover"
                src="https://okkernoot.dev/lib/media/photos/living-room.jpg"
                alt=""
              />
              <strong className="text-[38px]/[39px] font-normal tracking-[-.042em] text-balance">Clients choose their own time</strong>
              <span className="flex justify-between">At night as well</span>
            </div>
            <div
              className="relative flex flex-col justify-between aspect-[4/5] p-6 overflow-hidden rounded-[28px] bg-[#0d0d0f] text-[15px]/[20px] text-white font-medium isolate"
            >
              <span className="flex justify-between">Missed visits</span>
              <div>
                <big className="text-[132px]/[110px] font-normal tracking-[-.042em]">1</big>
                <p className="m-0 text-pretty text-[17px]/[24px] text-[rgba(255,255,255,.62)] font-normal">
                  a month. It was nine before the schedule moved to everyone's phone.
                </p>
              </div>
              <span className="flex justify-between">Home Care West</span>
            </div>
          </div>
        </section>
        <section className="relative">
          <span
            className="absolute left-5 top-2.5 z-4 max-w-50 py-2 px-[13px] rounded-[14px] bg-(--action) text-[13px]/[18px] text-(--on-action) font-medium text-left opacity-0 scale-90 origin-[0_0] [transition:opacity_.3s,scale_.5s_var(--spring)] pointer-events-none [font-feature-settings:normal] [.cf-1pg.is-notes_&]:opacity-100 [.cf-1pg.is-notes_&]:scale-100"
          >
            4. One real voice with a face
          </span>
          <figure
            className="max-w-215 my-0 mx-auto py-[clamp(50px,8vw,100px)] px-5.5 text-center"
            style={{ margin: "0 auto" }}
          >
            <blockquote
              className="mx-0 mt-0 mb-6.5 font-normal tracking-[-.042em] text-(--ink-strong) text-balance [font-feature-settings:normal] text-[length:clamp(28px,4.2vw,46px)]/[1.12]"
            >
              I used to spend Sunday evening on the schedule. Now I look at it on Monday, with coffee.
            </blockquote>
            <figcaption
              className="inline-flex items-center gap-3 text-[15px]/[21px] font-normal text-(--ink-muted) text-left [font-feature-settings:normal]"
            >
              <img
                className="size-11 rounded-full object-cover"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt=""
              />
              <span><b className="block font-medium text-(--ink-strong)">Emma Jansen</b>Planner at Home Care West</span>
            </figcaption>
          </figure>
        </section>
        <section
          className="relative w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[15px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          style={{ maxWidth: "760px" }}
        >
          <span
            className="absolute left-5 top-2.5 z-4 max-w-50 py-2 px-[13px] rounded-[14px] bg-(--action) text-[13px]/[18px] text-(--on-action) font-medium text-left opacity-0 scale-90 origin-[0_0] [transition:opacity_.3s,scale_.5s_var(--spring)] pointer-events-none [.cf-1pg.is-notes_&]:opacity-100 [.cf-1pg.is-notes_&]:scale-100"
          >
            5. The price, without a form
          </span>
          <div
            className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-3 mt-8.5"
            style={{ margin: "0" }}
          >
            <div className="flex flex-col p-6.5 rounded-[30px] bg-(--surface-sunk)">
              <h3
                className="m-0 text-(--ink-strong) text-balance leading-[25px] font-medium tracking-[-.02em] text-[17px]!"
              >
                Start
              </h3>
              <strong
                className="block mx-0 mt-5 mb-0.5 text-[52px]/[56px] font-normal tracking-[-.042em] text-(--ink-strong) tabular-nums"
              >
                $0
              </strong>
              <span>For as long as you want</span>
              <ul className="grid flex-1 gap-[11px] mx-0 mt-6 mb-7.5 p-0 list-none [align-content:start]">
                <li className="flex gap-2.5 text-(--ink)">
                  <svg
                    className="mt-[3px]"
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
                    <path d="m5 12.5 4.5 4.500L19 7.5" />
                  </svg>10 bookings a month
                </li>
                <li className="flex gap-2.5 text-(--ink)">
                  <svg
                    className="mt-[3px]"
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
                    <path d="m5 12.5 4.5 4.500L19 7.5" />
                  </svg>Your own page
                </li>
              </ul>
              <button
                className="inline-flex items-center justify-center justify-self-start self-start gap-2 h-11.5 w-auto py-0 px-6 rounded-full border-0 bg-(--surface-raised) text-[15px]/[20px] font-medium no-underline whitespace-nowrap text-(--ink-strong) cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] hover:opacity-88 active:scale-97"
                type="button"
                data-do="toast:Your free studio is ready"
              >
                Start for free
              </button>
            </div>
            <div className="flex flex-col p-6.5 rounded-[30px] bg-(--action) text-[rgba(255,255,255,.62)]">
              <h3
                className="m-0 text-balance leading-[25px] font-medium tracking-[-.02em] text-(--on-action) text-[17px]!"
              >
                Studio
              </h3>
              <strong
                className="block mx-0 mt-5 mb-0.5 text-[52px]/[56px] font-normal tracking-[-.042em] tabular-nums text-(--on-action)"
              >
                $39
              </strong>
              <span>per month</span>
              <ul className="grid flex-1 gap-[11px] mx-0 mt-6 mb-7.5 p-0 list-none [align-content:start]">
                <li className="flex gap-2.5 text-(--on-action)">
                  <svg
                    className="mt-[3px]"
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
                    <path d="m5 12.5 4.5 4.500L19 7.5" />
                  </svg>Unlimited bookings
                </li>
                <li className="flex gap-2.5 text-(--on-action)">
                  <svg
                    className="mt-[3px]"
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
                    <path d="m5 12.5 4.5 4.500L19 7.5" />
                  </svg>Payments and invoices
                </li>
              </ul>
              <button
                className="inline-flex items-center justify-center justify-self-start self-start gap-2 h-11.5 w-auto py-0 px-6 rounded-full border-0 bg-(--on-action) text-[15px]/[20px] font-medium no-underline whitespace-nowrap text-(--action) cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] hover:opacity-88 active:scale-97"
                type="button"
                data-do="toast:14 days for free"
              >
                Try 14 days
              </button>
            </div>
          </div>
        </section>
        <section
          className="relative grid justify-items-center gap-6 py-[clamp(50px,8vw,100px)] px-5 text-center"
        >
          <span
            className="absolute left-5 top-2.5 z-4 max-w-50 py-2 px-[13px] rounded-[14px] bg-(--action) text-[13px]/[18px] text-(--on-action) font-medium text-left opacity-0 scale-90 origin-[0_0] [transition:opacity_.3s,scale_.5s_var(--spring)] pointer-events-none [font-feature-settings:normal] [.cf-1pg.is-notes_&]:opacity-100 [.cf-1pg.is-notes_&]:scale-100"
          >
            6. The promise again, and the same button
          </span>
          <h2
            className="max-w-175 m-0 font-normal tracking-[-.042em] text-(--ink-strong) text-balance [font-feature-settings:normal] text-[length:clamp(36px,6vw,68px)]/none"
          >
            Take your Sunday evening back
          </h2>
          <button
            className="inline-flex items-center gap-2 h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] text-(--on-action) font-medium no-underline whitespace-nowrap cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] [font-feature-settings:normal] hover:opacity-88 active:scale-97"
            type="button"
            data-do="toast:Your free studio is ready"
          >
            Start for free
          </button>
        </section>
        <div className="cf-1pg-t sticky bottom-4 z-8 flex justify-center pointer-events-none">
          <button
            className="h-10.5 py-0 px-4.5 rounded-full border-0 bg-[rgba(24,24,28,.34)] text-white text-[14px]/[20px] font-medium [backdrop-filter:blur(22px)_saturate(1.6)] shadow-[inset_0_0_0_1px_rgba(255,255,255,.14),inset_0_1px_0_rgba(255,255,255,.22),0_18px_40px_-20px_rgba(0,0,0,.5)] pointer-events-auto cursor-pointer [font-feature-settings:normal]"
            type="button"
            aria-pressed="false"
          >
            Show notes
          </button>
        </div>
      </div>
    </div>
  );
}
