// @ts-nocheck
"use client";
/* Upload from Okkernoot, https://okkernoot.dev/lib/#/c/Upload. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Upload.css";

export function Upload() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var d = query(".cf-drop");
    ["dragenter", "dragover"].forEach(function (t) {
      d.addEventListener(t, function (e) {
        e.preventDefault();
        d.classList.add("is-over");
      });
    });
    ["dragleave", "drop"].forEach(function (t) {
      d.addEventListener(t, function (e) {
        e.preventDefault();
        d.classList.remove("is-over");
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="Upload" ref={root}>
      <div
        className="cf-col"
        style={{ width: "100%", maxWidth: "440px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div data-part="drop-file" className="cf-drop">
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 16V5M8 9l4-4 4 4M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" />
          </svg>
          <div style={{ font: "500 14px/20px var(--font-sans)", color: "var(--ink-strong)" }}>Drop files here</div>
          <div className="cf-sub" style={{ fontSize: "13px" }}>
            or{" "}<a data-part="choose-computer" className="cf-link">choose from your computer</a>
          </div>
        </div>
        <div className="cf-list">
          <div className="cf-file">
            <svg
              className="cf-logo"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"
              />
            </svg>
            <div>
              <div className="cf-item__t" style={{ fontWeight: "400" }}>store-image-1.png</div>
              <div className="cf-progress"><i style={{ width: "72%" }} /></div>
            </div>
            <span className="cf-kbd">72%</span>
          </div>
          <div className="cf-file">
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
              <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" />
            </svg>
            <div>
              <div className="cf-item__t" style={{ fontWeight: "400" }}>framework.pdf</div>
              <div className="cf-item__s">2.4 MB</div>
            </div>
            <button
              data-part="delete"
              className="cf-ib"
              data-tip="Delete"
              aria-label="Delete"
              data-do="remove:.cf-file:File deleted"
            >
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
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
