// @ts-nocheck
"use client";
/* CommandPalette from Okkernoot, https://okkernoot.dev/lib/#/c/CommandPalette. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./CommandPalette.css";

export function CommandPalette() {
  return (
    <div className="okk" data-okk="CommandPalette">
      <div style={{ padding: "24px", display: "flex", justifyContent: "center" }}>
        <div className="cf-palette">
          <div className="cf-palette__in">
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
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4-4" />
            </svg>
            <input data-part="search-type-command" placeholder="Search or type a command" defaultValue="pro" />
            <span className="cf-kbd">esc</span>
          </div>
          <div className="cf-palette__list">
            <div className="cf-menu__label">Projects</div>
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
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>Opening in March<span className="cf-kbd">↵</span>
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
              </svg>Harbor Bikes
            </div>
            <div className="cf-menu__label">Actions</div>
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
                <path d="M12 5v14M5 12h14" />
              </svg>New project<span className="cf-kbd">⌘N</span>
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
                <circle cx="10" cy="8" r="3.5" />
                <path d="M4 20c.8-3.6 3.2-5.5 6-5.5 1.5 0 2.9.5 4 1.5M18 13v6M15 16h6" />
              </svg>Invite someone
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
                <circle cx="12" cy="12" r="3" />
                <path
                  d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
                />
              </svg>Open settings<span className="cf-kbd">⌘,</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
