// @ts-nocheck
"use client";
/* AnimatedNumber from Okkernoot, https://okkernoot.dev/lib/#/c/AnimatedNumber. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./AnimatedNumber.css";

export function AnimatedNumber() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, queryAll }) => {
    var el = query("#odo"),
      dd = query("#odd"),
      v = 12480;
    function fmt(n) {
      return "$" + n.toLocaleString("en-US");
    }
    function build(s) {
      el.innerHTML = s
        .split("")
        .map(function (c) {
          if (/\d/.test(c)) {
            var col = "";
            for (var i = 0; i < 10; i++) col += "<span>" + i + "</span>";
            return '<span class="cf-odo__d"><span style="transform:translateY(-' + c + 'em)">' + col + "</span></span>";
          }
          return '<span class="cf-odo__s">' + (c === " " ? "&nbsp;" : c) + "</span>";
        })
        .join("");
    }
    function set(n) {
      var s = fmt(n),
        cur = el.querySelectorAll(".cf-odo__d, .cf-odo__s");
      if (cur.length !== s.length) {
        build(s);
        return;
      }
      s.split("").forEach(function (c, i) {
        var d = cur[i];
        if (/\d/.test(c) && d.classList.contains("cf-odo__d"))
          d.firstElementChild.style.transform = "translateY(-" + c + "em)";
      });
    }
    build(fmt(v));
    queryAll("[data-v]").forEach(function (b) {
      b.onclick = function () {
        var x = +b.dataset.v;
        v += x;
        set(v);
        dd.textContent = (x > 0 ? "+ " : "- ") + fmt(Math.abs(x));
        dd.classList.toggle("is-down", x < 0);
      };
    });
  }), []);
  return (
    <div className="okk" data-okk="AnimatedNumber" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "271px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-meta" style={{ marginBottom: "8px" }}>Revenue this month</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
          <span className="cf-odo" id="odo" aria-live="polite" />
          <span className="cf-stat__delta" id="odd" style={{ whiteSpace: "nowrap" }} />
        </div>
        <div style={{ display: "flex", gap: "8px", marginTop: "20px" }}>
          <button data-part="class-card-sold" className="cf-btn cf-btn--soft" type="button" data-v="240">Class card sold</button>
          <button data-part="refund" className="cf-btn" type="button" data-v="-95">Refund</button>
        </div>
      </div>
    </div>
  );
}
