/* SiteFooter from Okkernoot, https://okkernoot.dev/lib/#/c/SiteFooter. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "SiteFooter.css");

const HTML = `
  <footer class="cf-foot">
    <div class="cf-foot__top">
      <div>
        <span class="cf-wordmark" style="margin: 0"><b>Light Room</b><i></i></span>
        <p>Yoga on the Oudegracht in Utrecht. Classes every day, from 07:00 to 21:00.</p>
      </div>
      <div><b>Classes</b><a>Schedule</a><a>Class card</a><a>Workshops</a><a>Teachers</a></div>
      <div><b>Studio</b><a>About us</a><a>Contact</a><a>Jobs</a></div>
      <div><b>Help</b><a>Questions</a><a>Cancel</a><a>Accessibility</a></div>
      <div><b>Legal</b><a>Privacy</a><a>Terms</a><a>Cookies</a></div>
    </div>
    <div class="cf-foot__bot">
      <span>Light Room, 2026</span>
      <span>Reg. 12345678</span>
      <div class="cf-foot__soc">
        <a class="cf-ib" data-tip="Instagram" aria-label="Instagram">
          <img src="https://okkernoot.dev/lib/media/brands/instagram.svg" alt="">
        </a>
        <a class="cf-ib" data-tip="LinkedIn" aria-label="LinkedIn">
          <img src="https://okkernoot.dev/lib/media/brands/linkedin.svg" alt="">
        </a>
        <a class="cf-ib" data-tip="TikTok" data-tip-align="end" aria-label="TikTok">
          <img src="https://okkernoot.dev/lib/media/brands/tiktok.svg" alt="">
        </a>
      </div>
    </div>
  </footer>
`;

customElements.define("okk-site-footer", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
