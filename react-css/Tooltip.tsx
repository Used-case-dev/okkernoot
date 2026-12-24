// @ts-nocheck
"use client";
/* Tooltip from Okkernoot, https://okkernoot.dev/lib/#/c/Tooltip. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Tooltip.css";

export function Tooltip() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var first = query(".cf-ib.is-tip");
    query(".cf-tipdemo").addEventListener("mouseover", function () {
      if (first) {
        first.classList.remove("is-tip");
        first = null;
      }
    });
  }), []);
  return (
    <div className="okk" data-okk="Tooltip" ref={root}>
      <div
        className="cf-tipdemo"
        style={{ width: "100%", maxWidth: "421px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-toolbar">
          <button data-part="bold" className="cf-ib is-tip" type="button" data-tip="Bold ⌘B" aria-label="Bold">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z" />
            </svg>
          </button>
          <button data-part="italic" className="cf-ib" type="button" data-tip="Italic ⌘I" aria-label="Italic">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 5h8M6 19h8M14 5l-4 14" />
            </svg>
          </button>
          <button data-part="link" className="cf-ib" type="button" data-tip="Link ⌘K" aria-label="Link">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path
                d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"
              />
            </svg>
          </button>
          <hr />
          <button data-part="comment" className="cf-ib" type="button" data-tip="Comment" aria-label="Comment">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
            </svg>
          </button>
        </div>
        <span
          className="cf-tip cf-item__s"
          tabIndex={0}
          data-tip="Updated every night at 03:00"
          style={{ textDecoration: "underline dotted", textUnderlineOffset: "3px", cursor: "help" }}
        >
          Updated 2 hours ago
        </span>
        <button data-part="settings" className="cf-ib" type="button" data-tip="Settings" aria-label="Settings">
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
            <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
            <circle cx="16" cy="7" r="2" />
            <circle cx="10" cy="17" r="2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
