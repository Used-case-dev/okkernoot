// @ts-nocheck
"use client";
/* ProviderPicker from Okkernoot, https://okkernoot.dev/lib/#/c/ProviderPicker. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ProviderPicker.css";

export function ProviderPicker() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#pv"),
      g = w.querySelectorAll(".cf-prov__g"),
      b = w.parentNode.querySelector(".cf-lbtn"),
      D = [
        [
          ["stripe", "Stripe", 1],
          ["mollie", "Mollie"],
          ["paypal", "PayPal"],
          ["klarna", "Klarna"],
          ["paddle", "Paddle"],
          ["lemonsqueezy", "Lemon Squeezy"],
        ],
        [
          ["googlecalendar", "Google", 1],
          ["apple", "Apple"],
          ["calendly", "Calendly"],
          ["notion", "Notion"],
        ],
      ];
    g.forEach(function (e, k) {
      e.innerHTML = D[k]
        .map(function (d) {
          return (
            '<button data-part=provider type="button" role="' +
            (k ? "radio" : "checkbox") +
            '" aria-checked="' +
            !!d[2] +
            '"><img src="https://okkernoot.dev/lib/media/brands-color/' +
            d[0] +
            '.svg" alt=""><span>' +
            d[1] +
            '</span><i><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg></i></button>'
          );
        })
        .join("");
      e.onclick = function (v) {
        var x = v.target.closest("button");
        if (!x) return;
        if (k)
          e.querySelectorAll("button").forEach(function (y) {
            y.setAttribute("aria-checked", y === x);
          });
        else x.setAttribute("aria-checked", x.getAttribute("aria-checked") !== "true");
        var n = w.querySelectorAll("[aria-checked=true]").length;
        b.textContent = "Connect " + n;
      };
    });
    b.onclick = function () {
      ContentFirst.toast(
        [].map
          .call(w.querySelectorAll("[aria-checked=true] span"), function (x) {
            return x.textContent;
          })
          .join(", ") + " connected",
      );
    };
  }), []);
  return (
    <div className="okk" data-okk="ProviderPicker" ref={root}>
      <div className="cf-pg">
        <div className="cf-prov" id="pv">
          <div>
            <h3>How do people pay you?</h3>
            <div className="cf-prov__g" data-many="" />
          </div>
          <div>
            <h3>Where is your calendar?</h3>
            <div className="cf-prov__g" role="radiogroup" aria-label="Calendar" />
          </div>
        </div>
        <div className="cf-row2" style={{ marginTop: "28px" }}>
          <button data-part="connect" className="cf-lbtn" type="button">Connect 2</button>
        </div>
      </div>
    </div>
  );
}
