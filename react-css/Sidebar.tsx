// @ts-nocheck
"use client";
/* Sidebar from Okkernoot, https://okkernoot.dev/lib/#/c/Sidebar. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./Sidebar.css";

export function Sidebar() {
  return (
    <div className="okk" data-okk="Sidebar">
      <aside
        className="cf-sidebar"
        style={{ width: "100%", maxWidth: "230px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-sidebar__top">
          <svg className="cf-logo" viewBox="0 0 100 100" width="20" height="20" aria-hidden="true">
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(0 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(30 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(60 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(90 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(120 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(150 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(180 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(210 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(240 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(270 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(300 50 50)"
            />
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="24"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              transform="rotate(330 50 50)"
            />
          </svg>Time<button
            data-part="collapse-sidebar"
            className="cf-ib"
            data-tip="Collapse sidebar"
            data-tip-side="bottom"
            aria-label="Collapse sidebar"
            data-do="fold:.cf-sidebar"
          >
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
              <rect x="4" y="5" width="16" height="14" rx="2.5" />
              <path d="M10 5v14" />
            </svg>
          </button>
        </div>
        <label className="cf-search" style={{ margin: "0 2px 10px" }}>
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
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            data-part="search"
            className="cf-input"
            aria-label="Search"
            placeholder="Search"
            style={{ height: "32px", fontSize: "13.5px" }}
          />
        </label>
        <a data-part="dashboard" className="cf-nav" aria-current="page">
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
            <path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
          </svg>Dashboard
        </a>
        <a data-part="inbox" className="cf-nav">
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
            <path d="M4 13h4l1.5 2.5h5L16 13h4M5.5 6h13L20 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5z" />
          </svg>Inbox<span className="cf-nav__n">4</span>
        </a>
        <a data-part="tasks" className="cf-nav">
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
            <path d="m4 7 2 2 3-3M4 15l2 2 3-3M12 8h8M12 16h8" />
          </svg>Tasks<span className="cf-nav__n">12</span>
        </a>
        <a data-part="analytics" className="cf-nav">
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
            <path d="M5 20v-8M10 20V5M15 20v-6M20 20V9" />
          </svg>Analytics
        </a>
        <a data-part="documents" className="cf-nav">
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
          </svg>Documents
        </a>
        <div className="cf-sidebar__label">Projects</div>
        <a data-part="project" className="cf-nav">
          <span style={{ width: "17px", display: "grid", placeItems: "center" }}>
            <i style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--ink-faint)" }} />
          </span>Opening in March
        </a>
        <a data-part="project" className="cf-nav">
          <span style={{ width: "17px", display: "grid", placeItems: "center" }}>
            <i style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--ink-faint)" }} />
          </span>Harbor Bikes
        </a>
        <a data-part="project" className="cf-nav">
          <span style={{ width: "17px", display: "grid", placeItems: "center" }}>
            <i style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--ink-faint)" }} />
          </span>Time
        </a>
        <div className="cf-sidebar__foot">
          <a data-part="settings" className="cf-nav">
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
              <circle cx="12" cy="12" r="3" />
              <path
                d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
              />
            </svg>Settings
          </a>
          <div data-part="profile" className="cf-profile">
            <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>
            <div>
              <div className="cf-profile__name">Nora</div>
              <div className="cf-profile__mail">nora@studionorth.com</div>
            </div>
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
              <path d="m8 10 4 4 4-4" />
            </svg>
          </div>
        </div>
      </aside>
    </div>
  );
}
