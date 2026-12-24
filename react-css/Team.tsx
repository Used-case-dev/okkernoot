// @ts-nocheck
"use client";
/* Team from Okkernoot, https://okkernoot.dev/lib/#/c/Team. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./Team.css";

export function Team() {
  return (
    <div className="okk" data-okk="Team">
      <div
        style={{ padding: "16px 28px", width: "100%", maxWidth: "560px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
          <input data-part="mail-address" className="cf-input" placeholder="Mail address" />
          <button data-part="invite" className="cf-btn cf-btn--primary" data-do="busy:Invited">Invite</button>
        </div>
        <button
          data-part="team-login"
          className="cf-btn cf-btn--soft"
          style={{ marginBottom: "10px" }}
          data-do="busy:3 people found"
        >
          <svg
            className="cf-logo"
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
            />
          </svg>Team from Google Workspace
        </button>
        <div className="cf-list">
          <div className="cf-item">
            <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>
            <div>
              <div className="cf-item__t">Nora</div>
              <div className="cf-item__s">nora@studionorth.com</div>
            </div>
            <button
              data-part="role"
              className="cf-select"
              style={{ width: "auto" }}
              data-do="menu:Owner|Admin|Member"
              data-set=""
            >
              Owner<svg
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
                <path d="m8 10 4 4 4-4" />
              </svg>
            </button>
          </div>
          <div className="cf-item">
            <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" /></span>
            <div>
              <div className="cf-item__t">Mila de Vries</div>
              <div className="cf-item__s">mila@example.com</div>
            </div>
            <button
              data-part="role"
              className="cf-select"
              style={{ width: "auto" }}
              data-do="menu:Owner|Admin|Member"
              data-set=""
            >
              Admin<svg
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
                <path d="m8 10 4 4 4-4" />
              </svg>
            </button>
          </div>
          <div className="cf-item">
            <span className="cf-av cf-av--chrome" />
            <div>
              <div className="cf-item__t">Invited</div>
              <div className="cf-item__s">sam@example.com</div>
            </div>
            <button
              data-part="role"
              className="cf-select"
              style={{ width: "auto" }}
              data-do="menu:Owner|Admin|Member"
              data-set=""
            >
              Member<svg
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
                <path d="m8 10 4 4 4-4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
