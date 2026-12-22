/* Newsletter from Okkernoot, https://okkernoot.dev/lib/#/c/Newsletter. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Newsletter.css");

const HTML = `
  <div class="cf-sec" style="padding-top: 32px; padding-bottom: 32px">
    <div class="cf-news">
      <div>
        <div class="cf-h1">One mail a month</div>
        <p class="cf-sub" style="font-size: 14.5px; margin-top: 6px">The new schedule, workshops and an exercise for at home.</p>
      </div>
      <div id="nw">
        <form>
          <input
            class="cf-input"
            type="email"
            placeholder="you@example.com"
            aria-label="Mail address"
            autocomplete="email"
          >
          <button class="cf-btn cf-btn--primary" type="submit">Sign up</button>
        </form>
        <small>You can sign off below every mail.</small>
      </div>
    </div>
  </div>
`;

customElements.define("okk-newsletter", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#nw");
      w.querySelector("form").addEventListener("submit", function (e) {
        e.preventDefault();
        var v = w.querySelector("input").value.trim();
        if (!/^\S+@\S+\.\S+$/.test(v)) {
          w.querySelector("small").textContent = "Enter a mail address, like name@example.com.";
          return;
        }
        w.innerHTML =
          '<div class="cf-h2" style="font-size:16px">Check your mail</div><small style="font-size:13.5px;line-height:20px">We sent a link to ' +
          v.replace(/</g, "") +
          ". Click it to confirm your sign-up.</small>";
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
