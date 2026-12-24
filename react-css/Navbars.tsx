// @ts-nocheck
"use client";
/* Navbars from Okkernoot, https://okkernoot.dev/lib/#/c/Navbars. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Navbars.css";

export function Navbars() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-nb"); /* One mark per bar slides along under the words. */
    [].forEach.call(w.querySelectorAll(".x-nb__l"), function (l) { var i = l.firstElementChild, first = true; [].forEach.call(l.querySelectorAll("a"), function (a) { a.onclick = function (e) { e.preventDefault(); }; a.onpointerenter = function () { if (first) { i.style.transition = "opacity .2s"; } i.style.width = a.offsetWidth + "px"; i.style.transform = "translateX(" + a.offsetLeft + "px)"; if (first) { void i.offsetWidth; i.style.transition = ""; first = false; } }; }); l.onpointerleave = function () { first = true; }; });
    var q = w.querySelector(".x-nb__q"), n = q.querySelector("input"); q.querySelector("button").onclick = function () { var o = q.classList.toggle("on"); n.tabIndex = o ? 0 : -1; if (o) n.focus({ preventScroll: true }); }; n.onkeydown = function (e) { if (e.key === "Escape") { q.classList.remove("on"); q.querySelector("button").focus(); } }; n.onblur = function () { setTimeout(function () { if (!n.value && !q.contains(document.activeElement)) { q.classList.remove("on"); n.tabIndex = -1; } }, 120); };
  }), []);
  return (
    <div className="okk" data-okk="Navbars" ref={root}>
      <div className="x-nb" id="x-nb">
        <header>
          <nav>
            <b>Studio North</b>
            <div className="x-nb__l">
              <i />
              <a data-part="work" href="#">Work</a>
              <a data-part="prices" href="#">Prices</a>
              <a data-part="people" href="#">People</a>
              <a data-part="journal" href="#">Journal</a>
            </div>
            <div>
              <button data-part="plan-call" className="g" type="button">Plan a call</button>
              <button data-part="menu" className="k x-nb__m" type="button" aria-label="Menu">
                <svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14" /></svg>
              </button>
            </div>
          </nav>
        </header>
        <header className="photo">
          <img src="https://okkernoot.dev/lib/media/photos/fjord.jpg" alt="" />
          <nav>
            <div className="x-nb__l">
              <i />
              <a data-part="cabins" href="#">Cabins</a>
              <a data-part="getting-there" href="#">Getting there</a>
            </div>
            <b className="mid">Norr</b>
            <div>
              <button data-part="see-the-dates" className="g" type="button">See the dates</button>
              <button data-part="menu" className="k x-nb__m" type="button" aria-label="Menu">
                <svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14" /></svg>
              </button>
            </div>
          </nav>
        </header>
        <header>
          <nav>
            <b>Harbor</b>
            <div className="x-nb__l">
              <i />
              <a data-part="bikes" href="#">Bikes</a>
              <a data-part="parts" href="#">Parts</a>
              <a data-part="repairs" href="#">Repairs</a>
            </div>
            <div>
              <div className="x-nb__q">
                <input data-part="search" aria-label="Search" placeholder="Bell, tire, light" tabIndex={-1} />
                <button data-part="search" className="k" type="button" aria-label="Search" title="Search">
                  <svg viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="6" />
                    <path d="m16 16 4 4" />
                  </svg>
                </button>
              </div>
              <button data-part="bag" className="k" type="button" aria-label="Bag" title="Bag">
                <svg viewBox="0 0 24 24">
                  <path d="M6 8.500h12l-.8 10a2 2 0 0 1-2 1.800H8.800a2 2 0 0 1-2-1.800Z" />
                  <path d="M9 11V7.500a3 3 0 0 1 6 0V11" />
                </svg>
              </button>
              <img
                className="x-nb__f"
                src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg"
                alt="Your account"
              />
            </div>
          </nav>
        </header>
        <header className="dark">
          <nav>
            <b>Half Light</b>
            <div className="x-nb__l">
              <i />
              <a data-part="tonight" href="#">Tonight</a>
              <a data-part="program" href="#">Program</a>
              <a data-part="bar" href="#">Bar</a>
            </div>
            <div>
              <button data-part="tickets" className="g" type="button">Tickets</button>
              <button data-part="menu" className="k x-nb__m" type="button" aria-label="Menu">
                <svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14" /></svg>
              </button>
            </div>
          </nav>
        </header>
      </div>
    </div>
  );
}
