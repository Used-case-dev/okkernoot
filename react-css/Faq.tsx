// @ts-nocheck
"use client";
/* Faq from Okkernoot, https://okkernoot.dev/lib/#/c/Faq. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Faq.css";

export function Faq() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    queryAll(".cf-accordion details").forEach(function (d) {
      var s = d.querySelector("summary"),
        b = d.querySelector(".cf-accordion__body");
      s.addEventListener("click", function (e) {
        e.preventDefault();
        if (d.open) {
          b.style.height = b.scrollHeight + "px";
          requestAnimationFrame(function () {
            b.style.height = "0px";
          });
          setTimeout(function () {
            d.open = false;
            b.style.height = "";
          }, 320);
        } else {
          d.open = true;
          var h = b.scrollHeight;
          b.style.height = "0px";
          requestAnimationFrame(function () {
            b.style.height = h + "px";
          });
          setTimeout(function () {
            b.style.height = "";
          }, 320);
        }
      });
    });
    query(".cf-link").addEventListener("click", function (e) {
      e.preventDefault();
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div className="cf-sec">
        <div className="cf-faqsec">
          <div>
            <div className="cf-title" style={{ fontSize: "34px", lineHeight: "40px" }}>Questions</div>
            <p className="cf-sub" style={{ marginTop: "10px" }}>
              Is your question not here? Mail{" "}<a className="cf-link" href="#">hello@lightroom.com</a>, we answer within one working day.
            </p>
          </div>
          <div className="cf-accordion" id="fq">
            <details open>
              <summary>
                <span>Can I cancel every month?</span>
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <div className="cf-accordion__body">
                <div>Yes, in your settings. You pay until the end of the month and keep everything until then.</div>
              </div>
            </details>
            <details>
              <summary>
                <span>Do I get my money back if it does not fit?</span>
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <div className="cf-accordion__body">
                <div>Within 14 days of your first payment you get everything back, no questions asked.</div>
              </div>
            </details>
            <details>
              <summary>
                <span>What happens with the data of my members?</span>
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <div className="cf-accordion__body">
                <div>It is on servers in the EU and it is yours. You can always export it or have it deleted.</div>
              </div>
            </details>
            <details>
              <summary>
                <span>Can I move over from my current system?</span>
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <div className="cf-accordion__body">
                <div>Yes. You import members and class cards with a CSV file. With Team we do it for you.</div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
