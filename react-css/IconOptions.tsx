// @ts-nocheck
"use client";
/* IconOptions from Okkernoot, https://okkernoot.dev/lib/#/c/IconOptions. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./IconOptions.css";

export function IconOptions() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-ib").forEach(function (b) {
      b.addEventListener("mouseenter", function () {
        queryAll(".is-tip").forEach(function (x) {
          x.classList.remove("is-tip");
        });
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="IconOptions" ref={root}>
      <div
        className="cf-row"
        style={{ paddingTop: "56px", gap: "24px", width: "100%", maxWidth: "506px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-toolbar">
          <button data-part="bold" className="cf-ib is-tip" data-tip="Bold  ⌘B" aria-label="Bold">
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
              <path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z" />
            </svg>
          </button>
          <button data-part="italic" className="cf-ib" data-tip="Italic  ⌘I" aria-label="Italic">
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
              <path d="M14 5h-4M14 19h-4M14 5l-4 14" />
            </svg>
          </button>
          <button
            data-part="strikethrough"
            className="cf-ib"
            data-tip="Strikethrough"
            aria-label="Strikethrough"
          >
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
              <path
                d="M5 12h14M16 7.5C15.4 6 14 5 12 5c-2.5 0-4 1.3-4 3 0 1.4.9 2.4 3 3M8 16.5c.6 1.5 2 2.5 4 2.5 2.5 0 4-1.3 4-3"
              />
            </svg>
          </button>
          <hr />
          <button data-part="heading" className="cf-ib" data-tip="Heading" aria-label="Heading">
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
              <path d="M5 6v12M13 6v12M5 12h8M17 10l2-1.5V18" />
            </svg>
          </button>
          <button data-part="list" className="cf-ib" data-tip="List" aria-label="List">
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
              <path d="M9 7h11M9 12h11M9 17h11" />
              <circle cx="4.5" cy="7" r=".8" fill="currentColor" />
              <circle cx="4.5" cy="12" r=".8" fill="currentColor" />
              <circle cx="4.5" cy="17" r=".8" fill="currentColor" />
            </svg>
          </button>
          <button data-part="quote" className="cf-ib" data-tip="Quote" aria-label="Quote">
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
              <path d="M5 6v12M10 8h9M10 12h9M10 16h6" />
            </svg>
          </button>
          <hr />
          <button data-part="link" className="cf-ib" data-tip="Link  ⌘K" aria-label="Link">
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
              <path
                d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"
              />
            </svg>
          </button>
          <button data-part="code" className="cf-ib" data-tip="Code" aria-label="Code">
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
              <path d="m8 8-4 4 4 4M16 8l4 4-4 4" />
            </svg>
          </button>
        </div>
        <div className="cf-tools">
          <button data-part="share" className="cf-ib" data-tip="Share" aria-label="Share">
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
              <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
            </svg>
          </button>{" "}
          <button
            data-part="favorite"
            className="cf-ib"
            data-tip="Favorite"
            aria-label="Favorite"
            aria-pressed="true"
          >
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
              <path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z" />
            </svg>
          </button>{" "}
          <button data-part="download" className="cf-ib" data-tip="Download" aria-label="Download">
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
              <path d="M12 4v11M8 11l4 4 4-4M5 19h14" />
            </svg>
          </button>{" "}
          <button data-part="more" className="cf-ib" data-tip="More" aria-label="More">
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
              <circle cx="6" cy="12" r="1.2" fill="currentColor" />
              <circle cx="12" cy="12" r="1.2" fill="currentColor" />
              <circle cx="18" cy="12" r="1.2" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
