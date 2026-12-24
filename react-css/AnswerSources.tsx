// @ts-nocheck
"use client";
/* AnswerSources from Okkernoot, https://okkernoot.dev/lib/#/c/AnswerSources. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./AnswerSources.css";

export function AnswerSources() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#ax");
    function on(n) {
      [].forEach.call(w.querySelectorAll("[data-n],[data-s]"), function (e) {
        e.classList.toggle("on", (e.dataset.n || e.dataset.s) === n);
      });
    }
    w.addEventListener("pointerover", function (e) {
      var t = e.target.closest("[data-n],[data-s]");
      on(t ? t.dataset.n || t.dataset.s : "");
    });
    w.addEventListener("pointerleave", function () {
      on("");
    });
    w.addEventListener("focusin", function (e) {
      var t = e.target.closest("[data-n]");
      if (t) on(t.dataset.n);
    });
    w.addEventListener("click", function (e) {
      var t = e.target.closest("[data-n]");
      if (!t) return;
      e.preventDefault();
      on(t.dataset.n);
      if (t.tagName === "A") ContentFirst.toast("The source opens at that sentence");
    });
  }), []);
  return (
    <div className="okk" data-okk="AnswerSources" ref={root}>
      <div className="cf-cite" id="ax">
        <h2>Can we put a table on the sidewalk?</h2>
        <p>
          <span data-s="1">Yes, if at least 1.5 meters stay free for people who walk past.</span><button data-part="source" type="button" data-n="1" aria-label="Source 1">1</button>{" "}You need a permit for it.{" "}<span data-s="2">That takes about eight weeks and costs $96 a year for one table.</span><button data-part="source" type="button" data-n="2" aria-label="Source 2">2</button>{" "}
          <span data-s="3">Between November and March you have to take it inside at night.</span><button data-part="source" type="button" data-n="3" aria-label="Source 3">3</button>
        </p>
        <div className="cf-cite__l">
          <a data-part="source" href="#ax" data-n="1"><b>Sidewalks and terraces</b>City rules, article 4<br />Changed in May</a>
          <a data-part="source" href="#ax" data-n="2"><b>Apply for a terrace</b>City counter<br />Read today</a>
          <a data-part="source" href="#ax" data-n="3"><b>Winter rules</b>Letter to shops<br />October 2026</a>
        </div>
      </div>
    </div>
  );
}
