/* LogoMarquee from Okkernoot, https://okkernoot.dev/lib/#/c/LogoMarquee. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "LogoMarquee.css");

const HTML = `
  <div class="x-lm" id="x-lm"><ul aria-label="Works with"></ul></div>
`;

customElements.define("okk-logo-marquee", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "LogoMarquee";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      var w = query("#x-lm"), u = w.querySelector("ul"), L = [["stripe", "Stripe"], ["notion", "Notion"], ["figma", "Figma"], ["linear", "Linear"], ["shopify", "Shopify"], ["github", "GitHub"], ["slack", "Slack"], ["vercel", "Vercel"], ["resend", "Resend"], ["supabase", "Supabase"], ["googledrive", "Drive"], ["mollie", "Mollie"], ["caldotcom", "Cal.com"], ["posthog", "PostHog"], ["sentry", "Sentry"], ["paypal", "PayPal"], ["netlify", "Netlify"], ["klarna", "Klarna"], ["cloudflare", "Cloudflare"], ["reddit", "Reddit"]], next = 12, last = -1, seen = false;
      function make(l) { var a = document.createElement("a"); a.dataset.part = "link"; a.href = "#"; a.innerHTML = '<img src="https://okkernoot.dev/lib/media/brands-color/' + l[0] + '.svg" alt="">' + l[1]; return a; }
      L.slice(0, 12).forEach(function (l) { var e = document.createElement("li"); e.append(make(l)); u.append(e); });
      function swap() { if (!seen || document.hidden || u.matches(":hover, :focus-within")) return; var k; do k = Math.random() * 12 | 0; while (k === last || u.children[k].children.length > 1); last = k; var e = u.children[k], o = e.firstChild, n = make(L[next % L.length]); if ([].some.call(u.children, function (x) { return x.textContent === n.textContent; })) { next++; return swap(); } next++; o.className = "out"; o.inert = true; n.className = "in"; e.append(n); setTimeout(function () { o.remove(); }, 520); }
      new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(w); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(function () { repeat(swap, 1500); }, 2600);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
