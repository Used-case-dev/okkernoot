// @ts-nocheck
"use client";
/* FunnelChart from Okkernoot, https://okkernoot.dev/lib/#/c/FunnelChart. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./FunnelChart.css";

export function FunnelChart() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var D = [
        ["Visitors", 12400],
        ["Sign-up started", 2980],
        ["Account made", 1860],
        ["Trial class booked", 620],
        ["Became a member", 148],
      ],
      mx = D[0][1],
      op = [18, 32, 48, 68, 100],
      h = "";
    D.forEach(function (d, i) {
      if (i)
        h +=
          '<div class="cf-funnel__drop"><span></span><span>' +
          Math.round((d[1] / D[i - 1][1]) * 100) +
          "% goes on</span><span></span></div>";
      h +=
        '<div class="cf-funnel__s"><span>' +
        d[0] +
        '</span><div class="cf-funnel__bar"><i style="width:' +
        Math.max(2, (d[1] / mx) * 100) +
        "%;background:color-mix(in srgb,var(--ink-strong) " +
        op[i] +
        "%,var(--surface-chip));animation-delay:" +
        i * 90 +
        'ms"></i></div><b>' +
        d[1].toLocaleString("en-US") +
        "</b></div>";
    });
    query("#fn").innerHTML = h;
  }), []);
  return (
    <div className="okk" ref={root}>
      <div
        style={{ padding: "22px 28px", width: "100%", maxWidth: "696px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-meta" style={{ marginBottom: "14px" }}>From visit to member, November</div>
        <div className="cf-funnel" id="fn" />
      </div>
    </div>
  );
}
