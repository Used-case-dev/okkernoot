// @ts-nocheck
"use client";
/* OverviewList from Okkernoot, https://okkernoot.dev/lib/#/c/OverviewList. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./OverviewList.css";

export function OverviewList() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-orow input").forEach(function (c) {
      c.addEventListener("click", function (e) {
        e.stopPropagation();
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="OverviewList" ref={root}>
      <div
        style={{ padding: "20px 28px", width: "100%", maxWidth: "680px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div data-part="row" className="cf-orow unread">
          <input data-part="option" type="checkbox" />
          <span className="w">Sanne de Vries</span>
          <span className="t">Images for the winter deal{" "}<span>· the 4:5 version is in there too</span></span>
          <div className="cf-orow__end">
            <time>10:42</time>
            <div>
              <button
                data-part="archive"
                className="cf-ib"
                data-tip="Archive"
                aria-label="Archive"
                data-do="remove:.cf-orow:Archived"
              >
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
                  <rect x="3" y="4" width="18" height="4" rx="1" />
                  <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" />
                </svg>
              </button>
              <button
                data-part="later"
                className="cf-ib"
                data-tip="Later"
                aria-label="Later"
                data-do="remove:.cf-orow:Comes back tomorrow"
              >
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
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l3 2" />
                </svg>
              </button>
              <button
                data-part="delete"
                className="cf-ib"
                data-tip="Delete"
                aria-label="Delete"
                data-do="remove:.cf-orow:Deleted"
              >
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div data-part="row" className="cf-orow unread">
          <input data-part="option" type="checkbox" />
          <span className="w">Joris Bakker</span>
          <span className="t">Plan for next week{" "}<span>· can we call on Tuesday</span></span>
          <div className="cf-orow__end">
            <time>09:15</time>
            <div>
              <button
                data-part="archive"
                className="cf-ib"
                data-tip="Archive"
                aria-label="Archive"
                data-do="remove:.cf-orow:Archived"
              >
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
                  <rect x="3" y="4" width="18" height="4" rx="1" />
                  <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" />
                </svg>
              </button>
              <button
                data-part="later"
                className="cf-ib"
                data-tip="Later"
                aria-label="Later"
                data-do="remove:.cf-orow:Comes back tomorrow"
              >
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
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l3 2" />
                </svg>
              </button>
              <button
                data-part="delete"
                className="cf-ib"
                data-tip="Delete"
                aria-label="Delete"
                data-do="remove:.cf-orow:Deleted"
              >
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div data-part="row" className="cf-orow">
          <input data-part="option" type="checkbox" />
          <span className="w">Lina Haddad</span>
          <span className="t">Invoice November{" "}<span>· you will find it attached</span></span>
          <div className="cf-orow__end">
            <time>Yesterday</time>
            <div>
              <button
                data-part="archive"
                className="cf-ib"
                data-tip="Archive"
                aria-label="Archive"
                data-do="remove:.cf-orow:Archived"
              >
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
                  <rect x="3" y="4" width="18" height="4" rx="1" />
                  <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" />
                </svg>
              </button>
              <button
                data-part="later"
                className="cf-ib"
                data-tip="Later"
                aria-label="Later"
                data-do="remove:.cf-orow:Comes back tomorrow"
              >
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
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l3 2" />
                </svg>
              </button>
              <button
                data-part="delete"
                className="cf-ib"
                data-tip="Delete"
                aria-label="Delete"
                data-do="remove:.cf-orow:Deleted"
              >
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div data-part="row" className="cf-orow">
          <input data-part="option" type="checkbox" />
          <span className="w">Mila Jansen</span>
          <span className="t">New texts{" "}<span>· three versions of the headline</span></span>
          <div className="cf-orow__end">
            <time>Yesterday</time>
            <div>
              <button
                data-part="archive"
                className="cf-ib"
                data-tip="Archive"
                aria-label="Archive"
                data-do="remove:.cf-orow:Archived"
              >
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
                  <rect x="3" y="4" width="18" height="4" rx="1" />
                  <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" />
                </svg>
              </button>
              <button
                data-part="later"
                className="cf-ib"
                data-tip="Later"
                aria-label="Later"
                data-do="remove:.cf-orow:Comes back tomorrow"
              >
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
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l3 2" />
                </svg>
              </button>
              <button
                data-part="delete"
                className="cf-ib"
                data-tip="Delete"
                aria-label="Delete"
                data-do="remove:.cf-orow:Deleted"
              >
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
                  <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="cf-optgap" style={{ margin: "24px 0 0" }} />
        <div className="cf-group">Today</div>
        <div className="cf-frow">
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
            <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
          </svg>
          <span className="cf-item__t" style={{ fontWeight: "400" }}>Brief winter deal</span>
          <span className="cf-src">
            <span className="cf-av cf-av--sm" style={{ width: "18px", height: "18px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" />
            </span>Sanne
          </span>
          <span className="cf-mono">10:20</span>
        </div>
        <div className="cf-frow">
          <img
            className="cf-logo"
            src="https://okkernoot.dev/lib/media/brands-color/figma.svg"
            alt=""
            width="17"
            height="17"
          />
          <span className="cf-item__t" style={{ fontWeight: "400" }}>Images December</span>
          <span className="cf-src">
            <span className="cf-av cf-av--sm" style={{ width: "18px", height: "18px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" />
            </span>Mila
          </span>
          <span className="cf-mono">09:02</span>
        </div>
        <div className="cf-group">Earlier this week</div>
        <div className="cf-frow">
          <img
            className="cf-logo"
            src="https://okkernoot.dev/lib/media/brands-color/notion.svg"
            alt=""
            width="17"
            height="17"
          />
          <span className="cf-item__t" style={{ fontWeight: "400" }}>Plan Q1</span>
          <span className="cf-src">
            <span className="cf-av cf-av--sm" style={{ width: "18px", height: "18px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="" />
            </span>Joris
          </span>
          <span className="cf-mono">Mon</span>
        </div>
        <div className="cf-frow">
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
            <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
          </svg>
          <span className="cf-item__t" style={{ fontWeight: "400" }}>Offer Studio North</span>
          <span className="cf-src">
            <span className="cf-av cf-av--sm" style={{ width: "18px", height: "18px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="" />
            </span>Nora
          </span>
          <span className="cf-mono">Mon</span>
        </div>
        <div className="cf-frow">
          <img
            className="cf-logo"
            src="https://okkernoot.dev/lib/media/brands-color/figma.svg"
            alt=""
            width="17"
            height="17"
          />
          <span className="cf-item__t" style={{ fontWeight: "400" }}>Logo versions</span>
          <span className="cf-src">
            <span className="cf-av cf-av--sm" style={{ width: "18px", height: "18px" }}>
              <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" />
            </span>Mila
          </span>
          <span className="cf-mono">Sun</span>
        </div>
      </div>
    </div>
  );
}
