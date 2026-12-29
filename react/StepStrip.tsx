// @ts-nocheck
"use client";
/* StepStrip from Okkernoot, https://okkernoot.dev/lib/#/c/StepStrip. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function StepStrip() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    const s = query(".x-strip"),
      o = s.querySelector("ol"),
      k = s.querySelector(".x-strip-k"),
      [a, b] = s.querySelectorAll(".x-strip-p button");
    o.innerHTML = [
      ["Tap the jars that are running low. We remember your size.", "jar-reach"],
      ["We fill them from big drums in Zwolle. No plastic.", "jars-fill"],
      ["The box fits through the letterbox, no need to be home.", "mailbox"],
      ["Empties go back in the same box. The sticker is included.", "box-closed"],
      ["We wash and refill them. Thirty times on average.", "jars-ready"],
    ]
      .map(
        ([t, i], n) => `<li><b>Step ${n + 1} of 5</b><p>${t}</p><img src="https://okkernoot.dev/lib/media/art/line/${i}.webp" alt=""></li>`,
      )
      .join("");
    let n = 0;
    const max = () => 5 - Math.round(k.clientWidth / o.children[0].clientWidth),
      place = (d) => {
        n = Math.max(0, Math.min(max(), n + d));
        s.style.setProperty("--n", n);
        a.disabled = !n;
        b.disabled = n >= max();
      };
    a.onclick = () => place(-1);
    b.onclick = () => place(1);
    s.querySelector(".x-strip-n button").onclick = (e) => e.currentTarget.closest(".x-strip-n").classList.add("gone");
    let m = 0;
    s.querySelector("[data-m]").onclick = () => (s.querySelector("nav i").textContent = ++m);
    s.querySelectorAll("[data-w]").forEach((w, i) => (w.onclick = () => place(i ? 5 : -5)));
  }), []);
  return (
    <div className="okk" data-okk="StepStrip" ref={root}>
      <section
        className="cf-k cf-kd x-strip py-12 px-6 bg-(--surface) text-(--ink-strong) max-[760px]:p-3 [&_ol]:flex [&_ol]:h-full [&_ol]:transition-[transform] [&_ol]:duration-650 [&_ol]:ease-[cubic-bezier(0.3,0.9,0.2,1)] [&_ol]:transform-[translateX(calc(var(--n,0)_*_-100%_/_var(--c,3)))] [&_li]:px-5 [&_li]:flex-[0_0_calc(100%_/_var(--c,3))] [&_li]:pt-6 [&_li]:pb-20 [&_li]:flex [&_li]:flex-col [&_li]:shadow-[inset_1px_0_0_#00000012] max-[760px]:[&_ol]:flex-col max-[760px]:[&&_ol]:transform-none max-[760px]:[&&_li]:py-5 max-[760px]:[&&_li]:px-4 max-[760px]:[&&_li]:flex-none max-[760px]:[&&_li]:shadow-none [&_nav_b]:inset-x-0 [&_nav_b]:absolute [&_nav_b]:text-center [&_nav_b]:text-[24px] [&_nav_b]:font-medium [&_nav_b]:tracking-[-.025em] [&_nav_b]:pointer-events-none [&_li_b]:block [&&_li_b]:text-[16px] [&_li_b]:font-medium [&_li_b]:mb-2 [&_li_p]:text-[14px]/[1.42] [&_li_p]:text-(--ink-muted) [&_li_img]:mx-auto [&_li_img]:mt-auto [&_li_img]:mb-0 [&_li_img]:w-full [&_li_img]:h-52.5 [&_li_img]:object-contain [&_li_img]:object-[50%_100%] max-[760px]:[&&_li_img]:h-47.5 max-[760px]:[&&_li_img]:mt-4 max-[760px]:[&&_li_img]:object-[50%_50%] max-[760px]:[&_nav_[data-w]]:hidden"
      >
        <div
          className="relative grid w-[min(960px,100%)] h-138 m-auto overflow-hidden rounded-[24px] bg-(--surface-sunk) [grid-template:auto_1fr/210px_minmax(0,1fr)] max-[940px]:[--c:2] max-[760px]:h-auto max-[760px]:[grid-template:auto_auto_auto/1fr] max-[760px]:pb-5"
        >
          <nav
            className="flex col-span-full items-center gap-5 h-15 py-0 px-6 text-[14px] max-[760px]:py-0 max-[760px]:px-4"
          >
            <button
              className="last:gap-2 last:ml-auto [&&]:last:flex last:items-center"
              data-part="shop"
              data-w=""
            >
              Shop
            </button>
            <button
              className="last:gap-2 last:ml-auto [&&]:last:flex last:items-center"
              data-part="story"
              data-w=""
            >
              Story
            </button>
            <b>jarful</b>
            <button
              className="last:gap-2 last:ml-auto [&&]:last:flex last:items-center"
              data-part="basket"
              data-m=""
            >
              Basket<i
                className="grid items-center justify-items-center min-w-5.5 h-5.5 rounded-[50%] bg-[#58d65c] not-italic text-[12px] font-medium"
              >
                0
              </i>
            </button>
          </nav>
          <div
            className="flex flex-col justify-between py-6 pr-0 pl-6 max-[760px]:px-4 max-[760px]:pt-3 max-[760px]:pb-1.5"
          >
            <h2 className="text-[32px]/[1.1]">How it works</h2>
            <div
              className="x-strip-n w-46.5 p-3 bg-[#fbf6a4] text-[14px]/[1.4] text-[#17171a] transform-[rotate(-1.5deg)] shadow-[0_12px_16px_-14px_#0006] [transition:transform_0.5s_cubic-bezier(0.4,0,0.2,1),opacity_0.3s] max-[760px]:hidden [&.gone]:transform-[translate(-40px,60px)_rotate(-14deg)] [&.gone]:opacity-0 [&.gone]:pointer-events-none"
            >
              Jar broken? Put it in the glass bin and ask for a new one. It costs nothing.{" "}<div className="flex justify-between items-center mt-4">
                <svg
                  className="flex-none size-[19px] fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 4h8v3H8ZM7 7h10v12.5H7ZM11 11l2.5 2-3 2 2 2" />
                </svg>
                <button data-part="remove-the-note" aria-label="Remove the note" title="Remove">
                  <svg
                    className="flex-none size-[19px] fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 7l10 10M17 7 7 17" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <div
            className="x-strip-k overflow-hidden [[data-theme=dark]_&_img]:[filter:invert(1)] [[data-theme=dark]_&_img]:mix-blend-screen"
          >
            <ol />
          </div>
          <div className="x-strip-p absolute right-4.5 bottom-4 flex gap-1.5 max-[760px]:hidden">
            <button
              className="grid items-center justify-items-center size-11 rounded-full bg-(--surface-sunk) [transition:opacity_0.3s,background_0.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-chip) disabled:opacity-35 disabled:pointer-events-none"
              data-part="previous-step"
              aria-label="Previous step"
              disabled
            >
              <svg
                className="flex-none size-5 fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 24 24"
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              className="grid items-center justify-items-center size-11 rounded-full bg-(--surface-sunk) [transition:opacity_0.3s,background_0.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-chip) disabled:opacity-35 disabled:pointer-events-none"
              data-part="next-step"
              aria-label="Next step"
            >
              <svg
                className="flex-none size-5 fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
