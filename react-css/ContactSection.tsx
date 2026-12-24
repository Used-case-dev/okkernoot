// @ts-nocheck
"use client";
/* ContactSection from Okkernoot, https://okkernoot.dev/lib/#/c/ContactSection. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ContactSection.css";

export function ContactSection() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-cs"), f = w.querySelector("form"), g = w.querySelector(".x-cs__w"), what = "see it";
    [].forEach.call(w.querySelectorAll("input"), function (i) { var s = i.previousElementSibling; function fit() { s.textContent = i.value || i.placeholder; } i.addEventListener("input", fit); i.addEventListener("change", fit); fit(); });
    g.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; what = b.textContent; [].forEach.call(g.children, function (x) { x.setAttribute("aria-pressed", x === b); }); };
    f.onsubmit = function (e) { e.preventDefault(); var p = document.createElement("p"); p.className = "x-cs__d"; p.setAttribute("role", "status"); p.textContent = "Thank you " + f.elements.name.value.trim().split(" ")[0] + ". " + (what === "see it" ? "You get three times to choose from today." : what === "ask something" ? "Emma writes back before the end of the day." : "Emma calls you tomorrow morning."); f.replaceWith(p); };
  }), []);
  return (
    <div className="okk" data-okk="ContactSection" ref={root}>
      <section className="x-cs" id="x-cs">
        <form data-part="form">
          <p>
            Hi, I am{" "}<label>
              <span />
              <input
                data-part="name"
                size={1}
                name="name"
                autoComplete="name"
                placeholder="your name"
                aria-label="Your name"
                required
              />
            </label>
          </p>
          <p>
            I want to{" "}<span className="x-cs__w" role="group" aria-label="What it is about">
              <button data-part="what-about" type="button" aria-pressed="true">see it</button>
              <button data-part="what-about" type="button" aria-pressed="false">ask something</button>
              <button data-part="what-about" type="button" aria-pressed="false">work with you</button>
            </span>
          </p>
          <p>
            Write back to{" "}<label>
              <span />
              <input
                data-part="mail"
                size={1}
                name="mail"
                type="email"
                autoComplete="email"
                placeholder="your mail address"
                aria-label="Your mail address"
                required
              />
            </label>
          </p>
          <div className="x-cs__f">
            <span>Or call{" "}<a data-part="link" href="tel:+12025550148">202 555 0148</a>, until five</span>
            <button data-part="send" className="cf-b cf-b--main" type="submit">Send it</button>
          </div>
        </form>
      </section>
    </div>
  );
}
