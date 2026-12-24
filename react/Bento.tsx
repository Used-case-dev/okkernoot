// @ts-nocheck
"use client";
/* Bento from Okkernoot, https://okkernoot.dev/lib/#/c/Bento. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";

export function Bento() {
  return (
    <div className="okk" data-okk="Bento">
      <section
        className="w-full max-w-280 my-0 mx-auto p-[clamp(20px,4vw,40px)] text-[15px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        style={{ paddingTop: "44px" }}
      >
        <h2
          className="m-0 text-(--ink-strong) font-normal text-balance tracking-[-.042em] text-[length:clamp(28px,3.8vw,42px)]/[1.08]"
          style={{ maxWidth: "560px" }}
        >
          Everything a studio does before nine
        </h2>
        <div
          className="grid grid-cols-6 gap-3.5 mt-8.5 [grid-auto-rows:210px] max-[800px]:grid-cols-[1fr] max-[800px]:[grid-auto-rows:auto]"
        >
          <div
            className="a relative flex flex-col col-span-4 row-span-2 p-6 overflow-hidden rounded-[30px] bg-(--surface-sunk) max-[800px]:min-h-100 max-[800px]:col-[auto]!"
          >
            <h3
              className="m-0 text-(--ink-strong) text-balance font-medium tracking-[-.02em] text-[18px]/[24px]!"
            >
              One schedule for everyone
            </h3>
            <p className="m-0 text-pretty text-[15px]/[22px]">Drag a visit to someone who has time.</p>
            <div
              className="absolute left-6 top-27 -right-15 bottom-0 overflow-hidden rounded-b-none rounded-tl-[18px] rounded-tr-none shadow-[0_0_0_1px_var(--line),0_20px_50px_-20px_rgba(10,10,11,.3)]"
            >
              <img
                className="block size-full object-cover object-[18%_40%] transition-[scale] duration-1400 ease-(--ease-out) max-[480px]:w-auto max-[480px]:max-w-none max-[480px]:h-80 max-[480px]:object-cover max-[480px]:object-[0_0] [.a:hover_&]:scale-103"
                src="https://okkernoot.dev/lib/media/work/schedule.jpg"
                alt="The schedule"
              />
            </div>
          </div>
          <div
            className="relative flex flex-col col-span-2 row-span-2 p-6 overflow-hidden rounded-[30px] bg-(--surface-sunk) max-[800px]:min-h-82.5 max-[800px]:col-[auto]!"
          >
            <h3
              className="m-0 text-(--ink-strong) text-balance font-medium tracking-[-.02em] text-[18px]/[24px]!"
            >
              Your team knows it first
            </h3>
            <p className="m-0 text-pretty text-[15px]/[22px]">A message on their phone, not in a group chat.</p>
            <div className="grid gap-2 mt-auto">
              <span
                className="flex items-center gap-2.5 py-[11px] px-3.5 rounded-[8px] bg-(--surface-raised) text-[14px]/[20px] text-(--ink-strong) font-medium shadow-[0_1px_2px_rgba(10,10,11,.05)]"
              >
                <img
                  className="block size-6.5 rounded-full"
                  src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                  alt=""
                />Emma is on her way<em className="ml-auto text-[13px]/[18px] font-normal text-(--ink-muted) not-italic">8:12</em>
              </span>
              <span
                className="flex items-center gap-2.5 py-[11px] px-3.5 rounded-[8px] bg-(--surface-raised) text-[14px]/[20px] text-(--ink-strong) font-medium shadow-[0_1px_2px_rgba(10,10,11,.05)]"
              >
                <img
                  className="block size-6.5 rounded-full"
                  src="https://okkernoot.dev/lib/media/photos/head-david.jpg"
                  alt=""
                />David took Mr. Klein<em className="ml-auto text-[13px]/[18px] font-normal text-(--ink-muted) not-italic">8:15</em>
              </span>
              <span
                className="flex items-center gap-2.5 py-[11px] px-3.5 rounded-[8px] bg-(--surface-raised) text-[14px]/[20px] text-(--ink-strong) font-medium shadow-[0_1px_2px_rgba(10,10,11,.05)]"
              >
                <img
                  className="block size-6.5 rounded-full"
                  src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
                  alt=""
                />Lina is done<em className="ml-auto text-[13px]/[18px] font-normal text-(--ink-muted) not-italic">8:40</em>
              </span>
            </div>
          </div>
          <div
            className="relative flex flex-col col-span-3 p-6 overflow-hidden rounded-[30px] text-[rgba(255,255,255,.6)] [background:var(--night,#111113)] max-[800px]:min-h-55 max-[800px]:col-[auto]!"
          >
            <h3 className="m-0 text-balance font-medium tracking-[-.02em] text-white text-[18px]/[24px]!">Missed visits a month</h3>
            <p className="m-0 text-pretty text-[15px]/[22px]">It was nine.</p>
            <div className="mt-auto text-[76px]/[70px] font-normal tracking-[-.042em] text-white">1</div>
          </div>
          <div
            className="relative flex flex-col col-span-3 p-6 overflow-hidden rounded-[30px] bg-(--surface-sunk) max-[800px]:min-h-55 max-[800px]:col-[auto]!"
          >
            <h3
              className="m-0 text-(--ink-strong) text-balance font-medium tracking-[-.02em] text-[18px]/[24px]!"
            >
              Works with what you use
            </h3>
            <p className="m-0 text-pretty text-[15px]/[22px]">Connected in one minute.</p>
            <div className="flex gap-2.5 -mx-6 mt-auto -mb-6 px-6 pt-0 pb-6">
              <i
                className="grid items-center justify-items-center size-13 rounded-[8px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.06)]"
              >
                <img
                  className="block"
                  src="https://okkernoot.dev/lib/media/brands-color/googlecalendar.svg"
                  width="24"
                  height="24"
                  alt=""
                />
              </i>
              <i
                className="grid items-center justify-items-center size-13 rounded-[8px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.06)]"
              >
                <img
                  className="block"
                  src="https://okkernoot.dev/lib/media/brands-color/slack.svg"
                  width="24"
                  height="24"
                  alt=""
                />
              </i>
              <i
                className="grid items-center justify-items-center size-13 rounded-[8px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.06)]"
              >
                <img
                  className="block"
                  src="https://okkernoot.dev/lib/media/brands-color/stripe.svg"
                  width="24"
                  height="24"
                  alt=""
                />
              </i>
              <i
                className="grid items-center justify-items-center size-13 rounded-[8px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.06)]"
              >
                <img
                  className="block"
                  src="https://okkernoot.dev/lib/media/brands-color/gmail.svg"
                  width="24"
                  height="24"
                  alt=""
                />
              </i>
              <i
                className="grid items-center justify-items-center size-13 rounded-[8px] bg-(--surface-raised) shadow-[0_1px_2px_rgba(10,10,11,.06)]"
              >
                <img
                  className="block"
                  src="https://okkernoot.dev/lib/media/brands-color/notion.svg"
                  width="24"
                  height="24"
                  alt=""
                />
              </i>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
