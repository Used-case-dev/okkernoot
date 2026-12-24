// @ts-nocheck
"use client";
/* SignInSplit from Okkernoot, https://okkernoot.dev/lib/#/c/SignInSplit. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./SignInSplit.css";

export function SignInSplit() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    query("#a2").addEventListener("submit", function (e) {
      e.preventDefault();
      var m = e.target.querySelector("input").value;
      e.target.innerHTML = '<h1>Check your mail</h1><p class="cf-auth2__s" style="margin:0"></p>';
      e.target.querySelector("p").textContent = "We sent a link to " + m + ". It works for 15 minutes.";
    });
  }), []);
  return (
    <div className="okk" data-okk="SignInSplit" ref={root}>
      <div className="cf-auth2">
        <div
          className="cf-auth2__i"
          style={{ backgroundImage: "url(https://okkernoot.dev/lib/media/photos/cafe-latte.jpg)" }}
        >
          <span style={{ font: "500 16px/20px var(--font-sans)" }}>Studio North</span>
          <p>The rent is paid, the class is full and it is only ten o'clock.</p>
        </div>
        <div className="cf-auth2__f">
          <form data-part="form" id="a2">
            <h1>Sign in</h1>
            <button
              data-part="continue-with-google"
              className="cf-btn cf-btn--soft"
              type="button"
              data-do="busy:Signed in"
            >
              <img src="https://okkernoot.dev/lib/media/brands/google-color.svg" width="18" height="18" alt="" />Continue with Google
            </button>
            <button
              data-part="continue-with-github"
              className="cf-btn cf-btn--soft"
              type="button"
              data-do="busy:Signed in"
            >
              <img src="https://okkernoot.dev/lib/media/brands/github.svg" width="18" height="18" alt="" />Continue with GitHub
            </button>
            <div className="cf-auth2__o">or with your mail</div>
            <input
              data-part="mail-address"
              className="cf-input"
              type="email"
              placeholder="you@studio.com"
              aria-label="Mail address"
              autoComplete="email"
              required
            />
            <button data-part="send-me-link" className="cf-btn cf-btn--primary" type="submit">Send me a link</button>
            <p className="cf-auth2__s">New here? You can use the same link to start.</p>
          </form>
        </div>
      </div>
    </div>
  );
}
