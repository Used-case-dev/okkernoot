// @ts-nocheck
/* LogoMarquee from Okkernoot, https://okkernoot.dev/lib/#/c/LogoMarquee. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-logo-marquee",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "LogoMarquee" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-lm w-full max-w-265 my-0 mx-auto py-13 px-7 max-[760px]:py-8 max-[760px]:px-3.5 [&_ul]:p-0 [&_ul]:m-0 [&_ul]:gap-2 [&_ul]:grid [&_ul]:grid-cols-6 [&_ul]:list-none [&_li]:relative [&_li]:h-23 [&_a]:inset-0 [&_a]:gap-[11px] [&_a]:text-[18px]/[24px] [&_a]:absolute [&_a]:flex [&_a]:items-center [&_a]:justify-center [&_a]:font-medium [&_a]:tracking-[-.03em] [&_a]:text-(--ink-muted) [&_a]:no-underline [&_a]:whitespace-nowrap [&_a]:transition-[color] [&_a]:duration-300 [&_a]:ease-[ease] [&_a]:[font-feature-settings:normal] max-[760px]:[&&_ul]:grid-cols-3 max-[760px]:[&&_li]:h-18 max-[760px]:[&&_a]:gap-2 max-[760px]:[&&_a]:text-[15px] [&_a_i]:size-[25px] [&_a_i]:bg-current [&_a_i]:[-webkit-mask:var(--m)_center_/_contain_no-repeat] [&_a_i]:[mask:var(--m)_center_/_contain_no-repeat] max-[760px]:[&&_a_i]:size-5 [&_.in]:animate-[x-lm-in_.75s_var(--ease-out)_both] [&_.out]:animate-[x-lm-out_.5s_var(--ease-in-out)_forwards] [&_a:hover]:text-(--ink-strong) [&_a:hover]:outline-none [&_a:focus-visible]:text-(--ink-strong) [&_a:focus-visible]:outline-none"
      id="x-lm"
    >
      <ul aria-label="Works with"></ul>
    </div>
  `,
})
export class LogoMarquee {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat, showAs }) => {
      var w = query("#x-lm"), u = w.querySelector("ul"), L = [["stripe", "Stripe"], ["notion", "Notion"], ["figma", "Figma"], ["linear", "Linear"], ["shopify", "Shopify"], ["github", "GitHub"], ["slack", "Slack"], ["vercel", "Vercel"], ["resend", "Resend"], ["supabase", "Supabase"], ["googledrive", "Drive"], ["mollie", "Mollie"], ["caldotcom", "Cal.com"], ["posthog", "PostHog"], ["sentry", "Sentry"], ["paypal", "PayPal"], ["netlify", "Netlify"], ["klarna", "Klarna"], ["cloudflare", "Cloudflare"], ["reddit", "Reddit"]], next = 12, last = -1, seen = false;
      function make(l) { var a = document.createElement("a"); a.dataset.part = "link"; a.href = "#"; a.innerHTML = '<i style="--m:url(https://okkernoot.dev/lib/media/brands/' + l[0] + '.svg)"></i>' + l[1]; return a; }
      L.slice(0, 12).forEach(function (l) { var e = document.createElement("li"); e.append(make(l)); u.append(e); });
      function swap() { if (!seen || document.hidden || u.matches(":hover, :focus-within")) return; var k; do k = Math.random() * 12 | 0; while (k === last || u.children[k].children.length > 1); last = k; var e = u.children[k], o = e.firstChild, n = make(L[next % L.length]); if ([].some.call(u.children, function (x) { return x.textContent === n.textContent; })) { next++; return swap(); } next++; showAs(o, "out", "out in"); o.inert = true; showAs(n, "in", "out in"); e.append(n); setTimeout(function () { o.remove(); }, 520); }
      new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(w); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(function () { repeat(swap, 1500); }, 2600);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
