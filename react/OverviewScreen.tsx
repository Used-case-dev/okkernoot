// @ts-nocheck
"use client";
/* OverviewScreen from Okkernoot, https://okkernoot.dev/lib/#/c/OverviewScreen. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./OverviewScreen.css";

export function OverviewScreen() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var D = [
        ["23882", "Peter Daniel", "Active", "Civil", "Lina Baker"],
        ["23881", "Ada Johnson", "Waiting", "Criminal", "David Smith"],
        ["23880", "Marc Olsen", "Active", "Civil", "Emma Jansen"],
        ["23876", "Nora Klein", "Closed", "Family", "Lina Baker"],
        ["23871", "Tariq Aziz", "Waiting", "Labor", "Arjun Mehta"],
      ],
      w = query("#ov"),
      t = query("#ovt"),
      q = w.querySelector("input"),
      s = "All";
    function draw() {
      var v = q.value.toLowerCase(),
        r = D.filter(function (d) {
          return (s === "All" || d[2] === s) && d.join(" ").toLowerCase().indexOf(v) > -1;
        });
      t.innerHTML =
        "<thead><tr><th>Case</th><th>Client</th><th>Status</th><th>Kind</th><th>By</th></tr></thead><tbody>" +
        (r
          .map(function (d) {
            return (
              '<tr><td class="cf-mono text-[12.5px]/[18px] font-normal font-(family-name:--font-mono) text-(--ink-muted)">' +
              d[0] +
              "</td><td>" +
              d[1] +
              '</td><td><span class="cf-status inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12.5px]/[20px] text-(--ink) font-medium font-(family-name:--font-sans) whitespace-nowrap [&.cf-status--green]:[--c:var(--success)] [&.cf-status--orange]:[--c:var(--chart-mark)] before:size-1.5 before:rounded-full before:[background:var(--c,var(--ink-faint))]' +
              (d[2] === "Active" ? " cf-status--green" : d[2] === "Waiting" ? " cf-status--orange" : "") +
              '">' +
              d[2] +
              "</span></td><td>" +
              d[3] +
              "</td><td>" +
              d[4] +
              "</td></tr>"
            );
          })
          .join("") || '<tr><td colspan="5" class="cf-mu text-[13px]/[18px] text-(--ink-muted) font-normal font-(family-name:--font-sans)">No cases found</td></tr>') +
        "</tbody>";
    }
    q.addEventListener("input", draw);
    w.querySelector(".cf-tabs").onclick = function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      this.querySelectorAll("button").forEach(function (x) {
        x.setAttribute("aria-pressed", x === b);
      });
      s = b.textContent;
      ContentFirst.smooth(draw, ".cf-table tbody tr, .cf-tablewrap");
    };
    w.querySelector("aside").onclick = function (e) {
      var a = e.target.closest("a");
      if (a) {
        this.querySelectorAll("a").forEach(function (x) {
          x.removeAttribute("aria-current");
        });
        a.setAttribute("aria-current", "page");
      }
    };
    draw();
  }), []);
  return (
    <div className="okk" ref={root}>
      <div
        className="relative grid grid-cols-[214px_minmax(0,1fr)] min-h-screen overflow-hidden bg-(--surface) text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal] max-[760px]:grid-cols-[1fr] max-[760px]:grid-rows-[auto_1fr]"
        id="ov"
      >
        <aside
          className="flex flex-col gap-0.5 py-4 px-3 bg-(--surface-sunk) max-[760px]:py-2 max-[760px]:px-2.5 max-[760px]:gap-0.5 max-[760px]:flex-row max-[760px]:overflow-x-auto max-[760px]:[scrollbar-width:none] [&_a]:py-[7px] [&_a]:px-2.5 [&_a]:gap-2.5 [&_a]:rounded-[10px] [&_a]:flex [&_a]:items-center [&_a]:text-(--ink) [&_a]:cursor-pointer max-[760px]:[&_a]:flex-none [&_a:hover]:bg-(--surface-hover) [&_a[aria-current]]:bg-(--surface-raised) [&_a[aria-current]]:text-(--ink-strong)"
        >
          <b
            className="px-2.5 pt-1 pb-3.5 text-[15px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong) max-[760px]:hidden"
          >
            North Legal
          </b>
          <a aria-current="page">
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
              <rect x="4.5" y="4.5" width="6" height="6" rx="1.5" />
              <rect x="13.5" y="4.5" width="6" height="6" rx="1.5" />
              <rect x="4.5" y="13.5" width="6" height="6" rx="1.5" />
              <rect x="13.5" y="13.5" width="6" height="6" rx="1.5" />
            </svg>Overview
          </a>
          <a>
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
              <circle cx="9" cy="8.5" r="3.2" />
              <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
              <path d="M16 5.600a3 3 0 0 1 0 5.800M17.5 14.400c1.7.7 2.7 2.3 3 4.6" />
            </svg>Clients
          </a>
          <a>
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
              <path
                d="M4 7a1.5 1.5 0 0 1 1.5-1.500h4L11.5 8h7A1.5 1.5 0 0 1 20 9.500v8a1.5 1.5 0 0 1-1.5 1.500h-13A1.5 1.5 0 0 1 4 17.500z"
              />
            </svg>Cases<small
              className="ml-auto text-[12.5px]/[inherit] text-(--ink-faint) [font-weight:inherit] [font-family:inherit]"
            >
              107
            </small>
          </a>
          <a>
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
              <path d="M6 3.500h8l4 4v13H6z" />
              <path d="M14 3.500v4h4" />
            </svg>Documents
          </a>
          <a>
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
              <rect x="4" y="5.5" width="16" height="14" rx="2.5" />
              <path d="M8 3.500v4M16 3.500v4M4 10h16" />
            </svg>Calendar
          </a>
          <a>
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
              <rect x="3.5" y="6" width="17" height="12.5" rx="2.5" />
              <path d="M3.5 10.500h17M7 15h3" />
            </svg>Billing
          </a>
          <em className="px-2.5 pt-4 pb-1.5 not-italic text-[12.5px] text-(--ink-faint) max-[760px]:hidden">Office</em>
          <a>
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
              <circle cx="12" cy="8.5" r="3.5" />
              <path d="M5 20c.8-3.7 3.5-5.5 7-5.500s6.2 1.8 7 5.5" />
            </svg>Team
          </a>
          <a>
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
              <circle cx="12" cy="12" r="3" />
              <path
                d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
              />
            </svg>Settings
          </a>
          <span
            className="flex items-center gap-2.5 mt-auto p-2 text-[14px]/[18px] font-medium font-(family-name:--font-sans) text-(--ink-strong) max-[760px]:hidden"
          >
            <img
              className="size-8 rounded-full object-cover"
              src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
              alt=""
            />
            <span>
              Emma Jansen<small
                className="block text-[13px]/[17px] font-normal font-(family-name:--font-sans) text-(--ink-muted)"
              >
                Partner
              </small>
            </span>
          </span>
        </aside>
        <main className="min-w-0 px-6.5 pt-5.5 pb-7.5 max-[760px]:px-4 max-[760px]:pt-4.5 max-[760px]:pb-6.5">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <h2
              className="my-0 mr-auto ml-0 text-[26px]/[32px] font-normal font-(family-name:--font-sans) tracking-[-.04em] text-(--ink-strong)"
            >
              Good morning, Emma
            </h2>
            <button
              className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[13.5px]/[20px] font-medium font-(family-name:--font-sans) whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
              type="button"
              data-do="toast:Opens a new case"
            >
              New case
            </button>
          </div>
          <div
            className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3 mb-6.5 max-[480px]:[&>:last-child:nth-child(odd)]:col-span-full"
          >
            <div className="py-4 px-4.5 rounded-[20px] bg-(--surface-sunk)">
              <span
                className="cf-mu text-[13px]/[18px] text-(--ink-muted) font-normal font-(family-name:--font-sans)"
              >
                Active cases
              </span>
              <b
                className="block mx-0 mt-2 mb-0.5 text-[32px]/[38px] font-normal font-(family-name:--font-sans) tracking-[-.042em] text-(--ink-strong)"
              >
                107
              </b>
              <span
                className="cf-mu text-[13px]/[18px] text-(--ink-muted) font-normal font-(family-name:--font-sans)"
              >
                9 more than in November
              </span>
            </div>
            <div className="py-4 px-4.5 rounded-[20px] bg-(--surface-sunk)">
              <span
                className="cf-mu text-[13px]/[18px] text-(--ink-muted) font-normal font-(family-name:--font-sans)"
              >
                Due in 7 days
              </span>
              <b
                className="block mx-0 mt-2 mb-0.5 text-[32px]/[38px] font-normal font-(family-name:--font-sans) tracking-[-.042em] text-(--ink-strong)"
              >
                11
              </b>
              <span
                className="cf-mu text-[13px]/[18px] text-(--ink-muted) font-normal font-(family-name:--font-sans)"
              >
                2 without anyone on it
              </span>
            </div>
            <div className="py-4 px-4.5 rounded-[20px] bg-(--surface-sunk)">
              <span
                className="cf-mu text-[13px]/[18px] text-(--ink-muted) font-normal font-(family-name:--font-sans)"
              >
                Billed this month
              </span>
              <b
                className="block mx-0 mt-2 mb-0.5 text-[32px]/[38px] font-normal font-(family-name:--font-sans) tracking-[-.042em] text-(--ink-strong)"
              >
                $28,650
              </b>
              <span
                className="cf-mu text-[13px]/[18px] text-(--ink-muted) font-normal font-(family-name:--font-sans)"
              >
                $4,100 still open
              </span>
            </div>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-3 mb-6.5">
            <div className="py-4 px-4.5 rounded-[20px] bg-(--surface-raised) shadow-[0_0_0_1px_var(--line)]">
              <h4
                className="mx-0 mt-0 mb-3 text-[14.5px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong)"
              >
                Motion to dismiss
              </h4>
              <dl className="grid grid-cols-[auto_1fr] gap-y-[5px] gap-x-4 m-0">
                <dt className="text-(--ink-muted)">Client</dt>
                <dd className="m-0 text-right">Peter Daniel</dd>
                <dt className="text-(--ink-muted)">Court date</dt>
                <dd className="m-0 text-right">January 10</dd>
                <dt className="text-(--ink-muted)">By</dt>
                <dd className="m-0 text-right">Lina Baker</dd>
              </dl>
            </div>
            <div className="py-4 px-4.5 rounded-[20px] bg-(--surface-raised) shadow-[0_0_0_1px_var(--line)]">
              <h4
                className="mx-0 mt-0 mb-3 text-[14.5px]/[20px] font-medium font-(family-name:--font-sans) text-(--ink-strong)"
              >
                Statement of defense
              </h4>
              <dl className="grid grid-cols-[auto_1fr] gap-y-[5px] gap-x-4 m-0">
                <dt className="text-(--ink-muted)">Client</dt>
                <dd className="m-0 text-right">Ada Johnson</dd>
                <dt className="text-(--ink-muted)">Court date</dt>
                <dd className="m-0 text-right">January 12</dd>
                <dt className="text-(--ink-muted)">By</dt>
                <dd className="m-0 text-right">David Smith</dd>
              </dl>
            </div>
          </div>
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", marginBottom: "6px" }}
          >
            <div
              className="cf-tabs flex gap-(--space-6) [&_button]:p-0 [&_button]:border-0 [&_button]:text-[13px]/[18px] [&_button]:font-medium [&_button]:font-(family-name:--font-sans) [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-faint) [&_button]:cursor-pointer [&_button]:[transition:color_var(--dur-fast)] [&_button:hover]:text-(--ink-strong) [&_button[aria-pressed=true]]:text-(--accent-ink)"
              style={{ marginRight: "auto" }}
            >
              <button type="button" aria-pressed="true">All</button>
              <button type="button" aria-pressed="false">Active</button>
              <button type="button" aria-pressed="false">Waiting</button>
              <button type="button" aria-pressed="false">Closed</button>
            </div>
            <label className="cf-search relative block cursor-pointer" style={{ width: "190px" }}>
              <svg
                className="absolute left-2.5 top-1/2 z-1 text-(--ink-muted) transform-[translateY(-50%)] pointer-events-none [transition:transform_var(--dur-base)_var(--ease-out),color_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown):hover_&]:text-(--ink-strong)"
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                className="cf-input w-full h-(--control-height) py-0 pr-(--space-3) pl-8.5 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) outline-none [clip-path:inset(0_0_0_0_round_var(--radius-md))] [transition:clip-path_var(--dur-base)_var(--ease-out),background-color_var(--dur-base),box-shadow_var(--dur-base)] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] placeholder:[transition:opacity_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:bg-transparent [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:cursor-pointer [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:placeholder:text-(--ink-muted)"
                placeholder="Search cases"
                aria-label="Search cases"
                style={{ height: "34px" }}
              />
            </label>
          </div>
          <div className="cf-tablewrap overflow-x-auto">
            <table
              className="cf-table w-full border-collapse text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) [&_th]:px-3 [&_th]:text-[12.5px]/[16px] [&_th]:text-left [&_th]:font-medium [&_th]:font-(family-name:--font-sans) [&_th]:text-(--ink-faint) [&_th]:pt-0 [&_th]:pb-2.5 [&_th]:whitespace-nowrap [&_td]:p-3 [&_td]:shadow-[inset_0_1px_0_var(--line)] [&_td]:text-(--ink) [&_td]:whitespace-nowrap [&_td:first-child]:pl-0 [&_th:first-child]:pl-0 [&_tr:hover_td]:bg-(--surface-hover) [&_tr:hover_td:first-child]:pl-0"
              id="ovt"
            />
          </div>
        </main>
      </div>
    </div>
  );
}
