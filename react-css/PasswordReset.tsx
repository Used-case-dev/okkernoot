// @ts-nocheck
"use client";
/* PasswordReset from Okkernoot, https://okkernoot.dev/lib/#/c/PasswordReset. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./PasswordReset.css";

export function PasswordReset() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-pr"), v = [].slice.call(w.children), mail = v[0].querySelector("input"), said = v[0].querySelector("output"), pw = v[2].querySelector("input"), eye = pw.nextElementSibling, bar = w.querySelector(".x-pr__b"), rule = v[2].querySelector("output"), out = v[2].querySelector("[type=checkbox]"), MIN = 12, at = 0;
    /* The words come first for who can't see them slide in, so the focus goes to the heading or to the field. */
    function go(n) { w.classList.toggle("is-back", n < at); v[at].hidden = true; v[at = n].hidden = false; (n === 2 ? pw : n === 0 ? mail : v[n].querySelector("h1")).focus({ preventScroll: true }); }
    v[0].onsubmit = function (e) { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(mail.value.trim())) { said.className = "no"; said.textContent = "Enter a full email address, like you@studio.com."; mail.focus(); return; } said.textContent = ""; v[1].querySelector("b").textContent = mail.value.trim(); go(1); };
    /* Never say whether somebody has an account: the text is the same for both. */
    var sent = v[1].querySelector("output"), again = v[1].querySelector("[data-part=send-again]");
    function mailed() { sent.textContent = ""; setTimeout(function () { sent.textContent = "Sent again, just now."; }, 60); again.disabled = true; setTimeout(function () { again.disabled = false; }, 30000); }
    again.onclick = mailed; v[1].querySelector("[data-part=open-link]").onclick = function () { go(2); }; v[1].querySelector("[data-part=open-old-link]").onclick = function () { go(4); }; v[4].querySelector("button").onclick = function () { go(1); mailed(); }; v[1].querySelector("[data-part=other-address]").onclick = function () { go(0); };
    function count() { var n = pw.value.length, left = MIN - n; bar.style.setProperty("--v", Math.min(1, n / MIN)); bar.classList.toggle("ok", left <= 0); rule.className = ""; rule.textContent = left <= 0 ? "Long enough" : n ? left + (left === 1 ? " more character" : " more characters") : "At least 12 characters"; return left <= 0; }
    pw.oninput = count; count();
    eye.onclick = function () { var on = pw.type === "password"; pw.type = on ? "text" : "password"; eye.setAttribute("aria-pressed", on); eye.dataset.tip = on ? "Hide the password" : "Show the password"; eye.setAttribute("aria-label", eye.dataset.tip); };
    v[2].onsubmit = function (e) { e.preventDefault(); if (!count()) { rule.className = "no"; pw.focus(); return; } v[3].querySelector("p").textContent = out.checked ? "We signed you out on 2 other devices. On this one you are signed in." : "You are signed in on this device. Your other devices stay signed in too."; go(3); };
    v[3].querySelector("button").onclick = function () { v[2].reset(); eye.setAttribute("aria-pressed", "false"); pw.type = "password"; count(); go(0); };
  }), []);
  return (
    <div className="okk" data-okk="PasswordReset" ref={root}>
      <main className="x-pr" id="x-pr">
        <form data-part="ask" noValidate>
          <h1 tabIndex={-1}>Forgot your password?</h1>
          <p>Enter the email you signed up with. We'll send you a link to choose a new password.</p>
          <label className="x-pr__f">
            Email<span className="x-pr__i"><input data-part="mail" type="email" autoComplete="email" placeholder="you@studio.com" /></span>
          </label>
          <output aria-live="polite" />
          <div className="x-pr__a">
            <button data-part="send-link" type="submit">Send me a link</button>
            <a data-part="back-to-sign-in" className="is-text" href="#">Back to sign in</a>
          </div>
        </form>
        <section hidden>
          <h1 tabIndex={-1}>Check your email</h1>
          <p>If there is an account for{" "}<b />, the link arrives within a minute. It works once, for 30 minutes.</p>
          <output role="status" />
          <div className="x-pr__a">
            <button data-part="send-again" type="button">Send it again</button>
            <button data-part="other-address" className="is-text" type="button">Use another address</button>
          </div>
          <div className="x-pr__d">
            <button data-part="open-link" type="button">Open the link</button>
            <button data-part="open-old-link" type="button">Open an old link</button>
          </div>
        </section>
        <form data-part="change" hidden noValidate>
          <h1 tabIndex={-1}>Choose a new password</h1>
          <p>Four words you remember are stronger than one with a 3 in it.</p>
          <label className="x-pr__f">
            New password<span className="x-pr__i">
              <input data-part="new-password" type="password" autoComplete="new-password" data-eye="" />
              <button
                data-part="show"
                type="button"
                aria-label="Show the password"
                data-tip="Show the password"
                data-tip-align="end"
                aria-pressed="false"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12M12 14.800a2.800 2.800 0 1 0 0-5.600 2.800 2.800 0 0 0 0 5.600"
                  />
                  <path d="M4 3.500 20.500 20.500" />
                </svg>
              </button>
            </span>
          </label>
          <span className="x-pr__b" aria-hidden="true" />
          <output aria-live="polite" />
          <label className="x-pr__c">
            <input data-part="sign-out-others" type="checkbox" defaultChecked />Sign out on my other devices
          </label>
          <div className="x-pr__a"><button data-part="save" type="submit">Save password</button></div>
        </form>
        <section hidden>
          <svg
            className="x-pr__k"
            viewBox="0 0 56 56"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path pathLength="1" d="m10 30 12 12 24-28" />
          </svg>
          <h1 tabIndex={-1}>Your new password works</h1>
          <p />
          <div className="x-pr__a"><button data-part="go-on" type="button">Go to your studio</button></div>
        </section>
        <section hidden>
          <h1 tabIndex={-1}>This link no longer works</h1>
          <p>It was used already, or it is older than 30 minutes.</p>
          <div className="x-pr__a"><button data-part="new-link" type="button">Send me a new link</button></div>
        </section>
      </main>
    </div>
  );
}
