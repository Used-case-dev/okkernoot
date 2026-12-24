// @ts-nocheck
"use client";
/* IconPicker from Okkernoot, https://okkernoot.dev/lib/#/c/IconPicker. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function IconPicker() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#ic"),
      i = w.querySelector("input"),
      g = w.querySelector(".cf-icp-g"),
      big = w.querySelector(".cf-icp-d > span"),
      B = [].slice.call(g.children),
      k = 0;
    B.forEach(function (b) {
      var n = b.dataset.n.split(" ")[0];
      b.setAttribute("role", "option");
      b.setAttribute("aria-label", n);
      b.tabIndex = -1;
    });
    function V() {
      return B.filter(function (b) {
        return !b.hidden;
      });
    }
    function set(b) {
      B.forEach(function (x) {
        x.classList.toggle("on", x === b);
        x.setAttribute("aria-selected", x === b);
      });
      if (!b) {
        w.querySelector(".cf-icp-n b").textContent = "Nothing found";
        return;
      }
      k = B.indexOf(b);
      big.innerHTML = b.innerHTML;
      var n = b.dataset.n.split(" ")[0];
      w.querySelector(".cf-icp-n b").textContent = n[0].toUpperCase() + n.slice(1);
      /* Only the list moves. scrollIntoView would also pull along the page around it. */
      var v = g.getBoundingClientRect(),
        t = b.getBoundingClientRect();
      g.scrollTop += Math.min(0, t.top - v.top) + Math.max(0, t.bottom - v.bottom);
    }
    i.oninput = function () {
      var q = i.value.trim().toLowerCase();
      B.forEach(function (b) {
        b.hidden =
          !!q &&
          !b.dataset.n.split(" ").some(function (x) {
            return x.indexOf(q) === 0;
          });
      });
      var v = V();
      w.querySelector(".cf-icp-n span").textContent = q ? v.length + " found" : "";
      set(v[0]);
    };
    i.onkeydown = function (e) {
      var v = V(),
        p = v.indexOf(B[k]),
        d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[e.key];
      if (d && (i.value === "" || Math.abs(d) > 1)) {
        e.preventDefault();
        var n = v[Math.max(0, Math.min(v.length - 1, p + d))];
        if (n) set(n);
      }
      if (e.key === "Enter" && B[k]) ContentFirst.toast("This is the picture now");
    };
    g.onclick = function (e) {
      var b = e.target.closest("button");
      if (b) {
        set(b);
        i.focus({ preventScroll: true });
      }
    };
    set(B[9]);
  }), []);
  return (
    <div className="okk" data-okk="IconPicker" ref={root}>
      <div
        className="relative w-full max-w-110 my-0 mx-auto py-0 px-3 text-[15px]/[21px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        id="ic"
      >
        <div className="cf-icp-d flex items-center gap-4 mb-4.5">
          <span
            className="first:size-18 first:rounded-[24px] first:flex-none first:bg-(--action) first:text-(--on-action) first:grid first:items-center first:justify-items-center"
          />
          <span
            className="first:size-18 first:rounded-[24px] first:flex-none first:bg-(--action) first:text-(--on-action) first:grid first:items-center first:justify-items-center"
          >
            <h2 className="m-0 text-[29px]/[34px] font-normal tracking-[-.05em] text-(--ink-strong)">Open day</h2>{" "}Where the plan for January lives
          </span>
        </div>
        <div
          className="p-3 rounded-[30px] bg-(--surface-raised) shadow-[0_0_0_1px_var(--line),0_34px_64px_-40px_rgba(10,10,11,.45)] [&_input]:py-0 [&_input]:px-4.5 [&_input]:rounded-[20px] [&_input]:border-0 [&_input]:text-[16px]/[22px] [&_input]:w-full [&_input]:h-11.5 [&_input]:outline-none [&_input]:bg-(--surface-sunk) [&_input]:font-normal [&_input]:text-(--ink-strong)"
        >
          <input
            data-part="search-an-icon"
            aria-label="Search an icon"
            placeholder="Search, for example money"
          />
          <div
            className="cf-icp-g grid grid-cols-8 gap-0.5 h-59 mt-2.5 overflow-y-auto [align-content:start] [scrollbar-width:none] [&_button]:p-0 [&_button]:rounded-[34%] [&_button]:border-0 [&_button]:aspect-square [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-strong) [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:cursor-pointer [&_button]:transition-[background-color] [&_button]:duration-150 [&_button]:ease-[ease] [&_button:hover]:bg-(--surface-sunk) [&&_button.on]:bg-(--surface-chip) [&_button[hidden]]:hidden"
            role="listbox"
            aria-label="Icons"
          >
            <button data-part="icon" type="button" data-n="calendar date day">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="5.5" width="16" height="14" rx="2.5" />
                <path d="M8 3.500v4M16 3.500v4M4 10h16" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="house home">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="people team">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="8.5" r="3.2" />
                <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
                <path d="M16 5.600a3 3 0 0 1 0 5.800M17.5 14.400c1.7.7 2.7 2.3 3 4.6" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="person user">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8.5" r="3.5" />
                <path d="M5 20c.8-3.7 3.5-5.5 7-5.500s6.2 1.8 7 5.5" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="mail letter">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
                <path d="m4.5 7.5 7.5 6 7.5-6" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="chat talk">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M4 6.500A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.500v7a2.5 2.5 0 0 1-2.5 2.500H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.500z"
                />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="phone call">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M6.5 4h3l1.5 4-2 1.500a11 11 0 0 0 5.5 5.500l1.5-2 4 1.500v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z"
                />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="camera photo">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M4 8.500A1.5 1.5 0 0 1 5.5 7H8l1.5-2h5L16 7h2.500A1.5 1.5 0 0 1 20 8.500v9a1.5 1.5 0 0 1-1.5 1.500h-13A1.5 1.5 0 0 1 4 17.500z"
                />
                <circle cx="12" cy="13" r="3.3" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="image picture photo">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="5" width="16" height="14" rx="2.5" />
                <circle cx="9" cy="10" r="1.5" />
                <path d="m5 17 4.5-4 3 2.5 3-3 4 4" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="food eat dinner">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 4v6a2 2 0 0 0 4 0V4M9 12v8M16 4c-1.5 1-2.5 3-2.5 5.500S14.5 13 16 13v7" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="bag shop money">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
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
            <button data-part="icon" type="button" data-n="card money pay">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3.5" y="6" width="17" height="12.5" rx="2.5" />
                <path d="M3.5 10.500h17M7 15h3" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="tag price money">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 11V5a1 1 0 0 1 1-1h6l8.5 8.5-7 7z" />
                <path d="M8 8h.01" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="box parcel">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m12 3.5 7.5 4v9l-7.5 4-7.5-4v-9z" />
                <path d="m4.5 7.5 7.5 4 7.5-4M12 11.500v9" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="truck delivery">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3.5 6.500h10v9.500h-10zM13.5 10h4l3 3v3h-7" />
                <circle cx="7.5" cy="17.5" r="1.8" />
                <circle cx="16.5" cy="17.5" r="1.8" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="plane travel">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.500L13 8 4.8 6.200c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.300L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.300c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.200z"
                />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="pin place map">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z" />
                <circle cx="12" cy="10" r="2.3" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="globe world site">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="8" />
                <path d="M4 12h16M12 4c2.5 2.5 3.5 5 3.5 8s-1 5.5-3.5 8c-2.5-2.5-3.5-5-3.5-8s1-5.5 3.5-8z" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="flag goal">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 21V4M6 5h11l-2 3.5 2 3.500H6" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="star favorite">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m12 4 2.4 5 5.4.8-3.9 3.8.9 5.4-4.8-2.600L7.2 19l.9-5.400L4.2 9.800l5.4-.8z" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="heart love">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 19.500S4.5 15 4.5 9.700A4 4 0 0 1 12 7.500a4 4 0 0 1 7.5 2.200C19.5 15 12 19.5 12 19.500z"
                />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="sun day light">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path
                  d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.400M5.6 18.4 7 17M17 7l1.4-1.4"
                />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="moon night">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19.5 14.500A8 8 0 0 1 9.5 4.500a8 8 0 1 0 10 10z" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="bolt energy fast">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M13 3.5 5.5 13H11l-1 7.500L18.5 11H13z" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="clock time">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="8" />
                <path d="M12 7.500V12l3 2" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="bell reminder">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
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
            <button data-part="icon" type="button" data-n="chart numbers">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 20v-8M10 20V5M15 20v-6M20 20V9" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="folder files">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M4 7a1.5 1.5 0 0 1 1.5-1.500h4L11.5 8h7A1.5 1.5 0 0 1 20 9.500v8a1.5 1.5 0 0 1-1.5 1.500h-13A1.5 1.5 0 0 1 4 17.500z"
                />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="file page text">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 3.500h8l4 4v13H6z" />
                <path d="M14 3.500v4h4" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="pen write">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 19 1-4L16 5l3 3L9 18z" />
                <path d="m14 7 3 3" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="list tasks">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="inbox mail">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 13h4l1.5 2.500h5L16 13h4M5.5 6h13L20 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5z" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="archive keep">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="5" width="16" height="4" rx="1" />
                <path d="M5.5 9v9a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9M10 13h4" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="gear settings">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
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
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="lock private">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="5" y="10.5" width="14" height="9.5" rx="2.5" />
                <path d="M8.5 10.500V8a3.5 3.5 0 0 1 7 0v2.5" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="shield safe">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3.5 5 6v6c0 4.5 3 7.3 7 8.5 4-1.2 7-4 7-8.500V6z" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="mic voice talk">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="9" y="3.5" width="6" height="11" rx="3" />
                <path d="M5.5 11.500a6.5 6.5 0 0 0 13 0M12 18v2.5" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="sound music">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 9.500v5h3.500L12 18V6L7.5 9.500z" />
                <path d="M15.5 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="play video">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 5.500v13l10.5-6.500z" />
              </svg>
            </button>
            <button data-part="icon" type="button" data-n="link connect">
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 13.500a4 4 0 0 0 6 .4l2.5-2.500a4 4 0 0 0-5.7-5.700L11.5 7" />
                <path d="M14 10.500a4 4 0 0 0-6-.4l-2.5 2.500a4 4 0 0 0 5.7 5.700l1.3-1.3" />
              </svg>
            </button>
          </div>
          <div className="cf-icp-n flex justify-between px-2 pt-3 pb-1 text-[14px]">
            <b className="font-medium text-(--ink-strong)" />
            <span aria-live="polite" />
          </div>
        </div>
      </div>
    </div>
  );
}
