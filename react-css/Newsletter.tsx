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
    var w = query("#x-nl"), f = w.querySelector("form"), b = w.querySelector(".x-nl__b"), t = w.querySelector(".t"), B = w.querySelectorAll(".x-nl__h button"), at = 0, P = [["December", "dune-house", "The black house in the dunes", "We painted it twice. The first black turned green in the salt air, so after one winter Tom stood on the ladder again. This is the tin that did work, and what a second round costs you."], ["November", "canal-house", "Glass down to the water", "Eleven meters of window sounds like a dream until the sun is low in March. The curtain cost more than the glass. Here is the drawing we should have made first."], ["October", "brick-house", "A front door from 1931", "It had seven layers of paint and a mouse. We kept the door and moved the mouse. The hinge is the part nobody makes anymore, so this is who does."]];
    function put(d) { var p = P[at]; t.textContent = p[0]; b.innerHTML = '<div class="x-nl__c" style="--d:' + d + '"><img src="https://okkernoot.dev/lib/media/photos/' + p[1] + '.jpg" alt=""><h3>' + p[2] + "</h3><p>" + p[3] + "</p></div>"; B[0].disabled = at === P.length - 1; B[1].disabled = at === 0; }
    B[0].onclick = function () { at++; put(-1); }; B[1].onclick = function () { at--; put(1); }; put(0);
    f.onsubmit = function (e) { e.preventDefault(); var p = document.createElement("p"); p.className = "x-nl__y"; p.setAttribute("role", "status"); p.textContent = "The next one comes on the first of January."; f.replaceWith(p); };
  }), []);
  return (
    <div className="okk" data-okk="Newsletter" ref={root}>
      <section className="x-nl" id="x-nl">
        <div className="x-nl__l">
          <h2>One letter a month, about one house</h2>
          <p>What it cost, what went wrong and what we would do again.</p>
          <form data-part="form">
            <input
              data-part="your-mail-address"
              type="email"
              autoComplete="email"
              placeholder="Your mail address"
              aria-label="Your mail address"
              required
            />
            <button data-part="send-me-letter" type="submit" aria-label="Send me the letter">
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
        <article className="x-nl__m">
          <div className="x-nl__h">
            <img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="" />
            <span>
              <b>Lina de Wit</b>
              <span className="t" />
            </span>
            <div>
              <button data-part="older-letter" type="button" aria-label="Older letter">
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m14.500 6-6 6 6 6" />
                </svg>
              </button>
              <button data-part="newer-letter" type="button" aria-label="Newer letter">
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9.500 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
          <div className="x-nl__b" aria-live="polite" />
        </article>
      </section>
    </div>
  );
}
