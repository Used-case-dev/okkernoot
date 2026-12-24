// @ts-nocheck
"use client";
/* Countdown from Okkernoot, https://okkernoot.dev/lib/#/c/Countdown. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Countdown.css";

export function Countdown() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, repeat }) => {
    var T = new Date("2027-01-09T10:00:00+01:00").getTime(),
      bs = query("#cd").querySelectorAll("b"),
      prev = [];
    function tick() {
      var s = Math.max(0, Math.floor((T - Date.now()) / 1000)),
        v = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60].map(
          function (x) {
            return String(x).padStart(2, "0");
          },
        );
      v.forEach(function (x, i) {
        if (prev[i] === x) return;
        bs[i].innerHTML = '<span class="' + (prev.length ? "is-in" : "") + '">' + x + "</span>";
      });
      prev = v;
    }
    tick();
    repeat(tick, 1000);
  }), []);
  return (
    <div className="okk" data-okk="Countdown" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "451px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-meta" style={{ marginBottom: "14px" }}>The class in the Vondelpark starts in</div>
        <div className="cf-countdown" id="cd">
          <div>
            <b><span>00</span></b>
            <small>days</small>
          </div>
          <i>:</i>
          <div>
            <b><span>00</span></b>
            <small>hours</small>
          </div>
          <i>:</i>
          <div>
            <b><span>00</span></b>
            <small>minutes</small>
          </div>
          <i>:</i>
          <div>
            <b><span>00</span></b>
            <small>seconds</small>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "22px" }}>
          <span className="cf-item__s">Saturday January 9, 10:00 Amsterdam</span>
          <button
            data-part="add-to-calendar"
            className="cf-btn cf-btn--soft"
            type="button"
            data-do="busy:In your calendar"
          >
            Add to calendar
          </button>
        </div>
      </div>
    </div>
  );
}
