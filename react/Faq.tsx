// @ts-nocheck
"use client";
/* Faq from Okkernoot, https://okkernoot.dev/lib/#/c/Faq. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Faq() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    queryAll(".cf-accordion details").forEach(function (d) {
      var s = d.querySelector("summary"),
        b = d.querySelector(".cf-accordion-body");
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
      <div className="max-w-280 my-0 mx-auto py-14 px-8">
        <div
          className="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-12 max-[760px]:gap-5 max-[760px]:grid-cols-[1fr]"
        >
          <div>
            <div
              className="m-0 text-[40px]/[44px] font-normal tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[28px]/[32px]"
              style={{ fontSize: "34px", lineHeight: "40px" }}
            >
              Questions
            </div>
            <p
              className="m-0 text-[15px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              style={{ marginTop: "10px" }}
            >
              Is your question not here? Mail{" "}<a
                className="cf-link text-(--ink-strong) [text-decoration:underline] [text-underline-offset:3px] cursor-pointer [transition:text-decoration-color_var(--dur-fast)] [&&]:[text-decoration-color:color-mix(in_srgb,var(--ink-strong)_25%,transparent)] [&&]:hover:[text-decoration-color:var(--ink-strong)]"
                href="#"
              >
                hello@lightroom.com
              </a>, we answer within one working day.
            </p>
          </div>
          <div
            className="cf-accordion max-w-none [&_summary]:py-4 [&_summary]:px-0 [&_summary]:gap-3 [&_summary]:text-[15.5px]/[22px] [&_summary]:list-none [&_summary]:flex [&_summary]:items-center [&_summary]:cursor-pointer [&_summary]:font-normal [&_summary]:text-(--ink-strong) [&_summary]:[font-feature-settings:normal] [&_summary::-webkit-details-marker]:hidden"
            id="fq"
          >
            <details className="shadow-[inset_0_-1px_0_var(--line)]" open>
              <summary>
                <span className="flex-1">Can I cancel every month?</span>
                <svg
                  className="last:text-(--ink-muted) last:transition-[transform] last:duration-320 last:ease-(--ease-out) [.cf-accordion_details[open]_summary>&:last-child]:transform-[rotate(45deg)]"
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
              <div
                className="cf-accordion-body overflow-hidden transition-[height] duration-320 ease-(--ease-out)"
              >
                <div
                  className="pt-0 pr-8 pb-4.5 pl-0 text-[14.5px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                >
                  Yes, in your settings. You pay until the end of the month and keep everything until then.
                </div>
              </div>
            </details>
            <details className="shadow-[inset_0_-1px_0_var(--line)]">
              <summary>
                <span className="flex-1">Do I get my money back if it does not fit?</span>
                <svg
                  className="last:text-(--ink-muted) last:transition-[transform] last:duration-320 last:ease-(--ease-out) [.cf-accordion_details[open]_summary>&:last-child]:transform-[rotate(45deg)]"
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
              <div
                className="cf-accordion-body overflow-hidden transition-[height] duration-320 ease-(--ease-out)"
              >
                <div
                  className="pt-0 pr-8 pb-4.5 pl-0 text-[14.5px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                >
                  Within 14 days of your first payment you get everything back, no questions asked.
                </div>
              </div>
            </details>
            <details className="shadow-[inset_0_-1px_0_var(--line)]">
              <summary>
                <span className="flex-1">What happens with the data of my members?</span>
                <svg
                  className="last:text-(--ink-muted) last:transition-[transform] last:duration-320 last:ease-(--ease-out) [.cf-accordion_details[open]_summary>&:last-child]:transform-[rotate(45deg)]"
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
              <div
                className="cf-accordion-body overflow-hidden transition-[height] duration-320 ease-(--ease-out)"
              >
                <div
                  className="pt-0 pr-8 pb-4.5 pl-0 text-[14.5px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                >
                  It is on servers in the EU and it is yours. You can always export it or have it deleted.
                </div>
              </div>
            </details>
            <details className="shadow-[inset_0_-1px_0_var(--line)]">
              <summary>
                <span className="flex-1">Can I move over from my current system?</span>
                <svg
                  className="last:text-(--ink-muted) last:transition-[transform] last:duration-320 last:ease-(--ease-out) [.cf-accordion_details[open]_summary>&:last-child]:transform-[rotate(45deg)]"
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
              <div
                className="cf-accordion-body overflow-hidden transition-[height] duration-320 ease-(--ease-out)"
              >
                <div
                  className="pt-0 pr-8 pb-4.5 pl-0 text-[14.5px]/[23px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
                >
                  Yes. You import members and class cards with a CSV file. With Team we do it for you.
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
