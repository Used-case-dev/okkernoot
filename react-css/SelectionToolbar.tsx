// @ts-nocheck
"use client";
/* SelectionToolbar from Okkernoot, https://okkernoot.dev/lib/#/c/SelectionToolbar. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./SelectionToolbar.css";

export function SelectionToolbar() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var L = query("#st"),
      T = query("#stb"),
      n = T.querySelector("b");
    function draw() {
      var on = L.querySelectorAll("input:checked").length;
      L.querySelectorAll("label").forEach(function (l) {
        l.classList.toggle("is-sel", l.querySelector("input").checked);
      });
      n.textContent = on + " selected";
      T.classList.toggle("is-on", on > 0);
    }
    L.addEventListener("change", draw);
    function clear() {
      L.querySelectorAll("input").forEach(function (x) {
        x.checked = false;
      });
      draw();
    }
    T.addEventListener("click", function (e) {
      var b = e.target.closest(".cf-btn");
      if (!b) return;
      var a = b.querySelector("[data-a]").dataset.a,
        on = [].filter.call(L.querySelectorAll("label"), function (l) {
          return l.querySelector("input").checked;
        }),
        w = on.length === 1 ? "1 invoice" : on.length + " invoices";
      if (a === "e") {
        ContentFirst.toast(w + " downloaded");
        clear();
      }
      if (a === "l") {
        e.stopPropagation();
        ContentFirst.menu(b, ["Paid", "Waiting for client", "Check again"], function (x) {
          on.forEach(function (l) {
            var s = l.querySelectorAll("span")[1].querySelector("small");
            s.textContent = s.textContent.split(" · ")[0] + " · " + x;
          });
          clear();
        });
      }
      if (a === "d") {
        on.forEach(function (l) {
          l.hidden = true;
          l.style.display = "none";
        });
        clear();
        ContentFirst.toast(w + " deleted", "Undo", function () {
          on.forEach(function (l) {
            l.hidden = false;
            l.style.display = "";
          });
        });
      }
    });
    T.querySelector("[data-x]").onclick = clear;
    onPage(document, "keydown", function (e) {
      if (e.key === "Escape") clear();
    });
    draw();
  }), []);
  return (
    <div className="okk" data-okk="SelectionToolbar" ref={root}>
      <div
        style={{ position: "relative", height: "400px", padding: "22px 28px", width: "100%", maxWidth: "704px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-h1" style={{ marginBottom: "10px" }}>Invoices</div>
        <div className="cf-checkrows" id="st" style={{ maxWidth: "640px" }}>
          <label>
            <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked /></span>
            <span>2026-118{" "}<small>Light Room</small></span>
            <small>$640</small>
          </label>
          <label>
            <span className="cf-check"><input data-part="option" type="checkbox" /></span>
            <span>2026-117{" "}<small>Garden Works Hoorn</small></span>
            <small>$1,210</small>
          </label>
          <label>
            <span className="cf-check"><input data-part="option" type="checkbox" defaultChecked /></span>
            <span>2026-116{" "}<small>Smith Bakery</small></span>
            <small>$320</small>
          </label>
          <label>
            <span className="cf-check"><input data-part="option" type="checkbox" /></span>
            <span>2026-115{" "}<small>Clay Atelier</small></span>
            <small>$95</small>
          </label>
          <label>
            <span className="cf-check"><input data-part="option" type="checkbox" /></span>
            <span>2026-114{" "}<small>Jansen Bikes</small></span>
            <small>$410</small>
          </label>
        </div>
        <div className="cf-seltool" id="stb" role="toolbar" aria-label="Selection">
          <b />
          <button data-part="export" className="cf-btn" type="button">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11M8 11l4 4 4-4M5 19h14" />
            </svg>
            <span className="cf-seltool__l" data-a="e">Export</span>
          </button>
          <button data-part="label" className="cf-btn" type="button">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 4h9l7 7-9 9-7-7z" />
              <circle cx="8.5" cy="8.5" r="1.3" />
            </svg>
            <span className="cf-seltool__l" data-a="l">Label</span>
          </button>
          <button data-part="delete" className="cf-btn" type="button" style={{ color: "var(--danger)" }}>
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
            </svg>
            <span className="cf-seltool__l" data-a="d">Delete</span>
          </button>
          <i />
          <button
            data-part="clear-selection"
            className="cf-ib"
            type="button"
            data-tip="Clear selection"
            data-tip-align="end"
            aria-label="Clear selection"
            data-x=""
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
