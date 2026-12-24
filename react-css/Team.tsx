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
          <img
            className="cf-logo"
            src="https://okkernoot.dev/lib/media/brands-color/google.svg"
            alt=""
            width="15"
            height="15"
          />Team from Google Workspace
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
