/* Waitlist from Okkernoot, https://okkernoot.dev/lib/#/c/Waitlist. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Waitlist.css");

const HTML = `
  <div class="cf-wait">
    <div>
      <span class="cf-tag">Opens in February</span>
      <div class="cf-title" style="margin-top: 14px">Have your MVP tested by real people</div>
      <p class="cf-sub" style="margin-top: 12px; font-size: 16px; max-width: 440px">Put your idea or half finished app online. Testers sign up and you get feedback per screen.</p>
      <div id="wl">
        <form data-part="form">
          <input
            data-part="mail-address"
            class="cf-input"
            type="email"
            placeholder="you@example.com"
            aria-label="Mail address"
            autocomplete="email"
          >
          <button data-part="put-me-list" class="cf-btn cf-btn--primary" type="submit">Put me on the list</button>
        </form>
        <div class="cf-wait__people"><span class="cf-avs"><span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt=""></span><span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt=""></span><span class="cf-av cf-av--sm"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""></span></span>214 makers are on it</div>
      </div>
    </div>
    <div class="cf-wait__shot">
      <img
        src="https://okkernoot.dev/lib/media/photos/desk-laptop.jpg"
        alt="A laptop with a product in development"
      >
    </div>
  </div>
`;

customElements.define("okk-waitlist", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Waitlist";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#wl");
      w.querySelector("form").addEventListener("submit", function (e) {
        e.preventDefault();
        var v = w.querySelector("input").value.trim();
        if (!/^\S+@\S+\.\S+$/.test(v)) {
          w.querySelector("input").focus();
          return;
        }
        w.innerHTML =
          '<div class="cf-wait__done"><div class="cf-meta">You are number</div><b>215</b><p class="cf-sub" style="font-size:14px;margin:6px 0 14px">Share your link. For every maker who signs up through you, you move up ten places.</p><div class="cf-affix"><input data-part=your-link readonly value="testlist.app/w/nora-7k2" aria-label="Your link" style="font-family:var(--font-mono);font-size:13px"><button data-part=copy class="cf-btn cf-btn--soft" type="button" id="wlc">Copy</button></div></div>';
        query("#wlc").onclick = function () {
          try {
            navigator.clipboard.writeText("https://testlist.app/w/nora-7k2");
          } catch (x) {}
          this.textContent = "Copied";
        };
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
