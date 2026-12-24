// @ts-nocheck
"use client";
/* UptimeStatus from Okkernoot, https://okkernoot.dev/lib/#/c/UptimeStatus. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./UptimeStatus.css";

export function UptimeStatus() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var S = [
        ["Website", "100%", []],
        ["Booking and paying", "99,98%", [[78, "w", "Dec 12, slow for 14 minutes"]]],
        [
          "Mails",
          "99,91%",
          [
            [41, "e", "Nov 2, no mails for 38 minutes"],
            [42, "w", "Nov 3, delayed"],
          ],
        ],
        ["App", "100%", []],
      ],
      L = query("#upl");
    L.innerHTML = S.map(function (s) {
      var bars = "";
      for (var i = 0; i < 90; i++) {
        var hit = s[2].filter(function (x) {
          return x[0] === i;
        })[0];
        bars +=
          '<rect x="' +
          i * 10 +
          '" y="0" width="8" height="28" rx="2"' +
          (hit ? ' class="' + hit[1] + '"' : "") +
          "><title>" +
          (hit ? hit[2] : "No problems") +
          "</title></rect>";
      }
      return (
        '<div class="cf-svc"><div class="cf-svc__h">' +
        s[0] +
        "<span>" +
        s[1] +
        '</span></div><svg class="cf-bars90" viewBox="0 0 898 28" preserveAspectRatio="none" role="img" aria-label="' +
        s[0] +
        ', 90 days">' +
        bars +
        '</svg><div class="cf-bars90__l"><span>90 days ago</span><span>Today</span></div></div>'
      );
    }).join("");
  }), []);
  return (
    <div className="okk" data-okk="UptimeStatus" ref={root}>
      <div
        style={{ padding: "22px 28px", width: "100%", maxWidth: "820px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-uptime__top"><i />Everything works<small>Updated 19:58</small></div>
        <div id="upl" />
        <div className="cf-meta" style={{ margin: "22px 0 6px" }}>Last problem</div>
        <div className="cf-tl">
          <div className="cf-tl__day">December 12</div>
          <div data-part="event" className="cf-tl__item">
            Bookings were slow for 14 minutes. Solved by clearing a full queue.<time>09:12</time>
          </div>
        </div>
      </div>
    </div>
  );
}
