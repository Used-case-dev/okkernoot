// @ts-nocheck
"use client";
/* ItemList from Okkernoot, https://okkernoot.dev/lib/#/c/ItemList. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function ItemList() {
  const root = useRef(null);
  useEffect(() => mount(root.current, () => {
    (function () { var w = document.currentScript.previousElementSibling, T = { Connect: "Connected", Connected: "Connect", Invite: "Invited", Invited: "Invite" }; w.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; b.textContent = T[b.textContent]; b.setAttribute("aria-pressed", /ed$/.test(b.textContent)); }); })();
  }), []);
  return (
    <div className="okk" data-okk="ItemList" ref={root}>
      <div
        className="w-[min(460px,100%)] my-0 mx-auto p-5 text-[16px]/[24px] font-normal tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal] [&_button]:py-0 [&_button]:px-4 [&_button]:rounded-full [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:[grid-area:1_/_3_/_span_2] [&_button]:h-9 [&_button]:bg-(--surface-chip) [&_button]:font-medium [&_button]:tracking-normal [&_button]:text-inherit [&_button]:cursor-pointer [&_button]:[transition:background-color_.15s,scale_.3s_var(--spring)] [&_button:active]:scale-97 [&_button:hover]:[background:var(--surface-pressed,var(--line))] [&_button[aria-pressed=true]]:bg-transparent [&_button[aria-pressed=true]]:bg-none [&_button[aria-pressed=true]]:text-(--ink-muted) [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:2px]"
      >
        <ul className="m-0 p-0 list-none">
          <li
            className="grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-y-0 gap-x-3 py-2 px-3 rounded-[16px] transition-[background-color] duration-150 ease-[ease] hover:bg-(--surface-hover)"
          >
            <span
              className="grid items-center justify-items-center bg-(--surface-sunk) first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              <img className="size-6" src="https://okkernoot.dev/lib/media/brands-color/slack.svg" alt="" />
            </span>
            <b
              className="overflow-hidden font-medium text-ellipsis whitespace-nowrap [align-self:end] first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              Slack
            </b>
            <button
              className="first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
              data-part="connect-slack"
              type="button"
              aria-pressed="false"
            >
              Connect
            </button>
            <small
              className="col-2 overflow-hidden text-[14px]/[20px] text-(--ink-muted) text-ellipsis whitespace-nowrap [align-self:start] first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              Tell the team when something sells
            </small>
          </li>
          <li
            className="grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-y-0 gap-x-3 py-2 px-3 rounded-[16px] transition-[background-color] duration-150 ease-[ease] hover:bg-(--surface-hover)"
          >
            <span
              className="grid items-center justify-items-center bg-(--surface-sunk) first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              <img className="size-6" src="https://okkernoot.dev/lib/media/brands-color/stripe.svg" alt="" />
            </span>
            <b
              className="overflow-hidden font-medium text-ellipsis whitespace-nowrap [align-self:end] first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              Stripe
            </b>
            <button
              className="first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
              data-part="connect-stripe"
              type="button"
              aria-pressed="true"
            >
              Connected
            </button>
            <small
              className="col-2 overflow-hidden text-[14px]/[20px] text-(--ink-muted) text-ellipsis whitespace-nowrap [align-self:start] first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              Payments and refunds
            </small>
          </li>
          <li
            className="grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-y-0 gap-x-3 py-2 px-3 rounded-[16px] transition-[background-color] duration-150 ease-[ease] hover:bg-(--surface-hover)"
          >
            <span
              className="grid items-center justify-items-center bg-(--surface-sunk) first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              <img
                className="size-6"
                src="https://okkernoot.dev/lib/media/brands-color/googlecalendar.svg"
                alt=""
              />
            </span>
            <b
              className="overflow-hidden font-medium text-ellipsis whitespace-nowrap [align-self:end] first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              Google Calendar
            </b>
            <button
              className="first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
              data-part="connect-calendar"
              type="button"
              aria-pressed="false"
            >
              Connect
            </button>
            <small
              className="col-2 overflow-hidden text-[14px]/[20px] text-(--ink-muted) text-ellipsis whitespace-nowrap [align-self:start] first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              Bookings in your own week
            </small>
          </li>
          <li
            className="grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-y-0 gap-x-3 py-2 px-3 rounded-[16px] transition-[background-color] duration-150 ease-[ease] hover:bg-(--surface-hover)"
          >
            <img
              className="first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
              src="https://okkernoot.dev/lib/media/people/faces/11.jpg"
              alt=""
            />
            <b
              className="overflow-hidden font-medium text-ellipsis whitespace-nowrap [align-self:end] first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              Emma Jansen
            </b>
            <button
              className="first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
              data-part="invite-emma"
              type="button"
              aria-pressed="false"
            >
              Invite
            </button>
            <small
              className="col-2 overflow-hidden text-[14px]/[20px] text-(--ink-muted) text-ellipsis whitespace-nowrap [align-self:start] first:size-11 first:rounded-[16px] first:row-span-2 first:object-cover"
            >
              Has worked with you before
            </small>
          </li>
        </ul>
      </div>
    </div>
  );
}
