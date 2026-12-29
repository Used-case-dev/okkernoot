// @ts-nocheck
"use client";
/* Newsletter from Okkernoot, https://okkernoot.dev/lib/#/c/Newsletter. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Newsletter() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-nl"), f = w.querySelector("form"), b = w.querySelector(".x-nl-b"), t = w.querySelector(".t"), B = w.querySelectorAll(".x-nl-h button"), at = 0, P = [["December", "dune-house", "The black house in the dunes", "We painted it twice. The first black turned green in the salt air, so after one winter Tom stood on the ladder again. This is the tin that did work, and what a second round costs you."], ["November", "canal-house", "Glass down to the water", "Eleven meters of window sounds like a dream until the sun is low in March. The curtain cost more than the glass. Here is the drawing we should have made first."], ["October", "brick-house", "A front door from 1931", "It had seven layers of paint and a mouse. We kept the door and moved the mouse. The hinge is the part nobody makes anymore, so this is who does."]];
    function put(d) { var p = P[at]; t.textContent = p[0]; b.innerHTML = '<div class="x-nl-c mt-5 animate-[x-nl-in_.55s_var(--ease-out)] [&>img]:rounded-[16px] [&>img]:block [&>img]:w-full [&>img]:h-42.5 [&>img]:object-cover [&_h3]:mx-0 [&_h3]:text-[20px]/[28px] [&_h3]:mt-4 [&_h3]:mb-1.5 [&_h3]:font-medium [&_h3]:tracking-[-.02em] [&_h3]:text-(--ink-strong) [&&_p]:m-0 [&_p]:text-[16px]/[24px] [&_p]:text-(--ink)" style="--d:' + d + '"><img src="https://okkernoot.dev/lib/media/photos/' + p[1] + '.jpg" alt=""><h3>' + p[2] + "</h3><p>" + p[3] + "</p></div>"; B[0].disabled = at === P.length - 1; B[1].disabled = at === 0; }
    B[0].onclick = function () { at++; put(-1); }; B[1].onclick = function () { at--; put(1); }; put(0);
    f.onsubmit = function (e) { e.preventDefault(); var p = document.createElement("p"); p.className = "x-nl-y flex items-center min-h-13.5 m-0 text-(--ink-strong)"; p.setAttribute("role", "status"); p.textContent = "The next one comes on the first of January."; f.replaceWith(p); };
  }), []);
  return (
    <div className="okk" data-okk="Newsletter" ref={root}>
      <section
        className="x-nl grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-16 w-full max-w-260 my-0 mx-auto py-12 px-10 text-[16px]/[28px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[800px]:py-10 max-[800px]:px-5 max-[800px]:gap-10 max-[800px]:grid-cols-[minmax(0,1fr)] [&_form]:relative [&_form]:max-w-95 [&_form]:h-13.5 motion-reduce:[&_*]:animate-none!"
        id="x-nl"
      >
        <div className="[&>p]:mx-0 [&>p]:max-w-95 [&>p]:mt-4 [&>p]:mb-8">
          <h2
            className="m-0 font-normal tracking-[-.04em] text-(--ink-strong) text-balance text-[length:clamp(32px,4.6vw,48px)]/[1.08]"
          >
            One letter a month, about one house
          </h2>
          <p>What it cost, what went wrong and what we would do again.</p>
          <form data-part="form">
            <input
              className="size-full py-0 pr-16 pl-5 rounded-[16px] border-0 bg-(--surface-chip) text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-strong) outline-none placeholder:text-(--ink-muted)"
              data-part="your-mail-address"
              type="email"
              autoComplete="email"
              placeholder="Your mail address"
              aria-label="Your mail address"
              required
            />
            <button
              className="absolute right-[7px] top-[7px] grid items-center justify-items-center size-11 p-0 rounded-[12px] border-0 bg-(--action) text-(--on-action) cursor-pointer opacity-28 [transition:opacity_.3s,scale_.4s_var(--spring)] active:scale-97 [form:has(input:valid)_&]:opacity-100"
              data-part="send-me-letter"
              type="submit"
              aria-label="Send me the letter"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
        <article
          className="relative h-108 px-6 pt-6 pb-0 overflow-hidden rounded-[32px] bg-(--surface-raised) shadow-(--shadow-pop) max-[800px]:h-102.5 after:inset-x-0 after:absolute after:bottom-0 after:h-22.5 after:bg-[linear-gradient(transparent,var(--surface-raised)_86%)]"
        >
          <div
            className="x-nl-h flex items-center gap-3 text-[14px]/[20px] [&_img]:size-10 [&_img]:rounded-full [&_img]:object-cover [&_div]:gap-0.5 [&_div]:ml-auto [&_div]:flex [&_div]:-mr-2"
          >
            <img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="" />
            <span>
              <b className="block text-[16px]/[24px] font-medium tracking-[-.01em] text-(--ink-strong)">Lina de Wit</b>
              <span className="t" />
            </span>
            <div>
              <button
                className="grid items-center justify-items-center size-9 p-0 rounded-[12px] border-0 bg-transparent bg-none text-(--ink-strong) cursor-pointer [transition:background-color_.2s,opacity_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-chip) disabled:opacity-25 disabled:bg-transparent disabled:bg-none disabled:cursor-default"
                data-part="older-letter"
                type="button"
                aria-label="Older letter"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m14.500 6-6 6 6 6" />
                </svg>
              </button>
              <button
                className="grid items-center justify-items-center size-9 p-0 rounded-[12px] border-0 bg-transparent bg-none text-(--ink-strong) cursor-pointer [transition:background-color_.2s,opacity_.2s,scale_.3s_var(--spring)] active:scale-97 hover:bg-(--surface-chip) disabled:opacity-25 disabled:bg-transparent disabled:bg-none disabled:cursor-default"
                data-part="newer-letter"
                type="button"
                aria-label="Newer letter"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9.500 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
          <div className="x-nl-b" aria-live="polite" />
        </article>
      </section>
    </div>
  );
}
