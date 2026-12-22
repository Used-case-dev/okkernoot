// @ts-nocheck
"use client";
/* CookieConsent from Okkernoot, https://okkernoot.dev/lib/#/c/CookieConsent. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./CookieConsent.css";

export function CookieConsent() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var c = query("#ck"),
      set = c.querySelector(".cf-cookie__set"),
      acts = c.querySelector(".cf-cookie__acts");
    c.querySelectorAll(".cf-toggle").forEach(function (t) {
      t.onclick = function () {
        t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
      };
    });
    acts.addEventListener("click", function (e) {
      var b = e.target.closest("[data-c]");
      if (!b) return;
      var k = b.dataset.c;
      if (k === "choose") {
        ContentFirst.smooth(function () {
          set.hidden = false;
          b.dataset.c = "save";
          b.textContent = "Save my choice";
          b.className = "cf-btn cf-btn--soft";
          acts.querySelector("[data-c=all]").remove();
        }, ".cf-cookie, .cf-cookie .cf-btn");
        return;
      }
      var choice = {
        statistics:
          k === "all" || (k === "save" && c.querySelectorAll(".cf-toggle")[0].getAttribute("aria-checked") === "true"),
        marketing:
          k === "all" || (k === "save" && c.querySelectorAll(".cf-toggle")[1].getAttribute("aria-checked") === "true"),
      };
      try {
        localStorage.setItem("cf-cookies", JSON.stringify(choice));
      } catch (x) {}
      c.classList.add("is-gone");
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div
        style={{ position: "relative", minHeight: "max(440px, 100vh)", background: "var(--surface-sunk)", overflow: "hidden" }}
      >
        <div style={{ padding: "28px 32px", maxWidth: "560px" }}>
          <div className="cf-title" style={{ fontSize: "34px", lineHeight: "38px" }}>Yoga on the Oudegracht</div>
          <p className="cf-sub" style={{ marginTop: "8px" }}>Small classes, every day from 07:00 to 21:00.</p>
        </div>
        <div className="cf-cookie" id="ck" role="dialog" aria-label="Cookies">
          <b>Cookies</b>Necessary cookies make the site work. If you agree, we also measure how the site is used.{" "}<div className="cf-cookie__set" hidden>
            <div>
              <span>Necessary<small>Signing in and your bag</small></span>
              <span className="cf-item__s">Always on</span>
            </div>
            <div>
              <span>Statistics<small>Which pages are read</small></span>
              <button
                className="cf-toggle"
                type="button"
                role="switch"
                aria-checked="false"
                aria-label="Statistics"
              />
            </div>
            <div>
              <span>Marketing<small>Ads that fit</small></span>
              <button
                className="cf-toggle"
                type="button"
                role="switch"
                aria-checked="false"
                aria-label="Marketing"
              />
            </div>
          </div><div className="cf-cookie__acts">
            <button className="cf-btn cf-btn--soft" type="button" data-c="needed">Only necessary</button>
            <button className="cf-btn cf-btn--soft" type="button" data-c="all">Allow all</button>
            <button className="cf-btn cf-btn--text" type="button" data-c="choose">Choose</button>
          </div>
        </div>
      </div>
    </div>
  );
}
