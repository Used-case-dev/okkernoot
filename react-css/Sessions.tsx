// @ts-nocheck
"use client";
/* Sessions from Okkernoot, https://okkernoot.dev/lib/#/c/Sessions. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Sessions.css";

export function Sessions() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var L = query("#ssl");
    function out(r) {
      r.remove();
    }
    L.addEventListener("click", function (e) {
      var b = e.target.closest(".cf-btn");
      if (b)
        ContentFirst.smooth(function () {
          out(b.closest(".cf-device"));
        }, ".cf-device");
    });
    query("#sso").onclick = function () {
      ContentFirst.smooth(function () {
        L.querySelectorAll("[data-x]").forEach(out);
      }, ".cf-device");
      this.disabled = true;
      this.textContent = "Signed out everywhere else";
    };
  }), []);
  return (
    <div className="okk" data-okk="Sessions" ref={root}>
      <div
        style={{ padding: "22px 28px", width: "100%", maxWidth: "680px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-set-h">
          <div className="cf-h1">Devices</div>
          <button data-part="sign-out-everywhere" className="cf-btn" type="button" id="sso">Sign out everywhere else</button>
        </div>
        <div id="ssl">
          <div className="cf-device">
            <img
              className="cf-logo"
              src="https://okkernoot.dev/lib/media/brands-color/googlechrome.svg"
              alt=""
              width="24"
              height="24"
            />
            <div>
              <b>MacBook, Chrome<span className="cf-tag cf-tag--blue">This device</span></b>
              <small>Utrecht, Netherlands, active now</small>
            </div>
          </div>
          <div className="cf-device" data-x="">
            <img
              className="cf-logo"
              src="https://okkernoot.dev/lib/media/brands-color/safari.svg"
              alt=""
              width="24"
              height="24"
            />
            <div>
              <b>iPhone, Safari</b>
              <small>Utrecht, Netherlands, 2 hours ago</small>
            </div>
            <button
              data-part="sign-out"
              className="cf-btn cf-btn--text"
              type="button"
              style={{ fontWeight: "400", color: "var(--ink-muted)" }}
            >
              Sign out
            </button>
          </div>
          <div className="cf-device" data-x="">
            <img
              className="cf-logo"
              src="https://okkernoot.dev/lib/media/brands-color/edge.svg"
              alt=""
              width="24"
              height="24"
            />
            <div>
              <b>Windows, Edge</b>
              <small>Amsterdam, Netherlands, 3 days ago</small>
            </div>
            <button
              data-part="sign-out"
              className="cf-btn cf-btn--text"
              type="button"
              style={{ fontWeight: "400", color: "var(--ink-muted)" }}
            >
              Sign out
            </button>
          </div>
          <div className="cf-device" data-x="">
            <img
              className="cf-logo"
              src="https://okkernoot.dev/lib/media/brands-color/safari.svg"
              alt=""
              width="24"
              height="24"
            />
            <div>
              <b>iPad, Safari</b>
              <small>Lisbon, Portugal, 12 days ago</small>
            </div>
            <button
              data-part="sign-out"
              className="cf-btn cf-btn--text"
              type="button"
              style={{ fontWeight: "400", color: "var(--ink-muted)" }}
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
