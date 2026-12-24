// @ts-nocheck
"use client";
/* SocialButtons from Okkernoot, https://okkernoot.dev/lib/#/c/SocialButtons. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./SocialButtons.css";

export function SocialButtons() {
  return (
    <div className="okk" data-okk="SocialButtons">
      <div className="x-so">
        <div>
          <button data-part="continue-with-google" type="button" data-do="toast:Google opens">
            <img src="https://okkernoot.dev/lib/media/brands/google-color.svg" alt="" />Continue with Google
          </button>{" "}
          <button data-part="continue-with-apple" type="button" className="d" data-do="toast:Apple opens">
            <img src="https://okkernoot.dev/lib/media/brands/apple.svg" alt="" />Continue with Apple
          </button>{" "}
          <button data-part="continue-with-github" type="button" className="m" data-do="toast:GitHub opens">
            <img src="https://okkernoot.dev/lib/media/brands/github.svg" alt="" />Continue with GitHub
          </button>{" "}
          <button data-part="use-passkey" type="button" data-do="toast:Your passkey opens">
            <svg
              className="ok-key"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              overflow="visible"
              aria-hidden="true"
            >
              <circle cx="8" cy="15.5" r="4" className="w" style={{ transformOrigin: "8px 15.500px" }} />
              <path d="M11 12.5 19.5 4M16 7.5l3 3" className="w" style={{ transformOrigin: "8px 15.500px" }} />
            </svg>Use a passkey
          </button>
        </div>
        <div className="r">
          <button data-part="google" type="button" aria-label="Google" data-tip="Google">
            <img src="https://okkernoot.dev/lib/media/brands/google-color.svg" alt="" />
          </button>{" "}
          <button data-part="apple" type="button" className="m" aria-label="Apple" data-tip="Apple">
            <img src="https://okkernoot.dev/lib/media/brands/apple.svg" alt="" />
          </button>{" "}
          <button data-part="github" type="button" className="m" aria-label="GitHub" data-tip="GitHub">
            <img src="https://okkernoot.dev/lib/media/brands/github.svg" alt="" />
          </button>{" "}
          <button data-part="x" type="button" className="m" aria-label="X" data-tip="X">
            <img src="https://okkernoot.dev/lib/media/brands/x.svg" alt="" />
          </button>{" "}
          <button data-part="slack" type="button" aria-label="Slack" data-tip="Slack">
            <img src="https://okkernoot.dev/lib/media/brands-color/slack.svg" alt="" />
          </button>{" "}
          <button data-part="email" type="button" aria-label="Email" data-tip="Email">
            <svg
              className="ok-mail"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              overflow="visible"
              aria-hidden="true"
            >
              <rect x="3.5" y="5" width="17" height="14" rx="2.8" />
              <path d="M4 7.5l8 6 8-6" className="o" style={{ "--m": "0 2px" }} />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
