// @ts-nocheck
"use client";
/* Accordion from Okkernoot, https://okkernoot.dev/lib/#/c/Accordion. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Accordion() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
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
  }), []);
  return (
    <div className="okk" data-okk="Accordion" ref={root}>
      <div
        style={{ padding: "16px 28px", width: "100%", maxWidth: "679px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div
          className="cf-accordion max-w-155 [&_summary]:py-4 [&_summary]:px-0 [&_summary]:gap-3 [&_summary]:text-[15.5px]/[22px] [&_summary]:list-none [&_summary]:flex [&_summary]:items-center [&_summary]:cursor-pointer [&_summary]:font-normal [&_summary]:text-(--ink-strong) [&_summary]:[font-feature-settings:normal] [&_summary::-webkit-details-marker]:hidden"
          id="acc"
        >
          <details className="shadow-[inset_0_-1px_0_var(--line)]" open>
            <summary data-part="question">
              <span className="flex-1">What do I bring to class?</span>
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
                Easy clothes and a bottle of water. Mats, blocks and blankets are ready in the room.
              </div>
            </div>
          </details>
          <details className="shadow-[inset_0_-1px_0_var(--line)]">
            <summary data-part="question">
              <span className="flex-1">Can I cancel a class?</span>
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
                Up to 12 hours before, then the class goes back on your card. After that it counts.
              </div>
            </div>
          </details>
          <details className="shadow-[inset_0_-1px_0_var(--line)]">
            <summary data-part="question">
              <span className="flex-1">Can I get in with a wheelchair?</span>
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
                Yes. The entrance is at street level and there is an adapted toilet next to the changing room.
              </div>
            </div>
          </details>
          <details className="shadow-[inset_0_-1px_0_var(--line)]">
            <summary data-part="question">
              <span className="flex-1">Where can I park?</span>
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
                In the garage on Mariaplaats, five minutes on foot. Bikes can go in the rack at the door.
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
