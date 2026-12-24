// @ts-nocheck
"use client";
/* ExpandingSearch from Okkernoot, https://okkernoot.dev/lib/#/c/ExpandingSearch. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ExpandingSearch.css";

export function ExpandingSearch() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var x = query("#xs"),
      b = x.querySelector("button"),
      i = x.querySelector("input");
    function set(o) {
      x.classList.toggle("is-open", o);
      b.setAttribute("aria-expanded", o);
      i.tabIndex = o ? 0 : -1;
      if (o)
        setTimeout(function () {
          i.focus();
        }, 120);
    }
    b.addEventListener("click", function () {
      set(!x.classList.contains("is-open"));
    });
    i.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        i.value = "";
        set(false);
        b.focus();
      }
    });
    onPage(document, "keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        set(true);
      }
    });
    onPage(document, "click", function (e) {
      if (!x.contains(e.target) && !i.value) set(false);
    });
    setTimeout(function () {
      x.classList.add("is-open");
    }, 700);
  }), []);
  return (
    <div className="okk" data-okk="ExpandingSearch" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "696px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 6px", maxWidth: "640px" }}
        >
          <div className="cf-h1" style={{ marginRight: "auto" }}>Customers</div>
          <div
            style={{ display: "flex", flex: "1 1 auto", minWidth: "0", justifyContent: "flex-end", alignItems: "center", gap: "6px" }}
          >
            <div className="cf-xsearch" id="xs">
              <button data-part="search" type="button" aria-label="Search" aria-expanded="false">
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="m20 20-4-4" />
                </svg>
              </button>
              <input data-part="search" placeholder="Search by name or city" tabIndex={-1} aria-label="Search" />
              <span className="cf-kbd">⌘K</span>
            </div>
            <button data-part="filter" className="cf-ib" data-tip="Filter" aria-label="Filter">
              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
            </button>
            <button data-part="add-customer" className="cf-btn cf-btn--primary" type="button">Add customer</button>
          </div>
        </div>
      </div>
    </div>
  );
}
