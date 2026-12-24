// @ts-nocheck
"use client";
/* Toast from Okkernoot, https://okkernoot.dev/lib/#/c/Toast. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Toast.css";

export function Toast() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    query('.cf-toast button').addEventListener('click',function(){this.parentNode.firstChild.data='Task restored';this.remove()});
  }), []);
  return (
    <div className="okk" data-okk="Toast" ref={root}>
      <div
        style={{ padding: "32px 24px", display: "flex", gap: "12px", flexWrap: "wrap", width: "100%", maxWidth: "320px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-toast">Task archived<button data-part="undo" type="button">Undo</button></div>
        <div className="cf-toast" style={{ animationDelay: ".2s" }}>Link copied</div>
      </div>
    </div>
  );
}
