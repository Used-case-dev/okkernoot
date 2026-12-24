// @ts-nocheck
"use client";
/* PageSettings from Okkernoot, https://okkernoot.dev/lib/#/c/PageSettings. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function PageSettings() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var w = query("#st"),
      nv = w.querySelector(".cf-pset-n"),
      fd = nv.querySelector("input"),
      S = [].slice.call(w.querySelectorAll("section")),
      bar = w.querySelector(".cf-savebar"),
      bb = bar.querySelectorAll("button"),
      F = [].slice.call(w.querySelectorAll(".cf-srow > input")),
      W = [].slice.call(w.querySelectorAll(".cf-sw2")),
      K = [].slice.call(w.querySelectorAll(".cf-looks button")),
      base;
    S.forEach(function (s, i) {
      nv.insertAdjacentHTML(
        "beforeend",
        '<a data-part=link href="#' + s.id + '" class="' + (i ? "" : "on") + '">' + s.dataset.t + "</a>",
      );
    });
    var A = [].slice.call(nv.querySelectorAll("a")),
      hold = 0;
    A.forEach(function (a, i) {
      a.onclick = function (e) {
        e.preventDefault();
        hold = Date.now() + 900;
        on(i);
        S[i].scrollIntoView({ behavior: "smooth", block: "start" });
      };
    });
    function on(i) {
      A.forEach(function (a, j) {
        a.classList.toggle("on", i === j);
      });
    }
    onPage(window, 
      "scroll",
      function () {
        if (Date.now() < hold) return;
        var k = 0;
        S.forEach(function (s, i) {
          if (s.getBoundingClientRect().top < innerHeight * 0.35) k = i;
        });
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = S.length - 1;
        on(k);
      },
      { passive: true },
    );
    function snap() {
      return F.map(function (f) {
        return f.value;
      }).concat(
        W.map(function (x) {
          return x.getAttribute("aria-checked");
        }),
        K.map(function (x) {
          return x.getAttribute("aria-checked");
        }).indexOf("true"),
      );
    }
    function chk() {
      var n = snap().filter(function (x, i) {
        return x !== base[i];
      }).length;
      bar.classList.toggle("is-on", n > 0);
      if (n) bar.querySelector("span").textContent = n === 1 ? "One change" : n + " changes";
    }
    F.forEach(function (f) {
      f.oninput = chk;
    });
    W.forEach(function (x) {
      x.onclick = function () {
        x.setAttribute("aria-checked", x.getAttribute("aria-checked") !== "true");
        chk();
      };
    });
    K.forEach(function (k) {
      k.onclick = function () {
        K.forEach(function (q) {
          q.setAttribute("aria-checked", q === k);
        });
        chk();
      };
    });
    bb[0].onclick = function () {
      F.forEach(function (f, i) {
        f.value = base[i];
      });
      W.forEach(function (x, i) {
        x.setAttribute("aria-checked", base[F.length + i]);
      });
      K.forEach(function (k, i) {
        k.setAttribute("aria-checked", i === base[base.length - 1]);
      });
      chk();
    };
    bb[1].onclick = function () {
      base = snap();
      chk();
      ContentFirst.toast("Saved");
    };
    [].forEach.call(w.querySelectorAll("[data-con]"), function (b) {
      b.onclick = function () {
        var c = b.textContent === "Connect";
        b.textContent = c ? "Disconnect" : "Connect";
        b.classList.toggle("cf-b--main", !c);
        b.classList.toggle("cf-b--soft", c);
        ContentFirst.toast(c ? "Connected" : "Disconnected", "Undo", function () {
          b.click();
        });
      };
    });
    fd.oninput = function () {
      var q = fd.value.trim().toLowerCase(),
        any = 0;
      S.forEach(function (s, i) {
        var t = !q || s.dataset.t.toLowerCase().indexOf(q) >= 0,
          hit = 0;
        [].forEach.call(s.querySelectorAll(".cf-srow"), function (r) {
          var o = t || r.textContent.toLowerCase().indexOf(q) >= 0;
          r.hidden = !o;
          r.style.display = o ? "" : "none";
          if (o) hit = 1;
        });
        var lk = s.querySelector(".cf-looks");
        if (lk) {
          var l = t || lk.textContent.toLowerCase().indexOf(q) >= 0;
          lk.style.display = l ? "" : "none";
          if (l) hit = 1;
        }
        s.hidden = !hit;
        A[i].style.display = hit ? "" : "none";
        if (hit) any = 1;
      });
      w.querySelector("[data-none]").hidden = !!any;
    };
    w.querySelector("form").onsubmit = function (e) {
      e.preventDefault();
    };
    base = snap();
  }), []);
  return (
    <div className="okk" data-okk="PageSettings" ref={root}>
      <div
        className="grid grid-cols-[76px_minmax(0,1fr)] min-h-screen bg-(--surface) text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[760px]:grid-cols-[minmax(0,1fr)] max-[760px]:pb-18.5"
        id="st"
      >
        <nav
          className="sticky top-0 flex flex-col items-center gap-1.5 h-screen max-h-250 py-4.5 px-0 max-[760px]:py-0 max-[760px]:px-2.5 max-[760px]:inset-x-3 max-[760px]:rounded-[24px] max-[760px]:fixed max-[760px]:z-20 max-[760px]:top-auto max-[760px]:bottom-3 max-[760px]:h-15 max-[760px]:flex-row max-[760px]:justify-between max-[760px]:bg-(--surface-raised) max-[760px]:shadow-(--shadow-pop) [&_button]:p-0 [&_button]:size-11 [&_button]:rounded-[15px] [&_button]:border-0 [&_button]:relative [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:cursor-pointer [&_button]:transition-[background-color,color] [&_button]:duration-200 [&_button]:ease-[ease] [&_button]:after:py-1.5 [&_button]:after:px-[11px] [&_button]:after:rounded-[11px] [&_button]:after:text-[13px]/[18px] [&_button]:after:content-[attr(aria-label)] [&_button]:after:absolute [&_button]:after:left-[calc(100%_+_10px)] [&_button]:after:top-1/2 [&_button]:after:z-30 [&_button]:after:bg-(--action) [&_button]:after:text-(--on-action) [&_button]:after:font-medium [&_button]:after:whitespace-nowrap [&_button]:after:opacity-0 [&_button]:after:[translate:-6px_-50%] [&_button]:after:pointer-events-none [&_button]:after:[transition:opacity_.15s,translate_.3s_var(--ease-out)] max-[760px]:[&_button]:after:hidden [&_button:hover]:bg-(--surface-sunk) [&_button:hover]:text-(--ink-strong) [&_button[aria-current]]:bg-(--surface-chip) [&_button[aria-current]]:text-(--ink-strong) [&_button:hover]:after:opacity-100 [&_button:hover]:after:[translate:0_-50%] [&_button:focus-visible]:after:opacity-100 [&_button:focus-visible]:after:[translate:0_-50%]"
          aria-label="Main"
        >
          <b
            className="grid items-center justify-items-center size-10 mb-3.5 rounded-[13px] bg-(--action) text-[17px]/[20px] text-(--on-action) font-semibold tracking-[-.04em] max-[760px]:hidden"
          >
            N
          </b>
          <button data-part="today" type="button" aria-label="Today" data-do="toast:Today">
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
          <button data-part="calendar" type="button" aria-label="Calendar" data-do="toast:Calendar">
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
          <button data-part="team" type="button" aria-label="Team" data-do="toast:Team">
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
          <button data-part="files" type="button" aria-label="Files" data-do="toast:Files">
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
          <button data-part="settings" type="button" aria-label="Settings" aria-current="page">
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
          <span
            className="cf-face relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] mt-auto rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] [--s:38px] text-[length:calc(var(--s,48px)_*_.36)]/none max-[760px]:hidden"
          >
            <img
              className="absolute inset-0 block size-full [border-radius:inherit] object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
              alt="Sanne"
            />
          </span>
        </nav>
        <main
          className="min-w-0 pt-5.5 pr-7.5 pb-8.5 pl-4.5 max-[760px]:px-4 max-[760px]:pt-4.5 max-[760px]:pb-6"
        >
          <div
            className="grid grid-cols-[220px_minmax(0,640px)] justify-center gap-14 px-0 pt-2.5 pb-27.5 max-[900px]:gap-5 max-[900px]:grid-cols-[minmax(0,1fr)] [&_section]:px-0 [&_section]:pt-0 [&_section]:pb-11.5 [&_section]:[scroll-margin-top:20px] [&_section[hidden]]:hidden"
          >
            <nav
              className="cf-pset-n sticky top-6 grid gap-0.5 [align-self:start] max-[900px]:py-0 max-[900px]:px-4 max-[900px]:my-0 max-[900px]:-mx-4 max-[900px]:gap-1 max-[900px]:static max-[900px]:flex max-[900px]:overflow-x-auto max-[900px]:[scrollbar-width:none] [&_input]:py-0 [&_input]:px-4 [&_input]:rounded-[15px] [&_input]:border-0 [&_input]:text-[14.5px]/[20px] [&_input]:h-10.5 [&_input]:mb-3.5 [&_input]:outline-none [&_input]:bg-(--surface-chip) [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:w-full [&_a]:py-2 [&_a]:px-3.5 [&_a]:rounded-[13px] [&_a]:text-[15px]/[20px] [&_a]:font-normal [&_a]:text-(--ink-muted) [&_a]:no-underline [&_a]:transition-[background-color,color] [&_a]:duration-200 [&_a]:ease-[ease] max-[900px]:[&_input]:hidden max-[900px]:[&_a]:whitespace-nowrap [&_input]:placeholder:text-(--ink-muted) [&_input:focus]:bg-(--surface-raised) [&_input:focus]:shadow-[0_0_0_1px_var(--ink-strong)] [&_a:hover]:text-(--ink-strong) [&_a.on]:bg-(--surface-chip) [&_a.on]:text-(--ink-strong)"
              aria-label="Settings"
            >
              <input
                data-part="find-setting"
                type="search"
                placeholder="Find a setting"
                aria-label="Find a setting"
              />
            </nav>
            <form data-part="form">
              <section id="st-you" data-t="You">
                <h2
                  className="mx-0 mt-0 mb-2 text-[26px]/[32px] font-normal tracking-[-.045em] text-(--ink-strong)"
                >
                  You
                </h2>
                <div
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
                >
                  <span
                    className="cf-face relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none"
                    style={{ "--s": "64px", flex: "none" }}
                  >
                    <img
                      className="absolute inset-0 block size-full [border-radius:inherit] object-cover"
                      src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg"
                      alt=""
                    />
                  </span>
                  <span>
                    <b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Photo</b>Square, at least 400 pixels
                  </span>
                  <button
                    data-part="change"
                    className="cf-b--soft relative inline-flex items-center justify-center gap-[7px] h-8.5 py-0 px-[15px] rounded-full border-0 bg-transparent bg-none font-medium text-(--ink-strong) whitespace-nowrap text-[13.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] [&.cf-b--main]:bg-(--action) [&.cf-b--main]:text-(--on-action) [&.cf-b--soft]:bg-(--surface-chip) active:scale-97 [&.cf-b--main:hover]:opacity-86 [&.cf-b--soft:hover]:bg-(--surface-hover) [&&&]:disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
                    type="button"
                    data-do="toast:Choose a photo"
                  >
                    Change
                  </button>
                </div>
                <label
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none max-[760px]:flex-wrap [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)] max-[760px]:[&&>input]:w-full"
                >
                  <span><b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Name</b></span>
                  <input data-part="name" name="name" defaultValue="Sanne Visser" />
                </label>
                <label
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none max-[760px]:flex-wrap [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)] max-[760px]:[&&>input]:w-full"
                >
                  <span><b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Mail</b>This is where receipts go</span>
                  <input data-part="mail" name="mail" type="email" defaultValue="sanne@studionorth.com" />
                </label>
              </section>
              <section id="st-look" data-t="Look">
                <h2
                  className="mx-0 mt-0 mb-2 text-[26px]/[32px] font-normal tracking-[-.045em] text-(--ink-strong)"
                >
                  Look
                </h2>
                <div
                  className="cf-looks grid grid-cols-[repeat(3,1fr)] gap-3 mx-0 mt-3.5 mb-1.5 max-[760px]:gap-2 [&_button]:p-0 [&_button]:border-0 [&_button]:text-[14.5px]/[20px] [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-normal [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:text-left [&_button>i>span]:mx-3.5 [&_button>i>span]:rounded-[9px] [&_button>i>span]:relative [&_button>i>span]:mt-9.5 [&_button>i>span]:mb-3.5 [&_button>i>span]:bg-(--b) max-[760px]:[&&_button>i>span]:mx-[9px] max-[760px]:[&&_button>i>span]:mt-7.5 max-[760px]:[&&_button>i>span]:mb-[9px] [&_button>i>span]:before:rounded-[9px] [&_button>i>span]:before:absolute [&_button>i>span]:before:left-0 [&_button>i>span]:before:-top-5 [&_button>i>span]:before:w-[60%] [&_button>i>span]:before:h-[9px] [&_button>i>span]:before:bg-(--c) max-[760px]:[&&_button>i>span]:before:top-[-15px] max-[760px]:[&&_button>i>span]:before:h-[7px] [&_button[aria-checked=true]]:text-(--ink-strong) [&_button[aria-checked=true]]:font-medium"
                  role="radiogroup"
                  aria-label="Look"
                >
                  <button
                    data-part="look"
                    type="button"
                    role="radio"
                    aria-checked="true"
                    style={{ "--a": "#fff", "--b": "#ececee", "--c": "#18181b" }}
                  >
                    <i
                      className="grid grid-cols-[30%_1fr] h-28 mb-2.5 overflow-hidden rounded-[20px] [background:var(--a)] shadow-[0_0_0_1px_var(--line)] transition-[box-shadow] duration-200 ease-[ease] max-[760px]:rounded-[16px] max-[760px]:h-22 before:bg-(--b) [.cf-looks_button[aria-checked=true]>&]:shadow-[0_0_0_2px_var(--surface),0_0_0_3px_var(--ink-strong)]"
                    >
                      <span />
                    </i>Light
                  </button>
                  <button
                    data-part="look"
                    type="button"
                    role="radio"
                    aria-checked="false"
                    style={{ "--a": "#18181b", "--b": "#2c2c31", "--c": "#fff" }}
                  >
                    <i
                      className="grid grid-cols-[30%_1fr] h-28 mb-2.5 overflow-hidden rounded-[20px] [background:var(--a)] shadow-[0_0_0_1px_var(--line)] transition-[box-shadow] duration-200 ease-[ease] max-[760px]:rounded-[16px] max-[760px]:h-22 before:bg-(--b) [.cf-looks_button[aria-checked=true]>&]:shadow-[0_0_0_2px_var(--surface),0_0_0_3px_var(--ink-strong)]"
                    >
                      <span />
                    </i>Dark
                  </button>
                  <button
                    data-part="look"
                    type="button"
                    role="radio"
                    aria-checked="false"
                    style={{ "--a": "linear-gradient(105deg, #fff 50%, #18181b 50.2%)", "--b": "#a9a9b0", "--c": "#77777f" }}
                  >
                    <i
                      className="grid grid-cols-[30%_1fr] h-28 mb-2.5 overflow-hidden rounded-[20px] [background:var(--a)] shadow-[0_0_0_1px_var(--line)] transition-[box-shadow] duration-200 ease-[ease] max-[760px]:rounded-[16px] max-[760px]:h-22 before:bg-(--b) [.cf-looks_button[aria-checked=true]>&]:shadow-[0_0_0_2px_var(--surface),0_0_0_3px_var(--ink-strong)]"
                    >
                      <span />
                    </i>Same as your device
                  </button>
                </div>
                <div
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
                >
                  <span>
                    <b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Move less</b>Things appear without sliding in
                  </span>
                  <button
                    data-part="option"
                    className="cf-sw2 relative flex-none w-12.5 h-7.5 p-0 rounded-[30px] border-0 bg-(--surface-hover) cursor-pointer transition-[background-color] duration-250 ease-[ease] after:size-6 after:rounded-[24px] after:absolute after:left-[3px] after:top-[3px] after:bg-white after:shadow-[0_1px_3px_rgba(10,10,11,.25)] after:[transition:translate_.4s_var(--spring),width_.2s] aria-checked:bg-(--action) active:after:w-[29px] aria-checked:after:[translate:20px_0] aria-checked:after:bg-(--on-action) active:aria-checked:after:[translate:15px_0]"
                    type="button"
                    role="switch"
                    aria-checked="false"
                    aria-label="Move less"
                  />
                </div>
              </section>
              <section id="st-news" data-t="Messages">
                <h2
                  className="mx-0 mt-0 mb-2 text-[26px]/[32px] font-normal tracking-[-.045em] text-(--ink-strong)"
                >
                  Messages
                </h2>
                <div
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
                >
                  <span>
                    <b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Someone books</b>Right away, on your phone
                  </span>
                  <button
                    data-part="option"
                    className="cf-sw2 relative flex-none w-12.5 h-7.5 p-0 rounded-[30px] border-0 bg-(--surface-hover) cursor-pointer transition-[background-color] duration-250 ease-[ease] after:size-6 after:rounded-[24px] after:absolute after:left-[3px] after:top-[3px] after:bg-white after:shadow-[0_1px_3px_rgba(10,10,11,.25)] after:[transition:translate_.4s_var(--spring),width_.2s] aria-checked:bg-(--action) active:after:w-[29px] aria-checked:after:[translate:20px_0] aria-checked:after:bg-(--on-action) active:aria-checked:after:[translate:15px_0]"
                    type="button"
                    role="switch"
                    aria-checked="true"
                    aria-label="Someone books"
                  />
                </div>
                <div
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
                >
                  <span>
                    <b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Someone cancels</b>Right away, on your phone
                  </span>
                  <button
                    data-part="option"
                    className="cf-sw2 relative flex-none w-12.5 h-7.5 p-0 rounded-[30px] border-0 bg-(--surface-hover) cursor-pointer transition-[background-color] duration-250 ease-[ease] after:size-6 after:rounded-[24px] after:absolute after:left-[3px] after:top-[3px] after:bg-white after:shadow-[0_1px_3px_rgba(10,10,11,.25)] after:[transition:translate_.4s_var(--spring),width_.2s] aria-checked:bg-(--action) active:after:w-[29px] aria-checked:after:[translate:20px_0] aria-checked:after:bg-(--on-action) active:aria-checked:after:[translate:15px_0]"
                    type="button"
                    role="switch"
                    aria-checked="true"
                    aria-label="Someone cancels"
                  />
                </div>
                <div
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
                >
                  <span>
                    <b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Your week</b>One mail on Monday at 8:00
                  </span>
                  <button
                    data-part="option"
                    className="cf-sw2 relative flex-none w-12.5 h-7.5 p-0 rounded-[30px] border-0 bg-(--surface-hover) cursor-pointer transition-[background-color] duration-250 ease-[ease] after:size-6 after:rounded-[24px] after:absolute after:left-[3px] after:top-[3px] after:bg-white after:shadow-[0_1px_3px_rgba(10,10,11,.25)] after:[transition:translate_.4s_var(--spring),width_.2s] aria-checked:bg-(--action) active:after:w-[29px] aria-checked:after:[translate:20px_0] aria-checked:after:bg-(--on-action) active:aria-checked:after:[translate:15px_0]"
                    type="button"
                    role="switch"
                    aria-checked="false"
                    aria-label="Your week"
                  />
                </div>
              </section>
              <section id="st-con" data-t="Connected">
                <h2
                  className="mx-0 mt-0 mb-2 text-[26px]/[32px] font-normal tracking-[-.045em] text-(--ink-strong)"
                >
                  Connected
                </h2>
                <div
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
                >
                  <img
                    className="flex-none size-7"
                    src="https://okkernoot.dev/lib/media/brands/googlecalendar.svg"
                    alt=""
                  />
                  <span>
                    <b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Google Calendar</b>Both ways, last time a minute ago
                  </span>
                  <button
                    data-part="disconnect"
                    className="cf-b--soft relative inline-flex items-center justify-center gap-[7px] h-8.5 py-0 px-[15px] rounded-full border-0 bg-transparent bg-none font-medium text-(--ink-strong) whitespace-nowrap text-[13.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] [&.cf-b--main]:bg-(--action) [&.cf-b--main]:text-(--on-action) [&.cf-b--soft]:bg-(--surface-chip) active:scale-97 [&.cf-b--main:hover]:opacity-86 [&.cf-b--soft:hover]:bg-(--surface-hover) [&&&]:disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
                    type="button"
                    data-con=""
                  >
                    Disconnect
                  </button>
                </div>
                <div
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
                >
                  <img
                    className="flex-none size-7"
                    src="https://okkernoot.dev/lib/media/brands/stripe.svg"
                    alt=""
                  />
                  <span>
                    <b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Stripe</b>Your bookings can be paid
                  </span>
                  <button
                    data-part="disconnect"
                    className="cf-b--soft relative inline-flex items-center justify-center gap-[7px] h-8.5 py-0 px-[15px] rounded-full border-0 bg-transparent bg-none font-medium text-(--ink-strong) whitespace-nowrap text-[13.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] [&.cf-b--main]:bg-(--action) [&.cf-b--main]:text-(--on-action) [&.cf-b--soft]:bg-(--surface-chip) active:scale-97 [&.cf-b--main:hover]:opacity-86 [&.cf-b--soft:hover]:bg-(--surface-hover) [&&&]:disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
                    type="button"
                    data-con=""
                  >
                    Disconnect
                  </button>
                </div>
                <div
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
                >
                  <img
                    className="flex-none size-7"
                    src="https://okkernoot.dev/lib/media/brands/slack.svg"
                    alt=""
                  />
                  <span>
                    <b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Slack</b>New bookings in one channel
                  </span>
                  <button
                    data-part="connect"
                    className="cf-b--main relative inline-flex items-center justify-center gap-[7px] h-8.5 py-0 px-[15px] rounded-full border-0 bg-transparent bg-none font-medium text-(--ink-strong) whitespace-nowrap text-[13.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] [&.cf-b--main]:bg-(--action) [&.cf-b--main]:text-(--on-action) [&.cf-b--soft]:bg-(--surface-chip) active:scale-97 [&.cf-b--main:hover]:opacity-86 [&.cf-b--soft:hover]:bg-(--surface-hover) [&&&]:disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
                    type="button"
                    data-con=""
                  >
                    Connect
                  </button>
                </div>
              </section>
              <section id="st-end" data-t="Leave">
                <h2
                  className="mx-0 mt-0 mb-2 text-[26px]/[32px] font-normal tracking-[-.045em] text-(--ink-strong)"
                >
                  Leave
                </h2>
                <div
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
                >
                  <span>
                    <b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Take everything with you</b>Bookings, people and invoices as CSV
                  </span>
                  <button
                    data-part="download"
                    className="cf-b--soft relative inline-flex items-center justify-center gap-[7px] h-8.5 py-0 px-[15px] rounded-full border-0 bg-transparent bg-none font-medium text-(--ink-strong) whitespace-nowrap text-[13.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] [&.cf-b--main]:bg-(--action) [&.cf-b--main]:text-(--on-action) [&.cf-b--soft]:bg-(--surface-chip) active:scale-97 [&.cf-b--main:hover]:opacity-86 [&.cf-b--soft:hover]:bg-(--surface-hover) [&&&]:disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
                    type="button"
                    data-do="busy:Sent to your mail"
                  >
                    Download
                  </button>
                </div>
                <div
                  className="cf-srow flex items-center gap-4 min-h-13 py-3.5 px-0 text-[14px]/[20px] font-normal text-(--ink-muted) shadow-[0_1px_0_var(--line)] [&>input]:py-0 [&>input]:px-4 [&>input]:rounded-[15px] [&>input]:border-0 [&>input]:text-[15px]/[20px] [&>input]:w-65 [&>input]:h-11 [&>input]:outline-none [&>input]:bg-(--surface-chip) [&>input]:font-normal [&>input]:text-(--ink-strong) last:shadow-none [&>span:not(.cf-face)]:flex-1 [&>span:not(.cf-face)]:min-w-0 [&>input:focus]:bg-(--surface-raised) [&>input:focus]:shadow-[0_0_0_1px_var(--ink-strong)]"
                >
                  <span>
                    <b className="block text-[15.5px]/[21px] font-medium text-(--ink-strong)">Delete this account</b>You have thirty days to come back
                  </span>
                  <button
                    data-part="delete"
                    className="cf-b--soft relative inline-flex items-center justify-center gap-[7px] h-8.5 py-0 px-[15px] rounded-full border-0 bg-transparent bg-none font-medium text-(--ink-strong) whitespace-nowrap text-[13.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] [&.cf-b--main]:bg-(--action) [&.cf-b--main]:text-(--on-action) [&.cf-b--soft]:bg-(--surface-chip) active:scale-97 [&.cf-b--main:hover]:opacity-86 [&.cf-b--soft:hover]:bg-(--surface-hover) [&&&]:disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
                    type="button"
                    style={{ color: "var(--danger)" }}
                    data-do="toast:Type your name to be sure"
                  >
                    Delete
                  </button>
                </div>
              </section>
              <p
                data-none=""
                hidden
                style={{ font: "400 17px/26px var(--font-sans)", color: "var(--ink-strong)" }}
              >
                Nothing is called that. Try mail, look or Slack.
              </p>
            </form>
          </div>
          <div
            className="cf-savebar fixed left-1/2 bottom-5.5 z-30 flex items-center gap-2 py-2 pr-2 pl-5.5 rounded-full bg-(--action) text-[15px]/[20px] text-(--on-action) font-normal whitespace-nowrap shadow-[0_24px_50px_-16px_rgba(10,10,11,.5)] [translate:-50%_240px] transition-[translate] duration-550 ease-(--spring) max-[760px]:bottom-21 [&_span]:mr-3 [&.is-on]:[translate:-50%_0]"
            role="status"
          >
            <span />
            <button
              data-part="put-back"
              className="relative inline-flex items-center justify-center gap-[9px] h-10 py-0 px-5.5 rounded-full border-0 bg-transparent bg-none text-[15px]/[20px] font-medium whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] [&.cf-b--main]:bg-(--action) [&.cf-b--main]:text-(--on-action) [&.cf-b--soft]:bg-(--surface-chip) active:scale-97 [&.cf-b--main:hover]:opacity-86 [&.cf-b--soft:hover]:bg-(--surface-hover) [&&&]:disabled:opacity-35 disabled:cursor-not-allowed [&&&]:text-inherit active:[transition-duration:.09s] [&&&]:last:bg-(--on-action) [&&]:last:text-(--action)"
              type="button"
            >
              Put back
            </button>
            <button
              data-part="save"
              className="relative inline-flex items-center justify-center gap-[9px] h-10 py-0 px-5.5 rounded-full border-0 bg-transparent bg-none text-[15px]/[20px] font-medium whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] [&.cf-b--main]:bg-(--action) [&.cf-b--main]:text-(--on-action) [&.cf-b--soft]:bg-(--surface-chip) active:scale-97 [&.cf-b--main:hover]:opacity-86 [&.cf-b--soft:hover]:bg-(--surface-hover) [&&&]:disabled:opacity-35 disabled:cursor-not-allowed [&&&]:text-inherit active:[transition-duration:.09s] [&&&]:last:bg-(--on-action) [&&]:last:text-(--action)"
              type="button"
            >
              Save
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
