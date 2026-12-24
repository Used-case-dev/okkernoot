// @ts-nocheck
"use client";
/* ReferralCard from Okkernoot, https://okkernoot.dev/lib/#/c/ReferralCard. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ReferralCard.css";

export function ReferralCard() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#rf"),
      b = w.querySelector("button"),
      i = w.querySelector("input"),
      t;
    i.onclick = function () {
      i.select();
    };
    b.onclick = function () {
      try {
        navigator.clipboard.writeText("https://" + i.value).catch(function () {});
      } catch (e) {}
      b.textContent = "Copied";
      clearTimeout(t);
      t = setTimeout(function () {
        b.textContent = "Copy";
      }, 1600);
    };
  }), []);
  return (
    <div className="okk" data-okk="ReferralCard" ref={root}>
      <div className="cf-sbx cf-refc" id="rf" style={{ maxWidth: "640px" }}>
        <div>
          <h2>A month for them, a month for you</h2>
          <p aria-live="polite">Lina and Joris came through you. That is two months free.</p>
          <div className="cf-refl">
            <input
              data-part="your-link"
              readOnly
              defaultValue="okkernoot.dev/with/emma"
              aria-label="Your link"
            />
            <button data-part="copy" className="cf-b cf-b--main" type="button">Copy</button>
          </div>
        </div>
        <div aria-hidden="true">
          <span className="cf-face on"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="" /></span>
          <span className="cf-face on"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="" /></span>
          <span className="cf-face">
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
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
