// @ts-nocheck
"use client";
/* ChatBubbles from Okkernoot, https://okkernoot.dev/lib/#/c/ChatBubbles. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ChatBubbles.css";

export function ChatBubbles() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll, onPage }) => {
    queryAll("[data-toggle]").forEach(function (b) {
      b.addEventListener("click", function () {
        var on = b.getAttribute("aria-pressed") !== "true";
        b.parentNode.querySelectorAll("[data-toggle]").forEach(function (x) {
          x.setAttribute("aria-pressed", "false");
        });
        b.setAttribute("aria-pressed", on);
      });
    });
    onPage(document, "click", function (e) {
      var a = e.target.closest("[data-again]"),
        b = e.target.closest('[aria-label="Edit"]');
      if (a) {
        var m = a.closest(".cf-amsg");
        m.querySelectorAll("p,table").forEach(function (x) {
          x.animate(
            [
              { opacity: 0.15, filter: "blur(4px)" },
              { opacity: 1, filter: "none" },
            ],
            { duration: 900, easing: "ease-out" },
          );
        });
      }
      if (b) {
        var t = b.closest(".cf-umsg").querySelector(".cf-umsg__b"),
          on = t.contentEditable !== "true";
        t.contentEditable = on; t.dataset.part = "question";
        b.setAttribute("aria-pressed", on);
        if (on) {
          t.focus();
          getSelection().selectAllChildren(t);
        } else ContentFirst.toast("Saved");
      }
    });
  }), []);
  return (
    <div className="okk" data-okk="ChatBubbles" ref={root}>
      <div
        style={{ padding: "24px 28px", width: "100%", maxWidth: "640px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-thread">
          <div className="cf-umsg">
            <div className="cf-umsg__b">Make a table of my campaigns this month</div>
            <div className="cf-acts2">
              <button
                data-part="copy"
                className="cf-ib"
                data-tip="Copy"
                aria-label="Copy"
                data-do="copy:.cf-umsg__b"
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
                  <rect x="8" y="8" width="12" height="12" rx="2.5" />
                  <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                </svg>
              </button>
              <button data-part="edit" className="cf-ib" data-tip="Edit" aria-label="Edit">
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
                  <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3" />
                </svg>
              </button>
            </div>
          </div>
          <div className="cf-amsg">
            <p>These are your three running campaigns, sorted by spend:</p>
            <table className="cf-clean" style={{ margin: "8px 0 6px" }}>
              <tbody>
                <tr>
                  <th>Campaign</th>
                  <th>Platform</th>
                  <th className="r">Spent</th>
                  <th className="r">Leads</th>
                </tr>
                <tr>
                  <td>Winter deal</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <img className="cf-lg" src="https://okkernoot.dev/lib/media/brands-color/meta.svg" alt="" />Meta
                  </td>
                  <td className="r">$2,140</td>
                  <td className="r">312</td>
                </tr>
                <tr>
                  <td>Brand name</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <img
                      className="cf-lg"
                      src="https://okkernoot.dev/lib/media/brands-color/google.svg"
                      alt=""
                    />Google
                  </td>
                  <td className="r">$980</td>
                  <td className="r">140</td>
                </tr>
                <tr>
                  <td>Decision makers</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <img
                      className="cf-lg"
                      src="https://okkernoot.dev/lib/media/brands-color/linkedin.svg"
                      alt=""
                    />LinkedIn
                  </td>
                  <td className="r">$1,320</td>
                  <td className="r">58</td>
                </tr>
              </tbody>
            </table>
            <div className="cf-acts2">
              <button data-part="copy" className="cf-ib" data-tip="Copy" aria-label="Copy" data-do="copy:p">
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
                  <rect x="8" y="8" width="12" height="12" rx="2.5" />
                  <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                </svg>
              </button>
              <button
                data-part="good-answer"
                className="cf-ib"
                data-tip="Good answer"
                aria-label="Good answer"
                data-toggle=""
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
                  <path d="M7 10v11" />
                  <path
                    d="M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.4 21H7V10l4.3-7.2a1.6 1.6 0 0 1 2.9 1.3z"
                  />
                </svg>
              </button>
              <button
                data-part="bad-answer"
                className="cf-ib"
                data-tip="Bad answer"
                aria-label="Bad answer"
                data-toggle=""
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
                  <g transform="rotate(180 12 12)">
                    <path d="M7 10v11" />
                    <path
                      d="M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.4 21H7V10l4.3-7.2a1.6 1.6 0 0 1 2.9 1.3z"
                    />
                  </g>
                </svg>
              </button>
              <button
                data-part="read-aloud"
                className="cf-ib"
                data-tip="Read aloud"
                aria-label="Read aloud"
                data-do="press"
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
                  <path d="M11 5 6 9H3v6h3l5 4z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
                </svg>
              </button>
              <button
                data-part="share"
                className="cf-ib"
                data-tip="Share"
                aria-label="Share"
                data-do="copy:https://chat.example.com/g/winter-deal"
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
                  <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                </svg>
              </button>
              <button data-part="again" className="cf-ib" data-tip="Again" aria-label="Again" data-again="">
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
                  <path d="M21 12a9 9 0 1 1-2.6-6.4L21 8" />
                  <path d="M21 3v5h-5" />
                </svg>
              </button>
              <button
                data-part="more"
                className="cf-ib"
                data-tip="More"
                aria-label="More"
                data-do="menu:Save as document|Send by mail|Report"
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
                  <circle cx="6" cy="12" r="1.2" fill="currentColor" />
                  <circle cx="12" cy="12" r="1.2" fill="currentColor" />
                  <circle cx="18" cy="12" r="1.2" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
          <div className="cf-umsg">
            <div className="cf-umsg__b">Which one should I scale up?</div>
            <div className="cf-acts2">
              <button
                data-part="copy"
                className="cf-ib"
                data-tip="Copy"
                aria-label="Copy"
                data-do="copy:.cf-umsg__b"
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
                  <rect x="8" y="8" width="12" height="12" rx="2.5" />
                  <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                </svg>
              </button>
              <button data-part="edit" className="cf-ib" data-tip="Edit" aria-label="Edit">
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
                  <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3" />
                </svg>
              </button>
            </div>
          </div>
          <div className="cf-amsg is-last">
            <p>
              Winter deal: it has the lowest cost per lead ($6.86) and conversion has gone up for three weeks. Raise the budget in steps of 20% and look again after four days.
            </p>
            <div className="cf-acts2">
              <button data-part="copy" className="cf-ib" data-tip="Copy" aria-label="Copy" data-do="copy:p">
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
                  <rect x="8" y="8" width="12" height="12" rx="2.5" />
                  <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                </svg>
              </button>
              <button
                data-part="good-answer"
                className="cf-ib"
                data-tip="Good answer"
                aria-label="Good answer"
                data-toggle=""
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
                  <path d="M7 10v11" />
                  <path
                    d="M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.4 21H7V10l4.3-7.2a1.6 1.6 0 0 1 2.9 1.3z"
                  />
                </svg>
              </button>
              <button
                data-part="bad-answer"
                className="cf-ib"
                data-tip="Bad answer"
                aria-label="Bad answer"
                data-toggle=""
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
                  <g transform="rotate(180 12 12)">
                    <path d="M7 10v11" />
                    <path
                      d="M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.4 21H7V10l4.3-7.2a1.6 1.6 0 0 1 2.9 1.3z"
                    />
                  </g>
                </svg>
              </button>
              <button
                data-part="read-aloud"
                className="cf-ib"
                data-tip="Read aloud"
                aria-label="Read aloud"
                data-do="press"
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
                  <path d="M11 5 6 9H3v6h3l5 4z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
                </svg>
              </button>
              <button
                data-part="share"
                className="cf-ib"
                data-tip="Share"
                aria-label="Share"
                data-do="copy:https://chat.example.com/g/winter-deal"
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
                  <path d="M12 4v11M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
                </svg>
              </button>
              <button data-part="again" className="cf-ib" data-tip="Again" aria-label="Again" data-again="">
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
                  <path d="M21 12a9 9 0 1 1-2.6-6.4L21 8" />
                  <path d="M21 3v5h-5" />
                </svg>
              </button>
              <button
                data-part="more"
                className="cf-ib"
                data-tip="More"
                aria-label="More"
                data-do="menu:Save as document|Send by mail|Report"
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
                  <circle cx="6" cy="12" r="1.2" fill="currentColor" />
                  <circle cx="12" cy="12" r="1.2" fill="currentColor" />
                  <circle cx="18" cy="12" r="1.2" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
