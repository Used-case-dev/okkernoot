// @ts-nocheck
"use client";
/* PasswordField from Okkernoot, https://okkernoot.dev/lib/#/c/PasswordField. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./PasswordField.css";

export function PasswordField() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var i = query("#pwi"),
      e = query("#pwe"),
      m = query("#pwm"),
      rs = query("#pwr").querySelectorAll("li");
    var EYE =
        '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
      OFF =
        '<path d="M3 3l18 18M10.6 5.6A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.7 3.4M6.6 6.6C4 8.3 2.5 12 2.5 12S6 18.5 12 18.5c1.7 0 3.2-.5 4.4-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/>';
    var T = {
      len: function (v) {
        return v.length >= 12;
      },
      num: function (v) {
        return /\d/.test(v);
      },
      up: function (v) {
        return /[A-Z]/.test(v);
      },
      sym: function (v) {
        return /[^\w\s]/.test(v);
      },
    };
    function check() {
      var n = 0;
      rs.forEach(function (r) {
        var ok = T[r.dataset.r](i.value);
        r.classList.toggle("ok", ok);
        if (ok) n++;
      });
      m.dataset.s = i.value ? Math.max(1, n) : 0;
    }
    i.addEventListener("input", check);
    e.addEventListener("click", function () {
      var show = i.type === "password";
      i.type = show ? "text" : "password";
      e.setAttribute("aria-pressed", show);
      e.dataset.tip = show ? "Hide" : "Show";
      e.setAttribute("aria-label", show ? "Hide password" : "Show password");
      e.querySelector("svg").innerHTML = show ? OFF : EYE;
    });
    check();
  }), []);
  return (
    <div className="okk" data-okk="PasswordField" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "360px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-field">
          <label htmlFor="pwi">New password</label>
          <div className="cf-pw">
            <input
              data-part="new-password"
              className="cf-input"
              id="pwi"
              type="password"
              defaultValue="North2026"
              autoComplete="new-password"
            />
            <button
              data-part="show-password"
              className="cf-ib"
              type="button"
              id="pwe"
              data-tip="Show"
              aria-label="Show password"
              aria-pressed="false"
            >
              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
          <div className="cf-meter" id="pwm">
            <i />
            <i />
            <i />
            <i />
          </div>
          <ul className="cf-pwrules" id="pwr">
            <li data-r="len">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>At least 12 characters
            </li>
            <li data-r="num">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>A digit
            </li>
            <li data-r="up">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>A capital letter
            </li>
            <li data-r="sym">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>A punctuation mark
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
