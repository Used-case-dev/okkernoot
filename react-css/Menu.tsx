// @ts-nocheck
"use client";
/* Menu from Okkernoot, https://okkernoot.dev/lib/#/c/Menu. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Menu.css";

export function Menu() {
  return (
    <div className="okk" data-okk="Menu">
      <div
        style={{ padding: "20px 24px", width: "100%", maxWidth: "288px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-menu">
          <div data-part="menu-item" className="cf-menu__item">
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
              <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3" />
            </svg>Rename<span className="cf-kbd">R</span>
          </div>
          <div data-part="menu-item" className="cf-menu__item on">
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
              <rect x="8" y="8" width="12" height="12" rx="2.5" />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </svg>Duplicate<span className="cf-kbd">⌘D</span>
          </div>
          <div data-part="menu-item" className="cf-menu__item">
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
              <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
            </svg>Share
          </div>
          <div data-part="menu-item" className="cf-menu__item">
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
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>Move to
          </div>
          <hr />
          <div data-part="menu-item" className="cf-menu__item is-danger">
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
            </svg>Delete
          </div>
        </div>
      </div>
    </div>
  );
}
