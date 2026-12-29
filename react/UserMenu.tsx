// @ts-nocheck
"use client";
/* UserMenu from Okkernoot, https://okkernoot.dev/lib/#/c/UserMenu. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function UserMenu() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var w = query("#um"),
      p = w.firstElementChild,
      t = w.lastElementChild,
      m = p.querySelectorAll("button"),
      r = p.querySelectorAll("[role=menuitemradio]"),
      ck = r[0].querySelector("svg");
    function open(o) {
      p.hidden = !o;
      t.setAttribute("aria-expanded", o);
    }
    t.onclick = function () {
      open(p.hidden);
    };
    r.forEach(function (x) {
      x.onclick = function () {
        r.forEach(function (y) {
          y.setAttribute("aria-checked", y === x);
        });
        x.appendChild(ck);
        t.querySelector("span span").textContent = x.textContent;
      };
    });
    w.addEventListener("keydown", function (e) {
      var i = [].indexOf.call(m, document.activeElement),
        k = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (k) {
        e.preventDefault();
        if (p.hidden) open(true);
        m[(i + k + m.length) % m.length].focus();
      }
      if (e.key === "Escape") {
        open(false);
        t.focus();
      }
    });
    onPage(document, "pointerdown", function (e) {
      if (!w.contains(e.target)) open(false);
    });
  }), []);
  return (
    <div className="okk" data-okk="UserMenu" ref={root}>
      <div
        className="flex justify-center items-end"
        style={{ minHeight: "460px", padding: "20px", boxSizing: "border-box" }}
      >
        <div className="relative w-75" id="um">
          <div
            className="absolute inset-x-0 bottom-[calc(100%_+_8px)] p-2 rounded-[24px] bg-(--surface-raised) shadow-(--shadow-pop) origin-[50%_100%] [transition:opacity_.2s,scale_.45s_var(--spring),visibility_.2s] [&_button]:py-2 [&_button]:px-3 [&_button]:gap-3 [&_button]:rounded-[16px] [&_button]:border-0 [&_button]:text-[16px]/[20px] [&_button]:w-full [&_button]:flex [&_button]:items-center [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-normal [&_button]:text-(--ink-strong) [&_button]:text-left [&_button]:cursor-pointer [&_button]:[font-feature-settings:normal] [&[hidden]]:block [&[hidden]]:opacity-0 [&[hidden]]:scale-94 [&[hidden]]:invisible [&_button:active]:opacity-72 [&_button:hover]:bg-(--surface-sunk) [&_button:hover]:outline-none [&_button:focus-visible]:bg-(--surface-sunk) [&_button:focus-visible]:outline-none [&_button>svg:last-child:not(:first-child)]:text-[14px]/[20px] [&_button>svg:last-child:not(:first-child)]:ml-auto [&_button>svg:last-child:not(:first-child)]:font-normal [&_button>svg:last-child:not(:first-child)]:text-(--ink-faint) [&_button>svg:last-child:not(:first-child)]:[font-feature-settings:normal]"
            role="menu"
          >
            <small
              className="block px-3 pt-2 pb-1 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
            >
              Workspaces
            </small>
            <button data-part="team" type="button" role="menuitemradio" aria-checked="true">
              <img
                className="flex-none size-7 -my-1 -ml-1 mr-0 rounded-[8px] object-cover"
                src="https://okkernoot.dev/lib/media/art/dune.jpg"
                alt=""
              />Studio North<svg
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
              </svg>
            </button>
            <button data-part="team" type="button" role="menuitemradio" aria-checked="false">
              <img
                className="flex-none size-7 -my-1 -ml-1 mr-0 rounded-[8px] object-cover"
                src="https://okkernoot.dev/lib/media/art/field.jpg"
                alt=""
              />Light Room
            </button>
            <hr className="h-px my-2 mx-3 border-0 [background:var(--line)]" />
            <button data-part="profile" type="button" role="menuitem" data-do="toast:Opens your profile">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8.5" r="3.5" />
                <path d="M5 20c.8-3.7 3.5-5.5 7-5.500s6.2 1.8 7 5.5" />
              </svg>Profile
            </button>
            <button data-part="settings" type="button" role="menuitem" data-do="toast:Opens settings">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path
                  d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
                />
              </svg>Settings<kbd
                className="ml-auto text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
              >
                ⌘ ,
              </kbd>
            </button>
            <button data-part="shortcuts" type="button" role="menuitem" data-do="toast:Opens the shortcuts">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4.5" y="4.5" width="6" height="6" rx="1.5" />
                <rect x="13.5" y="4.5" width="6" height="6" rx="1.5" />
                <rect x="4.5" y="13.5" width="6" height="6" rx="1.5" />
                <rect x="13.5" y="13.5" width="6" height="6" rx="1.5" />
              </svg>Shortcuts<kbd
                className="ml-auto text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
              >
                ?
              </kbd>
            </button>
            <hr className="h-px my-2 mx-3 border-0 [background:var(--line)]" />
            <button data-part="sign-out" type="button" role="menuitem" data-do="toast:You are signed out">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>Sign out
            </button>
          </div>
          <button
            data-part="open"
            className="flex items-center gap-3 w-full p-2 rounded-[24px] border-0 bg-(--surface-sunk) text-[14px]/[20px] font-normal text-(--ink-muted) text-left cursor-pointer transition-[background-color,opacity] duration-200 ease-[ease] [font-feature-settings:normal] [&_svg]:ml-auto [&_svg]:mr-1.5 active:opacity-72 hover:bg-(--surface-hover) aria-expanded:bg-(--surface-hover)"
            type="button"
            aria-haspopup="menu"
            aria-expanded="true"
          >
            <img
              className="flex-none size-10 rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
              alt=""
            />
            <span>
              <b className="block text-[16px]/[20px] font-medium text-(--ink-strong)">Sanne Visser</b>
              <span>Studio North</span>
            </span>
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
              <path d="M7 4 4 7l3 3M4 7h13M17 14l3 3-3 3M20 17H7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
