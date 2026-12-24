// @ts-nocheck
"use client";
/* UserMenu from Okkernoot, https://okkernoot.dev/lib/#/c/UserMenu. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./UserMenu.css";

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
      <div className="cf-umenu" style={{ minHeight: "460px", padding: "20px", boxSizing: "border-box" }}>
        <div id="um">
          <div className="cf-umenu__p" role="menu">
            <small>Workspaces</small>
            <button data-part="team" type="button" role="menuitemradio" aria-checked="true">
              <img src="https://okkernoot.dev/lib/media/art/dune.jpg" alt="" />Studio North<svg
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
              <img src="https://okkernoot.dev/lib/media/art/field.jpg" alt="" />Light Room
            </button>
            <hr />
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
              </svg>Settings<kbd>⌘ ,</kbd>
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
              </svg>Shortcuts<kbd>?</kbd>
            </button>
            <hr />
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
            className="cf-umenu__t"
            type="button"
            aria-haspopup="menu"
            aria-expanded="true"
          >
            <img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" />
            <span>
              <b>Sanne Visser</b>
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
