// @ts-nocheck
"use client";
/* Newsletter from Okkernoot, https://okkernoot.dev/lib/#/c/Newsletter. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Newsletter.css";

export function Newsletter() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#nw");
    w.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = w.querySelector("input").value.trim();
      if (!/^\S+@\S+\.\S+$/.test(v)) {
        w.querySelector("small").textContent = "Enter a mail address, like name@example.com.";
        return;
      }
      w.innerHTML =
        '<div class="cf-h2" style="font-size:16px">Check your mail</div><small style="font-size:13.5px;line-height:20px">We sent a link to ' +
        v.replace(/</g, "") +
        ". Click it to confirm your sign-up.</small>";
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div className="cf-sec" style={{ paddingTop: "32px", paddingBottom: "32px" }}>
        <div className="cf-news">
          <div>
            <div className="cf-h1">One mail a month</div>
            <p className="cf-sub" style={{ fontSize: "14.5px", marginTop: "6px" }}>
              The new schedule, workshops and an exercise for at home.
            </p>
          </div>
          <div id="nw">
            <form>
              <input
                className="cf-input"
                type="email"
                placeholder="you@example.com"
                aria-label="Mail address"
                autoComplete="email"
              />
              <button className="cf-btn cf-btn--primary" type="submit">Sign up</button>
            </form>
            <small>You can sign off below every mail.</small>
          </div>
        </div>
      </div>
    </div>
  );
}
