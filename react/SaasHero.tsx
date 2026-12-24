// @ts-nocheck
"use client";
/* SaasHero from Okkernoot, https://okkernoot.dev/lib/#/c/SaasHero. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";

export function SaasHero() {
  return (
    <div className="okk" data-okk="SaasHero">
      <section className="overflow-hidden bg-(--surface)">
        <nav
          className="flex items-center gap-7 h-17 py-0 px-[clamp(18px,4vw,40px)] text-[14.5px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
        >
          <b className="text-[18px]/[22px] font-semibold tracking-[-.04em]">Studio North</b>
          <a
            className="text-inherit no-underline opacity-72 transition-opacity duration-200 ease-[ease] max-[720px]:hidden hover:opacity-100"
            data-part="product"
            href="#"
            data-do="toast:Product"
          >
            Product
          </a>
          <a
            className="text-inherit no-underline opacity-72 transition-opacity duration-200 ease-[ease] max-[720px]:hidden hover:opacity-100"
            data-part="prices"
            href="#"
            data-do="toast:Prices"
          >
            Prices
          </a>
          <a
            className="text-inherit no-underline opacity-72 transition-opacity duration-200 ease-[ease] max-[720px]:hidden hover:opacity-100"
            data-part="customers"
            href="#"
            data-do="toast:Customers"
          >
            Customers
          </a>
          <button
            data-part="start-for-free"
            className="inline-flex items-center gap-2 h-10 ml-auto py-0 px-4.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] text-(--on-action) font-medium no-underline whitespace-nowrap cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] hover:opacity-88 active:scale-97"
            type="button"
            data-do="toast:Your free studio is ready"
          >
            Start for free
          </button>
        </nav>
        <div
          className="grid justify-items-center px-5 pt-[clamp(36px,7vw,76px)] pb-0 text-[18px]/[27px] text-center font-normal text-(--ink-muted) [font-feature-settings:normal]"
        >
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
            data-part="try-free"
            className="inline-flex items-center gap-2 h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] text-(--on-action) font-medium no-underline whitespace-nowrap cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] animate-[cfHro_.9s_var(--ease-out)_backwards] [animation-delay:calc(var(--i,0)_*_80ms)] hover:opacity-88 active:scale-97"
            style={{ "--i": "2" }}
            type="button"
            data-do="toast:Your free studio is ready"
          >
            Try it for free
          </button>
        </div>
        <div
          className="relative w-[min(1080px,92%)] mx-auto mt-[clamp(36px,5vw,60px)] mb-0 overflow-hidden rounded-t-[24px] rounded-b-none bg-white shadow-[0_0_0_1px_var(--line),0_-30px_80px_-30px_rgba(10,10,11,.18)] animate-[cfHro_1.1s_var(--ease-out)_.25s_backwards] max-[480px]:w-[calc(100%_-_32px)]"
          id="hs"
        >
          <picture>
            <source
              media="(max-width: 520px)"
              srcSet="https://okkernoot.dev/lib/media/shots/team-schedule-phone.webp"
            />
            <img
              className="block w-full max-[480px]:w-auto max-[480px]:max-w-none max-[480px]:h-90"
              src="https://okkernoot.dev/lib/media/shots/team-schedule.webp"
              alt="The schedule of a care team: five people, their visits and one that still needs someone"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </picture>
        </div>
      </section>
    </div>
  );
}
