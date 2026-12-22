// @ts-nocheck
"use client";
/* Toggle from Okkernoot, https://okkernoot.dev/lib/#/c/Toggle. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Toggle.css";

export function Toggle() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-toggle").forEach(function (t) {
      t.addEventListener("click", function () {
        t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true");
      });
    });
  }), []);
  return (
    <div className="okk" ref={root}>
      <div
        className="cf-row"
        style={{ gap: "16px", width: "100%", maxWidth: "200px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <button className="cf-toggle" role="switch" aria-checked="true" aria-label="Notifications" />
        <button className="cf-toggle" role="switch" aria-checked="false" aria-label="Sound" />
      </div>
    </div>
  );
}
