/* LogoMarquee from Okkernoot, https://okkernoot.dev/lib/#/c/LogoMarquee. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "LogoMarquee.css");

const HTML = `
  <div class="cf-sec" style="padding-top: 40px; padding-bottom: 40px">
    <div class="cf-meta" style="text-align: center; margin-bottom: 18px">Works with</div>
    <div class="cf-marquee"><div class="cf-marquee__track" id="lm"></div></div>
  </div>
`;

customElements.define("okk-logo-marquee", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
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
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
