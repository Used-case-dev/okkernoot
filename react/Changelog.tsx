// @ts-nocheck
"use client";
/* Changelog from Okkernoot, https://okkernoot.dev/lib/#/c/Changelog. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function Changelog() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll('a[href="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="Changelog" ref={root}>
      <div className="max-w-280 my-0 mx-auto py-14 px-8" style={{ paddingTop: "32px" }}>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-7">
          <div
            className="m-0 font-normal font-(family-name:--font-sans) tracking-[-.03em] text-(--ink-strong) text-balance [font-feature-settings:normal] [@media(orientation:landscape)_and_(max-height:520px)]:text-[28px]/[32px] [&&]:text-[34px]/[40px]"
          >
            New
          </div>
          <a
            data-part="follow-by-mail"
            className="text-(--ink-strong) [text-decoration:underline] [text-underline-offset:3px] cursor-pointer [transition:text-decoration-color_var(--dur-fast)] [&&]:[text-decoration-color:color-mix(in_srgb,var(--ink-strong)_25%,transparent)] [&&]:hover:[text-decoration-color:var(--ink-strong)]"
            href="#"
            style={{ fontSize: "14px" }}
            data-do="press"
          >
            Follow by mail
          </a>
        </div>
        <div className="max-w-190">
          <div
            className="grid grid-cols-[140px_minmax(0,1fr)] gap-7 py-6.5 px-0 max-[600px]:gap-2 max-[600px]:grid-cols-[1fr]"
          >
            <div
              className="text-[13px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
            >
              December 18, 2026<span
                className="block text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted)"
              >
                2.4
              </span>
            </div>
            <div>
              <h3
                className="mx-0 mt-0 mb-1.5 text-[20px]/[26px] font-normal font-(family-name:--font-sans) tracking-[-.015em] text-(--ink-strong) [font-feature-settings:normal]"
              >
                Waiting list for full classes
              </h3>
              <p
                className="mx-0 mt-0 mb-2.5 text-[14.5px]/[23px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
              >
                When a class is full, members can join the waiting list. If someone cancels, the first one gets the place and a mail.
              </p>
              <img
                className="block w-full h-50 mx-0 mt-1 mb-3.5 rounded-(--radius-lg) object-cover object-[center_30%]"
                src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg"
                alt=""
              />
              <ul className="flex flex-col gap-1.5 m-0 p-0 list-none">
                <li
                  className="flex items-baseline gap-2.5 text-[14px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
                >
                  <span
                    className="inline-flex flex-none items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-blue-bg) text-[12.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap text-(--tag-gray-ink) [--dot:var(--tag-blue-ink)]"
                  >
                    New
                  </span>Waiting list per class, with a limit you set yourself
                </li>
                <li
                  className="flex items-baseline gap-2.5 text-[14px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
                >
                  <span
                    className="inline-flex flex-none items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-green-bg) text-[12.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap text-(--tag-gray-ink) [--dot:var(--tag-green-ink)]"
                  >
                    Better
                  </span>The schedule loads twice as fast on a phone
                </li>
              </ul>
            </div>
          </div>
          <div
            className="grid grid-cols-[140px_minmax(0,1fr)] gap-7 py-6.5 px-0 shadow-[0_-1px_0_var(--line)] max-[600px]:gap-2 max-[600px]:grid-cols-[1fr]"
          >
            <div
              className="text-[13px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]"
            >
              December 2, 2026<span
                className="block text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted)"
              >
                2.3
              </span>
            </div>
            <div>
              <h3
                className="mx-0 mt-0 mb-1.5 text-[20px]/[26px] font-normal font-(family-name:--font-sans) tracking-[-.015em] text-(--ink-strong) [font-feature-settings:normal]"
              >
                Extend class cards in the app
              </h3>
              <p
                className="mx-0 mt-0 mb-2.5 text-[14.5px]/[23px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
              >
                Members extend their own card. A week before it ends they get a reminder.
              </p>
              <ul className="flex flex-col gap-1.5 m-0 p-0 list-none">
                <li
                  className="flex items-baseline gap-2.5 text-[14px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
                >
                  <span
                    className="inline-flex flex-none items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-blue-bg) text-[12.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap text-(--tag-gray-ink) [--dot:var(--tag-blue-ink)]"
                  >
                    New
                  </span>Reminder a week before the end
                </li>
                <li
                  className="flex items-baseline gap-2.5 text-[14px]/[21px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"
                >
                  <span
                    className="inline-flex flex-none items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] font-medium font-(family-name:--font-sans) text-(--tag-gray-ink) whitespace-nowrap"
                  >
                    Solved
                  </span>Dates in the wrong language in the confirmation mail
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
