// @ts-nocheck
"use client";
/* ExpandableText from Okkernoot, https://okkernoot.dev/lib/#/c/ExpandableText. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ExpandableText.css";

export function ExpandableText() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#mr"),
      t = w.querySelector(".cf-more__text"),
      b = w.querySelector("button"),
      closed = 75;
    t.style.height = closed + "px";
    b.addEventListener("click", function () {
      var o = !w.classList.contains("is-open");
      w.classList.toggle("is-open", o);
      t.style.height = (o ? t.scrollHeight : closed) + "px";
      b.textContent = o ? "Show less" : "Read more";
      b.setAttribute("aria-expanded", o);
    });
  }), []);
  return (
    <div className="okk" data-okk="ExpandableText" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "609px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-more" id="mr">
          <div className="cf-h2" style={{ marginBottom: "8px" }}>About Light Room</div>
          <div className="cf-more__text">
            <p>
              Light Room is a yoga studio on the Oudegracht in Utrecht, in an old warehouse with windows up to the ceiling. We teach every day, from seven in the morning to nine at night.
            </p>
            <p>
              Classes are small, with fourteen people at most, so the teacher sees everyone. New here? Start with Hatha for beginners on Wednesday morning. Mats, blocks and blankets are ready.
            </p>
            <p>After class there is tea in the hall. Your class card stays valid for a year.</p>
          </div>
          <button data-part="read-more" className="cf-btn cf-btn--text" type="button" aria-expanded="false">Read more</button>
        </div>
      </div>
    </div>
  );
}
