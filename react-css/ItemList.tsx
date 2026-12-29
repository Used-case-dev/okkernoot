// @ts-nocheck
"use client";
/* ItemList from Okkernoot, https://okkernoot.dev/lib/#/c/ItemList. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ItemList.css";

export function ItemList() {
  const root = useRef(null);
  useEffect(() => mount(root.current, () => {
    (function () { var w = document.currentScript.previousElementSibling, T = { Connect: "Connected", Connected: "Connect", Invite: "Invited", Invited: "Invite" }; w.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; b.textContent = T[b.textContent]; b.setAttribute("aria-pressed", /ed$/.test(b.textContent)); }); })();
  }), []);
  return (
    <div className="okk" data-okk="ItemList" ref={root}>
      <div className="x-il">
        <ul>
          <li>
            <span className="lg"><img src="https://okkernoot.dev/lib/media/brands-color/slack.svg" alt="" /></span>
            <b>Slack</b>
            <button data-part="connect-slack" type="button" aria-pressed="false">Connect</button>
            <small>Tell the team when something sells</small>
          </li>
          <li>
            <span className="lg"><img src="https://okkernoot.dev/lib/media/brands-color/stripe.svg" alt="" /></span>
            <b>Stripe</b>
            <button data-part="connect-stripe" type="button" aria-pressed="true">Connected</button>
            <small>Payments and refunds</small>
          </li>
          <li>
            <span className="lg"><img src="https://okkernoot.dev/lib/media/brands-color/googlecalendar.svg" alt="" /></span>
            <b>Google Calendar</b>
            <button data-part="connect-calendar" type="button" aria-pressed="false">Connect</button>
            <small>Bookings in your own week</small>
          </li>
          <li>
            <img src="https://okkernoot.dev/lib/media/people/faces/11.jpg" alt="" />
            <b>Emma Jansen</b>
            <button data-part="invite-emma" type="button" aria-pressed="false">Invite</button>
            <small>Has worked with you before</small>
          </li>
        </ul>
      </div>
    </div>
  );
}
