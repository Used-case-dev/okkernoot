// @ts-nocheck
"use client";
/* StackPicker from Okkernoot, https://okkernoot.dev/lib/#/c/StackPicker. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";

export function StackPicker() {
  return (
    <div className="okk" data-okk="StackPicker">
      <section className="grid justify-items-center gap-11 py-14 px-5 text-center">
        <h2
          className="m-0 font-normal tracking-[-.042em] text-(--ink-strong) [font-feature-settings:normal] text-[length:clamp(34px,5vw,54px)]/[1.04]"
        >
          Design partner for<span className="block text-(--ink-faint)">people who build</span>
        </h2>
        <div
          className="flex flex-wrap justify-center gap-3.5 max-[560px]:mx-auto max-[560px]:gap-2.5 max-[560px]:grid max-[560px]:grid-cols-2 max-[560px]:w-full max-[560px]:max-w-90"
        >
          <a
            className="relative flex flex-col items-center justify-end w-49 h-59 pb-5 rounded-[32px] bg-(--surface-sunk) text-[16px]/[22px] font-medium text-(--ink-strong) no-underline [transition:background-color_.3s,scale_.5s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:scale-97 max-[560px]:w-auto!"
            data-part="work"
            href="#"
            data-do="toast:Opens the work"
          >
            <img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/work/wallet.jpg"
              alt=""
            /><img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/work/schedule.jpg"
              alt=""
            /><img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/work/pass.jpg"
              alt=""
            />Work
          </a>
          <a
            className="relative flex flex-col items-center justify-end w-49 h-59 pb-5 rounded-[32px] bg-(--surface-sunk) text-[16px]/[22px] font-medium text-(--ink-strong) no-underline [transition:background-color_.3s,scale_.5s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:scale-97 max-[560px]:w-auto!"
            data-part="prints"
            href="#"
            data-do="toast:Opens the prints"
          >
            <img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/art/moire.jpg"
              alt=""
            /><img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/art/field.jpg"
              alt=""
            /><img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/art/halftone.jpg"
              alt=""
            />Prints
          </a>
          <a
            className="relative flex flex-col items-center justify-end w-49 h-59 pb-5 rounded-[32px] bg-(--surface-sunk) text-[16px]/[22px] font-medium text-(--ink-strong) no-underline [transition:background-color_.3s,scale_.5s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:scale-97 max-[560px]:w-auto!"
            data-part="people"
            href="#"
            data-do="toast:Opens about us"
          >
            <img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg"
              alt=""
            /><img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/photos/head-lina.jpg"
              alt=""
            /><img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
              alt=""
            />People
          </a>
          <a
            className="relative flex flex-col items-center justify-end w-49 h-59 pb-5 rounded-[32px] bg-(--surface-sunk) text-[16px]/[22px] font-medium text-(--ink-strong) no-underline [transition:background-color_.3s,scale_.5s_var(--spring)] [font-feature-settings:normal] hover:bg-(--surface-hover) active:scale-97 max-[560px]:w-auto!"
            data-part="clients"
            href="#"
            data-do="toast:Opens the clients"
          >
            <img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/photos/bread.jpg"
              alt=""
            /><img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/photos/barber.jpg"
              alt=""
            /><img
              className="absolute left-1/2 top-11 w-23 h-29 -ml-11.5 rounded-[16px] object-cover shadow-[0_0_0_3px_#fff,0_12px_24px_-10px_rgba(10,10,11,.4)] transition-[transform] duration-700 ease-(--spring) max-[560px]:w-19.5 max-[560px]:h-25 max-[560px]:ml-[-39px] max-[560px]:top-12.5 [&:nth-child(1)]:transform-[rotate(-9deg)_translateX(-18px)] [&:nth-child(2)]:transform-[rotate(7deg)_translateX(18px)] [a:hover_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:focus-visible_&:nth-child(1)]:transform-[rotate(-17deg)_translate(-36px,2px)] [a:hover_&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:focus-visible_&&:nth-child(2)]:transform-[rotate(16deg)_translate(36px,2px)] [a:hover_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)] [a:focus-visible_&&:nth-child(3)]:transform-[translateY(-12px)_scale(1.04)]"
              src="https://okkernoot.dev/lib/media/photos/bike-shop.jpg"
              alt=""
            />Clients
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            data-part="plan-call"
            className="inline-flex items-center gap-2 h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] text-(--on-action) font-medium no-underline whitespace-nowrap cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] [font-feature-settings:normal] hover:opacity-88 active:scale-97"
            type="button"
            data-do="toast:Opens the calendar"
          >
            Plan a call
          </button>
          <button
            data-part="copy-mail-address"
            className="inline-flex items-center gap-2 h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium no-underline whitespace-nowrap text-(--ink-strong) cursor-pointer [transition:opacity_.2s,background-color_.2s,scale_.4s_var(--spring)] [font-feature-settings:normal] active:scale-97 hover:opacity-100 hover:bg-(--surface-hover)"
            type="button"
            data-do="copy:hello@studionorth.com"
          >
            Copy mail address
          </button>
        </div>
      </section>
    </div>
  );
}
