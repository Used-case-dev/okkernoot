// @ts-nocheck
"use client";
/* PageLogin from Okkernoot, https://okkernoot.dev/lib/#/c/PageLogin. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./PageLogin.css";

export function PageLogin() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var f = query("#lf"),
      i = f.querySelectorAll("input"),
      o = f.querySelector("output"),
      b = f.querySelector("[type=submit]");
    f.onsubmit = function (e) {
      e.preventDefault();
      if (!/.+@.+\..+/.test(i[0].value)) {
        o.textContent = "Fill in your mail address, like you@studio.com.";
        return i[0].focus();
      }
      if (i[1].value.length < 8) {
        o.textContent = "Your password has at least 8 characters.";
        return i[1].focus();
      }
      o.textContent = "";
      b.innerHTML = '<span class="cf-spin"></span>';
      setTimeout(function () {
        b.textContent = "Welcome back";
        setTimeout(function () {
          b.textContent = "Sign in";
        }, 1400);
      }, 800);
    };
  }), []);
  return (
    <div className="okk" data-okk="PageLogin" ref={root}>
      <main className="cf-welc">
        <div className="cf-welc__f">
          <form data-part="form" id="lf" noValidate>
            <b
              style={{ font: "600 20px/24px var(--font-sans)", letterSpacing: "-0.04em", color: "var(--ink-strong)" }}
            >
              Studio North
            </b>
            <h1>Welcome back</h1>
            <button
              data-part="continue-with-google"
              className="cf-welc__o"
              type="button"
              data-do="toast:Opens Google"
            >
              <img src="https://okkernoot.dev/lib/media/brands/google-color.svg" width="19" height="19" alt="" />Continue with Google
            </button>
            <button
              data-part="continue-with-github"
              className="cf-welc__o"
              type="button"
              data-do="toast:Opens GitHub"
            >
              <img src="https://okkernoot.dev/lib/media/brands/github.svg" width="19" height="19" alt="" />Continue with GitHub
            </button>
            <small>or with your mail</small>
            <label>Mail<input data-part="mail" type="email" autoComplete="email" placeholder="you@studio.com" /></label>
            <label>
              Password<input
                data-part="password"
                type="password"
                autoComplete="current-password"
                placeholder="At least 8 characters"
              />
            </label>
            <output aria-live="polite" />
            <button data-part="sign" className="cf-lbtn" type="submit">Sign in</button>
            <div className="cf-welc__l">
              <a data-part="forgot-password" href="#" data-do="toast:We mail you a link">Forgot password</a>
              <a data-part="go-without-account" href="#" data-do="toast:Goes on without an account">Go on without an account</a>
            </div>
          </form>
        </div>
        <div className="cf-welc__p"><img src="https://okkernoot.dev/lib/media/work/schedule.jpg" alt="The schedule of one day" /></div>
      </main>
    </div>
  );
}
