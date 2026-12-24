// @ts-nocheck
"use client";
/* Toggle from Okkernoot, https://okkernoot.dev/lib/#/c/Toggle. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Toggle.css";

export function Toggle() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#x-to");
    w.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || b.disabled) return;
      var on = b.getAttribute("aria-checked") !== "true"; b.setAttribute("aria-checked", on);
      var r = b.parentElement, l = r.querySelector("[data-l]"), n = r.querySelector("[data-n]"); if (l) l.textContent = on ? "A soft bell for every booking" : "Quiet until you turn it on"; if (n) n.textContent = on ? "By night" : "By day";
    });
  }), []);
  return (
    <div className="okk" data-okk="Toggle" ref={root}>
      <div className="x-to" id="x-to">
        <label>
          <span><b>Tell me about new bookings</b>On your phone, right away</span>
          <button
            data-part="option"
            className="x-to__k"
            type="button"
            role="switch"
            aria-checked="true"
            aria-label="Tell me about new bookings"
          />
        </label>{" "}
        <label>
          <span>
            <b>Sound</b>
            <span data-l="">Quiet until you turn it on</span>
          </span>
          <button
            data-part="option"
            className="x-to__k"
            type="button"
            role="switch"
            aria-checked="false"
            aria-label="Sound"
          />
        </label>{" "}
        <label>
          <span><b data-n="">By day</b>Lights and colors go along</span>
          <button
            data-part="option"
            className="x-to__k x-to__s"
            type="button"
            role="switch"
            aria-checked="false"
            aria-label="Night"
          >
            <i />
          </button>
        </label>{" "}
        <label>
          <span><b>Backup</b>Comes with a plan</span>
          <button
            data-part="option"
            className="x-to__k"
            type="button"
            role="switch"
            aria-checked="false"
            aria-label="Backup"
            disabled
          />
        </label>
      </div>
    </div>
  );
}
