// @ts-nocheck
"use client";
/* LogoMarquee from Okkernoot, https://okkernoot.dev/lib/#/c/LogoMarquee. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./LogoMarquee.css";

export function LogoMarquee() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, repeat }) => {
    var w = query("#x-lm"), u = w.querySelector("ul"), L = [["stripe", "Stripe"], ["notion", "Notion"], ["figma", "Figma"], ["linear", "Linear"], ["shopify", "Shopify"], ["github", "GitHub"], ["slack", "Slack"], ["vercel", "Vercel"], ["resend", "Resend"], ["supabase", "Supabase"], ["googledrive", "Drive"], ["mollie", "Mollie"], ["caldotcom", "Cal.com"], ["posthog", "PostHog"], ["sentry", "Sentry"], ["paypal", "PayPal"], ["netlify", "Netlify"], ["klarna", "Klarna"], ["cloudflare", "Cloudflare"], ["reddit", "Reddit"]], next = 12, last = -1, seen = false;
    function make(l) { var a = document.createElement("a"); a.dataset.part = "link"; a.href = "#"; a.innerHTML = '<i style="--m:url(https://okkernoot.dev/lib/media/brands/' + l[0] + '.svg)"></i>' + l[1]; return a; }
    L.slice(0, 12).forEach(function (l) { var e = document.createElement("li"); e.append(make(l)); u.append(e); });
    function swap() { if (!seen || document.hidden || u.matches(":hover, :focus-within")) return; var k; do k = Math.random() * 12 | 0; while (k === last || u.children[k].children.length > 1); last = k; var e = u.children[k], o = e.firstChild, n = make(L[next % L.length]); if ([].some.call(u.children, function (x) { return x.textContent === n.textContent; })) { next++; return swap(); } next++; o.className = "out"; o.inert = true; n.className = "in"; e.append(n); setTimeout(function () { o.remove(); }, 520); }
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(w); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(function () { repeat(swap, 1500); }, 2600);
  }), []);
  return (
    <div className="okk" data-okk="LogoMarquee" ref={root}>
      <div className="x-lm" id="x-lm"><ul aria-label="Works with" /></div>
    </div>
  );
}
