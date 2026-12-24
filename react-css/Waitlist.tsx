// @ts-nocheck
"use client";
/* Waitlist from Okkernoot, https://okkernoot.dev/lib/#/c/Waitlist. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Waitlist.css";

export function Waitlist() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#wl");
    w.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = w.querySelector("input").value.trim();
      if (!/^\S+@\S+\.\S+$/.test(v)) {
        w.querySelector("input").focus();
        return;
      }
      w.innerHTML =
        '<div class="cf-wait__done"><div class="cf-meta">You are number</div><b>215</b><p class="cf-sub" style="font-size:14px;margin:6px 0 14px">Share your link. For every maker who signs up through you, you move up ten places.</p><div class="cf-affix"><input data-part=your-link readonly value="testlist.app/w/nora-7k2" aria-label="Your link" style="font-family:var(--font-mono);font-size:13px"><button data-part=copy class="cf-btn cf-btn--soft" type="button" id="wlc">Copy</button></div></div>';
      query("#wlc").onclick = function () {
        try {
          navigator.clipboard.writeText("https://testlist.app/w/nora-7k2");
        } catch (x) {}
        this.textContent = "Copied";
      };
    });
  }), []);
  return (
    <div className="okk" data-okk="Waitlist" ref={root}>
      <div className="cf-wait">
        <div>
          <span className="cf-tag">Opens in February</span>
          <div className="cf-title" style={{ marginTop: "14px" }}>Have your MVP tested by real people</div>
          <p className="cf-sub" style={{ marginTop: "12px", fontSize: "16px", maxWidth: "440px" }}>
            Put your idea or half finished app online. Testers sign up and you get feedback per screen.
          </p>
          <div id="wl">
            <form data-part="form">
              <input
                data-part="mail-address"
                className="cf-input"
                type="email"
                placeholder="you@example.com"
                aria-label="Mail address"
                autoComplete="email"
              />
              <button data-part="put-me-list" className="cf-btn cf-btn--primary" type="submit">Put me on the list</button>
            </form>
            <div className="cf-wait__people">
              <span className="cf-avs">
                <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="" /></span>
                <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt="" /></span>
                <span className="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>
              </span>214 makers are on it
            </div>
          </div>
        </div>
        <div className="cf-wait__shot">
          <img
            src="https://okkernoot.dev/lib/media/photos/desk-laptop.jpg"
            alt="A laptop with a product in development"
          />
        </div>
      </div>
    </div>
  );
}
