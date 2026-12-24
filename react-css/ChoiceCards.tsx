// @ts-nocheck
"use client";
/* ChoiceCards from Okkernoot, https://okkernoot.dev/lib/#/c/ChoiceCards. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ChoiceCards.css";

export function ChoiceCards() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    (function () { var g = query("#x-cc .x-cc__g"); g.onchange = function (e) { g.style.setProperty("--at", [].indexOf.call(g.querySelectorAll("input"), e.target)); }; })();
  }), []);
  return (
    <div className="okk" data-okk="ChoiceCards" ref={root}>
      <fieldset className="x-cc" id="x-cc" style={{ border: "0" }}>
        <h2>How do you want it?</h2>
        <div className="x-cc__g" style={{ "--at": "1" }}>
          <i />{" "}
          <label>
            <input data-part="option" type="radio" name="how" />
            <img src="https://okkernoot.dev/lib/media/emoji3d/realistic/bicycle.webp" alt="" />
            <span><b>By bike</b>Tonight before nine</span>
            <span>$6</span>
          </label>{" "}
          <label>
            <input data-part="option" type="radio" name="how" defaultChecked />
            <img src="https://okkernoot.dev/lib/media/emoji3d/realistic/delivery-van.webp" alt="" />
            <span><b>By van</b>Tomorrow, between ten and twelve</span>
            <span>$3</span>
          </label>{" "}
          <label>
            <input data-part="option" type="radio" name="how" />
            <img src="https://okkernoot.dev/lib/media/emoji3d/realistic/storefront.webp" alt="" />
            <span><b>I come and get it</b>Ready in an hour</span>
            <span>Free</span>
          </label>
        </div>
      </fieldset>
    </div>
  );
}
