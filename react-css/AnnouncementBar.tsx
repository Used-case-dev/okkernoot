// @ts-nocheck
"use client";
/* AnnouncementBar from Okkernoot, https://okkernoot.dev/lib/#/c/AnnouncementBar. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./AnnouncementBar.css";

export function AnnouncementBar() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var a = query("#an");
    a.querySelector("a").addEventListener("click", function (e) {
      e.preventDefault();
    });
    a.querySelector(".cf-ib").onclick = function () {
      a.classList.add("is-gone");
      try {
        localStorage.setItem("cf-announce", "claude");
      } catch (x) {}
    };
  }), []);
  return (
    <div className="okk" data-okk="AnnouncementBar" ref={root}>
      <div className="cf-announce" id="an">
        <span className="cf-announce__new">New</span>
        <span>
          Connect your own{" "}<img className="cf-lg" src="https://okkernoot.dev/lib/media/brands-color/claude.svg" alt="" />Claude to your workspace.
        </span>
        <a data-part="see-how" href="#an" data-do="toast:Opens the article">
          See how<svg
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
        <button
          data-part="close"
          className="cf-ib"
          type="button"
          data-tip="Close"
          data-tip-side="bottom"
          data-tip-align="end"
          aria-label="Close"
        >
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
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
      <div className="cf-navbar">
        <span className="cf-navbar__brand">
          <span className="cf-wordmark" style={{ margin: "0" }}>
            <b>northlight</b>
            <i />
          </span>
        </span>
        <div className="cf-navbar__links">
          <a data-part="product">Product</a>
          <a data-part="library">Library</a>
          <a data-part="price">Price</a>
        </div>
        <div className="cf-navbar__end">
          <button data-part="sign" className="cf-btn" type="button" data-do="toast:Opens sign in">Sign in</button>
          <button
            data-part="start"
            className="cf-btn cf-btn--primary"
            type="button"
            data-do="toast:Opens the maker"
          >
            Make your package
          </button>
        </div>
      </div>
    </div>
  );
}
