// @ts-nocheck
"use client";
/* FeedPost from Okkernoot, https://okkernoot.dev/lib/#/c/FeedPost. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./FeedPost.css";

export function FeedPost() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll("#fp [aria-pressed]").forEach(function (b) {
      b.onclick = function () {
        var o = b.getAttribute("aria-pressed") !== "true",
          s = b.querySelector("span");
        b.setAttribute("aria-pressed", o);
        if (s) s.textContent = +b.dataset.n + (o ? 1 : 0);
      };
    });
  }), []);
  return (
    <div className="okk" data-okk="FeedPost" ref={root}>
      <div className="cf-mid" style={{ minHeight: "640px" }}>
        <article className="cf-pst" id="fp">
          <div className="cf-pst__h">
            <img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="" />
            <div style={{ flex: "1" }}>
              <b>Joris Bakker</b>
              <small>2 hours ago</small>
            </div>
            <button
              data-part="more"
              className="cf-ib"
              type="button"
              aria-label="More"
              data-do="menu:Save|Copy link|Mute Joris"
            >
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
                <g fill="currentColor" stroke="none">
                  <circle cx="5.5" cy="12" r="1.6" />
                  <circle cx="12" cy="12" r="1.6" />
                  <circle cx="18.5" cy="12" r="1.6" />
                </g>
              </svg>
            </button>
          </div>
          <p>First week with the new oven. The crust finally does what I want, and the apple pie sold out before noon.</p>
          <div className="cf-pst__g">
            <img src="https://okkernoot.dev/lib/media/photos/bread.jpg" alt="Bread and croissants on a board" />
            <img src="https://okkernoot.dev/lib/media/photos/apple-pie.jpg" alt="Apple pie" />
            <img src="https://okkernoot.dev/lib/media/photos/cafe-latte.jpg" alt="Coffee in the shop" />
          </div>
          <div className="cf-pst__a">
            <button data-part="like" type="button" aria-pressed="false" aria-label="Like" data-n="128">
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 19.500S4.5 15 4.5 9.700A4 4 0 0 1 12 7.500a4 4 0 0 1 7.5 2.200C19.5 15 12 19.5 12 19.500z"
                />
              </svg>
              <span>128</span>
            </button>
            <button data-part="comments" type="button" data-do="toast:Opens the comments">
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M4 6.500A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.500v7a2.5 2.5 0 0 1-2.5 2.500H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.500z"
                />
              </svg>24
            </button>
            <button data-part="share" type="button" data-do="copy:https://example.com/p/118">
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 4 10.5 13.500M20 4l-6 16-3.5-6.500L4 10z" />
              </svg>Share
            </button>
            <button data-part="save" type="button" aria-pressed="false" aria-label="Save">
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 4h10v16l-5-3.500L7 20z" />
              </svg>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
