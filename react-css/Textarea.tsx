// @ts-nocheck
"use client";
/* Textarea from Okkernoot, https://okkernoot.dev/lib/#/c/Textarea. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Textarea.css";

export function Textarea() {
  const root = useRef(null);
  useEffect(() => mount(root.current, () => {
    var w = document.currentScript.previousElementSibling, t = w.querySelector("textarea"), n = w.querySelector("span"), max = +t.dataset.max;
    /* It grows with what you write. The count only speaks when it gets close. */
    function fit() { if (!CSS.supports("field-sizing", "content")) { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; } var left = max - t.value.length; t.parentNode.classList.toggle("is-over", left < 0); t.parentNode.style.setProperty("--p", Math.min(100, t.value.length / max * 100)); n.textContent = left < 0 ? -left + " too many" : left <= 60 ? left + " left" : ""; }
    t.addEventListener("input", fit); fit();
  }), []);
  return (
    <div className="okk" data-okk="Textarea" ref={root}>
      <div className="x-ta">
        <label htmlFor="ta-1">What went well?</label>
        <div>
          <textarea
            data-part="text"
            id="ta-1"
            maxLength={400}
            data-max="280"
            aria-describedby="ta-2"
            placeholder="Write it as you would say it"
          defaultValue={"The new menu. Three tables asked for the soup again, and one wanted to take it home."} />
          <p id="ta-2">
            <svg viewBox="0 0 18 18" aria-hidden="true">
              <circle cx="9" cy="9" r="7" />
              <circle cx="9" cy="9" r="7" pathLength="100" />
            </svg>
            <span />
          </p>
        </div>
      </div>
    </div>
  );
}
