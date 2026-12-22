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
      <div className="max-w-280 my-0 mx-auto py-14 px-8" style={{ paddingTop: "40px", paddingBottom: "40px" }}>
        <div
          className="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
          style={{ textAlign: "center", marginBottom: "18px" }}
        >
          Works with
        </div>
        <div
          className="cf-marquee relative overflow-hidden [-webkit-mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
        >
          <div
            className="flex gap-14 w-max animate-[cf-marquee_38s_linear_infinite] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:w-auto motion-reduce:justify-center [&_span]:gap-2.5 [&_span]:text-[17px]/[24px] [&_span]:inline-flex [&_span]:items-center [&_span]:font-medium [&_span]:tracking-[-.01em] [&_span]:text-(--ink-muted) [&_span]:whitespace-nowrap [&_span]:[font-feature-settings:normal] [&_img]:h-5.5 [&_img]:w-auto [&_img]:opacity-60 [.cf-marquee:hover_&]:[animation-play-state:paused]"
            id="lm"
          />
        </div>
      </div>
    </div>
  );
}
