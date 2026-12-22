// @ts-nocheck
"use client";
/* LogoMarquee from Okkernoot, https://okkernoot.dev/lib/#/c/LogoMarquee. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./LogoMarquee.css";

export function LogoMarquee() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var B = [
        ["stripe", "Stripe"],
        ["mollie", "Mollie"],
        ["supabase", "Supabase"],
        ["googlecalendar", "Google Calendar"],
        ["gmail", "Gmail"],
        ["slack", "Slack"],
        ["notion", "Notion"],
        ["netlify", "Netlify"],
        ["resend", "Resend"],
        ["figma", "Figma"],
      ],
      h = B.map(function (b) {
        return '<span><img src="https://okkernoot.dev/lib/media/brands/' + b[0] + '.svg" alt="">' + b[1] + "</span>";
      }).join("");
    query("#lm").innerHTML = h + h.replace(/<span>/g, '<span aria-hidden="true">');
  }), []);
  return (
    <div className="okk" ref={root}>
      <div className="cf-sec" style={{ paddingTop: "40px", paddingBottom: "40px" }}>
        <div className="cf-meta" style={{ textAlign: "center", marginBottom: "18px" }}>Works with</div>
        <div className="cf-marquee"><div className="cf-marquee__track" id="lm" /></div>
      </div>
    </div>
  );
}
