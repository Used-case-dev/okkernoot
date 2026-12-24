// @ts-nocheck
"use client";
/* BillingToggle from Okkernoot, https://okkernoot.dev/lib/#/c/BillingToggle. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./BillingToggle.css";

export function BillingToggle() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#bil"),
      seg = w.querySelector(".cf-seg"),
      p = query("#bilp"),
      s = query("#bils");
    var D = { m: ["$24", "Cancel any month"], y: ["$20", "$240 a year at once, you save $48"] };
    var pill = document.createElement("span");
    pill.className = "cf-seg__pill cf-seg__pill--k";
    seg.prepend(pill);
    function place() {
      var on = seg.querySelector('[aria-pressed="true"]');
      pill.style.setProperty("--pil-l", on.offsetLeft + "px");
      pill.style.setProperty("--pil-r", seg.clientWidth - on.offsetLeft - on.offsetWidth + "px");
    }
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.getAttribute("aria-pressed") === "true") return;
      seg.querySelectorAll("button").forEach(function (x) {
        x.setAttribute("aria-pressed", x === b);
      });
      place();
      var d = D[b.dataset.p];
      p.className = "is-out";
      setTimeout(function () {
        p.textContent = d[0];
        s.textContent = d[1];
        p.className = "is-in";
      }, 180);
    });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(place);
    place();
  }), []);
  return (
    <div className="okk" data-okk="BillingToggle" ref={root}>
      <div style={{ padding: "32px 28px" }} className="cf-billing" id="bil">
        <div className="cf-seg" role="group">
          <button data-part="monthly" aria-pressed="true" data-p="m">Monthly</button>
          <button data-part="yearly" aria-pressed="false" data-p="y">Yearly</button>
        </div>
        <div className="cf-billing__price">
          <b id="bilp">$24</b>
          <span>per month</span>
        </div>
        <p className="cf-item__s" id="bils" style={{ margin: "0" }}>Cancel any month</p>
      </div>
    </div>
  );
}
