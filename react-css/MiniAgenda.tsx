// @ts-nocheck
"use client";
/* MiniAgenda from Okkernoot, https://okkernoot.dev/lib/#/c/MiniAgenda. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./MiniAgenda.css";

export function MiniAgenda() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#ma"),
      d = w.querySelector(".cf-mag__d"),
      l = w.querySelector(".cf-mag__l"),
      D = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      E = [
        [
          ["Project review", "10:00 to 11:00", "b", ["sanne", "david"]],
          ["Lunch with Joris", "12:00 to 12:45", "p", ["joris"]],
        ],
        [
          ["Call the bakery", "Until 10:45", "o", ["lina"], 1],
          ["Focus time", "13:00 to 15:00", "v", []],
          ["Look at the menu", "15:30 to 16:00", "b", ["sanne", "lina"]],
        ],
        [["Send invoices", "11:00 to 12:00", "o", []]],
        [],
        [["Christmas at home", "All day", "p", ["emma", "david"]]],
        [],
        [["Walk with Emma", "10:30 to 12:00", "g", ["emma"]]],
      ];
    d.innerHTML = D.map(function (n, i) {
      return (
        '<button data-part=day type="button" data-d="' +
        i +
        '" aria-label="' +
        n +
        " " +
        (21 + i) +
        '">' +
        n[0] +
        "<b>" +
        (21 + i) +
        "</b><span>" +
        E[i]
          .map(function (e) {
            return '<i class="cf-t' + e[2] + '"></i>';
          })
          .join("") +
        "</span></button>"
      );
    }).join("");
    function go(k) {
      d.style.setProperty("--d", k);
      [].forEach.call(d.children, function (b, i) {
        b.setAttribute("aria-pressed", i === k);
      });
      w.querySelector("header b").textContent = k === 1 ? "Today" : D[k];
      l.innerHTML =
        E[k]
          .map(function (e, i) {
            return (
              '<div data-part=event class="cf-ecd cf-t' +
              e[2] +
              (e[4] ? " is-now" : "") +
              '" style="--i:' +
              i +
              '"><b>' +
              e[0] +
              "</b><span><em>" +
              e[1] +
              '</em></span><span class="cf-ecd__w">' +
              e[3]
                .map(function (p) {
                  return '<img src="https://okkernoot.dev/lib/media/photos/head-' + p + '.jpg" alt="' + p + '">';
                })
                .join("") +
              "</span></div>"
            );
          })
          .join("") || "<p>Nothing planned, enjoy it.</p>";
      l.scrollTop = 0;
    }
    d.onclick = function (e) {
      var b = e.target.closest("[data-d]");
      if (b) go(+b.dataset.d);
    };
    go(1);
  }), []);
  return (
    <div className="okk" data-okk="MiniAgenda" ref={root}>
      <div className="cf-mag" id="ma">
        <header>
          <b />
          <button
            data-part="plan-something"
            className="cf-b cf-b--i"
            type="button"
            aria-label="Plan something"
            data-do="toast:A new appointment"
          >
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
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </header>
        <div className="cf-mag__d" role="group" aria-label="Day" style={{ "--d": "1" }} />
        <div className="cf-mag__l" aria-live="polite" />
      </div>
    </div>
  );
}
