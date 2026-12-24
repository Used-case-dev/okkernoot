// @ts-nocheck
"use client";
/* Checkbox from Okkernoot, https://okkernoot.dev/lib/#/c/Checkbox. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Checkbox.css";

export function Checkbox() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var a = query("#cka"),
      g = query("#ckg").querySelectorAll("input");
    function sync() {
      var n = [].filter.call(g, function (x) {
        return x.checked;
      }).length;
      a.checked = n === g.length;
      a.indeterminate = n > 0 && n < g.length;
    }
    a.addEventListener("change", function () {
      g.forEach(function (x) {
        x.checked = a.checked;
      });
      sync();
    });
    g.forEach(function (x) {
      x.addEventListener("change", sync);
    });
    sync();
  }), []);
  return (
    <div className="okk" data-okk="Checkbox" ref={root}>
      <div
        style={{ padding: "28px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "40px", width: "100%", maxWidth: "585px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div>
          <div className="cf-meta" style={{ marginBottom: "14px" }}>Mail me about</div>
          <div className="cf-checks">
            <label className="cf-check"><input data-part="option" type="checkbox" id="cka" />All</label>
            <div className="cf-checks cf-checks--in" id="ckg">
              <label className="cf-check"><input data-part="option" type="checkbox" defaultChecked />A new comment</label>
              <label className="cf-check"><input data-part="option" type="checkbox" defaultChecked />A task for me</label>
              <label className="cf-check"><input data-part="option" type="checkbox" />The weekly overview</label>
              <label className="cf-check"><input data-part="option" type="checkbox" />Product news</label>
            </div>
          </div>
        </div>
        <div>
          <div className="cf-meta" style={{ marginBottom: "14px" }}>Who sees this project</div>
          <div className="cf-checks" role="radiogroup">
            <label className="cf-check cf-radio-row">
              <input data-part="option" type="radio" name="access" defaultChecked />
              <div>
                <b>Only you</b>
                <span>Nobody else sees it.</span>
              </div>
            </label>
            <label className="cf-check cf-radio-row">
              <input data-part="option" type="radio" name="access" />
              <div>
                <b>Your team</b>
                <span>Everyone at Studio North.</span>
              </div>
            </label>
            <label className="cf-check cf-radio-row">
              <input data-part="option" type="radio" name="access" />
              <div>
                <b>Everyone with the link</b>
                <span>Also without an account.</span>
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
