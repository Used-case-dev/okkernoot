// @ts-nocheck
"use client";
/* Navbars from Okkernoot, https://okkernoot.dev/lib/#/c/Navbars. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Navbars() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-nb"); /* One mark per bar slides along under the words. */
    [].forEach.call(w.querySelectorAll(".x-nb-l"), function (l) { var i = l.firstElementChild, first = true; [].forEach.call(l.querySelectorAll("a"), function (a) { a.onclick = function (e) { e.preventDefault(); }; a.onpointerenter = function () { if (first) { i.style.transition = "opacity .2s"; } i.style.width = a.offsetWidth + "px"; i.style.transform = "translateX(" + a.offsetLeft + "px)"; if (first) { void i.offsetWidth; i.style.transition = ""; first = false; } }; }); l.onpointerleave = function () { first = true; }; });
    var q = w.querySelector(".x-nb-q"), n = q.querySelector("input"); q.querySelector("button").onclick = function () { var o = q.classList.toggle("on"); n.tabIndex = o ? 0 : -1; if (o) n.focus({ preventScroll: true }); }; n.onkeydown = function (e) { if (e.key === "Escape") { q.classList.remove("on"); q.querySelector("button").focus(); } }; n.onblur = function () { setTimeout(function () { if (!n.value && !q.contains(document.activeElement)) { q.classList.remove("on"); n.tabIndex = -1; } }, 120); };
  }), []);
  return (
    <div className="okk" data-okk="Navbars" ref={root}>
      <div
        className="x-nb grid gap-3.5 w-full max-w-280 my-0 mx-auto py-7 px-5 text-[15px]/[20px] font-medium tracking-[-.012em] [font-feature-settings:normal] max-[760px]:py-4 max-[760px]:px-3 [&_a]:text-inherit [&_a]:no-underline [&_button]:border-0 [&_button]:[font:inherit] [&_button]:text-inherit [&_button]:cursor-pointer [&_button]:[transition:scale_.4s_var(--spring),background-color_.2s] [&_button:active]:scale-94 [&_a:focus-visible]:rounded-[12px] [&_a:focus-visible]:[outline:1px_solid_currentColor] [&&_a:focus-visible]:[outline-offset:2px] [&_button:focus-visible]:rounded-[12px] [&_button:focus-visible]:[outline:1px_solid_currentColor] [&&_button:focus-visible]:[outline-offset:2px]"
        id="x-nb"
      >
        <header
          className="relative h-29 py-5.5 px-6.5 overflow-hidden rounded-[32px] bg-(--surface-chip) text-(--ink-strong) max-[760px]:p-4.5 max-[760px]:rounded-[28px] max-[760px]:h-26 motion-reduce:transition-none!"
        >
          <nav
            className="relative grid grid-cols-[1fr_auto_1fr] items-center h-11 max-[760px]:grid-cols-[1fr_auto] motion-reduce:transition-none!"
          >
            <b
              className="text-[19px]/[26px] font-medium tracking-[-.034em] last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              Studio North
            </b>
            <div
              className="x-nb-l relative flex max-[760px]:hidden [&_a]:py-[11px] [&_a]:px-[15px] [&_a]:relative [&_a]:z-1 last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              <i
                className="absolute left-0 top-0 h-10.5 w-0 rounded-[14px] bg-(--surface-hover) opacity-0 [transition:transform_.5s_var(--spring),width_.5s_var(--spring),opacity_.2s] [.x-nb-l:hover_&]:opacity-100 [.x-nb_.dark_.x-nb-l_&]:bg-[rgba(255,255,255,.14)] motion-reduce:transition-none!"
              />
              <a className="motion-reduce:transition-none!" data-part="work" href="#">Work</a>
              <a className="motion-reduce:transition-none!" data-part="prices" href="#">Prices</a>
              <a className="motion-reduce:transition-none!" data-part="people" href="#">People</a>
              <a className="motion-reduce:transition-none!" data-part="journal" href="#">Journal</a>
            </div>
            <div
              className="last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              <button
                data-part="plan-call"
                className="h-10.5 py-0 px-[17px] rounded-[14px] bg-(--action) [&&]:text-(--on-action) [.x-nb_.dark_&]:bg-white [.x-nb_.dark_&]:text-[#111113] motion-reduce:transition-none!"
                type="button"
              >
                Plan a call
              </button>
              <button
                data-part="menu"
                className="hidden! items-center justify-items-center size-10.5 p-0 rounded-[14px] bg-transparent bg-none hover:bg-(--surface-hover) max-[760px]:grid! motion-reduce:transition-none!"
                type="button"
                aria-label="Menu"
              >
                <svg
                  className="size-[21px] fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round] motion-reduce:transition-none!"
                  viewBox="0 0 24 24"
                >
                  <path className="motion-reduce:transition-none!" d="M5 9h14M5 15h14" />
                </svg>
              </button>
            </div>
          </nav>
        </header>
        <header
          className="relative h-29 py-5.5 px-6.5 overflow-hidden rounded-[32px] bg-(--surface-chip) text-white max-[760px]:p-4.5 max-[760px]:rounded-[28px] max-[760px]:h-26 after:inset-0 after:absolute after:bg-[linear-gradient(rgba(10,16,24,.44),transparent)] motion-reduce:transition-none!"
        >
          <img
            className="absolute inset-0 size-full object-cover motion-reduce:transition-none!"
            src="https://okkernoot.dev/lib/media/photos/fjord.jpg"
            alt=""
          />
          <nav
            className="relative z-1 grid grid-cols-[1fr_auto_1fr] items-center h-11 max-[760px]:grid-cols-[1fr_auto] motion-reduce:transition-none!"
          >
            <div
              className="x-nb-l relative flex ml-[-15px] max-[760px]:hidden [&_a]:py-[11px] [&_a]:px-[15px] [&_a]:relative [&_a]:z-1 last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              <i
                className="absolute left-0 top-0 h-10.5 w-0 rounded-[14px] bg-[rgba(255,255,255,.18)] opacity-0 [transition:transform_.5s_var(--spring),width_.5s_var(--spring),opacity_.2s] [.x-nb-l:hover_&]:opacity-100 [.x-nb_.dark_.x-nb-l_&]:bg-[rgba(255,255,255,.14)] motion-reduce:transition-none!"
              />
              <a className="motion-reduce:transition-none!" data-part="cabins" href="#">Cabins</a>
              <a className="motion-reduce:transition-none!" data-part="getting-there" href="#">Getting there</a>
            </div>
            <b
              className="text-[19px]/[26px] font-medium tracking-[-.034em] max-[760px]:-order-1 last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              Norr
            </b>
            <div
              className="last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              <button
                data-part="see-the-dates"
                className="h-10.5 py-0 px-[17px] rounded-[14px] bg-white [&&]:text-[#111113] [.x-nb_.dark_&]:bg-white [.x-nb_.dark_&]:text-[#111113] motion-reduce:transition-none!"
                type="button"
              >
                See the dates
              </button>
              <button
                data-part="menu"
                className="hidden! items-center justify-items-center size-10.5 p-0 rounded-[14px] bg-transparent bg-none hover:bg-[rgba(255,255,255,.18)] max-[760px]:grid! motion-reduce:transition-none!"
                type="button"
                aria-label="Menu"
              >
                <svg
                  className="size-[21px] fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round] motion-reduce:transition-none!"
                  viewBox="0 0 24 24"
                >
                  <path className="motion-reduce:transition-none!" d="M5 9h14M5 15h14" />
                </svg>
              </button>
            </div>
          </nav>
        </header>
        <header
          className="relative h-29 py-5.5 px-6.5 overflow-hidden rounded-[32px] bg-(--surface-chip) text-(--ink-strong) max-[760px]:p-4.5 max-[760px]:rounded-[28px] max-[760px]:h-26 motion-reduce:transition-none!"
        >
          <nav
            className="relative grid grid-cols-[1fr_auto_1fr] items-center h-11 max-[760px]:grid-cols-[1fr_auto] motion-reduce:transition-none!"
          >
            <b
              className="text-[19px]/[26px] font-medium tracking-[-.034em] last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              Harbor
            </b>
            <div
              className="x-nb-l relative flex max-[760px]:hidden [&_a]:py-[11px] [&_a]:px-[15px] [&_a]:relative [&_a]:z-1 last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              <i
                className="absolute left-0 top-0 h-10.5 w-0 rounded-[14px] bg-(--surface-hover) opacity-0 [transition:transform_.5s_var(--spring),width_.5s_var(--spring),opacity_.2s] [.x-nb-l:hover_&]:opacity-100 [.x-nb_.dark_.x-nb-l_&]:bg-[rgba(255,255,255,.14)] motion-reduce:transition-none!"
              />
              <a className="motion-reduce:transition-none!" data-part="bikes" href="#">Bikes</a>
              <a className="motion-reduce:transition-none!" data-part="parts" href="#">Parts</a>
              <a className="motion-reduce:transition-none!" data-part="repairs" href="#">Repairs</a>
            </div>
            <div
              className="last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              <div
                className="x-nb-q flex items-center h-10.5 rounded-[14px] transition-[background-color] duration-300 ease-[ease] [&_input]:p-0 [&_input]:border-0 [&_input]:text-[15px]/[20px] [&_input]:w-0 [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:transition-[width,padding] [&_input]:duration-550 [&_input]:ease-(--spring) [&.on]:bg-(--surface-raised) [&.on_input]:w-52.5 [&.on_input]:pl-4 max-[760px]:[&&.on_input]:w-30 motion-reduce:transition-none!"
              >
                <input
                  className="motion-reduce:transition-none!"
                  data-part="search"
                  aria-label="Search"
                  placeholder="Bell, tire, light"
                  tabIndex={-1}
                />
                <button
                  data-part="search"
                  className="grid items-center justify-items-center size-10.5 p-0 rounded-[14px] bg-transparent bg-none hover:bg-(--surface-hover) motion-reduce:transition-none!"
                  type="button"
                  aria-label="Search"
                  title="Search"
                >
                  <svg
                    className="size-[21px] fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round] motion-reduce:transition-none!"
                    viewBox="0 0 24 24"
                  >
                    <circle className="motion-reduce:transition-none!" cx="11" cy="11" r="6" />
                    <path className="motion-reduce:transition-none!" d="m16 16 4 4" />
                  </svg>
                </button>
              </div>
              <button
                data-part="bag"
                className="grid items-center justify-items-center size-10.5 p-0 rounded-[14px] bg-transparent bg-none hover:bg-(--surface-hover) motion-reduce:transition-none!"
                type="button"
                aria-label="Bag"
                title="Bag"
              >
                <svg
                  className="size-[21px] fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round] motion-reduce:transition-none!"
                  viewBox="0 0 24 24"
                >
                  <path
                    className="motion-reduce:transition-none!"
                    d="M6 8.500h12l-.8 10a2 2 0 0 1-2 1.800H8.800a2 2 0 0 1-2-1.800Z"
                  />
                  <path className="motion-reduce:transition-none!" d="M9 11V7.500a3 3 0 0 1 6 0V11" />
                </svg>
              </button>
              <img
                className="size-9.5 rounded-full object-cover motion-reduce:transition-none!"
                src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg"
                alt="Your account"
              />
            </div>
          </nav>
        </header>
        <header
          className="dark relative h-29 py-5.5 px-6.5 overflow-hidden rounded-[32px] bg-[#111113] text-white max-[760px]:p-4.5 max-[760px]:rounded-[28px] max-[760px]:h-26 [[data-theme=dark]_&]:bg-black motion-reduce:transition-none!"
        >
          <nav
            className="relative grid grid-cols-[1fr_auto_1fr] items-center h-11 max-[760px]:grid-cols-[1fr_auto] motion-reduce:transition-none!"
          >
            <b
              className="text-[19px]/[26px] font-medium tracking-[-.034em] last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              Half Light
            </b>
            <div
              className="x-nb-l relative flex max-[760px]:hidden [&_a]:py-[11px] [&_a]:px-[15px] [&_a]:relative [&_a]:z-1 last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              <i
                className="absolute left-0 top-0 h-10.5 w-0 rounded-[14px] bg-(--surface-hover) opacity-0 [transition:transform_.5s_var(--spring),width_.5s_var(--spring),opacity_.2s] [.x-nb-l:hover_&]:opacity-100 [.x-nb_.dark_.x-nb-l_&]:bg-[rgba(255,255,255,.14)] motion-reduce:transition-none!"
              />
              <a className="motion-reduce:transition-none!" data-part="tonight" href="#">Tonight</a>
              <a className="motion-reduce:transition-none!" data-part="program" href="#">Program</a>
              <a className="motion-reduce:transition-none!" data-part="bar" href="#">Bar</a>
            </div>
            <div
              className="last:gap-1.5 last:justify-self-end last:flex last:items-center motion-reduce:transition-none!"
            >
              <button
                data-part="tickets"
                className="h-10.5 py-0 px-[17px] rounded-[14px] bg-(--action) [&&]:text-(--on-action) [.x-nb_.dark_&]:bg-white [.x-nb_.dark_&]:text-[#111113] motion-reduce:transition-none!"
                type="button"
              >
                Tickets
              </button>
              <button
                data-part="menu"
                className="hidden! items-center justify-items-center size-10.5 p-0 rounded-[14px] bg-transparent bg-none hover:bg-(--surface-hover) max-[760px]:grid! motion-reduce:transition-none!"
                type="button"
                aria-label="Menu"
              >
                <svg
                  className="size-[21px] fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round] motion-reduce:transition-none!"
                  viewBox="0 0 24 24"
                >
                  <path className="motion-reduce:transition-none!" d="M5 9h14M5 15h14" />
                </svg>
              </button>
            </div>
          </nav>
        </header>
      </div>
    </div>
  );
}
