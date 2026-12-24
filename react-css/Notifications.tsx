// @ts-nocheck
"use client";
/* Notifications from Okkernoot, https://okkernoot.dev/lib/#/c/Notifications. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Notifications.css";

export function Notifications() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    query(".cf-col .cf-btn").addEventListener("click", function () {
      queryAll(".cf-unread").forEach(function (u) {
        u.remove();
      });
      this.disabled = true;
      ContentFirst.toast("Mark all read");
    });
  }), []);
  return (
    <div className="okk" data-okk="Notifications" ref={root}>
      <div
        className="cf-col"
        style={{ gap: "0", width: "100%", maxWidth: "460px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
          <span className="cf-h2" style={{ marginRight: "auto" }}>Notifications</span>
          <button data-part="mark-all-read" className="cf-btn" style={{ height: "30px", fontSize: "13px" }}>Mark all read</button>
        </div>
        <div data-part="message" className="cf-note">
          <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>
          <div><b>Mila</b>{" "}commented on{" "}<b>Opening in March</b><time>2 hours ago</time></div>
          <span className="cf-unread" />
        </div>
        <div data-part="message" className="cf-note">
          <img
            className="cf-logo"
            src="https://okkernoot.dev/lib/media/brands-color/github.svg"
            alt=""
            width="20"
            height="20"
          />
          <div><b>GitHub</b>: pull request #42 was merged<time>4 hours ago</time></div>
          <span className="cf-unread" />
        </div>
        <div data-part="message" className="cf-note">
          <img
            className="cf-logo"
            src="https://okkernoot.dev/lib/media/brands-color/stripe.svg"
            alt=""
            width="20"
            height="20"
          />
          <div><b>Stripe</b>: new payment of $29<time>yesterday</time></div>
        </div>
        <div data-part="message" className="cf-note">
          <span className="cf-av"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" /></span>
          <div><b>Studio</b>{" "}invited you to{" "}<b>Harbor Bikes</b><time>Nov 28</time></div>
        </div>
      </div>
    </div>
  );
}
