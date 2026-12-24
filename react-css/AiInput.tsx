// @ts-nocheck
"use client";
/* AiInput from Okkernoot, https://okkernoot.dev/lib/#/c/AiInput. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./AiInput.css";

export function AiInput() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-aibar__plus").forEach(function (p) {
      var m = p.closest(".cf-aihome").querySelector(".cf-aimenu");
      p.addEventListener("click", function () {
        var o = p.getAttribute("aria-expanded") !== "true";
        p.setAttribute("aria-expanded", o);
        ContentFirst.smooth(function () {
          m.hidden = !o;
        }, ".cf-aihome h2, .cf-aibar, .cf-aimenu");
      });
    });
    queryAll(".cf-aibar__opt").forEach(function (b) {
      b.addEventListener("click", function () {
        b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="AiInput" ref={root}>
      <div style={{ padding: "32px 28px", maxWidth: "720px", margin: "0 auto" }} className="cf-aihome">
        <h2>How can I help, Nora?</h2>
        <div className="cf-aibar">
          <button data-part="add" className="cf-aibar__plus" aria-expanded="true" aria-label="Add">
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
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          <input data-part="ask-question" placeholder="Ask a question" />
          <button data-part="think-longer" className="cf-aibar__opt" aria-pressed="false">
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
                d="M9.5 4A3 3 0 0 0 6.6 7.2 3 3 0 0 0 4.5 12a3 3 0 0 0 2.1 4.8A3 3 0 0 0 12 18V5.5A2 2 0 0 0 9.5 4z"
              />
              <path d="M14.5 4a3 3 0 0 1 2.9 3.2 3 3 0 0 1 2.1 4.8 3 3 0 0 1-2.1 4.8A3 3 0 0 1 12 18" />
            </svg>
            <span>Think longer</span>
          </button>
          <button
            data-part="dictate"
            className="cf-ib"
            data-tip="Dictate"
            aria-label="Dictate"
            data-do="press"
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
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          </button>
          <button data-part="voice" className="cf-aibar__voice" aria-label="Voice" data-do="press">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 10v4M10 7v10M14 9v6M18 11v2" />
            </svg>
          </button>
        </div>
        <div className="cf-aimenu">
          <div className="cf-aimenu__row">
            <div data-part="menu-item" className="cf-aimenu__item">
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
                <path
                  d="M21 11.5 12.5 20a5 5 0 0 1-7-7L14 4.5a3.3 3.3 0 0 1 4.7 4.7L10.2 17.7a1.7 1.7 0 0 1-2.4-2.4L15.5 7.6"
                />
              </svg>Add photos and files<span>Upload from your computer</span>
            </div>
          </div>
          <div className="cf-aimenu__row">
            <div data-part="menu-item" className="cf-aimenu__item">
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
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>Add from library<span>Browse your files</span>
            </div>
          </div>
          <div className="cf-aimenu__row">
            <div data-part="menu-item" className="cf-aimenu__item">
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
                <circle cx="9" cy="10" r="1.5" />
                <path d="m20 16-4.5-4.5L7 19" />
              </svg>Make an image<span>Describe what you want to see</span>
            </div>
          </div>
          <div className="cf-aimenu__row">
            <div data-part="menu-item" className="cf-aimenu__item">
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
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>Search the web<span>With current sources</span>
            </div>
          </div>
          <div className="cf-aimenu__row">
            <div data-part="menu-item" className="cf-aimenu__item">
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
                <path
                  d="M9.5 4A3 3 0 0 0 6.6 7.2 3 3 0 0 0 4.5 12a3 3 0 0 0 2.1 4.8A3 3 0 0 0 12 18V5.5A2 2 0 0 0 9.5 4z"
                />
                <path d="M14.5 4a3 3 0 0 1 2.9 3.2 3 3 0 0 1 2.1 4.8 3 3 0 0 1-2.1 4.8A3 3 0 0 1 12 18" />
              </svg>Think<span>For longer answers</span>
            </div>
          </div>
          <div className="cf-aimenu__row">
            <div data-part="menu-item" className="cf-aimenu__item">
              <img
                className="cf-logo"
                src="https://okkernoot.dev/lib/media/brands-color/gmail.svg"
                alt=""
                width="17"
                height="17"
              />Gmail<span>Read and manage your mail</span>
            </div>
            <button data-part="connect" className="cf-btn" data-do="busy:Connected">Connect</button>
          </div>
          <div className="cf-aimenu__row">
            <div data-part="menu-item" className="cf-aimenu__item">
              <img
                className="cf-logo"
                src="https://okkernoot.dev/lib/media/brands-color/github.svg"
                alt=""
                width="17"
                height="17"
              />GitHub<span>Repositories and pull requests</span>
            </div>
            <button data-part="connect" className="cf-btn" data-do="busy:Connected">Connect</button>
          </div>
        </div>
      </div>
    </div>
  );
}
