// @ts-nocheck
"use client";
/* Dock from Okkernoot, https://okkernoot.dev/lib/#/c/Dock. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Dock.css";

export function Dock() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var d = query("#dk"),
      it = [].slice.call(d.querySelectorAll("button")),
      B = 48,
      M = 78,
      R = 140,
      c = null,
      fine = matchMedia("(hover:hover) and (min-width:521px)");
    function rest() {
      c = it.map(function (b) {
        var r = b.getBoundingClientRect();
        return r.left + r.width / 2;
      });
    }
    function size(x) {
      it.forEach(function (b, i) {
        if (x === null) {
          b.style.removeProperty("--s");
          return;
        }
        var k = Math.max(0, 1 - Math.abs(x - c[i]) / R);
        k = k * k * (3 - 2 * k);
        b.style.setProperty("--s", (B + (M - B) * k).toFixed(1) + "px");
      });
    }
    d.addEventListener("pointerenter", function () {
      if (fine.matches) rest();
    });
    d.addEventListener("pointermove", function (e) {
      if (e.pointerType === "mouse" && fine.matches && c) size(e.clientX);
    });
    d.addEventListener("pointerleave", function () {
      size(null);
    });
    it.forEach(function (b) {
      b.addEventListener("click", function () {
        b.classList.remove("is-hop");
        b.offsetWidth;
        b.classList.add("is-hop", "is-open");
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="Dock" ref={root}>
      <div className="cf-mid" style={{ minHeight: "300px", alignContent: "end" }}>
        <nav className="cf-dock" id="dk" aria-label="Apps">
          <button data-part="app" className="cf-gbtn is-open" type="button">
            <img src="https://okkernoot.dev/lib/media/brands-color/notion.svg" width="28" height="28" alt="" />
            <span>Notion</span>
          </button>
          <button data-part="app" className="cf-gbtn" type="button">
            <img src="https://okkernoot.dev/lib/media/brands-color/slack.svg" width="28" height="28" alt="" />
            <span>Slack</span>
          </button>
          <button data-part="app" className="cf-gbtn is-open" type="button">
            <img src="https://okkernoot.dev/lib/media/brands-color/figma.svg" width="28" height="28" alt="" />
            <span>Figma</span>
          </button>
          <button data-part="app" className="cf-gbtn" type="button">
            <img src="https://okkernoot.dev/lib/media/brands-color/linear.svg" width="28" height="28" alt="" />
            <span>Linear</span>
          </button>
          <button data-part="app" className="cf-gbtn" type="button">
            <img src="https://okkernoot.dev/lib/media/brands-color/github.svg" width="28" height="28" alt="" />
            <span>GitHub</span>
          </button>
          <button data-part="app" className="cf-gbtn" type="button">
            <img src="https://okkernoot.dev/lib/media/brands-color/gmail.svg" width="28" height="28" alt="" />
            <span>Gmail</span>
          </button>
          <button data-part="app" className="cf-gbtn" type="button">
            <img src="https://okkernoot.dev/lib/media/brands-color/stripe.svg" width="28" height="28" alt="" />
            <span>Stripe</span>
          </button>
          <button data-part="app" className="cf-gbtn" type="button">
            <img src="https://okkernoot.dev/lib/media/brands-color/zoom.svg" width="28" height="28" alt="" />
            <span>Zoom</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
